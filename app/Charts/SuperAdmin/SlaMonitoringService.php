<?php

namespace App\Charts\SuperAdmin;

use App\Models\TicketTask;
use Carbon\Carbon;

class SlaMonitoringService
{
    public static function build(string $type, string $level): array
    {
        if (!in_array($type, ['respons', 'penanganan'], true)) {
            abort(404);
        }

        if (!in_array($level, ['dinas', 'bidang', 'teknisi'], true)) {
            abort(404);
        }

        $tasks = TicketTask::with([
            'ticket.perangkatDaerah',
            'ticket.bidang',
            'service',
            'assignees',
        ])->whereHas('ticket')->get();

        $groups = [];

        foreach ($tasks as $task) {
            $ticket = $task->ticket;

            $target = (int) ($task->service?->sla_minutes ?? 0);

            if ($target <= 0) {
                continue;
            }

            if ($type === 'respons') {
                $start = $ticket->created_at;
                $end = $task->received_at;
            } else {
                $start = $task->started_at;
                $end = $task->closed_at;
            }

            // Penanganan belum dimulai: belum masuk evaluasi.
            if ($type === 'penanganan' && !$start) {
                continue;
            }

            // Tidak tersedia titik awal: data tidak dapat dievaluasi.
            if (!$start) {
                continue;
            }

            $start = Carbon::parse($start);
            $completed = !empty($end);

            $finish = $completed
                ? Carbon::parse($end)
                : now();

            $duration = max(0, $start->diffInMinutes($finish));

            if ($completed) {
                $status = $duration <= $target ? 'tercapai' : 'terlampaui';
            } else {
                $status = $duration <= $target ? 'berjalan' : 'terlampaui';
            }

            // Tentukan kelompok berdasarkan level monitoring.
            if ($level === 'dinas') {
                $groupNames = [
                    $ticket->perangkatDaerah?->name ?? 'Dinas Tidak Diketahui',
                ];
            } elseif ($level === 'bidang') {
                $groupNames = [
                    $ticket->bidang?->name ?? 'Bidang Tidak Diketahui',
                ];
            } else {
                $groupNames = $task->assignees
                    ->pluck('name')
                    ->filter()
                    ->unique()
                    ->values()
                    ->all();

                if (empty($groupNames)) {
                    $groupNames = ['Belum Ditugaskan'];
                }
            }

            foreach ($groupNames as $groupName) {
                if (!isset($groups[$groupName])) {
                    $groups[$groupName] = [
                        'name' => $groupName,
                        'total' => 0,
                        'tercapai' => 0,
                        'berjalan' => 0,
                        'terlampaui' => 0,
                        'durations' => [],
                    ];
                }

                $groups[$groupName]['total']++;
                $groups[$groupName][$status]++;

                if ($completed) {
                    $groups[$groupName]['durations'][] = $duration;
                }
            }
        }

        $rows = collect($groups)->map(function ($group) {
            $evaluated = $group['tercapai'] + $group['terlampaui'];

            $average = count($group['durations']) > 0
                ? round(array_sum($group['durations']) / count($group['durations']), 1)
                : 0;

            return [
                'name' => $group['name'],
                'total' => $group['total'],
                'tercapai' => $group['tercapai'],
                'berjalan' => $group['berjalan'],
                'terlampaui' => $group['terlampaui'],
                'kepatuhan' => $evaluated > 0
                    ? round(($group['tercapai'] / $evaluated) * 100, 1)
                    : 0,
                'rata_rata_menit' => $average,
            ];
        })->sortByDesc('total')->values();

        return [
            'type' => $type,
            'level' => $level,
            'total' => $rows->sum('total'),
            'tercapai' => $rows->sum('tercapai'),
            'berjalan' => $rows->sum('berjalan'),
            'terlampaui' => $rows->sum('terlampaui'),
            'kepatuhan' => (
                $rows->sum('tercapai') + $rows->sum('terlampaui')
            ) > 0
                ? round(
                    $rows->sum('tercapai') /
                    ($rows->sum('tercapai') + $rows->sum('terlampaui')) * 100,
                    1
                )
                : 0,
            'labels' => $rows->pluck('name')->all(),
            'tercapai_data' => $rows->pluck('tercapai')->all(),
            'berjalan_data' => $rows->pluck('berjalan')->all(),
            'terlampaui_data' => $rows->pluck('terlampaui')->all(),
            'kepatuhan_data' => $rows->pluck('kepatuhan')->all(),
            'rata_rata_data' => $rows->pluck('rata_rata_menit')->all(),
            'rows' => $rows->all(),
        ];
    }
}
