import { Head, Link, usePage, router } from '@inertiajs/react';
import { Car, Plus, Pencil, Trash2 } from "lucide-react"
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from "@/components/ui/card"
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: dashboard() },
    { title: 'Armada', href: '/armada' },
];

export default function Index({ armadas }: { armadas: any[] }) {
    const { flash } = usePage().props as any;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manajemen Armada" />

            <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8 h-full bg-background mt-4 sm:mt-0 max-w-[1600px] w-full mx-auto">
                <div className="flex justify-between items-center mb-2">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Manajemen Armada</h2>
                        <p className="text-muted-foreground text-sm">Kelola aset kendaraan, harga sewa, dan status unit.</p>
                    </div>
                    <Link href="/armada/create">
                        <Button className="bg-primary hover:bg-primary/90">
                            <Plus className="w-4 h-4 mr-2" />
                            Tambah Armada
                        </Button>
                    </Link>
                </div>

                {flash?.success && (
                    <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 p-4 rounded-lg text-sm font-medium">
                        {flash.success}
                    </div>
                )}

                <Card className="shadow-sm">
                    <CardContent className="p-0">
                        <div className="w-full overflow-x-auto overscroll-x-contain touch-pan-x">
                            <table className="min-w-[980px] w-full text-sm text-left">
                                <thead className="text-xs text-muted-foreground bg-muted/50 border-b">
                                    <tr>
                                        <th className="px-6 py-4 font-medium whitespace-nowrap">Foto</th>
                                        <th className="px-6 py-4 font-medium whitespace-nowrap">Plat / ID</th>
                                        <th className="px-6 py-4 font-medium whitespace-nowrap">Kendaraan</th>
                                        <th className="px-6 py-4 font-medium whitespace-nowrap">Harga/Hari</th>
                                        <th className="px-6 py-4 font-medium whitespace-nowrap">Status</th>
                                        <th className="px-6 py-4 font-medium whitespace-nowrap">Servis (KM)</th>
                                        <th className="px-6 py-4 font-medium text-right whitespace-nowrap">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {armadas?.length === 0 ? (
                                        <tr>
                                            <td colSpan={7} className="text-center py-10 text-muted-foreground">
                                                <div className="flex flex-col items-center gap-2">
                                                    <Car className="w-8 h-8 opacity-20" />
                                                    <p>Belum ada armada ditambahkan.</p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : armadas?.map((armada) => (
                                        <tr key={armada.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4">
                                                {armada.photo_url ? (
                                                    <img
                                                        src={armada.photo_url}
                                                        alt={`Foto ${armada.plate_number}`}
                                                        className="h-12 w-16 rounded-md border object-cover"
                                                    />
                                                ) : (
                                                    <div className="h-12 w-16 rounded-md border bg-muted/30 flex items-center justify-center text-[10px] text-muted-foreground">
                                                        No Foto
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 font-medium">{armada.plate_number}</td>
                                            <td className="px-6 py-4">
                                                <div className="font-semibold">{armada.brand} {armada.model}</div>
                                                <div className="text-xs text-muted-foreground">{armada.color} - {armada.year}</div>
                                            </td>
                                            <td className="px-6 py-4 text-emerald-600 font-semibold gap-1">
                                                Rp {Number(armada.daily_price).toLocaleString('id-ID')}
                                            </td>
                                            <td className="px-6 py-4">
                                                <Badge
                                                    variant="outline"
                                                    className={
                                                        armada.status === 'Tersedia' ? 'bg-emerald-500/15 text-emerald-600 border-emerald-200' :
                                                            armada.status === 'Tersewa' ? 'bg-amber-500/15 text-amber-600 border-amber-200' :
                                                                'bg-destructive/15 text-destructive border-destructive/20'
                                                    }
                                                >
                                                    {armada.status}
                                                </Badge>
                                            </td>
                                            <td className="px-6 py-4">{armada.last_service_km || '-'} KM</td>
                                            <td className="px-6 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <Link href={`/armada/${armada.id}/edit`}>
                                                        <Button variant="outline" size="icon" className="h-8 w-8 text-blue-600">
                                                            <Pencil className="w-4 h-4" />
                                                        </Button>
                                                    </Link>
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8 text-destructive"
                                                        onClick={() => {
                                                            if (confirm('Yakin ingin menghapus armada ini?')) {
                                                                router.delete(`/armada/${armada.id}`);
                                                            }
                                                        }}
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}

