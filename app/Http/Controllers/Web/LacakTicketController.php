<?php

namespace App\Http\Controllers\Web;
use App\Http\Controllers\Controller;
use App\Models\Tickets;
use Illuminate\Http\Request;

class LacakTicketController extends Controller
{
    public function track(Request $request)
    {
        $request->validate([
            'ticket_number' => 'required|string|max:50',
        ], [
            'ticket_number.required' => 'Silakan masukkan nomor tiket terlebih dahulu.',
        ]);

        $ticketNumber = trim($request->input('ticket_number'));

        $ticket = Tickets::with([
                'status',
                'service',
                'statusHistories.status', 
            ])
            ->where('ticket_number', $ticketNumber)
            ->first();

        if (!$ticket) {
            return back()
                ->withInput()
                ->with('error', "Tiket dengan nomor {$ticketNumber} tidak ditemukan. Periksa kembali nomor tiket Anda.");
        }

        return view('beranda.lacak-tiket', compact('ticket'));
    }
    public function trackByToken(string $token)
    {
        $ticket = Tickets::with(['status', 'service', 'statusHistories.status'])
            ->where('public_token', $token)
            ->firstOrFail();

        return view('beranda.lacak-tiket', compact('ticket'));
    }
}
