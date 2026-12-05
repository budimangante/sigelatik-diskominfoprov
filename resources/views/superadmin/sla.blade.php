@extends('components.b-master')

@section('title', 'Monitoring SLA & Laporan')
@section('subtitle', 'Pemantauan pencapaian Service Level Agreement')

@section('content')
@php
    $typeLabels = [
        'respons' => 'SLA Respons',
        'penanganan' => 'SLA Penanganan',
    ];

    $levelLabels = [
        'dinas' => 'Per Dinas',
        'bidang' => 'Per Bidang',
        'teknisi' => 'Per Teknisi',
    ];

    $total = (int) ($data['total'] ?? 0);
    $tercapai = (int) ($data['tercapai'] ?? 0);
    $berjalan = (int) ($data['berjalan'] ?? 0);
    $terlampaui = (int) ($data['terlampaui'] ?? 0);
    $kepatuhan = (float) ($data['kepatuhan'] ?? 0);
    $rows = $data['rows'] ?? [];

    $monitoringRoute = 'sla.monitoring';
@endphp

<div class="min-h-screen bg-slate-50 p-4 md:p-6 lg:p-8">

    {{-- HEADER --}}
    <div class="mb-7">
        <div class="mb-3 flex items-center gap-2 text-sm text-slate-500">
            <span>Monitoring SLA & Laporan</span>
            <i class="fas fa-chevron-right text-[10px]"></i>
            <span class="font-semibold text-blue-700">{{ $title }}</span>
        </div>

        <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
                <h1 class="text-2xl font-bold text-slate-800 md:text-3xl">
                    {{ $title }}
                </h1>
                <p class="mt-2 text-sm text-slate-500">
                    Dashboard pemantauan pencapaian Service Level Agreement.
                </p>
            </div>

            <div class="flex flex-wrap gap-2">
                <a href="{{ route($monitoringRoute, ['type' => 'respons', 'level' => $level]) }}"
                   class="rounded-lg px-4 py-2.5 text-sm font-semibold transition
                   {{ $type === 'respons' ? 'bg-blue-700 text-white' : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50' }}">
                    <i class="fas fa-bolt mr-2"></i>SLA Respons
                </a>

                <a href="{{ route($monitoringRoute, ['type' => 'penanganan', 'level' => $level]) }}"
                   class="rounded-lg px-4 py-2.5 text-sm font-semibold transition
                   {{ $type === 'penanganan' ? 'bg-blue-700 text-white' : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50' }}">
                    <i class="fas fa-tools mr-2"></i>SLA Penanganan
                </a>
            </div>
        </div>

        {{-- TOMBOL DOWNLOAD LAPORAN --}}
        <div class="mt-5 flex flex-wrap gap-2">
            <button type="button"
                    onclick="downloadSlaPDF()"
                    class="inline-flex items-center gap-2 rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700">
                <i class="fas fa-file-pdf"></i>
                Download PDF
            </button>

            <button type="button"
                    onclick="downloadSlaExcel()"
                    class="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700">
                <i class="fas fa-file-excel"></i>
                Download Excel
            </button>
        </div>
    </div>

    {{-- NAVIGASI LEVEL --}}
    <div class="mb-6 rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
        <div class="flex flex-wrap gap-2">
            @foreach ($levelLabels as $key => $label)
                <a href="{{ route($monitoringRoute, ['type' => $type, 'level' => $key]) }}"
                   class="rounded-lg px-4 py-2.5 text-sm font-semibold transition
                   {{ $level === $key ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-200' : 'text-slate-500 hover:bg-slate-50' }}">
                    @if ($key === 'dinas')
                        <i class="fas fa-building mr-2"></i>
                    @elseif ($key === 'bidang')
                        <i class="fas fa-sitemap mr-2"></i>
                    @else
                        <i class="fas fa-user-cog mr-2"></i>
                    @endif
                    {{ $label }}
                </a>
            @endforeach
        </div>
    </div>

    {{-- KPI --}}
    <div class="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div class="flex items-center justify-between">
                <p class="text-sm font-medium text-slate-500">Total Evaluasi</p>
                <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <i class="fas fa-chart-column"></i>
                </span>
            </div>
            <h2 class="mt-3 text-3xl font-bold text-slate-800">{{ number_format($total) }}</h2>
            <p class="mt-1 text-xs text-slate-400">Total task yang dievaluasi</p>
        </div>

        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div class="flex items-center justify-between">
                <p class="text-sm font-medium text-slate-500">SLA Tercapai</p>
                <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <i class="fas fa-check-circle"></i>
                </span>
            </div>
            <h2 class="mt-3 text-3xl font-bold text-emerald-600">{{ number_format($tercapai) }}</h2>
            <p class="mt-1 text-xs text-slate-400">Memenuhi target SLA</p>
        </div>

        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div class="flex items-center justify-between">
                <p class="text-sm font-medium text-slate-500">Sedang Berjalan</p>
                <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <i class="fas fa-clock"></i>
                </span>
            </div>
            <h2 class="mt-3 text-3xl font-bold text-amber-600">{{ number_format($berjalan) }}</h2>
            <p class="mt-1 text-xs text-slate-400">Belum melewati target SLA</p>
        </div>

        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div class="flex items-center justify-between">
                <p class="text-sm font-medium text-slate-500">SLA Terlampaui</p>
                <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                    <i class="fas fa-exclamation-triangle"></i>
                </span>
            </div>
            <h2 class="mt-3 text-3xl font-bold text-rose-600">{{ number_format($terlampaui) }}</h2>
            <p class="mt-1 text-xs text-slate-400">Melewati target SLA</p>
        </div>

    </div>

    {{-- GRAFIK --}}
    <div class="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-3">

        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
            <div class="mb-5">
                <h2 class="font-bold text-slate-800">Distribusi {{ $title }}</h2>
                <p class="mt-1 text-xs text-slate-500">
                    Perbandingan status SLA berdasarkan {{ strtolower($levelLabels[$level]) }}.
                </p>
            </div>

            @if ($total > 0)
                <div class="relative h-[340px]">
                    <canvas id="slaMainChart"></canvas>
                </div>
            @else
                <div class="flex h-[340px] flex-col items-center justify-center text-center">
                    <i class="fas fa-chart-bar mb-3 text-3xl text-slate-300"></i>
                    <p class="font-semibold text-slate-600">Belum Ada Data Grafik</p>
                    <p class="mt-1 text-xs text-slate-400">Data evaluasi SLA belum tersedia.</p>
                </div>
            @endif
        </div>

        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 class="font-bold text-slate-800">Kepatuhan SLA</h2>
            <p class="mt-1 text-xs text-slate-500">
                Persentase evaluasi yang memenuhi target SLA.
            </p>

            @if (($tercapai + $terlampaui) > 0)
                <div class="relative mx-auto mt-5 h-[240px] max-w-[280px]">
                    <canvas id="slaComplianceChart"></canvas>
                </div>
                <div class="mt-4 text-center">
                    <p class="text-3xl font-bold text-blue-700">
                        {{ number_format($kepatuhan, 1) }}%
                    </p>
                    <p class="mt-1 text-xs text-slate-500">Tingkat kepatuhan</p>
                </div>
            @else
                <div class="flex h-[280px] flex-col items-center justify-center text-center">
                    <i class="fas fa-chart-pie mb-3 text-3xl text-slate-300"></i>
                    <p class="font-semibold text-slate-600">Belum Dapat Dievaluasi</p>
                    <p class="mt-1 text-xs text-slate-400">Belum ada evaluasi SLA selesai.</p>
                </div>
            @endif
        </div>

    </div>

    {{-- TABEL --}}
    <div class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div class="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h2 class="font-bold text-slate-800">Rincian Monitoring SLA</h2>
                <p class="mt-1 text-xs text-slate-500">
                    Detail evaluasi {{ strtolower($typeLabels[$type]) }}
                    berdasarkan {{ strtolower($levelLabels[$level]) }}.
                </p>
            </div>

            <span class="w-fit rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
                {{ count($rows) }} Kelompok Data
            </span>
        </div>

        <div class="overflow-x-auto">
            <table class="w-full whitespace-nowrap text-left text-sm">
                <thead class="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                        <th class="px-5 py-4">No.</th>
                        <th class="px-5 py-4">Nama {{ $levelLabels[$level] }}</th>
                        <th class="px-5 py-4 text-center">Total</th>
                        <th class="px-5 py-4 text-center">Tercapai</th>
                        <th class="px-5 py-4 text-center">Berjalan</th>
                        <th class="px-5 py-4 text-center">Terlampaui</th>
                        <th class="px-5 py-4 text-center">Kepatuhan</th>
                        <th class="px-5 py-4 text-center">Rata-rata Durasi</th>
                    </tr>
                </thead>

                <tbody class="divide-y divide-slate-100">
                    @forelse ($rows as $index => $row)
                        <tr class="transition hover:bg-slate-50">
                            <td class="px-5 py-4 text-slate-500">{{ $index + 1 }}</td>
                            <td class="px-5 py-4 font-semibold text-slate-800">{{ $row['name'] }}</td>
                            <td class="px-5 py-4 text-center">{{ number_format($row['total']) }}</td>
                            <td class="px-5 py-4 text-center font-semibold text-emerald-600">
                                {{ number_format($row['tercapai']) }}
                            </td>
                            <td class="px-5 py-4 text-center font-semibold text-amber-600">
                                {{ number_format($row['berjalan']) }}
                            </td>
                            <td class="px-5 py-4 text-center font-semibold text-rose-600">
                                {{ number_format($row['terlampaui']) }}
                            </td>
                            <td class="px-5 py-4 text-center">
                                @php
                                    $rowCompliance = (float) $row['kepatuhan'];
                                    $complianceClass = $rowCompliance >= 90
                                        ? 'bg-emerald-50 text-emerald-700'
                                        : ($rowCompliance >= 75
                                            ? 'bg-amber-50 text-amber-700'
                                            : 'bg-rose-50 text-rose-700');
                                @endphp
                                <span class="inline-flex rounded-full px-3 py-1 text-xs font-bold {{ $complianceClass }}">
                                    {{ number_format($rowCompliance, 1) }}%
                                </span>
                            </td>
                            <td class="px-5 py-4 text-center text-slate-600">
                                {{ number_format($row['rata_rata_menit'], 1) }} menit
                            </td>
                        </tr>
                    @empty
                        <tr>
                            <td colspan="8" class="px-5 py-14 text-center">
                                <i class="fas fa-folder-open mb-3 text-3xl text-slate-300"></i>
                                <p class="font-semibold text-slate-700">Belum Ada Data Monitoring</p>
                                <p class="mt-1 text-xs text-slate-400">
                                    Belum ditemukan data yang dapat dievaluasi.
                                </p>
                            </td>
                        </tr>
                    @endforelse
                </tbody>

                @if (count($rows) > 0)
                    <tfoot class="border-t border-slate-200 bg-slate-50">
                        <tr class="font-bold text-slate-700">
                            <td colspan="2" class="px-5 py-4">TOTAL</td>
                            <td class="px-5 py-4 text-center">{{ number_format($total) }}</td>
                            <td class="px-5 py-4 text-center text-emerald-600">{{ number_format($tercapai) }}</td>
                            <td class="px-5 py-4 text-center text-amber-600">{{ number_format($berjalan) }}</td>
                            <td class="px-5 py-4 text-center text-rose-600">{{ number_format($terlampaui) }}</td>
                            <td class="px-5 py-4 text-center text-blue-700">{{ number_format($kepatuhan, 1) }}%</td>
                            <td class="px-5 py-4 text-center">-</td>
                        </tr>
                    </tfoot>
                @endif
            </table>
        </div>
    </div>

</div>

{{-- LIBRARY UNTUK EXPORT --}}
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.4/jspdf.plugin.autotable.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>

{{-- DATA LAPORAN UNTUK EXPORT --}}
<script>
    const slaReport = {
        title: @json($title),
        type: @json($typeLabels[$type]),
        level: @json($levelLabels[$level]),
        date: new Date().toLocaleDateString('id-ID'),
        total: @json($total),
        tercapai: @json($tercapai),
        berjalan: @json($berjalan),
        terlampaui: @json($terlampaui),
        kepatuhan: @json($kepatuhan),
        rows: @json($rows)
    };

    function getSlaFilename(extension) {
        const date = new Date().toISOString().slice(0, 10);
        return `Laporan_SLA_{{ $type }}_{{ $level }}_${date}.${extension}`;
    }

    // ============================
    // DOWNLOAD PDF
    // ============================
    function downloadSlaPDF() {
        if (!window.jspdf || !window.jspdf.jsPDF) {
            alert('Library PDF belum berhasil dimuat. Periksa koneksi internet.');
            return;
        }

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF('landscape', 'mm', 'a4');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(16);
        doc.text('LAPORAN MONITORING SERVICE LEVEL AGREEMENT', 14, 16);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.text(`Jenis Monitoring: ${slaReport.type}`, 14, 24);
        doc.text(`Kategori: ${slaReport.level}`, 14, 30);
        doc.text(`Tanggal Laporan: ${slaReport.date}`, 14, 36);

        doc.autoTable({
            startY: 43,
            head: [['Total Evaluasi', 'SLA Tercapai', 'Sedang Berjalan', 'SLA Terlampaui', 'Kepatuhan']],
            body: [[
                slaReport.total,
                slaReport.tercapai,
                slaReport.berjalan,
                slaReport.terlampaui,
                `${Number(slaReport.kepatuhan).toFixed(1)}%`
            ]],
            theme: 'grid',
            headStyles: {
                fillColor: [37, 99, 235],
                textColor: 255
            },
            styles: {
                halign: 'center',
                fontSize: 9
            }
        });

        let nextY = doc.lastAutoTable.finalY + 10;

        // Masukkan grafik utama ke dalam PDF jika tersedia.
        const chartCanvas = document.getElementById('slaMainChart');

        if (chartCanvas) {
            const chartImage = chartCanvas.toDataURL('image/png', 1.0);

            doc.setFont('helvetica', 'bold');
            doc.setFontSize(11);
            doc.text('Visualisasi Monitoring SLA', 14, nextY);

            doc.addImage(chartImage, 'PNG', 14, nextY + 4, 130, 65);
            nextY += 75;
        }

        doc.autoTable({
            startY: nextY,
            head: [[
                'No.',
                'Nama Kelompok',
                'Total',
                'Tercapai',
                'Berjalan',
                'Terlampaui',
                'Kepatuhan',
                'Rata-rata Durasi'
            ]],
            body: slaReport.rows.map((row, index) => [
                index + 1,
                row.name ?? '-',
                row.total ?? 0,
                row.tercapai ?? 0,
                row.berjalan ?? 0,
                row.terlampaui ?? 0,
                `${Number(row.kepatuhan ?? 0).toFixed(1)}%`,
                `${Number(row.rata_rata_menit ?? 0).toFixed(1)} menit`
            ]),
            theme: 'striped',
            headStyles: {
                fillColor: [37, 99, 235],
                textColor: 255
            },
            styles: {
                fontSize: 8,
                cellPadding: 3
            },
            columnStyles: {
                0: { halign: 'center' },
                2: { halign: 'center' },
                3: { halign: 'center' },
                4: { halign: 'center' },
                5: { halign: 'center' },
                6: { halign: 'center' },
                7: { halign: 'center' }
            },
            didDrawPage: function () {
                const pageHeight = doc.internal.pageSize.height;
                const pageWidth = doc.internal.pageSize.width;

                doc.setFontSize(8);
                doc.setFont('helvetica', 'normal');
                doc.text(
                    `Laporan Monitoring SLA - ${slaReport.date}`,
                    14,
                    pageHeight - 8
                );

                doc.text(
                    `Halaman ${doc.internal.getNumberOfPages()}`,
                    pageWidth - 14,
                    pageHeight - 8,
                    { align: 'right' }
                );
            }
        });

        doc.save(getSlaFilename('pdf'));
    }

    // ============================
    // DOWNLOAD EXCEL
    // ============================
    function downloadSlaExcel() {
        if (typeof XLSX === 'undefined') {
            alert('Library Excel belum berhasil dimuat. Periksa koneksi internet.');
            return;
        }

        const workbook = XLSX.utils.book_new();

        // SHEET 1: RINGKASAN
        const summaryData = [
            ['LAPORAN MONITORING SERVICE LEVEL AGREEMENT'],
            [],
            ['Informasi Laporan', 'Keterangan'],
            ['Jenis Monitoring', slaReport.type],
            ['Kategori Monitoring', slaReport.level],
            ['Tanggal Laporan', slaReport.date],
            [],
            ['Indikator', 'Jumlah'],
            ['Total Evaluasi', slaReport.total],
            ['SLA Tercapai', slaReport.tercapai],
            ['Sedang Berjalan', slaReport.berjalan],
            ['SLA Terlampaui', slaReport.terlampaui],
            ['Kepatuhan SLA', `${Number(slaReport.kepatuhan).toFixed(1)}%`]
        ];

        const summarySheet = XLSX.utils.aoa_to_sheet(summaryData);

        summarySheet['!cols'] = [
            { wch: 25 },
            { wch: 30 }
        ];

        XLSX.utils.book_append_sheet(
            workbook,
            summarySheet,
            'Ringkasan'
        );

        // SHEET 2: DETAIL MONITORING
        const detailData = [
            [
                'No.',
                'Nama Kelompok',
                'Total',
                'Tercapai',
                'Berjalan',
                'Terlampaui',
                'Kepatuhan (%)',
                'Rata-rata Durasi (Menit)'
            ]
        ];

        slaReport.rows.forEach((row, index) => {
            detailData.push([
                index + 1,
                row.name ?? '-',
                Number(row.total ?? 0),
                Number(row.tercapai ?? 0),
                Number(row.berjalan ?? 0),
                Number(row.terlampaui ?? 0),
                Number(row.kepatuhan ?? 0),
                Number(row.rata_rata_menit ?? 0)
            ]);
        });

        const detailSheet = XLSX.utils.aoa_to_sheet(detailData);

        detailSheet['!cols'] = [
            { wch: 8 },
            { wch: 30 },
            { wch: 15 },
            { wch: 15 },
            { wch: 15 },
            { wch: 15 },
            { wch: 18 },
            { wch: 25 }
        ];

        XLSX.utils.book_append_sheet(
            workbook,
            detailSheet,
            'Detail Monitoring'
        );

        XLSX.writeFile(
            workbook,
            getSlaFilename('xlsx')
        );
    }
</script>

{{-- CHART.JS --}}
@if ($total > 0)
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

    <script>
        (() => {
            const initializeCharts = () => {
                if (typeof Chart === 'undefined') return;

                const level = @json($level);
                const labels = @json($data['labels'] ?? []);
                const tercapai = @json($data['tercapai_data'] ?? []);
                const berjalan = @json($data['berjalan_data'] ?? []);
                const terlampaui = @json($data['terlampaui_data'] ?? []);
                const kepatuhan = @json($data['kepatuhan_data'] ?? []);

                const mainCanvas = document.getElementById('slaMainChart');
                const complianceCanvas = document.getElementById('slaComplianceChart');

                const colors = {
                    tercapai: '#10b981',
                    berjalan: '#f59e0b',
                    terlampaui: '#ef4444',
                    kepatuhan: '#2563eb'
                };

                if (mainCanvas) {
                    let chartType = 'bar';
                    let chartLabels = labels;
                    let datasets = [];

                    const options = {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                position: 'bottom',
                                labels: {
                                    usePointStyle: true,
                                    padding: 20
                                }
                            }
                        }
                    };

                    if (level === 'dinas') {
                        chartType = 'doughnut';
                        chartLabels = ['Tercapai', 'Berjalan', 'Terlampaui'];

                        datasets = [{
                            label: 'Jumlah Evaluasi',
                            data: [
                                {{ $tercapai }},
                                {{ $berjalan }},
                                {{ $terlampaui }}
                            ],
                            backgroundColor: [
                                colors.tercapai,
                                colors.berjalan,
                                colors.terlampaui
                            ],
                            borderWidth: 0,
                            hoverOffset: 8
                        }];

                        options.cutout = '68%';
                    } else if (level === 'bidang') {
                        datasets = [
                            {
                                label: 'Tercapai',
                                data: tercapai,
                                backgroundColor: colors.tercapai,
                                borderRadius: 5
                            },
                            {
                                label: 'Berjalan',
                                data: berjalan,
                                backgroundColor: colors.berjalan,
                                borderRadius: 5
                            },
                            {
                                label: 'Terlampaui',
                                data: terlampaui,
                                backgroundColor: colors.terlampaui,
                                borderRadius: 5
                            }
                        ];

                        options.indexAxis = 'y';
                        options.scales = {
                            x: {
                                beginAtZero: true,
                                stacked: true,
                                ticks: { precision: 0 }
                            },
                            y: { stacked: true }
                        };
                    } else {
                        datasets = [{
                            label: 'Kepatuhan SLA (%)',
                            data: kepatuhan,
                            backgroundColor: colors.kepatuhan,
                            borderRadius: 5
                        }];

                        options.scales = {
                            y: {
                                beginAtZero: true,
                                max: 100,
                                ticks: {
                                    callback: value => value + '%'
                                }
                            }
                        };
                    }

                    new Chart(mainCanvas, {
                        type: chartType,
                        data: {
                            labels: chartLabels,
                            datasets: datasets
                        },
                        options: options
                    });
                }

                if (complianceCanvas && ({{ $tercapai + $terlampaui }}) > 0) {
                    new Chart(complianceCanvas, {
                        type: 'doughnut',
                        data: {
                            labels: ['Patuh', 'Tidak Patuh'],
                            datasets: [{
                                data: [
                                    {{ $kepatuhan }},
                                    {{ max(0, 100 - $kepatuhan) }}
                                ],
                                backgroundColor: ['#2563eb', '#e2e8f0'],
                                borderWidth: 0
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            cutout: '78%',
                            plugins: {
                                legend: { display: false },
                                tooltip: {
                                    callbacks: {
                                        label: context =>
                                            context.label + ': ' + context.raw + '%'
                                    }
                                }
                            }
                        }
                    });
                }
            };

            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', initializeCharts);
            } else {
                initializeCharts();
            }
        })();
    </script>
@endif
@endsection