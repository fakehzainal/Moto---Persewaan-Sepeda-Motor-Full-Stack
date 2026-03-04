import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import type { BreadcrumbItem } from '@/types';

type Pelanggan = {
    id: number;
    name: string;
    phone: string;
    email: string | null;
    identity_number: string | null;
    address: string | null;
};

export default function Edit({ pelanggan }: { pelanggan: Pelanggan }) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Pelanggan', href: '/pelanggan' },
        { title: 'Edit Pelanggan', href: `/pelanggan/${pelanggan.id}/edit` },
    ];

    const { data, setData, put, processing, errors } = useForm({
        name: pelanggan.name || '',
        phone: pelanggan.phone || '',
        email: pelanggan.email || '',
        identity_number: pelanggan.identity_number || '',
        address: pelanggan.address || '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/pelanggan/${pelanggan.id}`);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit Pelanggan ${pelanggan.name}`} />

            <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8 h-full bg-background mt-4 sm:mt-0 max-w-[1200px] w-full mx-auto">
                <div className="flex items-center gap-4">
                    <Link href="/pelanggan">
                        <Button variant="outline" size="icon" className="h-8 w-8">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Edit Pelanggan</h2>
                        <p className="text-muted-foreground text-sm">Perbarui data pelanggan {pelanggan.name}</p>
                    </div>
                </div>

                <Card className="shadow-sm">
                    <CardHeader>
                        <CardTitle>Informasi Pelanggan</CardTitle>
                        <CardDescription>Ubah data identitas dan kontak pelanggan.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Nama Lengkap <span className="text-destructive">*</span></Label>
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className={errors.name ? 'border-destructive focus-visible:ring-destructive' : ''}
                                    />
                                    {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="phone">No. HP <span className="text-destructive">*</span></Label>
                                    <Input
                                        id="phone"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        className={errors.phone ? 'border-destructive focus-visible:ring-destructive' : ''}
                                    />
                                    {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className={errors.email ? 'border-destructive focus-visible:ring-destructive' : ''}
                                    />
                                    {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="identity_number">No. KTP</Label>
                                    <Input
                                        id="identity_number"
                                        value={data.identity_number}
                                        onChange={(e) => setData('identity_number', e.target.value)}
                                        className={errors.identity_number ? 'border-destructive focus-visible:ring-destructive' : ''}
                                    />
                                    {errors.identity_number && <p className="text-sm text-destructive">{errors.identity_number}</p>}
                                </div>

                                <div className="space-y-2 md:col-span-2">
                                    <Label htmlFor="address">Alamat</Label>
                                    <Input
                                        id="address"
                                        value={data.address}
                                        onChange={(e) => setData('address', e.target.value)}
                                        className={errors.address ? 'border-destructive focus-visible:ring-destructive' : ''}
                                    />
                                    {errors.address && <p className="text-sm text-destructive">{errors.address}</p>}
                                </div>
                            </div>

                            <div className="flex justify-end pt-4 border-t">
                                <Button type="submit" disabled={processing} className="bg-primary hover:bg-primary/90">
                                    <Save className="w-4 h-4 mr-2" />
                                    {processing ? 'Menyimpan...' : 'Perbarui Pelanggan'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}

