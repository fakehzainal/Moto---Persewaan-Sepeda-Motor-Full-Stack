import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Navigation, SignalHigh } from "lucide-react"

export function GpsMonitoring() {
    return (
        <Card className="col-span-full md:col-span-1 lg:col-span-2 shadow-sm relative overflow-hidden">
            <CardHeader className="pb-4 border-b">
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle>Monitoring Keamanan (GPS)</CardTitle>
                        <CardDescription className="pt-1">
                            Peta Real-time & Geofencing
                        </CardDescription>
                    </div>
                    <Badge variant="outline" className="animate-pulse bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                        <SignalHigh className="h-3 w-3 mr-1" />
                        Live
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="p-0">
                <div className="relative h-[280px] w-full bg-accent/20 flex flex-col justify-center items-center">
                    {/* Mocking a map graphic with gradients & grids */}
                    <div className="absolute inset-0 z-0 opactiy-20" style={{ backgroundImage: 'radial-gradient(circle, var(--color-primary) 1px, transparent 1px)', backgroundSize: '24px 24px', opacity: 0.05 }} />

                    {/* Geofencing Area Highlight */}
                    <div className="absolute w-[200px] h-[200px] rounded-full border border-primary border-dashed bg-primary/5 animate-[pulse_4s_ease-in-out_infinite]" />

                    {/* Simulated Live Trackers */}
                    <div className="absolute top-[30%] left-[40%] group cursor-pointer z-10 hover:z-20 transition-all">
                        <div className="bg-background border rounded-lg shadow-xl p-2 mb-2 w-[140px] hidden group-hover:block transition-all text-xs z-20 tooltip">
                            <p className="font-semibold pb-1 border-b">TRX-1029 (Budi S)</p>
                            <p className="text-muted-foreground pt-1 flex items-center gap-1"><Navigation className="w-3 h-3 text-emerald-500" /> Jl. Raya Kuta 45</p>
                        </div>
                        <div className="relative">
                            <span className="absolute -inset-1 rounded-full bg-emerald-500/50 animate-ping" />
                            <div className="bg-emerald-500 rounded-full p-2 relative">
                                <MapPin className="h-4 w-4 text-white" />
                            </div>
                        </div>
                    </div>

                    <div className="absolute bottom-[20%] right-[30%] group cursor-pointer z-10 hover:z-20 transition-all">
                        <div className="bg-background border rounded-lg shadow-xl p-2 pb-1 mb-2 w-[140px] hidden group-hover:block transition-all text-xs z-20">
                            <p className="font-semibold text-destructive pb-1 border-b">TRX-1028 (Siti R)</p>
                            <p className="text-muted-foreground pt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3 text-destructive" /> Keluar Batas Kota</p>
                        </div>
                        <div className="relative">
                            <span className="absolute -inset-1 rounded-full bg-destructive/50 animate-ping" />
                            <div className="bg-destructive rounded-full p-2 relative">
                                <MapPin className="h-4 w-4 text-white" />
                            </div>
                        </div>
                    </div>

                    <div className="absolute top-[40%] right-[20%] group cursor-pointer z-10 hover:z-20 transition-all opacity-80">
                        <div className="bg-muted rounded-full p-1.5 border relative">
                            <div className="h-3 w-3 bg-primary rounded-full" />
                        </div>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-background to-transparent pointer-events-none">
                    </div>
                    <div className="absolute bottom-4 left-4 z-20 w-[90%] flex justify-between">
                        <span className="text-xs font-semibold px-2 py-1 bg-background/80 backdrop-blur-sm rounded border">Status: Normal = 82 | Peringatan = 1</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

// Needed to import alert circle here for mock error tracker
import { AlertCircle } from "lucide-react"
