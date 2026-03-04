import { Head, Link, router, usePage } from '@inertiajs/react';
import { Pencil, Plus, Printer, ReceiptText, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: dashboard() },
    { title: 'Transaksi Sewa', href: '/transaksi-sewa' },
];

type Transaksi = {
    id: number;
    kode_transaksi: string;
    start_date: string;
    end_date: string;
    rental_days: number;
    total_price: number;
    status: 'Booking' | 'Berjalan' | 'Selesai' | 'Batal';
    payment_status: 'Belum Bayar' | 'DP' | 'Lunas';
    pelanggan: { name: string; phone: string };
    armada: { plate_number: string; brand: string; model: string };
};

export default function Index({ transaksis }: { transaksis: Transaksi[] }) {
    const { flash } = usePage().props as any;
    const statuses: Array<Transaksi['status']> = ['Booking', 'Berjalan', 'Selesai', 'Batal'];

    const grouped = statuses.reduce((acc, status) => {
        acc[status] = transaksis.filter((item) => item.status === status);
        return acc;
    }, {} as Record<Transaksi['status'], Transaksi[]>);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Transaksi Sewa" />

            <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8 h-full bg-background mt-4 sm:mt-0 max-w-[1600px] w-full mx-auto">
                <div className="flex justify-between items-center mb-2">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Transaksi Sewa</h2>
                        <p className="text-muted-foreground text-sm">Kelola transaksi penyewaan motor.</p>
                    </div>
                    <Link href="/transaksi-sewa/create">
                        <Button className="bg-primary hover:bg-primary/90">
                            <Plus className="w-4 h-4 mr-2" />
                            Tambah Transaksi
                        </Button>
                    </Link>
                </div>

                {flash?.success && (
                    <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 p-4 rounded-lg text-sm font-medium">
                        {flash.success}
                    </div>
                )}

                {transaksis?.length === 0 ? (
                    <Card className="shadow-sm">
                        <CardContent className="py-12 text-muted-foreground">
                            <div className="flex flex-col items-center gap-2">
                                <ReceiptText className="w-8 h-8 opacity-20" />
                                <p>Belum ada transaksi sewa.</p>
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="w-full overflow-x-auto overscroll-x-contain touch-pan-x">
                        <div className="grid grid-flow-col auto-cols-[320px] xl:grid-flow-row xl:grid-cols-4 gap-4 min-w-max xl:min-w-0">
                            {statuses.map((status) => (
                                <Card key={status} className="shadow-sm">
                                    <CardHeader className="pb-3">
                                        <CardTitle className="text-base flex items-center justify-between">
                                            <span>{status}</span>
                                            <Badge variant="outline">{grouped[status].length}</Badge>
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        {grouped[status].length === 0 ? (
                                            <div className="text-sm text-muted-foreground border border-dashed rounded-md p-4 text-center">
                                                Tidak ada transaksi
                                            </div>
                                        ) : (
                                            grouped[status].map((item) => (
                                                <div key={item.id} className="border rounded-lg p-3 bg-card space-y-3">
                                                    <div className="flex items-start justify-between gap-2">
                                                        <div className="font-semibold text-sm">{item.kode_transaksi}</div>
                                                        <Badge variant="outline">{item.payment_status}</Badge>
                                                    </div>

                                                    <div className="text-sm">
                                                        <div className="font-medium">{item.pelanggan?.name}</div>
                                                        <div className="text-xs text-muted-foreground">{item.pelanggan?.phone}</div>
                                                    </div>

                                                    <div className="text-xs text-muted-foreground">
                                                        <div>{item.armada?.plate_number} - {item.armada?.brand} {item.armada?.model}</div>
                                                        <div>{item.start_date} s/d {item.end_date} ({item.rental_days} hari)</div>
                                                    </div>

                                                    <div className="text-sm font-semibold text-emerald-600">
                                                        Rp {Number(item.total_price).toLocaleString('id-ID')}
                                                    </div>

                                                    <div className="flex justify-end gap-2">
                                                        <a href={`/transaksi-sewa/${item.id}/print`} target="_blank" rel="noreferrer">
                                                            <Button variant="outline" size="icon" className="h-8 w-8 text-emerald-600">
                                                                <Printer className="w-4 h-4" />
                                                            </Button>
                                                        </a>
                                                        <Link href={`/transaksi-sewa/${item.id}/edit`}>
                                                            <Button variant="outline" size="icon" className="h-8 w-8 text-blue-600">
                                                                <Pencil className="w-4 h-4" />
                                                            </Button>
                                                        </Link>
                                                        <Button
                                                            variant="outline"
                                                            size="icon"
                                                            className="h-8 w-8 text-destructive"
                                                            onClick={() => {
                                                                if (confirm('Yakin ingin menghapus transaksi ini?')) {
                                                                    router.delete(`/transaksi-sewa/${item.id}`);
                                                                }
                                                            }}
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
