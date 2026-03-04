import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save } from "lucide-react"
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import type { BreadcrumbItem } from '@/types';

export default function Edit({ armada }: { armada: any }) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Armada', href: '/armada' },
        { title: 'Edit Armada', href: `/armada/${armada.id}/edit` },
    ];

    const { data, setData, post, processing, errors } = useForm({
        plate_number: armada.plate_number || '',
        brand: armada.brand || '',
        model: armada.model || '',
        color: armada.color || '',
        year: armada.year || '',
        daily_price: armada.daily_price || '',
        status: armada.status || 'Tersedia',
        last_service_km: armada.last_service_km || '',
        tax_expiry_date: armada.tax_expiry_date || '',
        photo: null as File | null,
        remove_photo: false,
        _method: 'put',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(`/armada/${armada.id}`, { forceFormData: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit Armada ${armada.plate_number}`} />

            <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8 h-full bg-background mt-4 sm:mt-0 max-w-[1200px] w-full mx-auto">
                <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-4">
                        <Link href="/armada">
                            <Button variant="outline" size="icon" className="h-8 w-8">
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                        </Link>
                        <div>
                            <h2 className="text-2xl font-bold tracking-tight">Edit Armada</h2>
                            <p className="text-muted-foreground text-sm">Perbarui data kendaraan {armada.plate_number}</p>
                        </div>
                    </div>
                </div>

                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Data Kendaraan</CardTitle>
                        <CardDescription>Ubah detail untuk kendaraan ini.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Baris 1 */}
                                <div className="space-y-2">
                                    <Label htmlFor="plate_number">Nomor Polisi (Plat) <span className="text-destructive">*</span></Label>
                                    <Input
                                        id="plate_number"
                                        value={data.plate_number}
                                        onChange={e => setData('plate_number', e.target.value)}
                                        className={errors.plate_number ? "border-destructive focus-visible:ring-destructive" : ""}
                                    />
                                    {errors.plate_number && <p className="text-sm text-destructive">{errors.plate_number}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="brand">Merek Kendaraan <span className="text-destructive">*</span></Label>
                                    <Input
                                        id="brand"
                                        value={data.brand}
                                        onChange={e => setData('brand', e.target.value)}
                                        className={errors.brand ? "border-destructive focus-visible:ring-destructive" : ""}
                                    />
                                    {errors.brand && <p className="text-sm text-destructive">{errors.brand}</p>}
                                </div>

                                {/* Baris 2 */}
                                <div className="space-y-2">
                                    <Label htmlFor="model">Model/Tipe <span className="text-destructive">*</span></Label>
                                    <Input
                                        id="model"
                                        value={data.model}
                                        onChange={e => setData('model', e.target.value)}
                                        className={errors.model ? "border-destructive focus-visible:ring-destructive" : ""}
                                    />
                                    {errors.model && <p className="text-sm text-destructive">{errors.model}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="color">Warna</Label>
                                    <Input
                                        id="color"
                                        value={data.color}
                                        onChange={e => setData('color', e.target.value)}
                                    />
                                </div>

                                {/* Baris 3 */}
                                <div className="space-y-2">
                                    <Label htmlFor="year">Tahun Pembuatan</Label>
                                    <Input
                                        id="year"
                                        type="number"
                                        value={data.year}
                                        onChange={e => setData('year', e.target.value)}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="daily_price">Harga Sewa per Hari (Rp) <span className="text-destructive">*</span></Label>
                                    <Input
                                        id="daily_price"
                                        type="number"
                                        value={data.daily_price}
                                        onChange={e => setData('daily_price', e.target.value)}
                                        className={errors.daily_price ? "border-destructive focus-visible:ring-destructive" : ""}
                                    />
                                    {errors.daily_price && <p className="text-sm text-destructive">{errors.daily_price}</p>}
                                </div>

                                {/* Baris 4 */}
                                <div className="space-y-2">
                                    <Label htmlFor="status">Status Unit</Label>
                                    <Select
                                        value={data.status}
                                        onValueChange={(value) => setData('status', value)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih Status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Tersedia">Tersedia</SelectItem>
                                            <SelectItem value="Tersewa">Tersewa</SelectItem>
                                            <SelectItem value="Servis">Dalam Servis</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="last_service_km">Odometer Servis Terakhir (KM)</Label>
                                    <Input
                                        id="last_service_km"
                                        value={data.last_service_km}
                                        onChange={e => setData('last_service_km', e.target.value)}
                                    />
                                </div>

                                {/* Baris 5 */}
                                <div className="space-y-2">
                                    <Label htmlFor="tax_expiry_date">Tanggal Berakhir Pajak (STNK)</Label>
                                    <Input
                                        id="tax_expiry_date"
                                        type="date"
                                        value={data.tax_expiry_date}
                                        onChange={e => setData('tax_expiry_date', e.target.value)}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="photo">Foto Armada</Label>
                                    <Input
                                        id="photo"
                                        type="file"
                                        accept="image/png,image/jpeg,image/jpg,image/webp"
                                        onChange={(e) => {
                                            setData('photo', e.target.files?.[0] ?? null);
                                            if (e.target.files?.[0]) {
                                                setData('remove_photo', false);
                                            }
                                        }}
                                    />
                                    <p className="text-xs text-muted-foreground">Format: JPG, PNG, WEBP. Maks 2MB.</p>
                                    {errors.photo && <p className="text-sm text-destructive">{errors.photo}</p>}

                                    {armada.photo_url && !data.photo && (
                                        <div className="space-y-3 pt-2">
                                            <img src={armada.photo_url} alt={`Foto ${armada.plate_number}`} className="h-28 w-44 rounded-md border object-cover" />
                                            <div className="flex items-center gap-2">
                                                <Checkbox
                                                    id="remove_photo"
                                                    checked={data.remove_photo}
                                                    onCheckedChange={(checked) => setData('remove_photo', checked === true)}
                                                />
                                                <Label htmlFor="remove_photo" className="font-normal">
                                                    Hapus foto saat simpan perubahan
                                                </Label>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-end pt-4 border-t">
                                <Button type="submit" disabled={processing} className="bg-primary hover:bg-primary/90">
                                    <Save className="w-4 h-4 mr-2" />
                                    {processing ? 'Menyimpan...' : 'Perbarui Armada'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
