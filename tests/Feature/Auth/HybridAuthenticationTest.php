<?php

namespace Tests\Feature\Auth;

use App\Models\Roles;
use App\Models\User;
use Database\Seeders\HybridAuthTestSeeder;
use Database\Seeders\RoleSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class HybridAuthenticationTest extends TestCase
{
    use RefreshDatabase;

   protected function setUp(): void
    {
    parent::setUp();

    config([
        'services.bkd.mock_sso' => true,
    ]);

    $this->seed([
        RoleSeeder::class,
        HybridAuthTestSeeder::class,
    ]);
    }

    /**
     * Membuat role lokal untuk pengujian.
     */
    private function createRole(string $name): Roles
    {
        return Roles::forceCreate([
            'code' => strtoupper($name) . '_TEST',
            'name' => $name,
            'description' => 'Role untuk automated testing.',
        ]);
    }

    /**
     * Menghubungkan role ke pengguna.
     */
    private function assignRole(User $user, string $roleName): void
    {
        $role = $this->createRole($roleName);

        $user->roles()->attach($role->id);
        $user->unsetRelation('roles');
    }

    public function test_super_admin_can_login_using_local_username(): void
    {
        $user = User::factory()->create([
            'username' => 'superadmin_test',
            'user_type' => 'asn',
            'is_active' => true,
        ]);

        $this->assignRole($user, 'super_admin');

        $response = $this->post(route('login.store'), [
            'login' => 'superadmin_test',
            'password' => 'password',
        ]);

        $this->assertAuthenticatedAs($user);

        $response->assertRedirect(route('superadmin.index'));
    }

    public function test_admin_pemprov_can_login_using_local_username(): void
    {
        $user = User::factory()->create([
            'username' => 'adminpemprov_test',
            'user_type' => 'asn',
            'is_active' => true,
        ]);

        $this->assignRole($user, 'admin_pemprov');

        $response = $this->post(route('login.store'), [
            'login' => 'adminpemprov_test',
            'password' => 'password',
        ]);

        $this->assertAuthenticatedAs($user);

        $response->assertRedirect(route('admin.index'));
    }

    public function test_asn_can_login_using_nip_and_bkd_sso(): void
    {
        $user = User::factory()->create([
            'username' => 'ahmadfauzi_test',
            'nip' => '198801152015031002',
            'user_type' => 'asn',
            'is_active' => true,
        ]);

        $this->assignRole($user, 'helpdesk_bidang');

        $response = $this->post(route('login.store'), [
            'login' => '198801152015031002',
            'password' => 'secret789',
        ]);

        $this->assertAuthenticatedAs($user);

        $response->assertRedirect(route('bidang.index'));
    }

    public function test_asn_cannot_bypass_bkd_using_local_username(): void
    {
        $user = User::factory()->create([
            'username' => 'ahmadfauzi_test',
            'nip' => '198801152015031002',
            'user_type' => 'asn',
            'is_active' => true,
        ]);

        $this->assignRole($user, 'helpdesk_bidang');

        $this->post(route('login.store'), [
            'login' => 'ahmadfauzi_test',
            'password' => 'password',
        ]);

        $this->assertGuest();
    }

    public function test_masyarakat_can_login_using_local_email(): void
    {
        $user = User::factory()->create([
            'user_type' => 'masyarakat',
            'is_active' => true,
        ]);

        $this->assignRole($user, 'pelapor');

        $response = $this->post(route('login.store'), [
            'login' => $user->email,
            'password' => 'password',
        ]);

        $this->assertAuthenticatedAs($user);

        $response->assertRedirect(route('user.index'));
    }

    public function test_invalid_bkd_credentials_are_rejected(): void
    {
        $user = User::factory()->create([
            'nip' => '198801152015031002',
            'user_type' => 'asn',
            'is_active' => true,
        ]);

        $this->assignRole($user, 'helpdesk_bidang');

        $this->post(route('login.store'), [
            'login' => '198801152015031002',
            'password' => 'wrong-password',
        ]);

        $this->assertGuest();
    }

    public function test_inactive_asn_cannot_login_even_with_valid_bkd_credentials(): void
    {
        $user = User::factory()->create([
            'nip' => '198801152015031002',
            'user_type' => 'asn',
            'is_active' => false,
        ]);

        $this->assignRole($user, 'helpdesk_bidang');

        $this->post(route('login.store'), [
            'login' => '198801152015031002',
            'password' => 'secret789',
        ]);

        $this->assertGuest();
    }

    public function test_asn_without_local_account_is_rejected(): void
    {
        // BKD mock mengenali NIP ini, tetapi tidak ada akun lokal.
        $this->post(route('login.store'), [
            'login' => '199501012022011001',
            'password' => 'secret123',
        ]);

        $this->assertGuest();
    }

    public function test_administrator_cannot_login_using_nip(): void
    {
        $user = User::factory()->create([
            'username' => 'superadmin_test',
            'nip' => '198801152015031002',
            'user_type' => 'asn',
            'is_active' => true,
        ]);

        $this->assignRole($user, 'super_admin');

        $this->post(route('login.store'), [
            'login' => '198801152015031002',
            'password' => 'secret789',
        ]);

        $this->assertGuest();
    }
}
