<?php

namespace App\Http\Controllers\Web\Superadmin;

use App\Http\Controllers\Controller;
use App\Charts\SuperAdmin\SlaMonitoringService;
use Illuminate\Http\Request;
use Illuminate\View\View;

class SlaMonitoringController extends Controller
{
    public function index(string $type, string $level): View
    {
        abort_unless(
            in_array($type, ['respons', 'penanganan'], true),
            404
        );

        abort_unless(
            in_array($level, ['dinas', 'bidang', 'teknisi'], true),
            404
        );

        $data = SlaMonitoringService::build($type, $level);

        $typeLabels = [
            'respons' => 'SLA Respons',
            'penanganan' => 'SLA Penanganan',
        ];

        $levelLabels = [
            'dinas' => 'Per Dinas',
            'bidang' => 'Per Bidang',
            'teknisi' => 'Per Teknisi',
        ];

        return view('superadmin.sla', [
            'data' => $data,
            'type' => $type,
            'level' => $level,
            'title' => $typeLabels[$type] . ' ' . $levelLabels[$level],
        ]);
    }
}
