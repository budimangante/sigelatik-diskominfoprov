<?php

namespace App\Services\Authentication;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

class BkdSsoService
{
    /**
     * Verifikasi kredensial ASN melalui BKD SSO.
     *
     * @return array{
     *     success: bool,
     *     data?: array,
     *     message?: string
     * }
     */
    public function authenticate(string $nip, string $password): array
    {
        if (config('services.bkd.mock_sso', false)) {
            if (app()->environment('production')) {
                Log::critical('BKD mock SSO is enabled in production.');

                return [
                    'success' => false,
                    'message' => 'Konfigurasi autentikasi BKD tidak aman.',
                ];
            }

            return $this->mockAuthenticate($nip, $password);
        }

        $url = config('services.bkd.sso_url');
        $timeout = (int) config('services.bkd.timeout', 10);

        if (! $url) {
            return [
                'success' => false,
                'message' => 'Konfigurasi BKD SSO belum tersedia.',
            ];
        }

        try {
            $response = Http::acceptJson()
                ->asJson()
                ->timeout($timeout)
                ->post($url, [
                    'nip' => $nip,
                    'password' => $password,
                ]);

            if (! $response->successful()) {
                return [
                    'success' => false,
                    'message' => 'NIP atau password SSO BKD tidak valid.',
                ];
            }

            $body = $response->json();

            if (
                ! is_array($body) ||
                ($body['status'] ?? null) !== 'success' ||
                ! is_array($body['data'] ?? null) ||
                (string) ($body['data']['nip'] ?? '') !== $nip
            ) {
                return [
                    'success' => false,
                    'message' => 'Respons autentikasi BKD tidak valid.',
                ];
            }

            return [
                'success' => true,
                'data' => $body['data'],
            ];

        } catch (Throwable $exception) {
            Log::error('BKD SSO authentication failed.', [
                'exception' => $exception::class,
            ]);

            return [
                'success' => false,
                'message' => 'Layanan autentikasi BKD sedang tidak tersedia.',
            ];
        }
    }

    /**
     * Simulasi autentikasi BKD untuk pengembangan lokal.
     * Bukan autentikasi resmi BKD.
     */
    private function mockAuthenticate(string $nip, string $password): array
    {
        $mockUsers = [
            // Teknisi Rizky
            '199507202020121005' => [
                'password' => 'password123',
                'nama' => 'Rizky Pratama, A.Md',
                'instansi' => 'Dinas Komunikasi dan Informatika',
                'role_bkd' => 'teknisi',
            ],

            // Super Admin / ASN
            '199501012022011001' => [
                'password' => 'secret123',
                'nama' => 'Ahmad Pegawai BKD',
                'instansi' => 'Badan Kepegawaian Daerah',
                'role_bkd' => 'teknisi',
            ],

            // Helpdesk Utama
            '198504102010012003' => [
                'password' => 'secret456',
                'nama' => 'Siti Pegawai BKD',
                'instansi' => 'Badan Kepegawaian Daerah',
                'role_bkd' => 'dinas',
            ],

            // Helpdesk Bidang
            '198801152015031002' => [
                'password' => 'secret789',
                'nama' => 'Ahmad Fauzi, S.Kom',
                'instansi' => 'Bidang TIK Diskominfo',
                'role_bkd' => 'bidang',
            ],
        ];

        $user = $mockUsers[$nip] ?? null;

        if (
            ! $user ||
            ! hash_equals($user['password'], $password)
        ) {
            return [
                'success' => false,
                'message' => 'NIP atau password SSO BKD salah.',
            ];
        }

        return [
            'success' => true,
            'data' => [
                'nip' => $nip,
                'nama' => $user['nama'],
                'instansi' => $user['instansi'],
                'role_bkd' => $user['role_bkd'],
            ],
        ];
    }
}
