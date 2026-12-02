
@extends('components.b-master')

@section('title', 'Buat Permohonan Layanan')
@section('subtitle', 'Pilih dinas dan kategori untuk mengajukan permohonan ke Diskominfo')

@section('content')
<div class="min-h-screen bg-[#f3f6f9] p-5 font-sans md:p-8">

    <!-- HEADER -->
    <div class="mb-6">
        <div class="mb-3 inline-flex items-center gap-2 rounded-full border border-[#dce6ec] bg-white px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#397b9d] shadow-sm">
            <span class="h-2 w-2 rounded-full bg-[#397b9d]"></span>
            <span>USER</span>
            <span class="text-[#b8c7d0]">•</span>
            <span>TIKET BARU</span>
        </div>

        <h1 class="mb-1 text-3xl font-['StretchPro'] tracking-wider text-[#1d405c] sm:text-[25px] uppercase">
            Buat Permohonan
        </h1>

        <p class="text-xs text-slate-500 md:text-sm">
            Pilih dinas, kategori, dan sub-layanan secara berurutan, lalu jelaskan kebutuhan Anda.
        </p>
    </div>

    <!-- PESAN ERROR / SUCCESS -->
    @if(session('success'))
        <div class="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            <i class="fas fa-check-circle mr-2"></i>
            {{ session('success') }}
        </div>
    @endif

    @if($errors->any())
        <div class="mb-5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            <p class="mb-2 font-bold">
                <i class="fas fa-exclamation-circle mr-2"></i>
                Permohonan belum dapat dikirim.
            </p>
            <ul class="list-inside list-disc space-y-1">
                @foreach($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <!-- LAYOUT UTAMA -->
    <div class="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_288px]">

        <!-- KOLOM KIRI: FORMULIR -->
        <div class="w-full min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">

            <div class="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
                <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#347fa5]">
                    <i class="fas fa-clipboard-list"></i>
                </span>

                <div>
                    <h2 class="text-sm font-extrabold text-slate-800">
                        Formulir Permohonan
                    </h2>
                    <p class="mt-0.5 text-[11px] text-slate-400">
                        Lengkapi data secara berurutan untuk mengirim tiket.
                    </p>
                </div>
            </div>

            <form
                id="formPermohonan"
                action="{{ route('user.tickets.store') }}"
                method="POST"
                enctype="multipart/form-data"
                class="space-y-5"
            >
                @csrf

                <!-- 1. PILIH DINAS -->
                <div>
                    <label class="mb-2 block text-xs font-bold text-slate-800 md:text-sm">
                        1. Pilih Dinas / Instansi
                        <span class="text-rose-500">*</span>
                    </label>

                    <div class="relative">
                        <select
                            id="inputDinas"
                            name="dinas"
                            required
                            class="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.04)] outline-none transition focus:border-[#397fa5] focus:ring-2 focus:ring-[#397fa5]/15 cursor-pointer"
                        >
                            <option value="">Pilih dinas...</option>

                            @foreach($dinasList as $dinas)
                                <option
                                    value="{{ $dinas }}"
                                    {{ old('dinas') == $dinas ? 'selected' : '' }}
                                >
                                    {{ $dinas }}
                                </option>
                            @endforeach
                        </select>

                        <i class="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 pointer-events-none"></i>
                    </div>

                    @error('dinas')
                        <p class="mt-1.5 text-xs font-medium text-rose-500">
                            {{ $message }}
                        </p>
                    @enderror
                </div>

                <!-- 2. PILIH KATEGORI -->
                <div>
                    <label class="mb-2 block text-xs font-bold text-slate-800 md:text-sm">
                        2. Pilih Kategori Layanan
                        <span class="text-rose-500">*</span>
                    </label>

                    <div class="relative">
                        <select
                            id="inputKategori"
                            name="category_id"
                            disabled
                            required
                            class="w-full cursor-not-allowed appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-400 outline-none transition focus:border-[#397fa5] focus:ring-2 focus:ring-[#397fa5]/15"
                        >
                            <option value="">Pilih kategori...</option>

                            @foreach($categories as $cat)
                                <option
                                    value="{{ $cat->id }}"
                                    @disabled(!$cat->is_active)
                                    {{ $cat->is_active && old('category_id') == $cat->id ? 'selected' : '' }}
                                    @if(!$cat->is_active)
                                        style="color: #94a3b8; background-color: #f1f5f9;"
                                    @endif
                                >
                                    {{ $cat->name }}
                                    {{ $cat->is_active ? '' : '— Kategori Dinonaktifkan' }}
                                </option>
                            @endforeach
                        </select>

                        <i class="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 pointer-events-none"></i>
                    </div>

                    @error('category_id')
                        <p class="mt-1.5 text-xs font-medium text-rose-500">
                            {{ $message }}
                        </p>
                    @enderror
                </div>

                <!-- 3. PILIH SUB-LAYANAN -->
                <div>
                    <label class="mb-2 block text-xs font-bold text-slate-800 md:text-sm">
                        3. Pilih Sub-Layanan
                        <span class="text-rose-500">*</span>
                    </label>

                    <div class="relative">
                        <select
                            id="inputLayanan"
                            name="service_id"
                            disabled
                            required
                            class="w-full cursor-not-allowed appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-400 outline-none transition focus:border-[#397fa5] focus:ring-2 focus:ring-[#397fa5]/15"
                        >
                            <option value="">Pilih sub-layanan...</option>
                        </select>

                        <i class="fas fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 pointer-events-none"></i>
                    </div>

                    @error('service_id')
                        <p class="mt-1.5 text-xs font-medium text-rose-500">
                            {{ $message }}
                        </p>
                    @enderror

                    <p id="layananInfo" class="mt-1.5 text-[11px] text-slate-400">
                        Pilih kategori terlebih dahulu untuk melihat sub-layanan.
                    </p>
                </div>

                <!-- 4. PENJELASAN PERMOHONAN -->
                <div class="space-y-4">
                    <div>
                        <label class="mb-2 block text-xs font-bold text-slate-800 md:text-sm">
                            4. Penjelasan Permohonan
                            <span class="text-rose-500">*</span>
                        </label>

                        <!-- SUBJEK -->
                        <input
                            type="text"
                            id="inputSubject"
                            name="subject"
                            disabled
                            value="{{ old('subject') }}"
                            maxlength="255"
                            placeholder="Subjek / judul kendala (misal: Gangguan Koneksi Ruang Rapat Lt. 2)"
                            class="mb-3 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-400 outline-none transition focus:border-[#397fa5] focus:ring-2 focus:ring-[#397fa5]/15"
                        >

                        @error('subject')
                            <p class="mb-2 text-xs font-medium text-rose-500">
                                {{ $message }}
                            </p>
                        @enderror

                        <!-- DESKRIPSI -->
                        <textarea
                            id="inputPenjelasan"
                            name="description"
                            disabled
                            required
                            rows="4"
                            maxlength="5000"
                            placeholder="Jelaskan kendala atau kebutuhan Anda secara detail..."
                            class="w-full cursor-not-allowed resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-400 outline-none transition focus:border-[#397fa5] focus:ring-2 focus:ring-[#397fa5]/15"
                        >{{ old('description') }}</textarea>

                        <p class="mt-1.5 text-[11px] text-gray-400">
                            Sertakan ruangan/lokasi spesifik, kronologi kejadian, dan pesan galat bila ada.
                        </p>

                        @error('description')
                            <p class="mt-1 text-xs font-medium text-rose-500">
                                {{ $message }}
                            </p>
                        @enderror
                    </div>
                </div>

                <!-- 5. LAMPIRAN -->
                <div>
                    <label class="mb-2 block text-xs font-bold text-slate-800 md:text-sm">
                        5. Lampiran Berkas (Opsional)
                    </label>

                    <div class="relative flex items-center overflow-hidden rounded-xl border border-dashed border-slate-300 bg-slate-50/70 transition hover:bg-slate-50">
                        <input
                            type="file"
                            id="inputFile"
                            name="attachment"
                            accept=".pdf,.jpg,.jpeg,.png,.docx"
                            class="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                            title="Pilih File"
                        >

                        <div class="z-0 shrink-0 whitespace-nowrap border-r border-slate-300 bg-[#347fa5] px-5 py-3 text-xs font-bold text-white">
                            Choose File
                        </div>

                        <div id="fileName" class="z-0 w-full truncate px-4 py-3 text-xs text-slate-400">
                            No file chosen
                        </div>
                    </div>

                    <p class="mt-1.5 text-[11px] text-gray-400">
                        PDF, JPG, PNG, atau DOCX. Maksimal 10 MB.
                    </p>

                    @error('attachment')
                        <p class="mt-1 text-xs font-medium text-rose-500">
                            {{ $message }}
                        </p>
                    @enderror
                </div>

                <!-- TOMBOL -->
                <div class="flex items-center gap-3 pt-2">
                    <a
                        href="{{ route('user.tiket') }}"
                        class="rounded-xl border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-slate-600 shadow-sm transition hover:bg-slate-50"
                    >
                        Batal
                    </a>

                    <button
                        type="submit"
                        id="btnSubmit"
                        class="rounded-xl bg-[#347fa5] px-6 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#2c6a8c] focus:outline-none focus:ring-2 focus:ring-[#347fa5]/30 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <i class="fas fa-paper-plane mr-1"></i>
                        Kirim Permohonan
                    </button>
                </div>
            </form>
        </div>

        <!-- KOLOM KANAN: TRACKER -->
        <div class="h-fit w-full shrink-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 class="mb-6 text-sm font-extrabold text-slate-800">
                Alur Pengajuan
            </h2>

            <div class="relative flex flex-col gap-6">

                <!-- GARIS PENGHUBUNG -->
                <div class="absolute bottom-4 left-4 top-4 -z-0 w-0.5 bg-gray-100"></div>

                <!-- STEP 1 -->
                <div class="relative z-10 flex items-center gap-4">
                    <div
                        id="step1-icon"
                        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dce7ee] bg-[#edf3f7] text-sm font-bold text-[#526b7d] transition-all duration-300"
                    >
                        <span class="number">1</span>
                    </div>

                    <span id="step1-text" class="text-sm font-semibold text-[#647b8b] transition-colors duration-300">
                        Dinas / Instansi
                    </span>
                </div>

                <!-- STEP 2 -->
                <div class="relative z-10 flex items-center gap-4">
                    <div
                        id="step2-icon"
                        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dce7ee] bg-[#edf3f7] text-sm font-bold text-[#526b7d] transition-all duration-300"
                    >
                        <span class="number">2</span>
                    </div>

                    <span id="step2-text" class="text-sm font-semibold text-[#647b8b] transition-colors duration-300">
                        Kategori Layanan
                    </span>
                </div>

                <!-- STEP 3 -->
                <div class="relative z-10 flex items-center gap-4">
                    <div
                        id="step3-icon"
                        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dce7ee] bg-[#edf3f7] text-sm font-bold text-[#526b7d] transition-all duration-300"
                    >
                        <span class="number">3</span>
                    </div>

                    <span id="step3-text" class="text-sm font-semibold text-[#647b8b] transition-colors duration-300">
                        Sub-Layanan
                    </span>
                </div>

                <!-- STEP 4 -->
                <div class="relative z-10 flex items-center gap-4">
                    <div
                        id="step4-icon"
                        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dce7ee] bg-[#edf3f7] text-sm font-bold text-[#526b7d] transition-all duration-300"
                    >
                        <span class="number">4</span>
                    </div>

                    <span id="step4-text" class="text-sm font-semibold text-[#647b8b] transition-colors duration-300">
                        Penjelasan & Detail
                    </span>
                </div>

                <!-- STEP 5 -->
                <div class="relative z-10 flex items-center gap-4">
                    <div
                        id="step5-icon"
                        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dce7ee] bg-[#edf3f7] text-sm font-bold text-[#526b7d] transition-all duration-300"
                    >
                        <span class="number">5</span>
                    </div>

                    <span id="step5-text" class="text-sm font-semibold text-[#647b8b] transition-colors duration-300">
                        Lampiran (Opsional)
                    </span>
                </div>
            </div>

            <div class="mt-7 rounded-xl bg-blue-50 p-3">
                <p class="text-[11px] leading-relaxed text-[#397b9d]">
                    <i class="fas fa-info-circle mr-1"></i>
                    Lengkapi setiap tahapan agar permohonan dapat dikirim dan diproses oleh Helpdesk.
                </p>
            </div>
        </div>

    </div>
</div>

<!-- JAVASCRIPT -->

<script>
document.addEventListener('DOMContentLoaded', function () {
    const inputDinas = document.getElementById('inputDinas');
    const inputKategori = document.getElementById('inputKategori');
    const inputLayanan = document.getElementById('inputLayanan');
    const inputSubject = document.getElementById('inputSubject');
    const inputPenjelasan = document.getElementById('inputPenjelasan');
    const inputFile = document.getElementById('inputFile');
    const fileName = document.getElementById('fileName');
    const layananInfo = document.getElementById('layananInfo');

    const form = document.getElementById('formPermohonan');
    const btnSubmit = document.getElementById('btnSubmit');

    if (!form || !inputDinas || !inputKategori ||
        !inputLayanan || !inputSubject || !inputPenjelasan) {
        console.error('Elemen formulir SIGELATIK tidak ditemukan.');
        return;
    }

    // Data kategori beserta relasi sub-layanan dari Laravel
    const categories = @json($categories);

    // Data lama untuk memulihkan formulir jika validasi gagal
    const oldCategoryId = @json(old('category_id'));
    const oldServiceId = @json(old('service_id'));

    let isSubmitting = false;

    /*
    |--------------------------------------------------------------------------
    | AKTIF / NONAKTIF INPUT
    |--------------------------------------------------------------------------
    */

    function unlockInput(element) {
        if (!element) return;

        element.disabled = false;

        element.classList.remove(
            'bg-slate-50',
            'text-slate-400',
            'cursor-not-allowed'
        );

        element.classList.add(
            'bg-white',
            'text-slate-700'
        );

        element.style.opacity = '1';
        element.style.color = '#334155';

        if (element.tagName === 'SELECT') {
            element.style.cursor = 'pointer';
        }
    }

    function lockInput(element) {
        if (!element) return;

        element.disabled = true;

        element.classList.remove(
            'bg-white',
            'text-slate-700'
        );

        element.classList.add(
            'bg-slate-50',
            'text-slate-400',
            'cursor-not-allowed'
        );

        element.style.opacity = '1';
        element.style.color = '#94a3b8';
    }

    /*
    |--------------------------------------------------------------------------
    | TRACKER
    |--------------------------------------------------------------------------
    */

    function updateTracker(stepNumber, mode) {
        const icon = document.getElementById(`step${stepNumber}-icon`);
        const text = document.getElementById(`step${stepNumber}-text`);

        if (!icon || !text) return;

        if (mode === 'active' || mode === 'completed') {
            icon.style.backgroundColor = '#347fa5';
            icon.style.borderColor = '#347fa5';
            icon.style.color = '#ffffff';
            icon.style.boxShadow =
                '0 4px 10px rgba(52, 127, 165, 0.20)';

            text.style.color = '#1d405c';
            text.style.fontWeight = '700';
        } else {
            icon.style.backgroundColor = '#edf3f7';
            icon.style.borderColor = '#dce7ee';
            icon.style.color = '#526b7d';
            icon.style.boxShadow = 'none';

            text.style.color = '#647b8b';
            text.style.fontWeight = '600';
        }

        if (mode === 'completed') {
            icon.innerHTML =
                '<i class="fas fa-check text-xs" aria-hidden="true"></i>';
        } else {
            icon.innerHTML =
                `<span class="number">${stepNumber}</span>`;
        }
    }

    function resetTrackerFrom(stepNumber) {
        for (let i = stepNumber; i <= 5; i++) {
            updateTracker(i, 'inactive');
        }
    }

    /*
    |--------------------------------------------------------------------------
    | RESET FORM
    |--------------------------------------------------------------------------
    */

    function resetService() {
        inputLayanan.innerHTML =
            '<option value="">Pilih sub-layanan...</option>';

        lockInput(inputLayanan);

        if (layananInfo) {
            layananInfo.textContent =
                'Pilih kategori terlebih dahulu untuk melihat sub-layanan.';
        }
    }

    function renderServicesForCategory(category, selectedServiceId = null) {
        resetService();

        if (!category) return;

        // Jika kategori nonaktif, seluruh layanan ikut tidak tersedia.
        if (!category.is_active) {
            inputLayanan.innerHTML =
                '<option value="">Kategori dinonaktifkan — sub-layanan tidak tersedia</option>';

            lockInput(inputLayanan);

            if (layananInfo) {
                layananInfo.textContent =
                    'Kategori ini dinonaktifkan. Seluruh sub-layanan di dalamnya tidak tersedia.';
            }

            return;
        }

        const services = Array.isArray(category.services)
            ? category.services
            : [];

        if (services.length === 0) {
            inputLayanan.innerHTML =
                '<option value="">Belum ada sub-layanan tersedia</option>';

            if (layananInfo) {
                layananInfo.textContent =
                    'Kategori ini belum memiliki sub-layanan.';
            }

            return;
        }

        let activeCount = 0;
        let inactiveCount = 0;

        services.forEach(function (service) {
            const isActive = Number(service.is_active) === 1;

            if (isActive) {
                activeCount++;
            } else {
                inactiveCount++;
            }

            const option = document.createElement('option');

            option.value = service.id;
            option.disabled = !isActive;

            option.textContent = isActive
                ? service.name
                : service.name + ' — Layanan Dinonaktifkan';

            if (!isActive) {
                option.style.color = '#94a3b8';
                option.style.backgroundColor = '#f1f5f9';
            }

            inputLayanan.appendChild(option);
        });

        // Dropdown tetap dapat dibuka agar layanan nonaktif terlihat.
        // Namun option nonaktif tidak dapat dipilih.
        unlockInput(inputLayanan);

        if (layananInfo) {
            layananInfo.textContent =
                `${activeCount} sub-layanan aktif dan ${inactiveCount} sub-layanan nonaktif.`;
        }

        // Pulihkan pilihan lama hanya jika layanan masih aktif.
        if (selectedServiceId) {
            const selectedOption = Array.from(inputLayanan.options).find(
                option =>
                    option.value === String(selectedServiceId) &&
                    !option.disabled
            );

            if (selectedOption) {
                inputLayanan.value = String(selectedServiceId);
            }
        }
    }

    function resetDescription() {
        inputSubject.value = '';
        inputPenjelasan.value = '';

        lockInput(inputSubject);
        lockInput(inputPenjelasan);
    }

    /*
    |--------------------------------------------------------------------------
    | 1. PILIH DINAS
    |--------------------------------------------------------------------------
    */

    inputDinas.addEventListener('change', function () {
        if (!this.value) {
            inputKategori.value = '';

            lockInput(inputKategori);
            resetService();
            resetDescription();
            resetTrackerFrom(1);

            return;
        }

        unlockInput(inputKategori);

        updateTracker(1, 'completed');
        updateTracker(2, 'active');

        // Pilihan sebelumnya direset jika dinas berubah.
        inputKategori.value = '';

        resetService();
        resetDescription();
        resetTrackerFrom(3);
    });

    /*
    |--------------------------------------------------------------------------
    | 2. PILIH KATEGORI
    |--------------------------------------------------------------------------
    */

    inputKategori.addEventListener('change', function () {
        resetService();
        resetDescription();
        resetTrackerFrom(3);

        if (!this.value) {
            updateTracker(1, 'completed');
            updateTracker(2, 'active');
            return;
        }

        const category = categories.find(function (item) {
            return String(item.id) === String(inputKategori.value);
        });

        updateTracker(1, 'completed');
        updateTracker(2, 'completed');

        if (!category) {
            return;
        }

        if (!category.is_active) {
            renderServicesForCategory(category);

            if (layananInfo) {
                layananInfo.textContent =
                    'Kategori dinonaktifkan. Silakan pilih kategori aktif lainnya.';
            }

            return;
        }

        renderServicesForCategory(category);

        updateTracker(3, 'active');
    });

    /*
    |--------------------------------------------------------------------------
    | 3. PILIH SUB-LAYANAN
    |--------------------------------------------------------------------------
    */

    inputLayanan.addEventListener('change', function () {
        resetDescription();

        updateTracker(4, 'inactive');
        updateTracker(5, 'inactive');

        if (!this.value) {
            updateTracker(3, 'active');
            return;
        }

        unlockInput(inputSubject);
        unlockInput(inputPenjelasan);

        updateTracker(1, 'completed');
        updateTracker(2, 'completed');
        updateTracker(3, 'completed');
        updateTracker(4, 'active');

        inputSubject.focus();
    });

    /*
    |--------------------------------------------------------------------------
    | 4. PENJELASAN PERMOHONAN
    |--------------------------------------------------------------------------
    */

    inputPenjelasan.addEventListener('input', function () {
        if (this.value.trim().length > 0) {
            updateTracker(4, 'completed');
        } else {
            updateTracker(4, 'active');
        }
    });

    /*
    |--------------------------------------------------------------------------
    | 5. LAMPIRAN
    |--------------------------------------------------------------------------
    */

    if (inputFile) {
        inputFile.addEventListener('change', function () {
            if (this.files && this.files.length > 0) {
                const file = this.files[0];

                if (fileName) {
                    fileName.textContent = file.name;
                    fileName.classList.remove('text-gray-400');
                    fileName.classList.add('font-semibold');
                    fileName.style.color = '#1d405c';
                }

                updateTracker(5, 'completed');
            } else {
                if (fileName) {
                    fileName.textContent = 'No file chosen';
                    fileName.classList.remove('font-semibold');
                    fileName.classList.add('text-gray-400');
                    fileName.style.color = '';
                }

                updateTracker(5, 'inactive');
            }
        });
    }

    /*
    |--------------------------------------------------------------------------
    | PULIHKAN FORM SETELAH VALIDASI GAGAL
    |--------------------------------------------------------------------------
    */

   if (inputDinas.value) {
    unlockInput(inputKategori);
    updateTracker(1, 'completed');
    }

    if (oldCategoryId) {
        const category = categories.find(function (item) {
            return String(item.id) === String(oldCategoryId);
        });

        if (category && category.is_active) {
            inputKategori.value = String(oldCategoryId);

            updateTracker(2, 'completed');
            renderServicesForCategory(category, oldServiceId);
        } else if (category) {
            if (layananInfo) {
                layananInfo.textContent =
                    'Kategori yang sebelumnya dipilih sudah dinonaktifkan. Silakan pilih kategori aktif lainnya.';
            }
        }
    }

    const selectedService = inputLayanan.selectedOptions[0];

    if (
        oldServiceId &&
        selectedService &&
        !selectedService.disabled &&
        inputLayanan.value === String(oldServiceId)
    ) {
        unlockInput(inputSubject);
        unlockInput(inputPenjelasan);

        updateTracker(3, 'completed');
        updateTracker(4, 'active');
    }

    if (inputPenjelasan.value.trim().length > 0) {
        updateTracker(4, 'completed');
    }

    if (inputFile && inputFile.files.length > 0) {
        updateTracker(5, 'completed');
    }

    /*
    |--------------------------------------------------------------------------
    | VALIDASI DAN PENCEGAHAN DOUBLE SUBMIT
    |--------------------------------------------------------------------------
    */

    form.addEventListener('submit', function (event) {
        if (isSubmitting) {
            event.preventDefault();
            return;
        }

        if (
            !inputDinas.value ||
            !inputKategori.value ||
            !inputLayanan.value ||
            !inputPenjelasan.value.trim()
        ) {
            event.preventDefault();

            alert(
                'Mohon lengkapi dinas, kategori, sub-layanan, dan penjelasan permohonan.'
            );

            return;
        }

        if (!form.checkValidity()) {
            event.preventDefault();
            form.reportValidity();
            return;
        }

        isSubmitting = true;

        if (btnSubmit) {
            btnSubmit.disabled = true;

            btnSubmit.innerHTML =
                '<i class="fas fa-spinner fa-spin mr-2"></i> Mengirim Permohonan...';

            btnSubmit.classList.add(
                'opacity-70',
                'cursor-not-allowed'
            );
        }
    });

});
</script>
@endsection

