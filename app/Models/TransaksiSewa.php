<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TransaksiSewa extends Model
{
    use HasFactory;

    protected $fillable = [
        'kode_transaksi',
        'pelanggan_id',
        'armada_id',
        'start_date',
        'end_date',
        'rental_days',
        'daily_price',
        'deposit',
        'total_price',
        'status',
        'payment_status',
        'notes',
    ];

    public function pelanggan()
    {
        return $this->belongsTo(Pelanggan::class);
    }

    public function armada()
    {
        return $this->belongsTo(Armada::class);
    }
}

