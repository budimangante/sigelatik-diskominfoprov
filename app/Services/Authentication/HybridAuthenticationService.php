<?php

namespace App\Services\Authentication;

use App\Models\User;
use Illuminate\Support\Facades\Hash;

class HybridAuthenticationService
{
    private const LOCAL_ADMIN_ROLES = [
        'super_admin',
        'admin_pemprov',
    ];

    public function __construct(
        private BkdSsoService $bkdSso
    ) {}

    public function authenticate(string $login, string $password): array
    {
        $login = trim($login);

        if ($login === '' || $password === '') {
            return $this->failed();
        }

        if (filter_var($login, FILTER_VALIDATE_EMAIL)) {
            return $this->authenticateMasyarakat($login, $password);
        }

        if (preg_match('/^\d{8,20}$/', $login)) {
            return $this->authenticateAsn($login, $password);
        }

        return $this->authenticateAdministrator($login, $password);
    }

    private function authenticateMasyarakat(
        string $email,
        string $password
    ): array {
        $user = User::where('email', $email)
            ->where('user_type', 'masyarakat')
            ->where('is_active', true)
            ->first();

        if (!$user || !Hash::check($password, $user->password)) {
            return $this->failed();
        }

        return $this->success($user, 'local');
    }

    private function authenticateAdministrator(
        string $username,
        string $password
    ): array {
        $user = User::whereRaw('LOWER(username) = ?', [strtolower($username)])
            ->where('is_active', true)
            ->first();

        if (!$user) {
            return $this->failed();
        }

        $isAdministrator = $user->roles()
            ->whereIn('name', self::LOCAL_ADMIN_ROLES)
            ->exists();

        if (!$isAdministrator || !Hash::check($password, $user->password)) {
            return $this->failed();
        }

        return $this->success($user, 'local');
    }

    private function authenticateAsn(
        string $nip,
        string $password
    ): array {
        $user = User::where('nip', $nip)
            ->where('user_type', 'asn')
            ->where('is_active', true)
            ->first();

        if (!$user) {
            return $this->failed();
        }

        // Administrator menggunakan autentikasi lokal, bukan jalur BKD.
        $isAdministrator = $user->roles()
            ->whereIn('name', self::LOCAL_ADMIN_ROLES)
            ->exists();

        if ($isAdministrator) {
            return $this->failed();
        }

        $bkdResponse = $this->bkdSso->authenticate($nip, $password);

        if (
            !is_array($bkdResponse) ||
            !($bkdResponse['success'] ?? false)
        ) {
            return $this->failed();
        }

        $bkdData = $bkdResponse['data']
            ?? $bkdResponse['user']
            ?? $bkdResponse;

        $verifiedNip = $bkdData['nip'] ?? null;

        if (!$verifiedNip || (string) $verifiedNip !== $nip) {
            return $this->failed();
        }

        return $this->success($user, 'bkd_sso');
    }

    private function success(User $user, string $authType): array
    {
        return [
            'success' => true,
            'user' => $user,
            'auth_type' => $authType,
        ];
    }

    private function failed(): array
    {
        return [
            'success' => false,
            'message' => 'Kredensial yang diberikan tidak valid.',
        ];
    }
}