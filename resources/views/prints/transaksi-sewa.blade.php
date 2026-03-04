<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Print {{ $transaksi->kode_transaksi }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 24px;
            color: #111827;
        }
        .header {
            display: flex;
            justify-content: space-between;
            align-items: start;
            border-bottom: 2px solid #111827;
            padding-bottom: 12px;
            margin-bottom: 20px;
        }
        .title {
            margin: 0;
            font-size: 22px;
            font-weight: 700;
        }
        .muted {
            color: #4b5563;
            font-size: 12px;
        }
        .card {
            border: 1px solid #d1d5db;
            border-radius: 8px;
            padding: 14px;
            margin-bottom: 14px;
        }
        .grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
        }
        .label {
            font-size: 12px;
            color: #6b7280;
        }
        .value {
            font-size: 14px;
            font-weight: 600;
            margin-top: 2px;
        }
        .summary {
            margin-top: 16px;
            border-top: 1px dashed #9ca3af;
            padding-top: 12px;
        }
        .summary-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
        }
        .summary-total {
            font-size: 18px;
            font-weight: 700;
        }
        .sign {
            margin-top: 40px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
        }
        .sign-box {
            text-align: center;
        }
        .sign-space {
            height: 72px;
        }
        .print-actions {
            margin-bottom: 16px;
        }
        @media print {
            .print-actions {
                display: none;
            }
            body {
                margin: 0;
                padding: 16px;
            }
        }
    </style>
</head>
<body>
    <div class="print-actions">
        <button onclick="window.print()">Print</button>
    </div>

    <div class="header">
        <div>
            <h1 class="title">Bukti Transaksi Sewa</h1>
            <div class="muted">Kode: {{ $transaksi->kode_transaksi }}</div>
        </div>
        <div class="muted">Tanggal Cetak: {{ now()->format('d-m-Y H:i') }}</div>
    </div>

    <div class="card">
        <div class="grid">
            <div>
                <div class="label">Nama Pelanggan</div>
                <div class="value">{{ $transaksi->pelanggan->name ?? '-' }}</div>
            </div>
            <div>
                <div class="label">No. HP</div>
                <div class="value">{{ $transaksi->pelanggan->phone ?? '-' }}</div>
            </div>
            <div>
                <div class="label">Armada</div>
                <div class="value">
                    {{ $transaksi->armada->brand ?? '-' }} {{ $transaksi->armada->model ?? '' }} ({{ $transaksi->armada->plate_number ?? '-' }})
                </div>
            </div>
            <div>
                <div class="label">Periode Sewa</div>
                <div class="value">{{ $transaksi->start_date }} s/d {{ $transaksi->end_date }} ({{ $transaksi->rental_days }} hari)</div>
            </div>
            <div>
                <div class="label">Status Transaksi</div>
                <div class="value">{{ $transaksi->status }}</div>
            </div>
            <div>
                <div class="label">Status Pembayaran</div>
                <div class="value">{{ $transaksi->payment_status }}</div>
            </div>
        </div>

        <div class="summary">
            <div class="summary-row">
                <span>Harga Sewa / Hari</span>
                <span>Rp {{ number_format((float) $transaksi->daily_price, 0, ',', '.') }}</span>
            </div>
            <div class="summary-row">
                <span>Jumlah Hari</span>
                <span>{{ $transaksi->rental_days }} hari</span>
            </div>
            <div class="summary-row summary-total">
                <span>Total Bayar (Lunas)</span>
                <span>Rp {{ number_format((float) $transaksi->total_price, 0, ',', '.') }}</span>
            </div>
        </div>
    </div>

    <div class="card">
        <div class="label">Catatan</div>
        <div class="value">{{ $transaksi->notes ?: '-' }}</div>
    </div>

    <div class="sign">
        <div class="sign-box">
            <div>Pelanggan</div>
            <div class="sign-space"></div>
            <div>(___________________)</div>
        </div>
        <div class="sign-box">
            <div>Admin / Petugas</div>
            <div class="sign-space"></div>
            <div>(___________________)</div>
        </div>
    </div>
</body>
</html>

