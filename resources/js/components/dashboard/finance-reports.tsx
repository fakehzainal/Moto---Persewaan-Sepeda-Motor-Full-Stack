import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CreditCard, TrendingUp, Wallet, ArrowDownRight, ArrowUpRight } from "lucide-react"

export function FinanceReports() {
    return (
        <Card className="col-span-full md:col-span-1 lg:col-span-4 shadow-sm">
            <CardHeader>
                <CardTitle>Keuangan & Laporan</CardTitle>
                <CardDescription>
                    Pendapatan sewa, metode pembayaran, dan daftar piutang.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid gap-6 md:grid-cols-3">
                    {/* Laba Rugi */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-medium flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-emerald-500" />
                            Laba Rugi (Bulan Ini)
                        </h4>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center pb-2 border-b">
                                <span className="text-sm text-muted-foreground flex items-center gap-1"><ArrowUpRight className="w-3 h-3 text-emerald-500" /> Pendapatan Sewa</span>
                                <span className="font-semibold">Rp 24.500.000</span>
                            </div>
                            <div className="flex justify-between items-center pb-2 border-b">
                                <span className="text-sm text-muted-foreground flex items-center gap-1"><ArrowDownRight className="w-3 h-3 text-destructive" /> Biaya Operasional</span>
                                <span className="font-semibold text-destructive">- Rp 8.200.000</span>
                            </div>
                            <div className="flex justify-between items-center pt-2">
                                <span className="font-bold">Laba Bersih</span>
                                <span className="font-bold text-lg text-emerald-600">Rp 16.300.000</span>
                            </div>
                        </div>
                    </div>

                    {/* Metode Pembayaran */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-medium flex items-center gap-2">
                            <Wallet className="h-4 w-4 text-primary" />
                            Metode Pembayaran
                        </h4>
                        <div className="space-y-4 pt-1">
                            <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                    <span className="text-muted-foreground">Transfer Bank (BCA, Mandiri)</span>
                                    <span className="font-medium">65%</span>
                                </div>
                                <div className="w-full bg-muted rounded-full h-2">
                                    <div className="bg-primary h-2 rounded-full" style={{ width: '65%' }}></div>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                    <span className="text-muted-foreground">QRIS / E-Wallet</span>
                                    <span className="font-medium">25%</span>
                                </div>
                                <div className="w-full bg-muted rounded-full h-2">
                                    <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                    <span className="text-muted-foreground">Tunai</span>
                                    <span className="font-medium">10%</span>
                                </div>
                                <div className="w-full bg-muted rounded-full h-2">
                                    <div className="bg-amber-500 h-2 rounded-full" style={{ width: '10%' }}></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Piutang */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-medium flex items-center gap-2">
                            <CreditCard className="h-4 w-4 text-amber-500" />
                            Daftar Piutang
                        </h4>
                        <div className="space-y-2">
                            <div className="flex justify-between items-center p-2.5 border rounded-lg bg-card hover:bg-muted/50 transition-colors">
                                <div>
                                    <div className="text-sm font-medium">Jhon Doe (TRX-1015)</div>
                                    <div className="text-xs text-muted-foreground">Overtime 2 hari</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm font-bold text-amber-600">Rp 300.000</div>
                                    <Badge variant="outline" className="text-[10px] h-4 mt-1 border-amber-200 bg-amber-50">Belum Lunas</Badge>
                                </div>
                            </div>
                            <div className="flex justify-between items-center p-2.5 border rounded-lg bg-card hover:bg-muted/50 transition-colors">
                                <div>
                                    <div className="text-sm font-medium">Alex S. (TRX-1010)</div>
                                    <div className="text-xs text-muted-foreground">Klaim Servis Knalpot</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm font-bold text-amber-600">Rp 150.000</div>
                                    <Badge variant="outline" className="text-[10px] h-4 mt-1 border-amber-200 bg-amber-50">Menunggu</Badge>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
