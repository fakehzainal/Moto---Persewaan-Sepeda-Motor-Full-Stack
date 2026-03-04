import { AlertCircle, FileText, Wrench } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

type FleetProps = {
    fleet: {
        units: Array<{
            id: number;
            plate_number: string;
            brand: string;
            model: string;
            status: 'Tersedia' | 'Tersewa' | 'Servis';
        }>;
        service_alerts: Array<{
            id: number;
            plate_number: string;
            last_service_km: string | null;
        }>;
        tax_alerts: Array<{
            id: number;
            plate_number: string;
            tax_expiry_date: string | null;
        }>;
    };
};

export function FleetManagement({ fleet }: FleetProps) {
    return (
        <Card className="col-span-full md:col-span-1 lg:col-span-2 shadow-sm">
            <CardHeader>
                <CardTitle>Keadaan Armada (Fleet)</CardTitle>
                <CardDescription>
                    Status unit kendaraan, jadwal servis, dan masa berlaku dokumen.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    <div className="space-y-4">
                        <h4 className="text-sm font-medium flex items-center gap-2">
                            <Wrench className="h-4 w-4 text-muted-foreground" />
                            Status Unit
                        </h4>
                        <div className="grid gap-4 sm:grid-cols-2">
                            {fleet.units.length === 0 ? (
                                <div className="col-span-full text-sm text-muted-foreground border border-dashed rounded-lg p-4 text-center">
                                    Belum ada data armada.
                                </div>
                            ) : (
                                fleet.units.map((unit) => (
                                    <div key={unit.id} className="flex items-center justify-between p-3 border rounded-lg bg-card/50 hover:bg-muted/50 transition-colors">
                                        <div className="flex flex-col">
                                            <span className="font-semibold">{unit.plate_number}</span>
                                            <span className="text-xs text-muted-foreground">{unit.brand} {unit.model}</span>
                                        </div>
                                        <Badge
                                            variant={unit.status === 'Servis' ? 'destructive' : 'secondary'}
                                            className={
                                                unit.status === 'Tersedia'
                                                    ? 'bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/25 border-transparent'
                                                    : unit.status === 'Tersewa'
                                                        ? 'bg-amber-500/15 text-amber-600 hover:bg-amber-500/25 border-transparent'
                                                        : ''
                                            }
                                        >
                                            {unit.status}
                                        </Badge>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-medium flex items-center gap-2">
                            <AlertCircle className="h-4 w-4 text-muted-foreground" />
                            Notifikasi & Peringatan
                        </h4>
                        <div className="space-y-3">
                            {fleet.service_alerts.map((alert) => (
                                <div key={`service-${alert.id}`} className="flex gap-3 text-sm p-3 bg-amber-500/10 border border-amber-500/20 text-amber-600 rounded-lg">
                                    <Wrench className="h-4 w-4 shrink-0 mt-0.5" />
                                    <div>
                                        <span className="font-medium block">Servis Rutin: {alert.plate_number}</span>
                                        <span className="opacity-90">Odometer saat ini {alert.last_service_km ?? '-'} km.</span>
                                    </div>
                                </div>
                            ))}

                            {fleet.tax_alerts.map((alert) => (
                                <div key={`tax-${alert.id}`} className="flex gap-3 text-sm p-3 bg-destructive/10 border border-destructive/20 text-destructive rounded-lg">
                                    <FileText className="h-4 w-4 shrink-0 mt-0.5" />
                                    <div>
                                        <span className="font-medium block">Pajak STNK: {alert.plate_number}</span>
                                        <span className="opacity-90">Jatuh tempo pada {alert.tax_expiry_date ?? '-'}.</span>
                                    </div>
                                </div>
                            ))}

                            {fleet.service_alerts.length === 0 && fleet.tax_alerts.length === 0 && (
                                <div className="text-sm text-muted-foreground border border-dashed rounded-lg p-3 text-center">
                                    Tidak ada notifikasi armada saat ini.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
