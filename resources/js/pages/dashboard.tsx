import { Head } from '@inertiajs/react';
import { FleetManagement } from '@/components/dashboard/fleet-management';
import { TopMetrics } from '@/components/dashboard/top-metrics';
import { TransactionsCustomers } from '@/components/dashboard/transactions-customers';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import type { BreadcrumbItem } from '@/types';

// Import our new specific dashboard components

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
    },
];

type DashboardProps = {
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
    fleet: {
        units: Array<{
            id: number;
            plate_number: string;
            brand: string;
            model: string;
            status: 'Tersedia' | 'Tersewa' | 'Servis';
            last_service_km: string | null;
            tax_expiry_date: string | null;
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
    transactions_customers: {
        recent_transactions: Array<{
            id: number;
            kode_transaksi: string;
            status: 'Booking' | 'Berjalan' | 'Selesai' | 'Batal';
            total_price: number;
            payment_status: 'Lunas';
            created_at: string;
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
            created_at: string;
        }>;
    };
};

export default function Dashboard({ metrics, fleet, transactions_customers }: DashboardProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            {/* Main Application Container styled with spacing and responsive padding */}
            <div className="flex flex-col gap-6 p-4 md:p-6 lg:p-8 h-full bg-background mt-4 sm:mt-0 max-w-[1600px] w-full mx-auto">
                <div className="mb-2">
                    <h2 className="text-2xl font-bold tracking-tight">Sewa Motor Dashboard</h2>
                    <p className="text-muted-foreground text-sm">Operasi bisnis real-time dan ringkasan kondisi armada Anda.</p>
                </div>

                {/* Section 1: KPI Statistics Metrics */}
                <section>
                    <TopMetrics metrics={metrics} />
                </section>

                {/* Section 2: Split 2 columns for Fleet and Transactions */}
                <section className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    <FleetManagement fleet={fleet} />
                    <TransactionsCustomers data={transactions_customers} />
                </section>

                <div className="h-2" />
            </div>
        </AppLayout>
    );
}
