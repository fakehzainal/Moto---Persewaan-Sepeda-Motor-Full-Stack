import { Bike } from 'lucide-react';

export default function AppLogo() {
    return (
        <>
            <div className="rounded-full bg-blue-100 p-2 text-blue-700">
                <Bike className="h-4 w-4" />
            </div>
            <span
                className="font-bold tracking-wide"
                style={{ fontFamily: '"Lexend", sans-serif' }}
            >
                MOTO
            </span>
        </>
    );
}
