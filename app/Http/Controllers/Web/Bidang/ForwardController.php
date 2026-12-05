<?php

namespace App\Http\Controllers\Web\Bidang;

use App\Http\Controllers\Controller;
use App\Models\Tickets;
use App\Models\TicketStatusHistory;
use Illuminate\Http\Request;
use Illuminate\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class ForwardController extends Controller
{
    /**
     * Menampilkan request penerusan tiket dan riwayat penerusan.
     */
    public function index(): View
    {
        // Ambil tiket yang sudah diteruskan oleh Bidang atau Super Admin.
        $alreadyForwardedIds = TicketStatusHistory::where(
            'note',
            'like',
            'Diteruskan oleh% ke:%'
        )
            ->pluck('ticket_id')
            ->unique()
            ->toArray();

        // Request penerusan dari teknisi yang belum diproses.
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

        // Riwayat penerusan oleh Bidang maupun Super Admin.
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

        return view('bidang.forward', compact(
            'pendingTickets',
            'forwardedTickets'
        ));
    }

    /**
     * Memproses penerusan tiket oleh Bidang.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'ticket_id' => 'required|exists:tickets,id',
            'target_division' => 'required|string|max:100',
            'technician_note' => 'nullable|string',
            'notes' => 'nullable|string|max:1000',
        ]);

        DB::transaction(function () use ($validated) {

            // Kunci tiket selama proses penerusan berlangsung.
            $ticket = Tickets::whereKey($validated['ticket_id'])
                ->lockForUpdate()
                ->firstOrFail();

            // Pastikan request penerusan dari teknisi tersedia.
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

            // Periksa apakah tiket sudah diteruskan oleh salah satu pihak.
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

            // Buat catatan penerusan.
            $finalNote = "Diteruskan oleh Bidang ke: {$validated['target_division']}. "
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
            ->route('bidang.forward')
            ->with('success', 'Tiket berhasil diteruskan ke bidang tujuan!');
    }

    /**
     * Menampilkan riwayat tiket.
     */
    public function history(Request $request): View
    {
        $user = Auth::user();
        $bidangId = $user->bidang_id ?? null;

        $query = Tickets::with([
                'status',
                'service',
                'statusHistories',
            ])
            ->when($bidangId, function ($q) use ($bidangId) {
                $q->whereHas('service', function ($s) use ($bidangId) {
                    $s->where('bidang_id', $bidangId);
                });
            })
            ->where(function ($q) {
                $q->whereIn('ticket_status_id', [4, 5])
                    ->orWhereHas('statusHistories', function ($sub) {
                        $sub->where('note', 'like', '%Diteruskan%');
                    });
            });

        // Pencarian tiket.
        if ($request->filled('search')) {
            $search = $request->search;

            $query->where(function ($q) use ($search) {
                $q->where('ticket_number', 'like', "%{$search}%")
                    ->orWhere('subject', 'like', "%{$search}%");
            });
        }

        $historyTickets = $query
            ->latest('updated_at')
            ->get()
            ->map(function ($ticket) {

                $statusId = $ticket->ticket_status_id;

                $latestHistory = $ticket->statusHistories
                    ->sortBy('created_at')
                    ->last();

                $latestNote = $latestHistory?->note ?? '';

                if (str_contains($latestNote, 'Diteruskan')) {

                    preg_match(
                        '/Diteruskan oleh (Bidang|Super Admin) ke:\s*([^.|]+)/',
                        $latestNote,
                        $matches
                    );

                    $target = isset($matches[2])
                        ? trim($matches[2])
                        : 'bidang lain';

                    $event = 'Diteruskan ke ' . $target;

                } elseif ($statusId == 4) {

                    $event = 'Selesai (Solved)';

                } elseif ($statusId == 5) {

                    $event = 'Dibatalkan';

                } else {

                    $event = $ticket->status->name ?? 'Selesai';
                }

                $time = $ticket->solved_at
                    ?? $ticket->cancelled_at
                    ?? $ticket->updated_at;

                return (object) [
                    'id' => $ticket->id,
                    'ticket_number' => $ticket->ticket_number,
                    'subject' => $ticket->subject,
                    'event' => $event,
                    'time' => $time
                        ? \Carbon\Carbon::parse($time)->translatedFormat('d M Y, H:i')
                        : '-',
                ];
            });

        // Filter berdasarkan jenis kejadian.
        if ($request->filled('event')) {
            $historyTickets = $historyTickets->filter(function ($item) use ($request) {

                if ($request->event === 'solved') {
                    return str_contains($item->event, 'Solved');
                }

                if ($request->event === 'cancelled') {
                    return str_contains($item->event, 'Dibatalkan');
                }

                if ($request->event === 'forwarded') {
                    return str_contains($item->event, 'Diteruskan');
                }

                return true;
            });
        }

        return view('bidang.history-ticket', compact('historyTickets'));
    }
}
