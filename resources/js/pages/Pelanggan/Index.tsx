import { Head, Link, router, usePage } from '@inertiajs/react';
import { Pencil, Plus, Trash2, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import type { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: dashboard() },
    { title: 'Pelanggan', href: '/pelanggan' },
];

type Pelanggan = {
    id: number;
    name: string;
    phone: string;
    email: string | null;
    identity_number: string | null;
    address: string | null;
};

export default function Index({ pelanggans }: { pelanggans: Pelanggan[] }) {
    const { flash } = usePage().props as any;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Data Pelanggan" />

            <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8 h-full bg-background mt-4 sm:mt-0 max-w-[1600px] w-full mx-auto">
                <div className="flex justify-between items-center mb-2">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Data Pelanggan</h2>
                        <p className="text-muted-foreground text-sm">Kelola data pelanggan penyewa kendaraan.</p>
                    </div>
                    <Link href="/pelanggan/create">
                        <Button className="bg-primary hover:bg-primary/90">
                            <Plus className="w-4 h-4 mr-2" />
                            Tambah Pelanggan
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
                                        <th className="px-6 py-4 font-medium whitespace-nowrap">Nama</th>
                                        <th className="px-6 py-4 font-medium whitespace-nowrap">No. HP</th>
                                        <th className="px-6 py-4 font-medium whitespace-nowrap">Email</th>
                                        <th className="px-6 py-4 font-medium whitespace-nowrap">No. KTP</th>
                                        <th className="px-6 py-4 font-medium">Alamat</th>
                                        <th className="px-6 py-4 font-medium text-right whitespace-nowrap">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pelanggans?.length === 0 ? (
                                        <tr>
                                            <td colSpan={6} className="text-center py-10 text-muted-foreground">
                                                <div className="flex flex-col items-center gap-2">
                                                    <Users className="w-8 h-8 opacity-20" />
                                                    <p>Belum ada pelanggan ditambahkan.</p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : pelanggans.map((pelanggan) => (
                                        <tr key={pelanggan.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4 font-semibold">{pelanggan.name}</td>
                                            <td className="px-6 py-4">{pelanggan.phone}</td>
                                            <td className="px-6 py-4">{pelanggan.email || '-'}</td>
                                            <td className="px-6 py-4">{pelanggan.identity_number || '-'}</td>
                                            <td className="px-6 py-4 max-w-[300px] truncate">{pelanggan.address || '-'}</td>
                                            <td className="px-6 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <Link href={`/pelanggan/${pelanggan.id}/edit`}>
                                                        <Button variant="outline" size="icon" className="h-8 w-8 text-blue-600">
                                                            <Pencil className="w-4 h-4" />
                                                        </Button>
                                                    </Link>
                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8 text-destructive"
                                                        onClick={() => {
                                                            if (confirm('Yakin ingin menghapus pelanggan ini?')) {
                                                                router.delete(`/pelanggan/${pelanggan.id}`);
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

