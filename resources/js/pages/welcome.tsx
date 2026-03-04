import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Bike,
    //Calendar,
    CheckCircle2,
    Menu,
    MessageCircle,
    //Search,
    Shield,
    Truck,
} from 'lucide-react';
//import { useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
//import { Input } from '@/components/ui/input';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { dashboard, login, register } from '@/routes';

const whatsappNumber = '6281234567890';
const whatsappMessage =
    'Halo, saya mau sewa motor. Mohon info unit tersedia, harga, dan syaratnya.';
const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

const placeholderImage =
    'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80';

const trustCards = [
    {
        title: 'Kondisi Prima',
        text: 'Inspeksi harian dan servis berkala untuk setiap unit.',
    },
    {
        title: 'Perlengkapan Lengkap',
        text: '2 helm bersih dan jas hujan siap di setiap pemesanan.',
    },
    {
        title: 'Asuransi Termasuk',
        text: 'Pilihan proteksi untuk perjalanan lebih tenang.',
    },
    {
        title: 'Antar Gratis',
        text: 'Gratis antar jemput area kota sesuai jadwal.',
    },
] as const;

const rentalSteps = [
    {
        title: 'Pilih Motor',
        text: 'Pilih unit yang sesuai kebutuhan perjalanan Anda.',
    },
    {
        title: 'Verifikasi Dokumen',
        text: 'Kirim data KTP dan SIM untuk verifikasi cepat.',
    },
    {
        title: 'Konfirmasi & Bayar',
        text: 'Konfirmasi booking dan lakukan pembayaran.',
    },
    {
        title: 'Mulai Berkendara',
        text: 'Motor diantar dan siap langsung dipakai.',
    },
] as const;

const reviews = [
    {
        name: 'Alex Johnson',
        city: 'Singapore',
        quote: 'Unit bersih, respon cepat, dan pengantaran tepat waktu.',
    },
    {
        name: 'Sarah Lewis',
        city: 'Australia',
        quote: 'Proses booking simpel, motor nyaman dipakai touring.',
    },
    {
        name: 'Mark Davis',
        city: 'UK',
        quote: 'Pelayanan profesional dan harga transparan tanpa biaya tersembunyi.',
    },
] as const;

const faqItems = [
    {
        question: 'Dokumen apa saja yang dibutuhkan untuk sewa motor?',
        answer: 'Anda memerlukan KTP/paspor yang masih berlaku dan SIM aktif (SIM C atau setara). Untuk unit premium tertentu, kami mungkin meminta verifikasi kontak tambahan.',
    },
    {
        question: 'Apakah asuransi sudah termasuk dalam harga sewa?',
        answer: 'Perlindungan dasar sudah termasuk untuk dukungan operasional. Opsi perlindungan tambahan tersedia untuk mengurangi biaya pribadi saat terjadi kerusakan tidak sengaja.',
    },
    {
        question: 'Apakah motor bisa diantar ke lokasi saya?',
        answer: 'Bisa. Kami melayani antar ke hotel, stasiun, dan area bandara. Antar area pusat kota biasanya gratis, sedangkan area luar kota dapat dikenakan biaya tambahan.',
    },
    {
        question: 'Bagaimana jika saya perlu mengubah tanggal sewa?',
        answer: 'Anda bisa ajukan penjadwalan ulang lewat WhatsApp. Kami akan menyesuaikan booking berdasarkan ketersediaan unit dan mengonfirmasi selisih harga jika durasi sewa berubah.',
    },
] as const;

type ArmadaItem = {
    id: number;
    plate_number: string;
    brand: string;
    model: string;
    color: string | null;
    year: number | null;
    daily_price: string | number;
    status: 'Tersedia' | 'Tersewa' | 'Servis';
    photo_url?: string | null;
};

type LandingStats = {
    total_armada: number;
    available_armada: number;
    rented_armada: number;
    service_armada: number;
    completed_transactions: number;
};

type WelcomeProps = {
    canRegister?: boolean;
    armadas: ArmadaItem[];
    stats: LandingStats;
};

type PageProps = {
    auth: {
        user?: unknown;
    };
};

function formatRupiah(value: string | number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
    }).format(Number(value));
}

export default function Welcome({
    canRegister = true,
    armadas,
    //stats,
}: WelcomeProps) {
    const { auth } = usePage<PageProps>().props;
    //const [pickupLocation, setPickupLocation] = useState('');
    //const [selectedDates, setSelectedDates] = useState('');
    //const findMotorHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    //    `Halo, saya ingin cari motor.${pickupLocation ? ` Lokasi jemput: ${pickupLocation}.` : ''}${selectedDates ? ` Tanggal: ${selectedDates}.` : ''}`,
    //)}`;

    return (
        <>
            <Head title="Halaman Sewa Motor">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Lexend:wght@600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div
                className="min-h-screen bg-slate-50 text-slate-900 [&_[data-slot=card]]:border-slate-200 [&_[data-slot=card]]:bg-white [&_[data-slot=card]]:text-slate-900"
                style={{ fontFamily: '"Inter", sans-serif' }}
            >
                <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur">
                    <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
                        <div className="flex items-center gap-2">
                            <div className="rounded-full bg-blue-100 p-2 text-blue-700">
                                <Bike className="h-4 w-4" />
                            </div>
                            <span
                                className="font-bold tracking-wide"
                                style={{ fontFamily: '"Lexend", sans-serif' }}
                            >
                                MOTO
                            </span>
                        </div>

                        <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
                            <a href="#" className="font-medium text-blue-700">
                                Beranda
                            </a>
                            <a href="#fleet">Armada</a>
                            <a href="#how">Cara Kerja</a>
                            <a href="#reviews">Ulasan</a>
                        </nav>

                        <div className="flex items-center gap-2">
                            {auth.user ? (
                                <Button
                                    asChild
                                    size="sm"
                                    variant="outline"
                                    className="hidden rounded-full border-slate-300 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900 sm:inline-flex"
                                >
                                    <Link href={dashboard()}>Dashboard</Link>
                                </Button>
                            ) : (
                                <>
                                    <Button
                                        asChild
                                        size="sm"
                                        variant="outline"
                                        className="hidden rounded-full border-slate-300 bg-white text-slate-900 hover:bg-slate-100 hover:text-slate-900 sm:inline-flex"
                                    >
                                        <Link href={login()}>Masuk</Link>
                                    </Button>
                                    {canRegister && (
                                        <Button
                                            asChild
                                            size="sm"
                                            className="hidden rounded-full bg-[#0056D2] hover:bg-[#0048b2] sm:inline-flex"
                                        >
                                            <Link
                                                href={register()}
                                                className="text-white"
                                            >
                                                Sewa Sekarang
                                            </Link>
                                        </Button>
                                    )}
                                </>
                            )}
                            <Sheet>
                                <SheetTrigger asChild>
                                    <Button
                                        size="icon"
                                        variant="ghost"
                                        className="rounded-full md:hidden"
                                    >
                                        <Menu className="h-4 w-4" />
                                    </Button>
                                </SheetTrigger>
                                <SheetContent
                                    side="right"
                                    className="w-[85%] sm:max-w-xs"
                                >
                                    <SheetHeader>
                                        <SheetTitle>Menu</SheetTitle>
                                    </SheetHeader>
                                    <nav className="flex flex-col gap-2 px-4 pb-6 text-sm">
                                        <a
                                            className="rounded-md px-2 py-2 text-blue-700"
                                            href="#"
                                        >
                                            Beranda
                                        </a>
                                        <a
                                            className="rounded-md px-2 py-2 text-slate-700"
                                            href="#fleet"
                                        >
                                            Armada
                                        </a>
                                        <a
                                            className="rounded-md px-2 py-2 text-slate-700"
                                            href="#how"
                                        >
                                            Cara Kerja
                                        </a>
                                        <a
                                            className="rounded-md px-2 py-2 text-slate-700"
                                            href="#reviews"
                                        >
                                            Ulasan
                                        </a>
                                    </nav>
                                </SheetContent>
                            </Sheet>
                        </div>
                    </div>
                </header>

                <main className="mx-auto flex w-full max-w-5xl flex-col gap-20 px-4 pt-10 pb-16 sm:px-6">
                    <section className="space-y-8 text-center">
                        <Badge className="rounded-full bg-blue-100 px-4 py-1 text-blue-700 hover:bg-blue-100">
                            Rating 4,9 di Google Maps
                        </Badge>
                        <div className="space-y-4">
                            <h1
                                className="mx-auto max-w-2xl text-4xl leading-tight font-bold text-slate-900 sm:text-5xl"
                                style={{ fontFamily: '"Lexend", sans-serif' }}
                            >
                                Jelajahi Kota dengan Motor Premium yang Nyaman
                            </h1>
                            <p className="mx-auto max-w-2xl text-slate-600">
                                Sewa motor yang mudah, cepat, dan terjangkau
                                untuk perjalanan Anda. Pilih armada terbaik
                                kami, dari motor matic hingga touring.
                            </p>
                        </div>
                    </section>

                    <section id="fleet" className="space-y-8">
                        <div>
                            <h2
                                className="text-3xl font-bold"
                                style={{ fontFamily: '"Lexend", sans-serif' }}
                            >
                                Armada Unggulan
                            </h2>
                            <p className="mt-2 text-sm text-slate-600">
                                Pilihan motor favorit pelanggan untuk perjalanan
                                Anda.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {armadas.length > 0 ? (
                                armadas.map((bike, index) => (
                                    <Card
                                        key={bike.id}
                                        className="overflow-hidden rounded-3xl border-slate-200 bg-white"
                                    >
                                        <div className="grid gap-4 p-4 sm:grid-cols-[260px_1fr]">
                                            <div className="overflow-hidden rounded-2xl bg-slate-100">
                                                <img
                                                    src={
                                                        bike.photo_url ||
                                                        placeholderImage
                                                    }
                                                    alt={`${bike.brand} ${bike.model}`}
                                                    className="h-44 w-full object-cover"
                                                    loading="lazy"
                                                />
                                            </div>
                                            <div className="flex flex-col justify-between gap-3">
                                                <div className="space-y-3">
                                                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 uppercase">
                                                        <div className="flex items-center gap-3">
                                                            <span>
                                                                {bike.year ??
                                                                    'Tidak Ada'}
                                                            </span>
                                                            <span>
                                                                {bike.color ??
                                                                    'Skuter'}
                                                            </span>
                                                        </div>
                                                        <Badge
                                                            variant="secondary"
                                                            className={
                                                                index === 0
                                                                    ? 'bg-blue-100 text-blue-700'
                                                                    : 'bg-amber-100 text-amber-700'
                                                            }
                                                        >
                                                            {index === 0
                                                                ? 'Baru'
                                                                : 'Terlaris'}
                                                        </Badge>
                                                    </div>
                                                    <h3 className="text-2xl font-bold text-slate-900">
                                                        {bike.brand}{' '}
                                                        {bike.model}
                                                    </h3>
                                                    <p className="text-sm text-slate-600">
                                                        {bike.status ===
                                                        'Tersedia'
                                                            ? 'Siap jalan dan bisa langsung dipesan.'
                                                            : 'Sedang dipesan. Hubungi kami untuk jadwal berikutnya.'}
                                                    </p>
                                                </div>

                                                <div className="flex items-center justify-between">
                                                    <p className="text-2xl font-bold text-slate-900">
                                                        {formatRupiah(
                                                            bike.daily_price,
                                                        )}
                                                        <span className="text-sm font-normal text-slate-500">
                                                            /hari
                                                        </span>
                                                    </p>
                                                    <Button
                                                        size="icon"
                                                        variant="secondary"
                                                        className="rounded-full"
                                                    >
                                                        <ArrowRight className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                ))
                            ) : (
                                <Card className="rounded-3xl border-slate-200 bg-white">
                                    <CardContent className="py-8 text-center text-sm text-slate-600">
                                        Belum ada data motor pada database.
                                    </CardContent>
                                </Card>
                            )}
                        </div>

                        <div className="text-center text-sm font-semibold text-[#0056D2]">
                            Lihat Semua Armada
                        </div>
                    </section>

                    <section className="space-y-8">
                        <div className="text-center">
                            <h2
                                className="text-3xl font-bold"
                                style={{ fontFamily: '"Lexend", sans-serif' }}
                            >
                                Kenapa Pilih Kami
                            </h2>
                            <p className="mt-2 text-slate-600">
                                Kami mengutamakan keamanan dan kenyamanan di
                                setiap proses sewa.
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            {trustCards.map((item, index) => (
                                <Card
                                    key={item.title}
                                    className="rounded-3xl border-slate-200 text-center"
                                >
                                    <CardHeader>
                                        <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                                            {index === 0 && (
                                                <Shield className="h-5 w-5" />
                                            )}
                                            {index === 1 && (
                                                <CheckCircle2 className="h-5 w-5" />
                                            )}
                                            {index === 2 && (
                                                <Bike className="h-5 w-5" />
                                            )}
                                            {index === 3 && (
                                                <Truck className="h-5 w-5" />
                                            )}
                                        </div>
                                        <CardTitle className="text-lg">
                                            {item.title}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="text-sm text-slate-600">
                                        {item.text}
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </section>

                    <section id="how" className="space-y-8 text-center">
                        <div>
                            <h2
                                className="text-3xl font-bold"
                                style={{ fontFamily: '"Lexend", sans-serif' }}
                            >
                                Cara Sewa
                            </h2>
                            <p className="mt-2 text-slate-600">
                                Sewa motor impian Anda dalam empat langkah
                                mudah.
                            </p>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {rentalSteps.map((step, index) => (
                                <div key={step.title} className="space-y-3">
                                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0056D2] text-lg font-bold text-white">
                                        {index + 1}
                                    </div>
                                    <h3 className="font-bold text-slate-900">
                                        {step.title}
                                    </h3>
                                    <p className="text-sm text-slate-600">
                                        {step.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section id="reviews" className="space-y-8">
                        <div className="text-center">
                            <h2
                                className="text-3xl font-bold"
                                style={{ fontFamily: '"Lexend", sans-serif' }}
                            >
                                Kata Pelanggan Kami
                            </h2>
                            <p className="mt-2 text-slate-600">
                                Ulasan nyata dari pelanggan yang puas.
                            </p>
                        </div>

                        <div className="grid gap-4 md:grid-cols-3">
                            {reviews.map((item) => (
                                <Card
                                    key={item.name}
                                    className="rounded-3xl border-slate-200"
                                >
                                    <CardHeader className="space-y-3">
                                        <p className="text-amber-400">
                                            Nilai 5/5
                                        </p>
                                        <CardDescription className="text-sm text-slate-600">
                                            "{item.quote}"
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="font-semibold text-slate-900">
                                            {item.name}
                                        </p>
                                        <p className="text-sm text-slate-500">
                                            {item.city}
                                        </p>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </section>

                    <section className="space-y-8">
                        <div className="text-center">
                            <h2
                                className="text-3xl font-bold"
                                style={{ fontFamily: '"Lexend", sans-serif' }}
                            >
                                Pertanyaan yang Sering Ditanyakan
                            </h2>
                            <p className="mt-2 text-slate-600">
                                Semua hal penting tentang sewa motor di MOTO.
                            </p>
                        </div>

                        <div className="space-y-3">
                            {faqItems.map((item) => (
                                <details
                                    key={item.question}
                                    className="rounded-xl border border-slate-200 bg-white px-5 py-4"
                                >
                                    <summary className="cursor-pointer text-sm font-medium text-slate-800">
                                        {item.question}
                                    </summary>
                                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                        {item.answer}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </section>
                </main>

                <footer className="border-t border-slate-200 bg-slate-50">
                    <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-4 px-4 py-10 text-sm text-slate-500 sm:px-6">
                        <div
                            className="flex items-center gap-2 font-bold text-slate-900"
                            style={{ fontFamily: '"Lexend", sans-serif' }}
                        >
                            <Bike className="h-4 w-4 text-blue-700" /> MOTO
                        </div>
                        <div className="flex flex-wrap justify-center gap-5">
                            <span>Syarat</span>
                            <span>Privasi</span>
                            <span>Pertanyaan Umum</span>
                            <span>Instagram</span>
                            <span>Facebook</span>
                        </div>
                        <p>(c) 2026 MOTO Rentals. Hak cipta dilindungi.</p>
                    </div>
                </footer>

                <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="fixed right-5 bottom-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl"
                    aria-label="Hubungi WhatsApp"
                >
                    <MessageCircle className="h-7 w-7" />
                </a>
            </div>
        </>
    );
}
