<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;
use Laravel\Fortify\Contracts\TwoFactorAuthenticationProvider;
use Illuminate\Support\Facades\Crypt;
use Laravel\Passkeys\Contracts\PasskeyLoginResponse;
use Tests\TestCase;

class AuthenticationTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_screen_can_be_rendered(): void
    {
        $response = $this->get(route('login'));

        $response->assertOk();
    }

    public function test_login_screen_can_be_rendered_with_invitation_parameter(): void
    {
        $response = $this->get(route('login', [
            'invitation' => 'dummy-invitation-code',
        ]));

        $response->assertOk();
    }

    public function test_users_can_authenticate_using_the_login_screen(): void
    {
        $user = User::factory()->create();

        $response = $this->post(route('login.store'), [
            'login' => $user->email,
            'password' => 'password',
        ]);

        $this->assertAuthenticated();

        // Sesuaikan dengan redirect pengguna masyarakat.
        $response->assertRedirect(route('beranda'));
    }

    public function test_passkey_login_response_redirects_to_the_current_team_dashboard(): void
    {
        $user = User::factory()->create();

        $request = Request::create(
            route('login', absolute: false),
            'GET',
            server: ['HTTP_ACCEPT' => 'application/json']
        );

        $request->setLaravelSession($this->app['session.store']);
        $request->setUserResolver(fn () => $user);

        $jsonResponse = app(PasskeyLoginResponse::class)->toResponse($request);

        $this->assertSame(
            url("/{$user->personalTeam()->slug}/dashboard"),
            $jsonResponse->getData()->redirect,
        );
    }


    public function test_users_with_two_factor_enabled_are_redirected_to_two_factor_challenge(): void
    {
        $user = User::factory()->create([
            'two_factor_secret' => encrypt('JBSWY3DPEHPK3PXP'),
            'two_factor_confirmed_at' => now(),
        ]);

        $response = $this->post(route('login.store'), [
            'login' => $user->email,
            'password' => 'password',
        ]);

        $response->assertRedirect(route('two-factor.login'));

        $this->assertGuest();

        $this->assertSame(
            $user->id,
            session('login.id')
        );
    }


    public function test_users_can_not_authenticate_with_invalid_password(): void
    {
        $user = User::factory()->create();

        $this->post(route('login.store'), [
            'login' => $user->email,
            'password' => 'wrong-password',
        ]);

        $this->assertGuest();
    }

    public function test_users_can_logout(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->post(route('logout'));

        $this->assertGuest();

        $response->assertRedirect(route('beranda'));
    }

    public function test_users_are_rate_limited(): void
    {
        $this->withServerVariables([
            'REMOTE_ADDR' => '192.0.2.10',
        ]);

        for ($i = 1; $i <= 5; $i++) {
            $response = $this->post(route('login.store'), [
                'login' => 'akun-tidak-ada@example.com',
                'password' => 'wrong-password',
            ]);

            $response->assertRedirect();
        }

        $response = $this->post(route('login.store'), [
            'login' => 'akun-tidak-ada@example.com',
            'password' => 'wrong-password',
        ]);

        $response->assertStatus(429);
    }


public function test_users_can_authenticate_with_valid_two_factor_code(): void
{
    $secret = app(TwoFactorAuthenticationProvider::class)
        ->generateSecretKey();

    $user = User::factory()->create([
        'two_factor_secret' => encrypt($secret),
        'two_factor_confirmed_at' => now(),
    ]);

    // Tahap pertama: login menggunakan password.
    $this->post(route('login.store'), [
        'login' => $user->email,
        'password' => 'password',
    ])->assertRedirect(route('two-factor.login'));

    $this->assertGuest();

    // Buat kode OTP TOTP untuk waktu pengujian saat ini.
    $code = app(\PragmaRX\Google2FA\Google2FA::class)
        ->getCurrentOtp($secret);

    // Tahap kedua: verifikasi OTP melalui Fortify.
    $response = $this->post(route('two-factor.login.store'), [
        'code' => $code,
    ]);

    $this->assertAuthenticatedAs($user);

    $response->assertRedirect();

    $this->assertNotNull($user->fresh()->last_login_at);
}

    public function test_users_cannot_authenticate_with_invalid_two_factor_code(): void
    {
        $secret = app(TwoFactorAuthenticationProvider::class)
            ->generateSecretKey();

        $user = User::factory()->create([
            'two_factor_secret' => encrypt($secret),
            'two_factor_confirmed_at' => now(),
        ]);

        // Tahap pertama: login menggunakan password.
        $this->post(route('login.store'), [
            'login' => $user->email,
            'password' => 'password',
        ])->assertRedirect(route('two-factor.login'));

        // Tahap kedua: kirim OTP yang tidak valid.
        $response = $this->post(route('two-factor.login.store'), [
            'code' => '000000',
        ]);

        $this->assertGuest();

        $response->assertSessionHasErrors('code');
    }


    public function test_users_can_authenticate_with_recovery_code(): void
    {
        $secret = app(TwoFactorAuthenticationProvider::class)
            ->generateSecretKey();

        $recoveryCode = 'recovery-test-code';

        $user = User::factory()->create([
            'two_factor_secret' => encrypt($secret),
            'two_factor_recovery_codes' => encrypt(json_encode([
                $recoveryCode,
            ])),
            'two_factor_confirmed_at' => now(),
        ]);

        $this->post(route('login.store'), [
            'login' => $user->email,
            'password' => 'password',
        ])->assertRedirect(route('two-factor.login'));

        $response = $this->post(route('two-factor.login.store'), [
            'recovery_code' => $recoveryCode,
        ]);

        $this->assertAuthenticatedAs($user);
        $response->assertRedirect();

        $this->assertNotContains(
            $recoveryCode,
            json_decode(decrypt($user->fresh()->two_factor_recovery_codes), true)
        );
    }


}
