<?php

use App\Models\Armada;
use App\Models\Pelanggan;
use App\Models\TransaksiSewa;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    $armadas = Armada::query()
        ->orderByRaw("CASE WHEN status = 'Tersedia' THEN 0 WHEN status = 'Tersewa' THEN 1 ELSE 2 END")
        ->orderBy('daily_price')
        ->orderBy('brand')
        ->limit(8)
        ->get([
            'id',
            'plate_number',
            'brand',
            'model',
            'color',
            'year',
            'daily_price',
            'status',
            'photo_path',
        ]);

    $stats = [
        'total_armada' => Armada::count(),
        'available_armada' => Armada::where('status', 'Tersedia')->count(),
        'rented_armada' => Armada::where('status', 'Tersewa')->count(),
        'service_armada' => Armada::where('status', 'Servis')->count(),
        'completed_transactions' => TransaksiSewa::where('status', 'Selesai')->count(),
    ];

    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
        'armadas' => $armadas,
        'stats' => $stats,
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        $totalArmada = Armada::count();
        $availableArmada = Armada::where('status', 'Tersedia')->count();
        $serviceArmada = Armada::where('status', 'Servis')->count();
        $rentedArmada = TransaksiSewa::where('status', 'Berjalan')
            ->distinct('armada_id')
            ->count('armada_id');
        $occupancyPercent = $totalArmada > 0 ? round(($rentedArmada / $totalArmada) * 100, 1) : 0;
        $monthlyRevenue = TransaksiSewa::where('status', '!=', 'Batal')
            ->whereYear('created_at', now()->year)
            ->whereMonth('created_at', now()->month)
            ->sum('total_price');
        $todayRevenue = TransaksiSewa::where('status', '!=', 'Batal')
            ->whereDate('created_at', now()->toDateString())
            ->sum('total_price');
        $dueTodayCount = TransaksiSewa::whereIn('status', ['Booking', 'Berjalan'])
            ->whereDate('end_date', now()->toDateString())
            ->count();
        $fleetUnits = Armada::orderBy('updated_at', 'desc')
            ->limit(8)
            ->get(['id', 'plate_number', 'brand', 'model', 'status', 'last_service_km', 'tax_expiry_date']);
        $serviceAlerts = Armada::whereNotNull('last_service_km')
            ->whereRaw('CAST(last_service_km AS UNSIGNED) >= ?', [20000])
            ->orderByRaw('CAST(last_service_km AS UNSIGNED) DESC')
            ->limit(3)
            ->get(['id', 'plate_number', 'last_service_km']);
        $taxAlerts = Armada::whereNotNull('tax_expiry_date')
            ->whereDate('tax_expiry_date', '<=', now()->addDays(7)->toDateString())
            ->orderBy('tax_expiry_date')
            ->limit(3)
            ->get(['id', 'plate_number', 'tax_expiry_date']);
        $recentTransactions = TransaksiSewa::with([
            'pelanggan:id,name,phone',
            'armada:id,brand,model',
        ])
            ->orderBy('created_at', 'desc')
            ->limit(1)
            ->get([
                'id',
                'kode_transaksi',
                'pelanggan_id',
                'armada_id',
                'status',
                'total_price',
                'payment_status',
                'created_at',
            ]);
        $recentCustomers = Pelanggan::orderBy('created_at', 'desc')
            ->limit(1)
            ->get(['id', 'name', 'phone', 'created_at']);

        return Inertia::render('dashboard', [
            'metrics' => [
                'total_armada' => $totalArmada,
                'available_armada' => $availableArmada,
                'service_armada' => $serviceArmada,
                'rented_armada' => $rentedArmada,
                'occupancy_percent' => $occupancyPercent,
                'monthly_revenue' => (float) $monthlyRevenue,
                'today_revenue' => (float) $todayRevenue,
                'due_today_count' => $dueTodayCount,
            ],
            'fleet' => [
                'units' => $fleetUnits,
                'service_alerts' => $serviceAlerts,
                'tax_alerts' => $taxAlerts,
            ],
            'transactions_customers' => [
                'recent_transactions' => $recentTransactions,
                'recent_customers' => $recentCustomers,
            ],
        ]);
    })->name('dashboard');

    Route::resource('armada', \App\Http\Controllers\ArmadaController::class)->except(['show']);
    Route::resource('pelanggan', \App\Http\Controllers\PelangganController::class)->except(['show']);
    Route::get('transaksi-sewa/{transaksi_sewa}/print', [\App\Http\Controllers\TransaksiSewaController::class, 'print'])->name('transaksi-sewa.print');
    Route::resource('transaksi-sewa', \App\Http\Controllers\TransaksiSewaController::class)->except(['show']);
});

require __DIR__ . '/settings.php';
