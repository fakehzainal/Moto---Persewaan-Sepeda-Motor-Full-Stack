<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pelanggan extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'phone',
        'email',
        'address',
        'identity_number',
    ];

    public function transaksiSewas()
    {
        return $this->hasMany(TransaksiSewa::class);
    }
}
