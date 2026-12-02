<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Bidang;
use App\Models\Files;
use App\Models\PerangkatDaerah;
use App\Models\ServiceCategory;
use App\Models\Services;
use App\Models\TicketFile;
use App\Models\TicketMessage;
use App\Models\Tickets;
use App\Models\TicketStatuses;
use App\Models\TicketStatusHistory;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Illuminate\View\View;

class UserController extends Controller
{
    /**
     * Formulir Buat Tiket Pelapor
     */
    public function createTicket(): View
    {
        $categories = ServiceCategory::with([
            'services' => function ($query) {
                $query->orderBy('name', 'asc');
            }
        ])->orderBy('name', 'asc')->get();

        $perangkatList = PerangkatDaerah::orderBy('name', 'asc')->get();

        $dinasList = $perangkatList->pluck('name')->toArray();

        return view('user.index', compact('categories', 'dinasList'));
    }

    /**
     * Simpan Pengajuan Tiket Pelapor
     */
    public function storeTicket(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'dinas'       => 'required|string|max:255',
            'category_id' => 'required|integer|exists:service_categories,id',
            'service_id'  => 'required|integer|exists:services,id',
            'subject'     => 'nullable|string|max:255',
            'description' => 'required|string|max:5000',
            'attachment'  => 'nullable|file|mimes:pdf,jpg,jpeg,png,docx|max:10240',
        ], [
            'dinas.required' => 'Pilih dinas atau instansi.',
            'category_id.required' => 'Pilih kategori layanan.',
            'service_id.required' => 'Pilih sub-layanan.',
            'description.required' => 'Penjelasan permohonan wajib diisi.',
            'attachment.max' => 'Ukuran lampiran maksimal 10 MB.',
        ]);

        $userId = Auth::id();

        // Pastikan sub-layanan memang milik kategori yang dipilih.
        $category = ServiceCategory::where('id', $validated['category_id'])
            ->first();

        if (!$category || !$category->is_active) {
            return back()
                ->withInput()
                ->withErrors([
                    'category_id' => 'Kategori ini sedang dinonaktifkan dan tidak dapat digunakan.'
                ]);
        }

    $service = Services::where('id', $validated['service_id'])
        ->where('category_id', $category->id)
        ->first();

    if (!$service) {
        return back()
            ->withInput()
            ->withErrors([
                'service_id' => 'Sub-layanan tidak sesuai dengan kategori yang dipilih.'
            ]);
    }

    // Pastikan layanan masih aktif.
    if (!$service->is_active) {
        return back()
            ->withInput()
            ->withErrors([
                'service_id' => 'Sub-layanan ini sedang dinonaktifkan dan tidak dapat digunakan.'
            ]);
    }

        // Pastikan dinas tersedia di master perangkat daerah.
        $opd = PerangkatDaerah::where('name', $validated['dinas'])->first();

        if (!$opd) {
            return back()
                ->withInput()
                ->withErrors([
                    'dinas' => 'Dinas yang dipilih tidak ditemukan.'
                ]);
        }

        // Ambil bidang berdasarkan sub-layanan.
        $bidangId = $service->bidang_id;

        if (!$bidangId) {
            $bidangId = Bidang::where(function ($query) {
                $query->where('name', 'like', '%aplikasi%')
                    ->orWhere('name', 'like', '%aptika%')
                    ->orWhere('name', 'like', '%jaringan%')
                    ->orWhere('name', 'like', '%tik%');
            })->value('id') ?? Bidang::first()?->id;
        }

        if (!$bidangId) {
            return back()
                ->withInput()
                ->withErrors([
                    'service_id' => 'Bidang penanganan belum dikonfigurasi.'
                ]);
        }

        // Nomor tiket.
        $today = now()->format('Ymd');

        $countToday = Tickets::whereDate('created_at', today())->count() + 1;

        $ticketNumber = 'TCK-' . $today . '-' .
            str_pad($countToday, 3, '0', STR_PAD_LEFT);

        $subject = trim($validated['subject'] ?? '') !== ''
            ? $validated['subject']
            : Str::limit(strip_tags($validated['description']), 60);

        $fullDescription = '[Instansi: ' . $validated['dinas'] . "]\n"
            . $validated['description'];

        // Ambil status Baru.
        $statusId = TicketStatuses::where('code', 'baru')
            ->orWhere('name', 'like', '%baru%')
            ->value('id');

        if (!$statusId) {
            return back()
                ->withInput()
                ->withErrors([
                    'description' => 'Status tiket Baru belum tersedia.'
                ]);
        }

        try {
            (new Tickets)->getConnection()->transaction(function () use (
                $request,
                $userId,
                $ticketNumber,
                $subject,
                $fullDescription,
                $opd,
                $service,
                $bidangId,
                $statusId
            ) {
                $ticket = Tickets::create([
                    'ticket_number'       => $ticketNumber,
                    'public_token'        => Str::random(32),
                    'user_id'             => $userId,
                    'service_id'          => $service->id,
                    'ticket_status_id'    => $statusId,
                    'subject'             => $subject,
                    'description'         => $fullDescription,
                    'perangkat_daerah_id' => $opd->id,
                    'bidang_id'           => $bidangId,
                ]);

                // Simpan lampiran.
                if ($request->hasFile('attachment')) {
                    $file = $request->file('attachment');

                    $path = $file->store('tickets/attachments', 'public');

                    $fileRecord = Files::create([
                        'disk'            => 'public',
                        'path'            => $path,
                        'original_name'   => $file->getClientOriginalName(),
                        'mime_type'       => $file->getClientMimeType(),
                        'size_bytes'      => $file->getSize(),
                        'checksum_sha256' => hash_file('sha256', $file->getRealPath()),
                        'uploaded_by'     => $userId,
                    ]);

                    if (method_exists($ticket, 'ticketFiles')) {
                        $ticket->ticketFiles()->attach($fileRecord->id);
                    } else {
                        TicketFile::create([
                            'ticket_id' => $ticket->id,
                            'file_id'   => $fileRecord->id,
                        ]);
                    }
                }

                // Simpan histori status awal.
                $history = new TicketStatusHistory();

                $history->ticket_id = $ticket->id;
                $history->ticket_status_id = $statusId;
                $history->note = "Permohonan tiket baru diajukan dari {$opd->name}.";

                $historyColumns = $history->getConnection()
                    ->getSchemaBuilder()
                    ->getColumnListing($history->getTable());

                if (in_array('user_id', $historyColumns)) {
                    $history->user_id = $userId;
                } elseif (in_array('changed_by', $historyColumns)) {
                    $history->changed_by = $userId;
                }

                if (!in_array('created_at', $historyColumns)) {
                    $history->timestamps = false;
                }

                $history->save();
            });

        } catch (\Throwable $e) {
            report($e);

            return back()
                ->withInput()
                ->withErrors([
                    'description' => 'Permohonan gagal disimpan. Silakan coba kembali.'
                ]);
        }

        return redirect()
            ->route('user.tiket')
            ->with('success', "Permohonan berhasil dikirim dengan nomor {$ticketNumber}. Menunggu proses verifikasi dan disposisi oleh Helpdesk.");
    }

    /**
     * Halaman Riwayat Tiket Saya
     */
    public function myTickets(Request $request): View
    {
        $userId = Auth::id();

        $query = Tickets::with([
                'status', 
                'service',
                'tasks.assignees',
                'perangkatDaerah',
                'bidang'
            ])
            ->where('user_id', $userId);

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('ticket_number', 'like', "%{$search}%")
                  ->orWhere('subject', 'like', "%{$search}%");
            });
        }

        if ($request->filled('status_id')) {
            $query->where('ticket_status_id', $request->status_id);
        }

        $tickets = $query->latest('created_at')->get()->map(function ($ticket) {
            $ticket->technicians = $ticket->tasks
                ->flatMap(fn($task) => $task->assignees->pluck('name'))
                ->unique()
                ->values()
                ->toArray();

            return $ticket;
        });

        $allUserTickets = Tickets::where('user_id', $userId)->get(['id', 'ticket_status_id']);
        $totalCount    = $allUserTickets->count();
        $activeCount   = $allUserTickets->whereIn('ticket_status_id', [1, 2, 3])->count();
        $solvedCount   = $allUserTickets->where('ticket_status_id', 4)->count();
        $rejectedCount = $allUserTickets->where('ticket_status_id', 5)->count();

        $statuses = TicketStatuses::orderBy('sort_order', 'asc')->get();

        return view('user.tiket', compact(
            'tickets',
            'totalCount',
            'activeCount',
            'solvedCount',
            'rejectedCount',
            'statuses'
        ));
    }

    /**
     * Chat Diskusi Tiket
     */
    public function chat(Request $request): View
    {
        $userId = Auth::id();

        $tickets = Tickets::with(['status', 'service', 'tasks.assignees'])
            ->where('user_id', $userId)
            ->latest('updated_at')
            ->get()
            ->map(function ($ticket) use ($userId) {
                $ticket->assigned_technicians = $ticket->tasks
                    ->flatMap(fn($task) => $task->assignees)
                    ->unique('id')
                    ->values();

                $ticket->latest_message = TicketMessage::where('ticket_id', $ticket->id)
                    ->latest('created_at')
                    ->first();

                $ticket->unread_count = TicketMessage::where('ticket_id', $ticket->id)
                    ->where('user_id', '!=', $userId)
                    ->whereNull('read_at')
                    ->count();

                return $ticket;
            });

        $activeTicketId = $request->query('ticket_id') ?? ($tickets->first()?->id ?? null);
        $activeTicket = $tickets->firstWhere('id', (int) $activeTicketId);

        $messages = collect();
        if ($activeTicket) {
            TicketMessage::where('ticket_id', $activeTicket->id)
                ->where('user_id', '!=', $userId)
                ->whereNull('read_at')
                ->update(['read_at' => now()]);

            $messages = TicketMessage::join('users', 'users.id', '=', 'ticket_messages.user_id')
                ->where('ticket_messages.ticket_id', $activeTicket->id)
                ->select(
                    'ticket_messages.id',
                    'ticket_messages.user_id',
                    'ticket_messages.body',
                    'ticket_messages.created_at',
                    'users.name as sender_name'
                )
                ->orderBy('ticket_messages.created_at', 'asc')
                ->get();
        }

        return view('user.chat', compact('tickets', 'activeTicket', 'messages'));
    }
}