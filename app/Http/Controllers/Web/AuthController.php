<?php

namespace App\Http\Controllers\Web;

use App\Events\UserAuthNotification;
use App\Http\Controllers\Controller;
use App\Models\Roles;
use App\Models\User;
use App\Services\Authentication\HybridAuthenticationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\View\View;

class AuthController extends Controller
{
    public function showLoginForm(): View
    {
        return view('auth.login');
    }

    /**
     * Login pengguna SIGELATIK menggunakan Hybrid Authentication.
     *
     * Administrator : username + password lokal.
     * ASN/PPPK      : NIP + BKD SSO.
     * Masyarakat    : email + password lokal.
     *
     * Pengguna dengan 2FA aktif akan diarahkan ke challenge Fortify.
     */
    public function login(
        Request $request,
        HybridAuthenticationService $hybridAuthenticationService
    ): RedirectResponse|JsonResponse {
        $request->validate([
            'login' => ['required', 'string'],
            'password' => ['required', 'string'],
        ]);

        $loginInput = trim($request->input('login'));
        $password = $request->input('password');

        $authResult = $hybridAuthenticationService->authenticate(
            $loginInput,
            $password
        );

        if (! ($authResult['success'] ?? false)) {
            broadcast(new UserAuthNotification(
                'error',
                "Percobaan login gagal menggunakan identitas: {$loginInput}"
            ));

            if ($request->expectsJson()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Identitas atau kata sandi tidak valid.',
                ], 422);
            }

            return back()
                ->withErrors([
                    'login' => 'Identitas atau kata sandi tidak valid.',
                ])
                ->onlyInput('login');
        }

        
        $user = $authResult['user'];

        if (! $user->is_active) {
            broadcast(new UserAuthNotification(
                'error',
                "Login ditolak: Akun {$user->name} dinonaktifkan."
            ));

            if ($request->expectsJson()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Akun Anda sedang dinonaktifkan. Hubungi administrator.',
                ], 403);
            }

            return back()->withErrors([
                'login' => 'Akun Anda sedang dinonaktifkan. Hubungi administrator.',
            ]);
        }

        // 4. Periksa apakah 2FA sudah aktif dan dikonfirmasi.
        if (
            filled($user->two_factor_secret) &&
            filled($user->two_factor_confirmed_at)
        ) {
            // Pastikan belum ada sesi autentikasi sebelumnya.
            Auth::guard('web')->logout();

            // Bersihkan challenge sebelumnya.
            $request->session()->forget([
                'login.id',
                'login.remember',
            ]);

            // Simpan identitas untuk proses verifikasi Fortify.
            $request->session()->put([
                'login.id' => $user->getKey(),
                'login.remember' => $request->boolean('remember'),
            ]);

            // Simpan tujuan redirect berdasarkan role lokal.
            $request->session()->put(
                'url.intended',
                $this->getRedirectUrlByRole($user)
            );

            if ($request->expectsJson()) {
                return response()->json([
                    'success' => true,
                    'two_factor' => true,
                    'redirect' => route('two-factor.login'),
                ]);
            }

            return redirect()->route('two-factor.login');
        }

        // 5. Login langsung jika 2FA tidak aktif.
        $request->session()->forget([
            'login.id',
            'login.remember',
        ]);

        Auth::guard('web')->login(
            $user,
            $request->boolean('remember')
        );

        $request->session()->regenerate();

        // 6. Jalankan proses setelah login berhasil.
        $this->afterSuccessfulLogin($user);

        // 7. Redirect berdasarkan role lokal SIGELATIK.
        $redirectUrl = $this->getRedirectUrlByRole($user);

        if ($request->expectsJson()) {
            return response()->json([
                'success' => true,
                'two_factor' => false,
                'redirect' => $redirectUrl,
            ]);
        }

        return redirect()->intended($redirectUrl);
    }

    /**
     * Aksi setelah autentikasi benar-benar berhasil.
     */
    protected function afterSuccessfulLogin(User $user): void
    {
        $user->update([
            'last_login_at' => now(),
        ]);

        broadcast(new UserAuthNotification(
            'success',
            "{$user->name} berhasil masuk ke sistem.",
            $user->name
        ));

        session()->flash(
            'welcome',
            "Selamat datang kembali, {$user->name}!"
        );
    }

    public function showRegisterForm(): View
    {
        return view('auth.registrasi');
    }

    /**
     * Registrasi akun masyarakat.
     */
    public function register(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
            'phone' => ['nullable', 'string', 'max:20'],
            'user_type' => ['nullable', 'string'],
            'organization_name' => ['nullable', 'string', 'max:255'],
            'organization' => ['nullable', 'string', 'max:255'],
            'nip' => ['nullable', 'string', 'unique:users,nip'],
        ], [
            'email.unique' => 'Email ini sudah terdaftar.',
            'password.confirmed' => 'Konfirmasi kata sandi tidak cocok.',
            'password.min' => 'Kata sandi minimal harus 8 karakter.',
        ]);

        $newUser = DB::transaction(function () use ($validated) {
            $user = User::create([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'nip' => $validated['nip'] ?? null,
                'password' => Hash::make($validated['password']),
                'phone' => $validated['phone'] ?? null,
                'user_type' => $validated['user_type'] ?? 'masyarakat',
                'organization' => $validated['organization_name']
                    ?? $validated['organization']
                    ?? 'Masyarakat Umum',
                'is_active' => true,
                'role' => 'masyarakat',
            ]);

            $pelaporRole = Roles::where('name', 'pelapor')->first();

            if ($pelaporRole) {
                $user->roles()->attach($pelaporRole->id);
            }

            return $user;
        });

        broadcast(new UserAuthNotification(
            'success',
            "Pendaftaran Akun Baru: {$newUser->name} ({$newUser->organization})",
            $newUser->name
        ));

        return redirect()
            ->route('login')
            ->with('success', 'Registrasi berhasil! Silakan masuk dengan akun Anda.');
    }

    /**
     * Logout pengguna.
     */
    public function logout(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('beranda');
    }

    /**
     * Menentukan tujuan redirect berdasarkan role lokal SIGELATIK.
     */
    protected function getRedirectUrlByRole(User $user): string
    {
        $user->loadMissing('roles');

        $roleMap = [
            'super_admin' => 'superadmin.index',
            'admin_pemprov' => 'admin.index',
            'helpdesk_utama' => 'dinas.index',
            'helpdesk_bidang' => 'bidang.index',
            'teknisi' => 'teknisi.index',
            'pelapor' => 'user.index',
        ];

        foreach ($roleMap as $role => $routeName) {
            if ($user->hasRole($role)) {
                return route($routeName);
            }
        }

        return route('beranda');
    }

    protected function redirectBasedOnRole(User $user): RedirectResponse
    {
        return redirect()->intended(
            $this->getRedirectUrlByRole($user)
        );
    }
}
