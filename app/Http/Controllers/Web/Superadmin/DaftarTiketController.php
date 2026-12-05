<?php

namespace App\Http\Controllers\Web\Superadmin;

use App\Http\Controllers\Controller;
use App\Models\Bidang;
use App\Models\PerangkatDaerah;
use App\Models\ServiceCategory;
use App\Models\Services;
use App\Models\TicketStatuses;
use App\Models\Tickets;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\View\View;
use Illuminate\Validation\ValidationException;

class DaftarTiketController extends Controller
{
    public function index(Request $request): View
    {
        $search = $request->query('search');
        $statusId = $request->query('status_id');
        $opdId = $request->query('perangkat_daerah_id');

        $statusList = TicketStatuses::orderBy('id')->get();

        $perangkatDaerahList = PerangkatDaerah::orderBy('name')->get();

        $bidangList = Bidang::orderBy('name')->get();

        $serviceCategories = ServiceCategory::with([
            'services' => function ($query) {
                $query->where('is_active', true)
                    ->orderBy('name');
            },
        ])
            ->where('is_active', true)
            ->whereHas('services', function ($query) {
                $query->where('is_active', true);
            })
            ->orderBy('name')
            ->get();

        $teknisiList = User::whereHas('roles', function ($query) {
            $query->where('name', 'like', '%teknisi%');
        })->orderBy('name')->get();

        $tickets = Tickets::with([
            'user',
            'perangkatDaerah',
            'bidang',
            'status',
            'service',
            'tasks.assignees',
        ])
            ->when($search, function ($query, $search) {
                $query->where(function ($sub) use ($search) {
                    $sub->where('ticket_number', 'like', "%{$search}%")
                        ->orWhere('subject', 'like', "%{$search}%")
                        ->orWhereHas('user', function ($userQuery) use ($search) {
                            $userQuery->where('name', 'like', "%{$search}%");
                        });
                });
            })
            ->when($statusId, fn ($query, $id) =>
                $query->where('ticket_status_id', $id)
            )
            ->when($opdId, fn ($query, $id) =>
                $query->where('perangkat_daerah_id', $id)
            )
            ->latest('id')
            ->paginate(10)
            ->withQueryString();

        foreach ($tickets as $ticket) {
            $ticket->assigned_technician =
                $ticket->tasks->first()?->assignees->first();
        }

        return view('superadmin.daftar-ticket', compact(
            'tickets',
            'statusList',
            'perangkatDaerahList',
            'bidangList',
            'serviceCategories',
            'teknisiList',
            'search',
            'statusId',
            'opdId'
        ));
    }


    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'service_category_id' => 'required|exists:service_categories,id',
            'service_id' => 'required|exists:services,id',
            'technician_id' => 'nullable|exists:users,id',
            'user_id' => 'nullable|exists:users,id',
        ], [
            'title.required' => 'Judul tiket wajib diisi.',
            'description.required' => 'Deskripsi masalah wajib diisi.',
            'service_category_id.required' => 'Pilih kategori layanan.',
            'service_id.required' => 'Pilih layanan.',
        ]);

        $service = Services::with('category')
            ->where('id', $validated['service_id'])
            ->where('category_id', $validated['service_category_id'])
            ->where('is_active', true)
            ->first();

        if (
            !$service ||
            !$service->category ||
            !$service->category->is_active
        ) {
            throw ValidationException::withMessages([
                'service_id' => 'Layanan tidak valid atau sedang tidak aktif. Silakan pilih layanan lain.',
            ]);
        }

        $opdId = $service->category->perangkat_daerah_id;

        $bidangId = $service->bidang_id;

        if (!$opdId || !$bidangId) {
            throw ValidationException::withMessages([
                'service_id' => 'Data OPD atau bidang pada layanan belum lengkap.',
            ]);
        }

        if (
            !PerangkatDaerah::whereKey($opdId)->exists() ||
            !Bidang::whereKey($bidangId)->exists()
        ) {
            throw ValidationException::withMessages([
                'service_id' => 'Data OPD atau bidang layanan tidak ditemukan.',
            ]);
        }

        $newStatusId = 3;

        if (!TicketStatuses::whereKey($newStatusId)->exists()) {
            throw ValidationException::withMessages([
                'service_id' => 'Status tiket Baru tidak ditemukan.',
            ]);
        }

        $ticketCode = 'TCK-' . now()->format('Ymd') . '-' .
            strtoupper(Str::random(4));

        DB::transaction(function () use (
            $validated,
            $service,
            $opdId,
            $bidangId,
            $newStatusId,
            $ticketCode
        ) {
            $ticket = Tickets::create([
                'ticket_number' => $ticketCode,
                'public_token' => Str::random(32),
                'user_id' => $validated['user_id'] ?? auth()->id(),
                'service_id' => $service->id,
                'ticket_status_id' => $newStatusId,
                'subject' => $validated['title'],
                'description' => $validated['description'],
                'perangkat_daerah_id' => $opdId,
                'bidang_id' => $bidangId,
            ]);

            $task = $ticket->tasks()->create([
                'service_id' => $service->id,
                'ticket_status_id' => $newStatusId,
                'created_by' => auth()->id(),
            ]);

            // Penugasan teknisi bersifat opsional.
            if (!empty($validated['technician_id'])) {
                $task->assignees()->attach(
                    $validated['technician_id']
                );
            }
        });

        return redirect()
            ->route('daftar.ticket')
            ->with('success', "Tiket baru [{$ticketCode}] berhasil diterbitkan.");
    }

    public function update(
        Request $request,
        Tickets $ticket
    ): RedirectResponse {
        $validated = $request->validate([
            'ticket_status_id' => 'required|exists:ticket_statuses,id',
            'bidang_id' => 'required|exists:bidang,id',
            'perangkat_daerah_id' => 'required|exists:perangkat_daerah,id',
            'technician_id' => 'nullable|exists:users,id',
        ], [
            'ticket_status_id.required' => 'Pilih status tiket.',
            'bidang_id.required' => 'Pilih bidang penanganan.',
            'perangkat_daerah_id.required' => 'Pilih OPD terkait.',
        ]);

        if (!$ticket->service_id ||
            !Services::whereKey($ticket->service_id)->exists()) {
            return back()->withErrors([
                'service_id' => 'Tiket ini belum memiliki layanan yang valid.',
            ]);
        }

        DB::transaction(function () use ($validated, $ticket) {
            $ticket->update([
                'ticket_status_id' => $validated['ticket_status_id'],
                'bidang_id' => $validated['bidang_id'],
                'perangkat_daerah_id' => $validated['perangkat_daerah_id'],
            ]);

            $task = $ticket->tasks()->first();

            if (!$task) {
                $task = $ticket->tasks()->create([
                    'service_id' => $ticket->service_id,
                    'ticket_status_id' => $validated['ticket_status_id'],
                    'created_by' => auth()->id(),
                ]);
            } else {
                $task->update([
                    'ticket_status_id' => $validated['ticket_status_id'],
                ]);
            }

            if (!empty($validated['technician_id'])) {
                $task->assignees()->sync([
                    $validated['technician_id'],
                ]);
            } else {
                $task->assignees()->detach();
            }
        });

        return redirect()
            ->route('daftar.ticket')
            ->with('success', "Informasi tiket [{$ticket->ticket_number}] berhasil diperbarui.");
    }

    public function destroy(Tickets $ticket): RedirectResponse
    {
        $code = $ticket->ticket_number;

        DB::transaction(function () use ($ticket) {
            foreach ($ticket->tasks as $task) {
                $task->assignees()->detach();
                $task->delete();
            }

            $ticket->delete();
        });

        return redirect()
            ->route('daftar.ticket')
            ->with('success', "Tiket [{$code}] berhasil dihapus dari sistem.");
    }
}
