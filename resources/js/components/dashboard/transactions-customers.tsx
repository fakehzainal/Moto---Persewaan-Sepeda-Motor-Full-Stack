import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type TransactionsCustomersProps = {
    data: {
        recent_transactions: Array<{
            id: number;
            kode_transaksi: string;
            status: 'Booking' | 'Berjalan' | 'Selesai' | 'Batal';
            total_price: number;
            payment_status: 'Lunas';
            pelanggan: {
                id: number;
                name: string;
                phone: string;
            } | null;
            armada: {
                id: number;
                brand: string;
                model: string;
            } | null;
        }>;
        recent_customers: Array<{
            id: number;
            name: string;
            phone: string;
        }>;
    };
};

function getInitials(name: string): string {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('');
}

function statusClass(status: 'Booking' | 'Berjalan' | 'Selesai' | 'Batal'): string {
    if (status === 'Berjalan') {
        return 'bg-primary/15 text-primary';
    }

    if (status === 'Selesai') {
        return 'bg-emerald-500/15 text-emerald-600';
    }

    if (status === 'Batal') {
        return 'bg-destructive/15 text-destructive';
    }

    return 'bg-blue-500/15 text-blue-600';
}

export function TransactionsCustomers({ data }: TransactionsCustomersProps) {
    return (
        <Card className="col-span-full md:col-span-1 lg:col-span-2 shadow-sm h-full">
            <CardHeader>
                <CardTitle>Transaksi & Pelanggan</CardTitle>
                <CardDescription>
                    Data transaksi dan pelanggan terbaru dari sistem.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-3">
                    <h4 className="text-sm font-medium">Transaksi Terbaru</h4>
                    {data.recent_transactions.length === 0 ? (
                        <div className="text-sm text-muted-foreground border border-dashed rounded-lg p-3 text-center">
                            Belum ada transaksi terbaru.
                        </div>
                    ) : (
                        data.recent_transactions.map((trx) => (
                            <div key={trx.id} className="flex flex-col gap-3 p-3 border rounded-lg bg-card/50 hover:bg-muted/30 transition-all">
                                <div className="flex items-center justify-between gap-2">
                                    <div className="font-semibold text-sm">{trx.kode_transaksi}</div>
                                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusClass(trx.status)}`}>
                                        {trx.status}
                                    </span>
                                </div>
                                <div className="text-xs text-muted-foreground">
                                    {trx.pelanggan?.name ?? '-'} - {trx.armada ? `${trx.armada.brand} ${trx.armada.model}` : '-'}
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="text-sm font-semibold text-emerald-600">
                                        Rp {Number(trx.total_price).toLocaleString('id-ID')}
                                    </div>
                                    <Badge variant="outline">{trx.payment_status}</Badge>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="space-y-3">
                    <h4 className="text-sm font-medium">Pelanggan Terbaru</h4>
                    {data.recent_customers.length === 0 ? (
                        <div className="text-sm text-muted-foreground border border-dashed rounded-lg p-3 text-center">
                            Belum ada pelanggan terbaru.
                        </div>
                    ) : (
                        data.recent_customers.map((customer) => (
                            <div key={customer.id} className="flex items-center gap-3 p-3 border rounded-lg bg-card/50 hover:bg-muted/30 transition-all">
                                <Avatar className="h-9 w-9 border">
                                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                                        {getInitials(customer.name)}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <div className="font-semibold text-sm">{customer.name}</div>
                                    <div className="text-xs text-muted-foreground">{customer.phone}</div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </CardContent>
        </Card>
    );
}

