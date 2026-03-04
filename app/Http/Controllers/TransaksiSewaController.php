<?php

namespace App\Http\Controllers;

use App\Models\Armada;
use App\Models\Pelanggan;
use App\Models\TransaksiSewa;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class TransaksiSewaController extends Controller
{
    public function index()
    {
        $transaksis = TransaksiSewa::with(['pelanggan', 'armada'])
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('TransaksiSewa/Index', [
            'transaksis' => $transaksis,
        ]);
    }

    public function create()
    {
        return Inertia::render('TransaksiSewa/Create', [
            'pelanggans' => Pelanggan::orderBy('name')->get(['id', 'name', 'phone']),
            'armadas' => Armada::orderBy('plate_number')->get(['id', 'plate_number', 'brand', 'model', 'daily_price', 'status']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $this->validateRequest($request);
        $this->ensureArmadaAvailability($validated, null);

        $validated['kode_transaksi'] = $this->generateKodeTransaksi();
        $validated['rental_days'] = $this->calculateRentalDays($validated['start_date'], $validated['end_date']);
        $validated['total_price'] = $validated['daily_price'] * $validated['rental_days'];
        $validated['payment_status'] = 'Lunas';
        $validated['deposit'] = $validated['total_price'];

        $transaksi = TransaksiSewa::create($validated);
        $this->syncArmadaStatus($transaksi->armada_id);

        return redirect()->route('transaksi-sewa.index')->with('success', 'Transaksi sewa berhasil ditambahkan.');
    }

    public function edit(TransaksiSewa $transaksi_sewa)
    {
        return Inertia::render('TransaksiSewa/Edit', [
            'transaksi' => $transaksi_sewa->load(['pelanggan', 'armada']),
            'pelanggans' => Pelanggan::orderBy('name')->get(['id', 'name', 'phone']),
            'armadas' => Armada::orderBy('plate_number')->get(['id', 'plate_number', 'brand', 'model', 'daily_price', 'status']),
        ]);
    }

    public function update(Request $request, TransaksiSewa $transaksi_sewa)
    {
        $validated = $this->validateRequest($request);
        $this->ensureArmadaAvailability($validated, $transaksi_sewa);
        $oldArmadaId = $transaksi_sewa->armada_id;

        $validated['rental_days'] = $this->calculateRentalDays($validated['start_date'], $validated['end_date']);
        $validated['total_price'] = $validated['daily_price'] * $validated['rental_days'];
        $validated['payment_status'] = 'Lunas';
        $validated['deposit'] = $validated['total_price'];

        $transaksi_sewa->update($validated);

        $this->syncArmadaStatus($oldArmadaId);
        $this->syncArmadaStatus($transaksi_sewa->armada_id);

        return redirect()->route('transaksi-sewa.index')->with('success', 'Transaksi sewa berhasil diperbarui.');
    }

    public function destroy(TransaksiSewa $transaksi_sewa)
    {
        $armadaId = $transaksi_sewa->armada_id;
        $transaksi_sewa->delete();
        $this->syncArmadaStatus($armadaId);

        return redirect()->route('transaksi-sewa.index')->with('success', 'Transaksi sewa berhasil dihapus.');
    }

    public function print(TransaksiSewa $transaksi_sewa)
    {
        $transaksi = $transaksi_sewa->load(['pelanggan', 'armada']);

        return view('prints.transaksi-sewa', [
            'transaksi' => $transaksi,
        ]);
    }

    private function validateRequest(Request $request): array
    {
        return $request->validate([
            'pelanggan_id' => 'required|exists:pelanggans,id',
            'armada_id' => 'required|exists:armadas,id',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'daily_price' => 'required|numeric|min:0',
            'status' => 'required|in:Booking,Berjalan,Selesai,Batal',
            'payment_status' => 'required|in:Lunas',
            'notes' => 'nullable|string',
        ]);
    }

    private function ensureArmadaAvailability(array $validated, ?TransaksiSewa $current): void
    {
        // Only active bookings should reserve a unit.
        if (! in_array($validated['status'], ['Booking', 'Berjalan'], true)) {
            return;
        }

        $armada = Armada::find($validated['armada_id']);

        if ($armada && $armada->status === 'Servis') {
            throw ValidationException::withMessages([
                'armada_id' => 'Armada sedang dalam status servis dan tidak bisa disewa.',
            ]);
        }

        $overlapQuery = TransaksiSewa::query()
            ->where('armada_id', $validated['armada_id'])
            ->whereIn('status', ['Booking', 'Berjalan'])
            ->whereDate('start_date', '<=', $validated['end_date'])
            ->whereDate('end_date', '>=', $validated['start_date']);

        if ($current) {
            $overlapQuery->where('id', '!=', $current->id);
        }

        if ($overlapQuery->exists()) {
            throw ValidationException::withMessages([
                'armada_id' => 'Armada sudah dipakai pada rentang tanggal tersebut.',
            ]);
        }
    }

    private function calculateRentalDays(string $startDate, string $endDate): int
    {
        return (int) Carbon::parse($startDate)->diffInDays(Carbon::parse($endDate)) + 1;
    }

    private function generateKodeTransaksi(): string
    {
        $datePrefix = now()->format('Ymd');
        $latestToday = TransaksiSewa::whereDate('created_at', now()->toDateString())->count() + 1;

        return 'TRX-' . $datePrefix . '-' . str_pad((string) $latestToday, 3, '0', STR_PAD_LEFT);
    }

    private function syncArmadaStatus(int $armadaId): void
    {
        $armada = Armada::find($armadaId);

        if (! $armada || $armada->status === 'Servis') {
            return;
        }

        $hasActiveTransaksi = TransaksiSewa::where('armada_id', $armadaId)
            ->whereIn('status', ['Booking', 'Berjalan'])
            ->exists();

        $armada->update([
            'status' => $hasActiveTransaksi ? 'Tersewa' : 'Tersedia',
        ]);
    }
}
