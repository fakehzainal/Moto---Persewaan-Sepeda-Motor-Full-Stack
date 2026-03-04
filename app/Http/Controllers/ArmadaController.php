<?php

namespace App\Http\Controllers;

use App\Models\Armada;
use App\Http\Requests\StoreArmadaRequest;
use App\Http\Requests\UpdateArmadaRequest;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ArmadaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $armadas = Armada::orderBy('created_at', 'desc')->get();
        return Inertia::render('Armada/Index', [
            'armadas' => $armadas
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Armada/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'plate_number' => 'required|string|unique:armadas,plate_number',
            'brand' => 'required|string',
            'model' => 'required|string',
            'color' => 'nullable|string',
            'year' => 'nullable|integer',
            'daily_price' => 'required|numeric',
            'status' => 'required|in:Tersedia,Tersewa,Servis',
            'last_service_km' => 'nullable|integer|min:0',
            'tax_expiry_date' => 'nullable|date',
            'photo' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        if ($request->hasFile('photo')) {
            $validated['photo_path'] = $request->file('photo')->store('armada-photos', 'public');
        }

        unset($validated['photo']);

        Armada::create($validated);

        return redirect()->route('armada.index')->with('success', 'Armada berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Armada $armada)
    {
        return Inertia::render('Armada/Show', [
            'armada' => $armada
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Armada $armada)
    {
        return Inertia::render('Armada/Edit', [
            'armada' => $armada
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Armada $armada)
    {
        $validated = $request->validate([
            'plate_number' => 'required|string|unique:armadas,plate_number,' . $armada->id,
            'brand' => 'required|string',
            'model' => 'required|string',
            'color' => 'nullable|string',
            'year' => 'nullable|integer',
            'daily_price' => 'required|numeric',
            'status' => 'required|in:Tersedia,Tersewa,Servis',
            'last_service_km' => 'nullable|integer|min:0',
            'tax_expiry_date' => 'nullable|date',
            'photo' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'remove_photo' => 'nullable|boolean',
        ]);

        if (($validated['remove_photo'] ?? false) && $armada->photo_path) {
            Storage::disk('public')->delete($armada->photo_path);
            $validated['photo_path'] = null;
        }

        if ($request->hasFile('photo')) {
            if ($armada->photo_path) {
                Storage::disk('public')->delete($armada->photo_path);
            }

            $validated['photo_path'] = $request->file('photo')->store('armada-photos', 'public');
        }

        unset($validated['photo'], $validated['remove_photo']);

        $armada->update($validated);

        return redirect()->route('armada.index')->with('success', 'Data armada berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Armada $armada)
    {
        if ($armada->photo_path) {
            Storage::disk('public')->delete($armada->photo_path);
        }

        $armada->delete();

        return redirect()->route('armada.index')->with('success', 'Armada berhasil dihapus.');
    }
}
