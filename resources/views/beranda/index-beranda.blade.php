<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Beranda - SIGELATIK</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <style>
        body { font-family: 'Inter', sans-serif; }
        h1, h2, h3, h4, .font-heading { font-family: 'Plus Jakarta Sans', sans-serif; }
        .dot-pattern {
            background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
            background-size: 26px 26px;
        }
    </style>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="bg-slate-50 text-slate-700 antialiased overflow-x-hidden selection:bg-blue-600 selection:text-white">

    <!-- ========================================== -->
    <!-- 1. NAVBAR -->
    <!-- ========================================== -->
    <header class="bg-white/95 backdrop-blur-md border-b border-slate-200/80 fixed w-full top-0 z-50">
        <div class="w-full max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12 py-4 flex justify-between items-center">
            <!-- Logo -->
            <a href="{{ url('/') }}" class="flex items-center gap-3.5 group shrink-0">
                <img src="{{ asset('img/logofavicon.png') }}" alt="Logo SIGELATIK" class="w-10 h-10 object-contain">
                <div class="border-l border-slate-200 pl-3.5">
                    <span class="block text-base font-extrabold tracking-tight text-slate-900 leading-none font-heading">SIGELATIK</span>
                    <span class="block text-[11px] font-medium text-slate-500 mt-1 leading-tight">Layanan Gangguan TIK</span>
                </div>
            </a>

            <!-- Desktop Menu -->
            <nav class="hidden md:flex items-center gap-2 text-sm lg:text-base font-medium text-slate-600">
                <a href="{{ url('/') }}" class="px-4 py-2 rounded-lg bg-slate-100 text-slate-900 font-semibold">Beranda</a>
                <a href="{{ url('/tentang') }}" class="px-4 py-2 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors">Tentang</a>
                <a href="{{ url('/statistik') }}" class="px-4 py-2 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors">Statistik</a>
                <a href="{{ url('/layanan') }}" class="px-4 py-2 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors">Layanan</a>
            </nav>

            <!-- Action Button & Mobile Toggle -->
            <div class="flex items-center gap-3">
                @auth
                    <a href="{{ route('dashboard') }}" class="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors">
                        <i class="fas fa-th-large text-xs"></i> Dashboard
                    </a>
                @else
                    <a href="{{ route('login') }}" class="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 hover:border-slate-400 transition-colors">
                        <i class="far fa-user text-xs"></i> Masuk
                    </a>
                @endauth

                <button id="mobileMenuBtn" type="button" aria-label="Buka menu" class="md:hidden w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100">
                    <i class="fas fa-bars"></i>
                </button>
            </div>
        </div>

        <!-- Mobile Drawer -->
        <div id="mobileMenu" class="hidden md:hidden bg-white border-t border-slate-200 px-5 py-4 space-y-2 shadow-lg">
            <a href="{{ url('/') }}" class="block px-3.5 py-2.5 rounded-lg bg-slate-100 text-slate-900 text-sm font-semibold">Beranda</a>
            <a href="{{ url('/tentang') }}" class="block px-3.5 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 text-sm font-medium">Tentang</a>
            <a href="{{ url('/statistik') }}" class="block px-3.5 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 text-sm font-medium">Statistik</a>
            <a href="{{ url('/layanan') }}" class="block px-3.5 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 text-sm font-medium">Layanan</a>
            <div class="pt-3 border-t border-slate-100">
                @auth
                    <a href="{{ route('dashboard') }}" class="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold">
                        <i class="fas fa-th-large text-xs"></i> Dashboard
                    </a>
                @else
                    <a href="{{ route('login') }}" class="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold">
                        <i class="far fa-user text-xs"></i> Masuk ke Sistem
                    </a>
                @endauth
            </div>
        </div>
    </header>

    <!-- ========================================== -->
    <!-- 2. HERO SECTION & LACAK TIKET -->
    <!-- ========================================== -->
    <section id="beranda" class="relative pt-28 pb-16 lg:pt-36 lg:pb-24 bg-white border-b border-slate-200">
        <div class="absolute inset-0 dot-pattern opacity-40 pointer-events-none"></div>

        <div class="w-full max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-center">

                <!-- Kiri: Headline & CTA -->
                <div class="lg:col-span-6 space-y-6 lg:space-y-7">
                    <div class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs sm:text-sm font-semibold">
                        <span class="relative flex h-2.5 w-2.5">
                            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                        </span>
                        Pusat Layanan Gangguan TIK • Pemprov Kaltim
                    </div>

                    <h1 class="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                        Penanganan Gangguan TIK, <span class="text-blue-600">Terukur &amp; Cepat.</span>
                    </h1>

                    <p class="text-slate-600 text-base sm:text-lg xl:text-xl leading-relaxed max-w-2xl">
                        SIGELATIK mencatat, menugaskan, dan memantau tiket laporan gangguan layanan TIK perangkat daerah secara transparan dalam satu pintu.
                    </p>

                    <div class="flex flex-col sm:flex-row gap-3.5 pt-1">
                        <a href="{{ route('login') }}" class="inline-flex items-center justify-center gap-2.5 bg-blue-600 text-white px-7 py-4 rounded-xl text-sm sm:text-base font-semibold hover:bg-blue-700 transition-colors shadow-sm">
                            <i class="fas fa-plus-circle"></i> Buat Tiket Baru
                        </a>
                        <a href="#lacak-tiket" class="inline-flex items-center justify-center gap-2.5 bg-white border border-slate-300 text-slate-700 px-7 py-4 rounded-xl text-sm sm:text-base font-semibold hover:bg-slate-50 hover:border-slate-400 transition-colors">
                            <i class="fas fa-search text-slate-400"></i> Lacak Status Tiket
                        </a>
                    </div>

                    <div class="flex flex-wrap items-center gap-x-7 gap-y-2.5 pt-4 text-xs sm:text-sm font-medium text-slate-500 border-t border-slate-100">
                        <span class="flex items-center gap-2"><i class="fas fa-check-circle text-emerald-500"></i> Terintegrasi OPD</span>
                        <span class="flex items-center gap-2"><i class="fas fa-check-circle text-emerald-500"></i> Update Real-time</span>
                        <span class="flex items-center gap-2"><i class="fas fa-check-circle text-emerald-500"></i> SLA Terpantau</span>
                    </div>
                </div>

                <!-- Kanan: Status Layanan TIK (System Status Board) -->
                <div class="lg:col-span-6 w-full">
                    <div class="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
                        <!-- Header Status -->
                        <div class="px-5 sm:px-6 py-4 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
                            <div class="flex items-center gap-3">
                                <div class="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                                    <i class="fas fa-server text-sm"></i>
                                </div>
                                <div>
                                    <h3 class="text-sm sm:text-base font-bold leading-tight">Status Layanan</h3>
                                    <p class="text-[11px] text-slate-400">Pemantauan Infrastruktur Pemprov Kaltim</p>
                                </div>
                            </div>
                            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                                <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                                Sistem Normal
                            </span>
                        </div>

                        <!-- Daftar Layanan -->
                        <div class="divide-y divide-slate-100 px-5 sm:px-6">
                            <!-- Item 1 -->
                            <div class="py-3.5 flex items-center justify-between gap-4">
                                <div class="flex items-center gap-3 min-w-0">
                                    <i class="fas fa-network-wired text-slate-400 w-5 text-center"></i>
                                    <div class="min-w-0">
                                        <p class="text-sm font-semibold text-slate-800 truncate">Jaringan Intra Pemprov</p>
                                        <p class="text-xs text-slate-500 truncate">Konektivitas Fiber Optik &amp; LAN OPD</p>
                                    </div>
                                </div>
                                <span class="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Normal
                                </span>
                            </div>

                            <!-- Item 2 -->
                            <div class="py-3.5 flex items-center justify-between gap-4">
                                <div class="flex items-center gap-3 min-w-0">
                                    <i class="fas fa-globe text-slate-400 w-5 text-center"></i>
                                    <div class="min-w-0">
                                        <p class="text-sm font-semibold text-slate-800 truncate">Portal Web &amp; Hosting OPD</p>
                                        <p class="text-xs text-slate-500 truncate">Subdomain kaltimprov.go.id</p>
                                    </div>
                                </div>
                                <span class="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Normal
                                </span>
                            </div>

                            <!-- Item 3 -->
                            <div class="py-3.5 flex items-center justify-between gap-4">
                                <div class="flex items-center gap-3 min-w-0">
                                    <i class="fas fa-envelope text-slate-400 w-5 text-center"></i>
                                    <div class="min-w-0">
                                        <p class="text-sm font-semibold text-slate-800 truncate">Email Dinas &amp; Mail Server</p>
                                        <p class="text-xs text-slate-500 truncate">Layanan surat elektronik resmi</p>
                                    </div>
                                </div>
                                <span class="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Normal
                                </span>
                            </div>

                            <!-- Item 4 -->
                            <div class="py-3.5 flex items-center justify-between gap-4">
                                <div class="flex items-center gap-3 min-w-0">
                                    <i class="fas fa-shield-alt text-slate-400 w-5 text-center"></i>
                                    <div class="min-w-0">
                                        <p class="text-sm font-semibold text-slate-800 truncate">Akses VPN &amp; Sertifikat Elektronik</p>
                                        <p class="text-xs text-slate-500 truncate">Keamanan akses jarak jauh &amp; TTE</p>
                                    </div>
                                </div>
                                <span class="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md">
                                    <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span> Pemeliharaan
                                </span>
                            </div>
                        </div>

                        <!-- Footer Status -->
                        <div class="px-5 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                            <span class="flex items-center gap-1.5">
                                <i class="far fa-clock text-slate-400"></i> Jam Layanan: Senin–Jumat, 08.00–16.00 WITA
                            </span>
                            <span class="font-semibold text-slate-700">Uptime 99.8%</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Box Lacak Tiket Full-Width -->
            <div id="lacak-tiket" class="scroll-mt-24 mt-14 lg:mt-20 bg-slate-900 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-lg border border-slate-800">
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                    <div class="lg:col-span-5 flex items-start gap-4">
                        <div class="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0 text-lg">
                            <i class="fas fa-search"></i>
                        </div>
                        <div>
                            <h2 class="text-lg sm:text-xl font-bold text-white">Lacak Status Tiket Anda</h2>
                            <p class="text-sm text-slate-400 mt-1 leading-relaxed">
                                Masukkan nomor tiket untuk memantau progres penanganan tanpa perlu login.
                            </p>
                        </div>
                    </div>

                    <div class="lg:col-span-7">
                        <form action="{{ route('ticket.track') }}" method="POST" class="flex flex-col sm:flex-row gap-3.5">
                            @csrf
                            <div class="relative flex-1">
                                <i class="fas fa-ticket-alt absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-base"></i>
                                <input
                                    type="text"
                                    name="ticket_number"
                                    value="{{ old('ticket_number') }}"
                                    placeholder="Contoh: HD-2610-0142"
                                    required
                                    class="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-400 rounded-xl pl-12 pr-4 py-4 text-sm sm:text-base font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all">
                            </div>
                            <button type="submit" class="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl text-sm sm:text-base font-semibold transition-colors shrink-0 flex items-center justify-center gap-2 cursor-pointer">
                                Cari Tiket <i class="fas fa-arrow-right text-xs"></i>
                            </button>
                        </form>
                        @error('ticket_number')
                            <p class="text-xs sm:text-sm text-red-400 mt-2.5"><i class="fas fa-exclamation-circle mr-1"></i> {{ $message }}</p>
                        @enderror
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- ========================================== -->
    <!-- 3. ALUR PENANGANAN (3 LANGKAH) -->
    <!-- ========================================== -->
    <section id="tentang" class="scroll-mt-20 py-20 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div class="w-full max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
                <div class="max-w-2xl">
                    <span class="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-600">Alur Layanan</span>
                    <h2 class="text-2xl sm:text-3xl xl:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
                        Satu Sistem untuk Setiap Gangguan TIK
                    </h2>
                    <p class="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                        SIGELATIK menerima laporan gangguan dari perangkat daerah di lingkup Pemerintah Provinsi Kalimantan Timur dan memantaunya hingga tuntas dalam tiga tahap.
                    </p>
                </div>
                <a href="{{ route('login') }}" class="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-blue-600 hover:text-blue-700 shrink-0">
                    Mulai Buat Tiket <i class="fas fa-arrow-right text-xs"></i>
                </a>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                <!-- Step 1 -->
                <div class="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
                    <div class="flex items-center justify-between mb-6">
                        <div class="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                            <i class="fas fa-file-alt text-xl"></i>
                        </div>
                        <span class="font-mono text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-md">LANGKAH 01</span>
                    </div>
                    <h3 class="text-lg sm:text-xl font-bold text-slate-900 mb-2.5">Buat Tiket Laporan</h3>
                    <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
                        Pilih kategori layanan, lengkapi detail kendala beserta lampiran pendukung pada formulir permohonan.
                    </p>
                </div>

                <!-- Step 2 -->
                <div class="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
                    <div class="flex items-center justify-between mb-6">
                        <div class="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                            <i class="fas fa-tools text-xl"></i>
                        </div>
                        <span class="font-mono text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-md">LANGKAH 02</span>
                    </div>
                    <h3 class="text-lg sm:text-xl font-bold text-slate-900 mb-2.5">Verifikasi &amp; Penanganan</h3>
                    <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
                        Tiket diteruskan ke bidang teknis terkait. Petugas menindaklanjuti sesuai tingkat prioritas dan SLA.
                    </p>
                </div>

                <!-- Step 3 -->
                <div class="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
                    <div class="flex items-center justify-between mb-6">
                        <div class="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                            <i class="fas fa-check-double text-xl"></i>
                        </div>
                        <span class="font-mono text-xs font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-md">LANGKAH 03</span>
                    </div>
                    <h3 class="text-lg sm:text-xl font-bold text-slate-900 mb-2.5">Konfirmasi &amp; Selesai</h3>
                    <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
                        Pelapor menerima notifikasi penyelesaian beserta catatan solusi dan dapat menutup tiket.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- ========================================== -->
    <!-- 4. STATISTIK LAYANAN (REAL CHART.JS) -->
    <!-- ========================================== -->
    <section id="statistik" class="scroll-mt-20 py-20 lg:py-24 bg-white border-b border-slate-200">
        <div class="w-full max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12">
            <div class="flex flex-col md:flex-row justify-between md:items-end mb-12 gap-4">
                <div>
                    <span class="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-600">Statistik Layanan</span>
                    <h2 class="text-2xl sm:text-3xl xl:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">Ringkasan Permohonan Tiket</h2>
                </div>
                <p class="text-sm sm:text-base text-slate-500 md:text-right max-w-md">
                    Transparansi data permohonan layanan TIK berdasarkan kategori, prioritas, dan status penanganan.
                </p>
            </div>

            <!-- 3 Donut Charts -->
            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
                <!-- Kategori -->
                <div class="bg-slate-50/70 rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col">
                    <div class="mb-6">
                        <h3 class="text-base sm:text-lg font-bold text-slate-900">Berdasarkan Kategori</h3>
                        <p class="text-xs sm:text-sm text-slate-500">Distribusi jenis layanan TIK</p>
                    </div>
                    <div class="flex flex-col sm:flex-row items-center gap-6 mt-auto">
                        <div class="relative w-32 h-32 shrink-0">
                            <canvas id="kategoriChart"></canvas>
                            <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span class="text-xl font-extrabold text-slate-900 leading-none">126</span>
                                <span class="text-[11px] text-slate-500 mt-1">Tiket</span>
                            </div>
                        </div>
                        <div class="w-full flex-1 text-sm space-y-2.5">
                            <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-2 text-slate-600"><span class="w-2.5 h-2.5 rounded-sm bg-blue-600 shrink-0"></span> Aplikasi &amp; Web</span><span class="font-bold text-slate-900">48</span></div>
                            <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-2 text-slate-600"><span class="w-2.5 h-2.5 rounded-sm bg-cyan-500 shrink-0"></span> Jaringan</span><span class="font-bold text-slate-900">34</span></div>
                            <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-2 text-slate-600"><span class="w-2.5 h-2.5 rounded-sm bg-violet-500 shrink-0"></span> Perangkat TIK</span><span class="font-bold text-slate-900">26</span></div>
                            <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-2 text-slate-600"><span class="w-2.5 h-2.5 rounded-sm bg-slate-300 shrink-0"></span> Lainnya</span><span class="font-bold text-slate-900">18</span></div>
                        </div>
                    </div>
                </div>

                <!-- Prioritas -->
                <div class="bg-slate-50/70 rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col">
                    <div class="mb-6">
                        <h3 class="text-base sm:text-lg font-bold text-slate-900">Berdasarkan Prioritas</h3>
                        <p class="text-xs sm:text-sm text-slate-500">Tingkat urgensi permohonan</p>
                    </div>
                    <div class="flex flex-col sm:flex-row items-center gap-6 mt-auto">
                        <div class="relative w-32 h-32 shrink-0">
                            <canvas id="prioritasChart"></canvas>
                            <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span class="text-xl font-extrabold text-slate-900 leading-none">127</span>
                                <span class="text-[11px] text-slate-500 mt-1">Tiket</span>
                            </div>
                        </div>
                        <div class="w-full flex-1 text-sm space-y-2.5">
                            <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-2 text-slate-600"><span class="w-2.5 h-2.5 rounded-sm bg-emerald-500 shrink-0"></span> Rendah</span><span class="font-bold text-slate-900">28</span></div>
                            <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-2 text-slate-600"><span class="w-2.5 h-2.5 rounded-sm bg-amber-400 shrink-0"></span> Sedang</span><span class="font-bold text-slate-900">57</span></div>
                            <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-2 text-slate-600"><span class="w-2.5 h-2.5 rounded-sm bg-orange-500 shrink-0"></span> Tinggi</span><span class="font-bold text-slate-900">32</span></div>
                            <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-2 text-slate-600"><span class="w-2.5 h-2.5 rounded-sm bg-red-500 shrink-0"></span> Darurat</span><span class="font-bold text-slate-900">10</span></div>
                        </div>
                    </div>
                </div>

                <!-- Status -->
                <div class="bg-slate-50/70 rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col md:col-span-2 xl:col-span-1">
                    <div class="mb-6">
                        <h3 class="text-base sm:text-lg font-bold text-slate-900">Berdasarkan Status</h3>
                        <p class="text-xs sm:text-sm text-slate-500">Progres penanganan tiket</p>
                    </div>
                    <div class="flex flex-col sm:flex-row items-center gap-6 mt-auto">
                        <div class="relative w-32 h-32 shrink-0">
                            <canvas id="statusChart"></canvas>
                            <div class="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                <span class="text-xl font-extrabold text-slate-900 leading-none">127</span>
                                <span class="text-[11px] text-slate-500 mt-1">Tiket</span>
                            </div>
                        </div>
                        <div class="w-full flex-1 text-sm space-y-2.5">
                            <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-2 text-slate-600"><span class="w-2.5 h-2.5 rounded-sm bg-emerald-500 shrink-0"></span> Selesai</span><span class="font-bold text-slate-900">66</span></div>
                            <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-2 text-slate-600"><span class="w-2.5 h-2.5 rounded-sm bg-blue-500 shrink-0"></span> Diproses</span><span class="font-bold text-slate-900">32</span></div>
                            <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-2 text-slate-600"><span class="w-2.5 h-2.5 rounded-sm bg-amber-400 shrink-0"></span> Menunggu</span><span class="font-bold text-slate-900">19</span></div>
                            <div class="flex items-center justify-between gap-3"><span class="flex items-center gap-2 text-slate-600"><span class="w-2.5 h-2.5 rounded-sm bg-red-500 shrink-0"></span> Ditolak</span><span class="font-bold text-slate-900">10</span></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- History Line Chart -->
            <div class="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 mt-6 lg:mt-8">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                    <div>
                        <h3 class="text-base sm:text-lg font-bold text-slate-900">Riwayat Tiket Permohonan</h3>
                        <p class="text-xs sm:text-sm text-slate-500">Tren tiket masuk per bulan selama tahun berjalan</p>
                    </div>
                    <div class="inline-flex items-center gap-2 px-3.5 py-2 bg-blue-50 text-blue-700 rounded-lg text-xs sm:text-sm font-semibold border border-blue-100 self-start sm:self-auto">
                        <i class="fas fa-ticket-alt"></i> 127 tiket tahun ini
                    </div>
                </div>
                <div class="relative w-full h-64 sm:h-72">
                    <canvas id="historyChart"></canvas>
                </div>
            </div>
        </div>
    </section>

    <!-- ========================================== -->
    <!-- 5. DIREKTORI LAYANAN -->
    <!-- ========================================== -->
    <section id="layanan" class="scroll-mt-20 py-20 lg:py-24 bg-slate-50">
        <div class="w-full max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12">
            <div class="text-center max-w-2xl mx-auto mb-12 lg:mb-14">
                <span class="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-600">Direktori Layanan</span>
                <h2 class="text-2xl sm:text-3xl xl:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">Temukan Layanan yang Anda Butuhkan</h2>
                <p class="text-sm sm:text-base text-slate-600 mt-3">
                    Pilih bidang layanan sesuai kendala perangkat daerah Anda. Setiap tiket akan langsung diarahkan ke tim teknis yang tepat.
                </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                <!-- Bidang 1 -->
                <div class="bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all rounded-2xl p-6 sm:p-7 flex flex-col">
                    <div class="flex items-center justify-between mb-5">
                        <div class="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center"><i class="fas fa-code text-xl"></i></div>
                        <span class="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-md">4 Layanan</span>
                    </div>
                    <h3 class="text-lg font-bold text-slate-900">Bidang Layanan Aplikasi</h3>
                    <p class="text-xs sm:text-sm text-slate-500 mt-0.5 mb-5 pb-4 border-b border-slate-100">Sub-Bidang e-Government</p>
                    <ul class="space-y-2.5 mb-6 text-sm sm:text-base text-slate-600">
                        <li class="flex items-center gap-2.5"><i class="fas fa-check text-blue-600 text-xs"></i> Akun &amp; email dinas</li>
                        <li class="flex items-center gap-2.5"><i class="fas fa-check text-blue-600 text-xs"></i> Subdomain &amp; hosting</li>
                    </ul>
                    <a href="{{ url('/layanan') }}" class="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700">
                        Lihat semua layanan <i class="fas fa-arrow-right text-xs"></i>
                    </a>
                </div>

                <!-- Bidang 2 -->
                <div class="bg-white border border-slate-200 hover:border-cyan-300 hover:shadow-md transition-all rounded-2xl p-6 sm:p-7 flex flex-col">
                    <div class="flex items-center justify-between mb-5">
                        <div class="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center"><i class="fas fa-network-wired text-xl"></i></div>
                        <span class="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-md">4 Layanan</span>
                    </div>
                    <h3 class="text-lg font-bold text-slate-900">Bidang Infrastruktur Jaringan</h3>
                    <p class="text-xs sm:text-sm text-slate-500 mt-0.5 mb-5 pb-4 border-b border-slate-100">Sub-Bidang Jaringan &amp; Server</p>
                    <ul class="space-y-2.5 mb-6 text-sm sm:text-base text-slate-600">
                        <li class="flex items-center gap-2.5"><i class="fas fa-check text-cyan-600 text-xs"></i> Gangguan LAN / WLAN</li>
                        <li class="flex items-center gap-2.5"><i class="fas fa-check text-cyan-600 text-xs"></i> Akses VPN</li>
                    </ul>
                    <a href="{{ url('/layanan') }}" class="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700">
                        Lihat semua layanan <i class="fas fa-arrow-right text-xs"></i>
                    </a>
                </div>

                <!-- Bidang 3 -->
                <div class="bg-white border border-slate-200 hover:border-violet-300 hover:shadow-md transition-all rounded-2xl p-6 sm:p-7 flex flex-col">
                    <div class="flex items-center justify-between mb-5">
                        <div class="w-12 h-12 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center"><i class="fas fa-shield-alt text-xl"></i></div>
                        <span class="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-md">4 Layanan</span>
                    </div>
                    <h3 class="text-lg font-bold text-slate-900">Bidang Keamanan Informasi</h3>
                    <p class="text-xs sm:text-sm text-slate-500 mt-0.5 mb-5 pb-4 border-b border-slate-100">Sub-Bidang Persandian</p>
                    <ul class="space-y-2.5 mb-6 text-sm sm:text-base text-slate-600">
                        <li class="flex items-center gap-2.5"><i class="fas fa-check text-violet-600 text-xs"></i> Sertifikat elektronik</li>
                        <li class="flex items-center gap-2.5"><i class="fas fa-check text-violet-600 text-xs"></i> Insiden keamanan</li>
                    </ul>
                    <a href="{{ url('/layanan') }}" class="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700">
                        Lihat semua layanan <i class="fas fa-arrow-right text-xs"></i>
                    </a>
                </div>

                <!-- Bidang 4 -->
                <div class="bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all rounded-2xl p-6 sm:p-7 flex flex-col">
                    <div class="flex items-center justify-between mb-5">
                        <div class="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><i class="fas fa-chart-pie text-xl"></i></div>
                        <span class="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-md">4 Layanan</span>
                    </div>
                    <h3 class="text-lg font-bold text-slate-900">Bidang Statistik &amp; Data</h3>
                    <p class="text-xs sm:text-sm text-slate-500 mt-0.5 mb-5 pb-4 border-b border-slate-100">Sub-Bidang Statistik Sektoral</p>
                    <ul class="space-y-2.5 mb-6 text-sm sm:text-base text-slate-600">
                        <li class="flex items-center gap-2.5"><i class="fas fa-check text-emerald-600 text-xs"></i> Satu Data Daerah</li>
                        <li class="flex items-center gap-2.5"><i class="fas fa-check text-emerald-600 text-xs"></i> Permintaan data</li>
                    </ul>
                    <a href="{{ url('/layanan') }}" class="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700">
                        Lihat semua layanan <i class="fas fa-arrow-right text-xs"></i>
                    </a>
                </div>

                <!-- Bidang 5 -->
                <div class="bg-white border border-slate-200 hover:border-orange-300 hover:shadow-md transition-all rounded-2xl p-6 sm:p-7 flex flex-col">
                    <div class="flex items-center justify-between mb-5">
                        <div class="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center"><i class="far fa-newspaper text-xl"></i></div>
                        <span class="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-md">4 Layanan</span>
                    </div>
                    <h3 class="text-lg font-bold text-slate-900">Bidang Humas &amp; Publik</h3>
                    <p class="text-xs sm:text-sm text-slate-500 mt-0.5 mb-5 pb-4 border-b border-slate-100">Sub-Bidang Layanan Informasi</p>
                    <ul class="space-y-2.5 mb-6 text-sm sm:text-base text-slate-600">
                        <li class="flex items-center gap-2.5"><i class="fas fa-check text-orange-600 text-xs"></i> Portal PPID</li>
                        <li class="flex items-center gap-2.5"><i class="fas fa-check text-orange-600 text-xs"></i> Konten website</li>
                    </ul>
                    <a href="{{ url('/layanan') }}" class="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700">
                        Lihat semua layanan <i class="fas fa-arrow-right text-xs"></i>
                    </a>
                </div>

                <!-- Bidang 6 -->
                <div class="bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all rounded-2xl p-6 sm:p-7 flex flex-col">
                    <div class="flex items-center justify-between mb-5">
                        <div class="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><i class="fas fa-desktop text-xl"></i></div>
                        <span class="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-md">4 Layanan</span>
                    </div>
                    <h3 class="text-lg font-bold text-slate-900">Bidang Perangkat Pengguna</h3>
                    <p class="text-xs sm:text-sm text-slate-500 mt-0.5 mb-5 pb-4 border-b border-slate-100">Sub-Bidang Dukungan Pengguna</p>
                    <ul class="space-y-2.5 mb-6 text-sm sm:text-base text-slate-600">
                        <li class="flex items-center gap-2.5"><i class="fas fa-check text-indigo-600 text-xs"></i> Perbaikan komputer</li>
                        <li class="flex items-center gap-2.5"><i class="fas fa-check text-indigo-600 text-xs"></i> Printer &amp; scanner</li>
                    </ul>
                    <a href="{{ url('/layanan') }}" class="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700">
                        Lihat semua layanan <i class="fas fa-arrow-right text-xs"></i>
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- ========================================== -->
    <!-- 6. FOOTER -->
    <!-- ========================================== -->
    <footer class="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div class="w-full max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
            <div class="md:col-span-5">
                <div class="flex items-center gap-3.5 mb-4">
                    <img src="{{ asset('img/logofavicon.png') }}" alt="Logo SIGELATIK" class="w-10 h-10 object-contain">
                    <div>
                        <span class="block text-base font-extrabold text-white font-heading leading-none">SIGELATIK</span>
                        <span class="block text-xs text-slate-400 mt-1">Sistem Informasi Gangguan Layanan TIK</span>
                    </div>
                </div>
                <p class="text-sm sm:text-base text-slate-400 leading-relaxed max-w-md">
                    Portal terpadu pelaporan dan pemantauan gangguan layanan TIK untuk mendukung operasional perangkat daerah yang cepat dan terukur.
                </p>
            </div>

            <div class="md:col-span-3">
                <h4 class="text-white font-bold mb-4 text-sm sm:text-base">Tautan Cepat</h4>
                <ul class="space-y-3 text-sm sm:text-base text-slate-400">
                    <li><a href="#layanan" class="hover:text-white transition-colors">Direktori Layanan</a></li>
                    <li><a href="#lacak-tiket" class="hover:text-white transition-colors">Lacak Tiket</a></li>
                    <li><a href="#statistik" class="hover:text-white transition-colors">Statistik Layanan</a></li>
                    <li><a href="#tentang" class="hover:text-white transition-colors">Tentang SIGELATIK</a></li>
                </ul>
            </div>

            <div class="md:col-span-4">
                <h4 class="text-white font-bold mb-4 text-sm sm:text-base">Pusat Bantuan</h4>
                <ul class="space-y-3 text-sm sm:text-base text-slate-400">
                    <li class="flex items-center gap-3"><i class="far fa-envelope text-blue-400"></i> helpdesk@sigelatik.go.id</li>
                    <li class="flex items-center gap-3"><i class="far fa-clock text-blue-400"></i> Senin–Jumat, 08.00–16.00 WITA</li>
                </ul>
            </div>
        </div>

        <div class="bg-slate-950 border-t border-slate-800/80">
            <div class="w-full max-w-screen-2xl mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs sm:text-sm text-slate-500">
                <p>&copy; 2026 SIGELATIK - Dinas Komunikasi dan Informatika. Hak cipta dilindungi.</p>
                <p class="flex items-center gap-2 text-slate-400"><i class="fas fa-shield-alt text-emerald-500"></i> Sistem aman dan terpercaya</p>
            </div>
        </div>
    </footer>

    <!-- ========================================== -->
    <!-- SCRIPTS -->
    <!-- ========================================== -->
    <script>
        document.addEventListener('DOMContentLoaded', function () {
            // 1. Mobile Menu Toggle
            const mobileBtn = document.getElementById('mobileMenuBtn');
            const mobileMenu = document.getElementById('mobileMenu');
            if (mobileBtn && mobileMenu) {
                mobileBtn.addEventListener('click', () => {
                    mobileMenu.classList.toggle('hidden');
                });
            }

            // 2. Helper untuk Doughnut Chart
            function createDoughnut(canvasId, labels, data, colors) {
                const el = document.getElementById(canvasId);
                if (!el) return;
                new Chart(el.getContext('2d'), {
                    type: 'doughnut',
                    data: {
                        labels: labels,
                        datasets: [{
                            data: data,
                            backgroundColor: colors,
                            borderWidth: 0,
                            hoverOffset: 4
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: true,
                        cutout: '72%',
                        plugins: {
                            legend: { display: false },
                            tooltip: {
                                backgroundColor: '#0f172a',
                                padding: 10,
                                cornerRadius: 6,
                                titleFont: { size: 12 },
                                bodyFont: { size: 12 }
                            }
                        }
                    }
                });
            }

            createDoughnut('kategoriChart', ['Aplikasi & Web', 'Jaringan', 'Perangkat TIK', 'Lainnya'], [48, 34, 26, 18], ['#2563eb', '#06b6d4', '#8b5cf6', '#cbd5e1']);
            createDoughnut('prioritasChart', ['Rendah', 'Sedang', 'Tinggi', 'Darurat'], [28, 57, 32, 10], ['#10b981', '#fbbf24', '#f97316', '#ef4444']);
            createDoughnut('statusChart', ['Selesai', 'Diproses', 'Menunggu', 'Ditolak'], [66, 32, 19, 10], ['#10b981', '#3b82f6', '#fbbf24', '#ef4444']);

            // 3. History Line Chart
            const historyEl = document.getElementById('historyChart');
            if (historyEl) {
                const ctx = historyEl.getContext('2d');
                const gradient = ctx.createLinearGradient(0, 0, 0, 260);
                gradient.addColorStop(0, 'rgba(37, 99, 235, 0.18)');
                gradient.addColorStop(1, 'rgba(37, 99, 235, 0)');

                new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des'],
                        datasets: [{
                            label: 'Tiket Masuk',
                            data: [1, 3, 2, 5, 3, 8, 6, 12, 4, 7, 9, 3],
                            borderColor: '#2563eb',
                            backgroundColor: gradient,
                            borderWidth: 2.5,
                            pointBackgroundColor: '#ffffff',
                            pointBorderColor: '#2563eb',
                            pointBorderWidth: 2,
                            pointRadius: 3.5,
                            pointHoverRadius: 6,
                            fill: true,
                            tension: 0.35
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { display: false },
                            tooltip: {
                                backgroundColor: '#0f172a',
                                padding: 10,
                                cornerRadius: 8
                            }
                        },
                        scales: {
                            y: {
                                beginAtZero: true,
                                suggestedMax: 12,
                                ticks: { stepSize: 3, color: '#64748b', font: { size: 12 } },
                                border: { display: false },
                                grid: { color: '#f1f5f9' }
                            },
                            x: {
                                ticks: { color: '#64748b', font: { size: 12 } },
                                border: { display: false },
                                grid: { display: false }
                            }
                        },
                        interaction: {
                            intersect: false,
                            mode: 'index'
                        }
                    }
                });
            }
        });
    </script>

    @if(isset($activeSection) && $activeSection)
    <script>
        document.addEventListener("DOMContentLoaded", function () {
            const target = document.getElementById("{{ $activeSection }}");
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    </script>
    @endif
</body>
</html>