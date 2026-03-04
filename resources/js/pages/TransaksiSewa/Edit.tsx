import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import type { BreadcrumbItem } from '@/types';

type Pelanggan = { id: number; name: string; phone: string };
type Armada = { id: number; plate_number: string; brand: string; model: string; daily_price: string; status: string };
type Transaksi = {
    id: number;
    kode_transaksi: string;
    pelanggan_id: number;
    armada_id: number;
    start_date: string;
    end_date: string;
    daily_price: string;
    status: string;
    payment_status: string;
    notes: string | null;
};

export default function Edit({ transaksi, pelanggans, armadas }: { transaksi: Transaksi; pelanggans: Pelanggan[]; armadas: Armada[] }) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Transaksi Sewa', href: '/transaksi-sewa' },
        { title: 'Edit Transaksi', href: `/transaksi-sewa/${transaksi.id}/edit` },
    ];

    const { data, setData, put, processing, errors } = useForm({
        pelanggan_id: transaksi.pelanggan_id.toString(),
        armada_id: transaksi.armada_id.toString(),
        start_date: transaksi.start_date,
        end_date: transaksi.end_date,
        daily_price: transaksi.daily_price?.toString() ?? '',
        status: transaksi.status,
        payment_status: 'Lunas',
        notes: transaksi.notes ?? '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/transaksi-sewa/${transaksi.id}`);
    };

    const selectedArmada = armadas.find((item) => item.id === Number(data.armada_id));
    const rentalDays = data.start_date && data.end_date
        ? Math.max(1, Math.floor((new Date(data.end_date).getTime() - new Date(data.start_date).getTime()) / (1000 * 60 * 60 * 24)) + 1)
        : 0;
    const totalPrice = rentalDays > 0 && Number(data.daily_price) > 0 ? rentalDays * Number(data.daily_price) : 0;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit ${transaksi.kode_transaksi}`} />

            <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8 h-full bg-background mt-4 sm:mt-0 max-w-[1200px] w-full mx-auto">
                <div className="flex items-center gap-4">
                    <Link href="/transaksi-sewa">
                        <Button variant="outline" size="icon" className="h-8 w-8">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Edit Transaksi Sewa</h2>
                        <p className="text-muted-foreground text-sm">Kode transaksi: {transaksi.kode_transaksi}</p>
                    </div>
                </div>

                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Data Transaksi</CardTitle>
                        <CardDescription>Perbarui detail penyewaan motor.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="pelanggan_id">Pelanggan <span className="text-destructive">*</span></Label>
                                    <Select value={data.pelanggan_id} onValueChange={(value) => setData('pelanggan_id', value)}>
                                        <SelectTrigger id="pelanggan_id">
                                            <SelectValue placeholder="Pilih pelanggan" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {pelanggans.map((item) => (
                                                <SelectItem key={item.id} value={item.id.toString()}>
                                                    {item.name} - {item.phone}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.pelanggan_id && <p className="text-sm text-destructive">{errors.pelanggan_id}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="armada_id">Armada <span className="text-destructive">*</span></Label>
                                    <Select
                                        value={data.armada_id}
                                        onValueChange={(value) => {
                                            setData('armada_id', value);
                                            const selected = armadas.find((item) => item.id === Number(value));
                                            setData('daily_price', selected?.daily_price?.toString() ?? '');
                                        }}
                                    >
                                        <SelectTrigger id="armada_id">
                                            <SelectValue placeholder="Pilih armada" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {armadas.map((item) => (
                                                <SelectItem key={item.id} value={item.id.toString()}>
                                                    {item.plate_number} - {item.brand} {item.model} ({item.status})
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    {errors.armada_id && <p className="text-sm text-destructive">{errors.armada_id}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="start_date">Tanggal Mulai <span className="text-destructive">*</span></Label>
                                    <Input id="start_date" type="date" value={data.start_date} onChange={(e) => setData('start_date', e.target.value)} />
                                    {errors.start_date && <p className="text-sm text-destructive">{errors.start_date}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="end_date">Tanggal Selesai <span className="text-destructive">*</span></Label>
                                    <Input id="end_date" type="date" value={data.end_date} onChange={(e) => setData('end_date', e.target.value)} />
                                    {errors.end_date && <p className="text-sm text-destructive">{errors.end_date}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="daily_price">Harga Sewa / Hari <span className="text-destructive">*</span></Label>
                                    <Input id="daily_price" type="number" value={data.daily_price} onChange={(e) => setData('daily_price', e.target.value)} />
                                    {errors.daily_price && <p className="text-sm text-destructive">{errors.daily_price}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="status">Status Transaksi</Label>
                                    <Select value={data.status} onValueChange={(value) => setData('status', value)}>
                                        <SelectTrigger id="status">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Booking">Booking</SelectItem>
                                            <SelectItem value="Berjalan">Berjalan</SelectItem>
                                            <SelectItem value="Selesai">Selesai</SelectItem>
                                            <SelectItem value="Batal">Batal</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="payment_status">Status Pembayaran</Label>
                                    <Input id="payment_status" value="Lunas" readOnly />
                                    <p className="text-xs text-muted-foreground">Pembayaran selalu penuh dan sama dengan total harga sewa.</p>
                                    {errors.payment_status && <p className="text-sm text-destructive">{errors.payment_status}</p>}
                                </div>

                                <div className="space-y-2 md:col-span-2">
                                    <Label htmlFor="notes">Catatan</Label>
                                    <Input id="notes" value={data.notes} onChange={(e) => setData('notes', e.target.value)} />
                                    {errors.notes && <p className="text-sm text-destructive">{errors.notes}</p>}
                                </div>
                            </div>

                            <div className="rounded-lg border p-4 bg-muted/30 text-sm space-y-1">
                                <p><span className="font-medium">Armada:</span> {selectedArmada ? `${selectedArmada.plate_number} - ${selectedArmada.brand} ${selectedArmada.model}` : '-'}</p>
                                <p><span className="font-medium">Durasi:</span> {rentalDays || 0} hari</p>
                                <p><span className="font-medium">Estimasi Total:</span> Rp {Number(totalPrice).toLocaleString('id-ID')}</p>
                            </div>

                            <div className="flex justify-end pt-4 border-t">
                                <Button type="submit" disabled={processing} className="bg-primary hover:bg-primary/90">
                                    <Save className="w-4 h-4 mr-2" />
                                    {processing ? 'Menyimpan...' : 'Perbarui Transaksi'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
