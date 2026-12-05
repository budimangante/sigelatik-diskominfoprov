<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use App\Http\Middleware\EnsureTeamMembership;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Teams\TeamInvitationController;
use App\Http\Controllers\Web\AuthController;
use App\Http\Controllers\Web\LacakTicketController;
use App\Http\Controllers\Web\User\UserController;
use App\Http\Controllers\Web\TicketMessageController;
use App\Http\Controllers\Web\Superadmin\PrioritasTiketController;
use App\Http\Controllers\Web\Teknisi\TeknisiController;
use App\Http\Controllers\Web\Bidang\ForwardController;
use App\Http\Controllers\Web\Bidang\BidangController;
use App\Http\Controllers\Web\Superadmin\DaftarTiketController;
use App\Http\Controllers\Web\Dinas\DinasOverviewController;
use App\Http\Controllers\Web\Superadmin\NotifikasiController;
use App\Http\Controllers\Web\PenggunaController;
use App\Http\Controllers\Web\Superadmin\PerangkatDaerahController;
use App\Http\Controllers\Web\Superadmin\KategoriTiketController;
// use App\Http\Controllers\Web\Superadmin\SeranganKeamananController;
use App\Http\Controllers\Web\Adminpemprov\PemprovSlaController;
use App\Http\Controllers\Web\Superadmin\SuperAdminController;
use App\Http\Controllers\Web\Superadmin\SuperadminForwardController;
use App\Http\Controllers\Web\Adminpemprov\MonitoringTiketControllerPemprov;
use App\Http\Controllers\Web\Superadmin\SlaMonitoringController;
use App\Models\PerangkatDaerah;

Route::get('/{section?}', function ($section = null) {
    return view('beranda.index-beranda', ['activeSection' => $section]);
})->where('section', 'tentang|statistik|layanan')->name('beranda');

Route::match(['get', 'post'], '/lacak-tiket', [LacakTicketController::class, 'track'])->name('ticket.track');

Route::get('/home', fn () => redirect()->route('beranda'))->name('home');
Route::get('/dashboard', function () {
    if (! Auth::guard()->check()) {
        return redirect()->route('login');
    }

    /** @var \App\Models\User $user */
    $user = Auth::guard()->user();
    $user->loadMissing('roles');

    $roleMap = [
        'super_admin'     => 'superadmin.index',
        'admin_pemprov'   => 'admin.index',
        'helpdesk_utama'  => 'dinas.index',
        'helpdesk_bidang' => 'bidang.index',
        'teknisi'         => 'teknisi.index',
        'pelapor'         => 'user.index',
    ];

    foreach ($roleMap as $role => $routeName) {
        if ($user->hasRole($role)) {
            return redirect()->route($routeName);
        }
    }

    return redirect()->route('beranda');
})->name('dashboard');

// Tamu (Belum Login)
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'showLoginForm'])->name('login');

    Route::post('/login', [AuthController::class, 'login'])
        ->middleware('throttle:5,1')
        ->name('login.store');

    Route::get('/registrasi', [AuthController::class, 'showRegisterForm'])->name('registrasi');
    Route::post('/registrasi', [AuthController::class, 'register'])->name('registrasi.post');
});

// Terautentikasi
Route::middleware(['auth'])->group(function () {

    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
 
    Route::middleware('role:super_admin')->prefix('superadmin')->group(function () {
        Route::get('/', [SuperAdminController::class, 'index'])->name('superadmin.index');

        // Route::get('/serangan', [SeranganKeamananController::class, 'index'])->name('serangan');
        // Route::get('/gangguan', [SuperAdminController::class, 'gangguanIndex'])->name('gangguan');
        
        Route::get('/kategori-ticket', [KategoriTiketController::class, 'index'])->name('kategori.ticket');

        Route::get('/prioritas-ticket', [PrioritasTiketController::class, 'prioritasIndex'])->name('prioritas.ticket');

        //daftar tiket
        Route::get('/daftar-ticket', [DaftarTiketController::class, 'index'])->name('daftar.ticket');
        Route::post('/daftar-ticket', [DaftarTiketController::class, 'store'])->name('daftar.ticket.store');
        Route::put('/daftar-ticket/{ticket}', [DaftarTiketController::class, 'update'])->name('daftar.ticket.update');
        Route::delete('/daftar-ticket/{ticket}', [DaftarTiketController::class, 'destroy'])->name('daftar.ticket.destroy'); 

        Route::get('/forward-ticket', [SuperadminForwardController::class, 'index'])->name('superadmin.forward');
        Route::post('/forward-ticket', [SuperadminForwardController::class, 'store'])->name('superadmin.forward.store');

        Route::get('/sla/{type}/{level}', [SlaMonitoringController::class, 'index'])->name('sla.monitoring');

        
        // Manajemen Notifikasi
        Route::get('/notifikasi', [NotifikasiController::class, 'notifikasiIndex'])->name('notifikasi');
        Route::post('/notifikasi/{id}/baca', [NotifikasiController::class, 'markNotificationAsRead'])->name('notifikasi.baca');
        Route::post('/notifikasi/baca-semua', [NotifikasiController::class, 'markAllNotificationsAsRead'])->name('notifikasi.bacaSemua');
        Route::delete('/notifikasi/{id}', [NotifikasiController::class, 'destroyNotification'])->name('notifikasi.destroy');
        Route::post('/notifikasi/broadcast', [NotifikasiController::class, 'broadcastNotification'])->name('notifikasi.broadcast');
        
        // Manajemen Dinas
        Route::get('/perangkat', [PerangkatDaerahController::class, 'perangkatIndex'])->name('perangkat');
        Route::post('/perangkat', [PerangkatDaerahController::class, 'storePerangkat'])->name('perangkat.store');
        Route::put('/perangkat/{perangkatDaerah}', [PerangkatDaerahController::class, 'updatePerangkat'])->name('perangkat.update');
        Route::delete('/perangkat/{perangkatDaerah}', [PerangkatDaerahController::class, 'destroyPerangkat'])->name('perangkat.destroy');

        // Manajemen Bidang
        Route::get('/bidang', [SuperAdminController::class, 'bidangIndex'])->name('bidang');
        Route::post('/bidang', [SuperAdminController::class, 'storeBidang'])->name('bidang.store');
        Route::put('/bidang/{bidang}', [SuperAdminController::class, 'updateBidang'])->name('bidang.update');
        Route::delete('/bidang/{bidang}', [SuperAdminController::class, 'destroyBidang'])->name('bidang.destroy');
        //pengguna

        Route::get('/pengguna', [PenggunaController::class, 'penggunaIndex'])->name('pengguna');
        Route::get('/pengguna/cek-nip', [PenggunaController::class, 'cekNipBkd'])->name('pengguna.cekNip');
        Route::post('/pengguna', [PenggunaController::class, 'storePengguna'])->name('pengguna.store');
        Route::put('/pengguna/{user}', [PenggunaController::class, 'updatePengguna'])->name('pengguna.update');
        Route::delete('/pengguna/{user}', [PenggunaController::class, 'destroyPengguna'])->name('pengguna.destroy');
    });

    Route::middleware('role:admin_pemprov')->prefix('admin')->name('admin.')->group(function () {
        Route::get('/', [PemprovSlaController::class, 'index'])->name('index');
        // 
        // Route::view('/monitoring', 'admin.monitoring')->name('monitoring');
        Route::get('/monitoring', [MonitoringTiketControllerPemprov::class, 'index'])->name('monitoring');
        // Route::view('/kinerja', 'admin.kinerja')->name('kinerja');
        Route::get('/kinerja', [MonitoringTiketControllerPemprov::class, 'kinerjaIndex'])->name('kinerja');
        // Route::get('/kinerja', [::class, 'kinerjaIndex'])->name('index.kinerja');
        // Route::get('/laporan', [::class, 'laporanIndex'])->name('index.laporan');
        Route::get('/laporan', [MonitoringTiketControllerPemprov::class, 'laporanIndex'])->name('laporan');
    });
 
    Route::middleware('role:helpdesk_utama')->prefix('dinas')->name('dinas.')->group(function () {
        Route::get('/', [DinasOverviewController::class, 'index'])->name('index');
        Route::get('/laporan', [DinasOverviewController::class, 'laporanIndex'])->name('laporan');
        // Route::get('/monitoring', [MonitoringTiketControllerPemprov::class, 'index'])->name('monitoring');
        // Route::get('/kinerja', [MonitoringTiketControllerPemprov::class, 'kinerjaIndex'])->name('kinerja');
        // Route::get('/laporan', [MonitoringTiketControllerPemprov::class, 'laporanIndex'])->name('laporan');
    });


    Route::middleware(['auth', 'role:helpdesk_bidang'])->prefix('bidang')->name('bidang.')->group(function () {
        Route::get('/', [BidangController::class, 'index'])->name('index');
        Route::post('/tickets/{ticket}/assign', [BidangController::class, 'assignTeknisi'])->name('tickets.assign');
        
        Route::get('/kategori', [BidangController::class, 'kategori'])->name('kategori');
        Route::post('/kategori', [BidangController::class, 'storeCategory'])->name('kategori.store');
        Route::post('/layanan', [BidangController::class, 'storeService'])->name('service.store');
        Route::patch('/layanan/{service}/sla', [BidangController::class, 'updateSla'])->name('service.updateSla');
        Route::post('/kategori/{id}/toggle-status', [BidangController::class, 'toggleCategoryStatus'])
            ->name('kategori.toggleStatus');
        Route::post('/layanan/{id}/toggle-status', [BidangController::class, 'toggleServiceStatus'])
            ->name('service.toggleStatus');
        Route::delete('/kategori/{id}', [BidangController::class, 'destroyCategory'])
            ->name('kategori.destroy');

        Route::delete('/layanan/{id}', [BidangController::class, 'destroyService'])
            ->name('service.destroy');
        
        Route::get('/forward', [ForwardController::class, 'index'])->name('forward');
        Route::post('/forward', [ForwardController::class, 'store'])->name('forward.store');
        Route::get('/history', [ForwardController::class, 'history'])->name('history');
        

        Route::get('/sop', [BidangController::class, 'sopIndex'])->name('sop');
        Route::post('/sop', [BidangController::class, 'storeSop'])->name('sop.store');
        Route::post('/sop/{id}/update', [BidangController::class, 'updateSop'])->name('sop.update');
        Route::post('/sop/{id}/step', [BidangController::class, 'storeSopStep'])->name('sop.step');
        Route::get('/sop/{slug}/view', [BidangController::class, 'viewPdf'])->name('sop.view');
        Route::post('/sop/step/{stepId}/update', [BidangController::class, 'updateSopStep'])->name('sop.step.update');
        Route::delete('/sop/step/{stepId}', [BidangController::class, 'destroySopStep'])->name('sop.step.destroy');
        
        Route::get('/triage', [BidangController::class, 'triageIndex'])->name('triage');
        Route::post('/triage/{ticket}/process', [BidangController::class, 'processTriage'])->name('triage.process');
        Route::post('/triage/{ticket}/pending', [BidangController::class, 'pendingTriage'])->name('triage.pending');
        Route::post('/triage/{ticket}/reassign', [BidangController::class, 'reassignTeknisi'])->name('triage.reassign');
        Route::post('/triage/{ticket}/tambahsla', [BidangController::class, 'tambahSla'])->name('triage.tambahSla');

    });

    Route::middleware('role:teknisi')->prefix('teknisi')->name('teknisi.')->group(function () {
        Route::view('/', 'teknisi.index')->name('index');
        Route::view('/history-teknisi', 'teknisi.history-teknisi')->name('history');
        Route::post('/tickets/{ticket}/start', [TeknisiController::class, 'startWork'])->name('tickets.start');
    });


    Route::middleware(['auth', 'role:pelapor'])->prefix('user')->name('user.')->group(function () {
        Route::get('/', [UserController::class, 'createTicket'])->name('index');
        Route::get('/tiket/buat', [UserController::class, 'createTicket'])->name('tickets.create');
        Route::post('/tiket/simpan', [UserController::class, 'storeTicket'])->name('tickets.store');

        Route::get('/tiket', [UserController::class, 'myTickets'])->name('tiket');
        Route::get('/tickets', [UserController::class, 'myTickets'])->name('tickets.index');
        Route::get('/chat', [UserController::class, 'chat'])->name('chat');
    });

    Route::post('invitations/{invitation}/accept', [TeamInvitationController::class, 'accept'])->name('invitations.accept');
    Route::delete('invitations/{invitation}', [TeamInvitationController::class, 'decline'])->name('invitations.decline');
    //chat
    Route::middleware(['auth'])->group(function () {
        Route::get('/tickets/{ticket}/messages', [TicketMessageController::class, 'index'])->name('tickets.messages.index');
        Route::post('/tickets/{ticket}/messages', [TicketMessageController::class, 'store'])->name('tickets.messages.store');
    });
    //ticket
    Route::middleware(['auth', 'role:teknisi'])->prefix('teknisi')->name('teknisi.')->group(function () {
        Route::get('/', [TeknisiController::class, 'index'])->name('index');
        Route::get('/tickets/{ticket}', [TeknisiController::class, 'show'])->name('tickets.show');
        Route::post('/tickets/{ticket}/progress', [TeknisiController::class, 'updateProgress'])->name('tickets.progress');

        // Riwayat
        Route::get('/history-teknisi', [TeknisiController::class, 'historyIndex'])->name('history');
        Route::get('/history-teknisi/{ticket}', [TeknisiController::class, 'historyShow'])->name('history.show');
    });
});

require __DIR__.'/settings.php';