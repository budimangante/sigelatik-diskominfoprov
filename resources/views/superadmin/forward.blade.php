
@extends('components.b-master')

@section('title', 'Forward Tiket')
@section('subtitle', 'Kelola permintaan penerusan tiket ke bidang terkait')

@section('content')
<div class="min-h-screen bg-[#f3f6f8] px-4 py-6 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-[1800px]">

        {{-- HEADER --}}
        <div class="mb-6">
            <div class="mb-2 inline-flex items-center gap-2 rounded-full border border-[#dce6ec] bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#397b9d] shadow-sm">
                <span class="h-2 w-2 rounded-full bg-[#397b9d]"></span>
                SUPER ADMIN
                <span class="text-slate-300">•</span>
                TICKETING MANAGEMENT
            </div>

            <h1 class="text-2xl font-bold tracking-wide text-[#1d405c]">
                Forward Tiket
            </h1>

            <p class="mt-1 text-sm text-[#71808c]">
                Kelola permintaan penerusan tiket dari teknisi ke bidang tujuan.
            </p>
        </div>

        {{-- ALERT SUCCESS --}}
        @if(session('success'))
            <div class="mb-5 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
                <i class="fas fa-check-circle"></i>
                {{ session('success') }}
            </div>
        @endif

        {{-- ALERT ERROR --}}
        @if($errors->any())
            <div class="mb-5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
                @foreach($errors->all() as $error)
                    <div class="mb-1 flex items-center gap-2">
                        <i class="fas fa-exclamation-circle"></i>
                        {{ $error }}
                    </div>
                @endforeach
            </div>
        @endif

        {{-- REQUEST MASUK --}}
        <div class="mb-7 overflow-hidden rounded-2xl border border-[#dce4e9] bg-white shadow-sm">

            <div class="flex flex-col gap-3 border-b border-[#edf1f4] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div class="flex items-center gap-3">
                    <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#397b9d]">
                        <i class="fas fa-inbox"></i>
                    </div>

                    <div>
                        <h2 class="text-sm font-bold text-[#293b49]">
                            Request Forward Masuk
                        </h2>
                        <p class="text-[11px] text-[#8a98a3]">
                            Permintaan penerusan tiket dari teknisi yang belum diproses.
                        </p>
                    </div>
                </div>

                <span class="inline-flex w-fit items-center rounded-full bg-blue-50 px-3 py-1.5 text-[10px] font-bold text-blue-700">
                    {{ $pendingTickets->count() }} Request Menunggu
                </span>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full min-w-[950px] text-left">
                    <thead class="border-b border-[#e7edf1] bg-[#f8fafb] text-[10px] font-bold uppercase tracking-wider text-[#7c8d99]">
                        <tr>
                            <th class="px-5 py-4">TIKET</th>
                            <th class="px-5 py-4">PELAPOR</th>
                            <th class="px-5 py-4">LAYANAN</th>
                            <th class="px-5 py-4">BIDANG ASAL</th>
                            <th class="px-5 py-4 text-center">AKSI</th>
                        </tr>
                    </thead>

                    <tbody class="divide-y divide-[#edf1f4] text-xs">
                        @forelse($pendingTickets as $ticket)
                            <tr class="transition hover:bg-[#f8fbfd]">
                                <td class="px-5 py-4">
                                    <div class="font-mono text-[10px] font-bold text-[#397b9d]">
                                        {{ $ticket->ticket_number }}
                                    </div>
                                    <div class="mt-1 max-w-xs font-semibold text-[#344b5b]">
                                        {{ $ticket->subject }}
                                    </div>
                                    <div class="mt-1 text-[10px] text-slate-400">
                                        {{ $ticket->created_at?->translatedFormat('d M Y, H:i') ?? '-' }}
                                    </div>
                                </td>

                                <td class="px-5 py-4">
                                    <div class="font-semibold text-[#344b5b]">
                                        {{ $ticket->user?->name ?? 'Pelapor tidak diketahui' }}
                                    </div>
                                </td>

                                <td class="px-5 py-4">
                                    <div class="font-medium text-[#526879]">
                                        {{ $ticket->service?->name ?? '-' }}
                                    </div>
                                </td>

                                <td class="px-5 py-4">
                                    <div class="font-medium text-[#526879]">
                                        {{ $ticket->bidang?->name ?? '-' }}
                                    </div>
                                </td>

                                <td class="px-5 py-4 text-center">
                                    <button
                                        type="button"
                                        onclick="bukaModalForward(
                                            {{ $ticket->id }},
                                            @js($ticket->ticket_number),
                                            @js($ticket->subject)
                                        )"
                                        class="inline-flex items-center gap-2 rounded-lg bg-[#2f789e] px-4 py-2.5 text-[10px] font-bold text-white transition hover:bg-[#256887]">
                                        <i class="fas fa-share"></i>
                                        Teruskan
                                    </button>
                                </td>
                            </tr>
                        @empty
                            <tr>
                                <td colspan="5" class="px-5 py-14 text-center">
                                    <div class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                                        <i class="fas fa-inbox text-lg"></i>
                                    </div>
                                    <p class="text-xs font-semibold text-slate-500">
                                        Tidak ada request forward masuk.
                                    </p>
                                    <p class="mt-1 text-[10px] text-slate-400">
                                        Request dari teknisi akan muncul di sini.
                                    </p>
                                </td>
                            </tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </div>

        {{-- RIWAYAT FORWARD --}}
        <div class="overflow-hidden rounded-2xl border border-[#dce4e9] bg-white shadow-sm">

            <div class="flex items-center gap-3 border-b border-[#edf1f4] px-5 py-4">
                <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <i class="fas fa-history"></i>
                </div>

                <div>
                    <h2 class="text-sm font-bold text-[#293b49]">
                        Riwayat Forward Tiket
                    </h2>
                    <p class="text-[11px] text-[#8a98a3]">
                        Catatan penerusan tiket oleh Bidang dan Super Admin.
                    </p>
                </div>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full min-w-[950px] text-left">
                    <thead class="border-b border-[#e7edf1] bg-[#f8fafb] text-[10px] font-bold uppercase tracking-wider text-[#7c8d99]">
                        <tr>
                            <th class="px-5 py-4">TIKET</th>
                            <th class="px-5 py-4">DIPROSES OLEH</th>
                            <th class="px-5 py-4">BIDANG TUJUAN</th>
                            <th class="px-5 py-4">CATATAN</th>
                            <th class="px-5 py-4">WAKTU</th>
                        </tr>
                    </thead>

                    <tbody class="divide-y divide-[#edf1f4] text-xs">
                        @forelse($forwardedTickets as $history)
                            <tr class="transition hover:bg-[#f8fbfd]">
                                <td class="px-5 py-4">
                                    <div class="font-mono text-[10px] font-bold text-[#397b9d]">
                                        {{ $history->ticket_number }}
                                    </div>
                                    <div class="mt-1 max-w-xs font-semibold text-[#344b5b]">
                                        {{ $history->subject }}
                                    </div>
                                </td>

                                <td class="px-5 py-4">
                                    @if($history->forwarded_by === 'Bidang')
                                        <span class="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[9px] font-bold text-emerald-700">
                                            <i class="fas fa-sitemap mr-1.5"></i>
                                            Bidang
                                        </span>
                                    @else
                                        <span class="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[9px] font-bold text-blue-700">
                                            <i class="fas fa-user-shield mr-1.5"></i>
                                            Super Admin
                                        </span>
                                    @endif

                                    <div class="mt-1 text-[10px] text-slate-400">
                                        {{ $history->user }}
                                    </div>
                                </td>

                                <td class="px-5 py-4">
                                    <span class="font-semibold text-[#344b5b]">
                                        {{ $history->target_division }}
                                    </span>
                                </td>

                                <td class="px-5 py-4">
                                    <span class="block max-w-xs whitespace-normal text-[11px] leading-relaxed text-[#71808c]">
                                        {{ $history->notes }}
                                    </span>
                                </td>

                                <td class="px-5 py-4 text-[10px] text-slate-500">
                                    {{ $history->time }}
                                </td>
                            </tr>
                        @empty
                            <tr>
                                <td colspan="5" class="px-5 py-14 text-center">
                                    <div class="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                                        <i class="fas fa-history text-lg"></i>
                                    </div>
                                    <p class="text-xs font-semibold text-slate-500">
                                        Belum ada riwayat penerusan tiket.
                                    </p>
                                </td>
                            </tr>
                        @endforelse
                    </tbody>
                </table>
            </div>
        </div>

    </div>
</div>


{{-- MODAL FORWARD TIKET --}}
<div id="modalForwardTiket"
     class="fixed inset-0 z-50 hidden items-center justify-center bg-[#152b3d]/50 p-4 backdrop-blur-sm">

    <div class="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">

        <div class="flex items-center justify-between bg-[#1d405c] px-6 py-5 text-white">
            <div>
                <h3 class="text-sm font-bold">
                    <i class="fas fa-share mr-2 text-blue-200"></i>
                    Teruskan Tiket
                </h3>
                <p class="mt-1 text-[11px] text-blue-100">
                    Tentukan bidang yang akan menangani tiket.
                </p>
            </div>

            <button type="button"
                    onclick="tutupModalForward()"
                    class="text-white/70 hover:text-white">
                <i class="fas fa-times"></i>
            </button>
        </div>

        <form action="{{ route('superadmin.forward.store') }}"
              method="POST"
              class="space-y-4 p-6">

            @csrf

            <input type="hidden" name="ticket_id" id="forwardTicketId">

            <div class="rounded-xl border border-blue-100 bg-blue-50 p-3">
                <p class="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                    Tiket yang dipilih
                </p>
                <p id="forwardTicketNumber"
                   class="mt-1 font-mono text-xs font-bold text-[#1d405c]">
                </p>
                <p id="forwardTicketSubject"
                   class="mt-1 text-xs text-slate-600">
                </p>
            </div>

            <div>
                <label class="mb-1.5 block text-xs font-bold text-slate-700">
                    Bidang Tujuan
                    <span class="text-rose-500">*</span>
                </label>

                <select name="target_division"
                        required
                        class="w-full rounded-xl border border-[#dce4e9] bg-white px-3.5 py-3 text-xs text-[#344b5b] focus:border-[#397b9d] focus:outline-none focus:ring-2 focus:ring-[#397b9d]/15">

                    <option value="">Pilih Bidang Tujuan...</option>

                    @foreach($bidangList as $bidang)
                        <option value="{{ $bidang->name }}">
                            {{ $bidang->name }}
                        </option>
                    @endforeach
                </select>
            </div>

            <div>
                <label class="mb-1.5 block text-xs font-bold text-slate-700">
                    Catatan Penerusan
                </label>

                <textarea name="notes"
                          rows="3"
                          maxlength="1000"
                          placeholder="Tuliskan alasan atau instruksi penerusan tiket..."
                          class="w-full rounded-xl border border-[#dce4e9] bg-white p-3.5 text-xs text-[#344b5b] focus:border-[#397b9d] focus:outline-none focus:ring-2 focus:ring-[#397b9d]/15"></textarea>
            </div>

            <div class="flex items-center justify-end gap-2 border-t border-slate-100 pt-4">
                <button type="button"
                        onclick="tutupModalForward()"
                        class="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50">
                    Batal
                </button>

                <button type="submit"
                        class="rounded-xl bg-[#2f789e] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#256887]">
                    <i class="fas fa-paper-plane mr-1.5"></i>
                    Teruskan Tiket
                </button>
            </div>
        </form>
    </div>
</div>


<script>
    function bukaModalForward(id, ticketNumber, subject) {
        document.getElementById('forwardTicketId').value = id;
        document.getElementById('forwardTicketNumber').textContent = ticketNumber;
        document.getElementById('forwardTicketSubject').textContent = subject;

        const modal = document.getElementById('modalForwardTiket');

        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }

    function tutupModalForward() {
        const modal = document.getElementById('modalForwardTiket');

        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
</script>
@endsection
