import { Users, MapPin, Gauge, Bike } from 'lucide-react';
import { StatCard } from './stat-card';

type TopMetricsProps = {
    metrics: {
        total_armada: number;
        available_armada: number;
        service_armada: number;
        rented_armada: number;
        occupancy_percent: number;
        monthly_revenue: number;
        today_revenue: number;
        due_today_count: number;
    };
};

export function TopMetrics({ metrics }: TopMetricsProps) {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
                title="Total Armada"
                value={metrics.total_armada.toString()}
                description={`${metrics.available_armada} Tersedia, ${metrics.service_armada} Servis`}
                icon={<Bike className="h-4 w-4" />}
                trend={{ value: 12, label: 'vs bulan lalu', isPositive: true }}
            />
            <StatCard
                title="Motor Tersewa"
                value={metrics.rented_armada.toString()}
                description={`${metrics.occupancy_percent}% Okupansi`}
                icon={<Gauge className="h-4 w-4" />}
                trend={{ value: 4, label: 'vs bulan lalu', isPositive: true }}
            />
            <StatCard
                title="Pendapatan (Bulan Ini)"
                value={`Rp ${metrics.monthly_revenue.toLocaleString('id-ID')}`}
                description={`Rp ${metrics.today_revenue.toLocaleString('id-ID')} Hari Ini`}
                icon={<MapPin className="h-4 w-4" />}
                trend={{
                    value: 1.2,
                    label: 'vs bulan lalu',
                    isPositive: false,
                }}
                //className="bg-primary/5 border-primary/20"
            />
            <StatCard
                title="Jadwal Kembali Hari Ini"
                value={`${metrics.due_today_count} Unit`}
                description="Berdasarkan tanggal selesai hari ini"
                icon={<Users className="h-4 w-4" />}
            />
        </div>
    );
}
