<?php

namespace App\Http\Controllers\Web\Superadmin;

use App\Http\Controllers\Controller;
use App\Models\Tickets;
use App\Models\TicketStatusHistory;
use App\Models\Bidang;
use Illuminate\Http\Request;
use Illuminate\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class SuperadminForwardController extends Controller
{
    /**
     * Menampilkan request penerusan dari teknisi
     * dan riwayat penerusan tiket.
     */
    public function index(): View
    {
        // Tiket yang sudah diteruskan oleh Bidang atau Super Admin.
        $alreadyForwardedIds = TicketStatusHistory::where(
            'note',
            'like',
            'Diteruskan oleh% ke:%'
        )
            ->pluck('ticket_id')
            ->unique()
            ->toArray();

        // Request teknisi yang belum diproses.
        $pendingTickets = Tickets::whereHas('statusHistories', function ($query) {
                $query->where(
                    'note',
                    'like',
                    '%diteruskan ke Helpdesk Bidang%'
                );
            })
            ->whereNotIn('id', $alreadyForwardedIds)
            ->with([
                'user',
                'statusHistories',
                'service',
                'bidang',
            ])
            ->latest('id')
            ->get();

        // Riwayat penerusan oleh Bidang dan Super Admin.
        $forwardedTickets = TicketStatusHistory::with([
                'tickets',
                'user',
            ])
            ->where('note', 'like', 'Diteruskan oleh% ke:%')
            ->orderByDesc('id')
            ->get()
            ->map(function ($history) {

                preg_match(
                    '/Diteruskan oleh (Bidang|Super Admin) ke:\s*([^.|]+)/',
                    $history->note ?? '',
                    $matches
                );

                return (object) [
                    'ticket_number' => $history->tickets->ticket_number ?? '-',
                    'subject' => $history->tickets->subject ?? '-',
                    'forwarded_by' => $matches[1] ?? '-',
                    'target_division' => isset($matches[2])
                        ? trim($matches[2])
                        : 'Bidang Terkait',
                    'notes' => $history->note ?? '-',
                    'time' => $history->created_at
                        ? $history->created_at->translatedFormat('d M Y, H:i')
                        : '-',
                    'user' => $history->user->name ?? '-',
                ];
            });

        // Daftar bidang untuk pilihan tujuan penerusan.
        $bidangList = Bidang::orderBy('name')->get();

        return view('superadmin.forward', compact(
            'pendingTickets',
            'forwardedTickets',
            'bidangList'
        ));
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'ticket_id' => 'required|exists:tickets,id',
            'target_division' => 'required|string|max:100',
            'technician_note' => 'nullable|string',
            'notes' => 'nullable|string|max:1000',
        ]);

        DB::transaction(function () use ($validated) {

            $ticket = Tickets::whereKey($validated['ticket_id'])
                ->lockForUpdate()
                ->firstOrFail();


            $hasForwardRequest = TicketStatusHistory::where(
                'ticket_id',
                $ticket->id
            )
                ->where(
                    'note',
                    'like',
                    '%diteruskan ke Helpdesk Bidang%'
                )
                ->exists();

            if (!$hasForwardRequest) {
                throw ValidationException::withMessages([
                    'ticket_id' => 'Request penerusan dari teknisi tidak ditemukan.',
                ]);
            }

            $alreadyForwarded = TicketStatusHistory::where(
                'ticket_id',
                $ticket->id
            )
                ->where(
                    'note',
                    'like',
                    'Diteruskan oleh% ke:%'
                )
                ->exists();

            if ($alreadyForwarded) {
                throw ValidationException::withMessages([
                    'ticket_id' => 'Tiket ini sudah diteruskan oleh Bidang atau Super Admin.',
                ]);
            }

            // Catat penerusan oleh Super Admin.
            $finalNote = "Diteruskan oleh Super Admin ke: {$validated['target_division']}. "
                . (!empty($validated['notes'])
                    ? "[Catatan: {$validated['notes']}]"
                    : '');

            TicketStatusHistory::create([
                'ticket_id' => $ticket->id,
                'ticket_status_id' => $ticket->ticket_status_id ?? 1,
                'changed_by' => Auth::id(),
                'note' => $finalNote,
            ]);
        });

        return redirect()
            ->route('superadmin.forward')
            ->with('success', 'Tiket berhasil diteruskan ke bidang tujuan!');
    }
}
