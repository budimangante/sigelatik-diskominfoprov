<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Roles;
use Database\Seeders\RoleSeeder;
use Illuminate\Support\Facades\Hash;

class HybridAuthTestSeeder extends Seeder
{
    public function run(): void
    {
        $accounts = [
            [
                'name' => 'Super Admin Test',
                'username' => 'superadmin_test',
                'email' => 'superadmin_test@example.com',
                'nip' => null,
                'user_type' => 'asn',
                'role' => 'super_admin',
            ],
            [
                'name' => 'Admin Pemprov Test',
                'username' => 'adminpemprov_test',
                'email' => 'adminpemprov_test@example.com',
                'nip' => null,
                'user_type' => 'asn',
                'role' => 'admin_pemprov',
            ],
            [
                'name' => 'ASN Test',
                'username' => 'asn_test',
                'email' => 'asn_test@example.com',
                'nip' => '198801152015031002',
                'user_type' => 'asn',
                'role' => 'helpdesk_bidang',
            ],
            [
                'name' => 'Masyarakat Test',
                'username' => 'masyarakat_test',
                'email' => 'masyarakat_test@example.com',
                'nip' => null,
                'user_type' => 'masyarakat',
                'role' => 'pelapor',
            ],
        ];

        foreach ($accounts as $data) {
            $roleName = $data['role'];
            unset($data['role']);

            $user = User::updateOrCreate(
                ['email' => $data['email']],
                array_merge($data, [
                    'password' => Hash::make('password'),
                    'is_active' => true,
                ])
            );

            $role = Roles::where('name', $roleName)->firstOrFail();

            $user->roles()->sync([$role->id]);
        }
    }
}
