<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Armada extends Model
{
    /** @use HasFactory<\Database\Factories\ArmadaFactory> */
    use HasFactory;

    protected $fillable = [
        'plate_number',
        'brand',
        'model',
        'color',
        'year',
        'daily_price',
        'status',
        'last_service_km',
        'tax_expiry_date',
        'photo_path',
    ];

    protected $appends = [
        'photo_url',
    ];

    protected $casts = [
        'year' => 'integer',
        'daily_price' => 'decimal:2',
        'last_service_km' => 'integer',
    ];

    public function getPhotoUrlAttribute(): ?string
    {
        if (! $this->photo_path) {
            return null;
        }

        return Storage::url($this->photo_path);
    }

    public function transaksiSewas()
    {
        return $this->hasMany(TransaksiSewa::class);
    }
}
