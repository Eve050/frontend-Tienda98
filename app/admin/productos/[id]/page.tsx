"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import {
    ArrowLeft,
    Edit,
    Trash2,
    Package,
    Tag,
    DollarSign,
    Layers,
    Clock,
    CheckCircle,
    XCircle,
    AlertCircle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"

const statusColors: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
    publicado: { bg: "bg-green-100", text: "text-green-700", icon: <CheckCircle className="w-4 h-4" /> },
    borrador: { bg: "bg-gray-100", text: "text-gray-700", icon: <Clock className="w-4 h-4" /> },
    agotado: { bg: "bg-red-100", text: "text-red-700", icon: <XCircle className="w-4 h-4" /> },
    pendiente: { bg: "bg-yellow-100", text: "text-yellow-700", icon: <AlertCircle className="w-4 h-4" /> },
}

export default function ProductDetailPage() {
    const params = useParams()
    const router = useRouter()
    const [product, setProduct] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const savedProducts = localStorage.getItem("admin_products")
        if (savedProducts) {
            try {
                const list = JSON.parse(savedProducts)
                const found = list.find((p: any) => p.id.toString() === params.id)
                if (found) {
                    setProduct(found)
                } else {
                    toast.error("Producto no encontrado")
                    router.push("/admin/productos")
                }
            } catch (e) {
                console.error(e)
            }
        }
        setLoading(false)
    }, [params.id, router])

    const handleDelete = () => {
        if (confirm(`¿Estás seguro de eliminar "${product.name}"?`)) {
            const saved = localStorage.getItem("admin_products")
            if (saved) {
                const list = JSON.parse(saved)
                const newList = list.filter((p: any) => p.id.toString() !== params.id)
                localStorage.setItem("admin_products", JSON.stringify(newList))
                toast.success("Producto eliminado")
                router.push("/admin/productos")
            }
        }
    }

    if (loading) return <div className="p-12 text-center text-gray-500 font-medium">Cargando detalles...</div>
    if (!product) return null

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-20 animate-in fade-in duration-500">
            {/* Header Card */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">{product.name}</h1>
                        <p className="text-sm text-gray-500 font-mono uppercase">SKU: {product.sku}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" className="bg-white" asChild>
                        <Link href={`/admin/productos/${product.id}/editar`}>
                            <Edit className="w-4 h-4 mr-2" />
                            Editar
                        </Link>
                    </Button>
                    <Button variant="destructive" onClick={handleDelete} className="shadow-sm">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Eliminar
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Product Image */}
                <div className="md:col-span-1">
                    <Card className="overflow-hidden border-none shadow-sm h-full flex items-center justify-center bg-gray-50 aspect-square md:aspect-auto">
                        <Image
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            width={400}
                            height={400}
                            className="object-contain max-h-[400px]"
                        />
                    </Card>
                </div>

                {/* Info Cards */}
                <div className="md:col-span-2 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <InfoBox
                            label="Precio de Venta"
                            value={`$${product.price.toFixed(2)}`}
                            icon={<DollarSign className="w-5 h-5 text-green-600" />}
                            bg="bg-green-50"
                        />
                        <InfoBox
                            label="Stock Actual"
                            value={`${product.stock} unidades`}
                            icon={<Package className="w-5 h-5 text-blue-600" />}
                            bg="bg-blue-50"
                        />
                    </div>

                    <Card className="border-none shadow-sm">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg">Clasificación y Estado</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                <span className="text-sm font-medium text-gray-500">Categoría</span>
                                <span className="font-semibold text-gray-900 flex items-center gap-2">
                                    <Tag className="w-4 h-4 text-orange-500" />
                                    {product.category}
                                </span>
                            </div>
                            <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                <span className="text-sm font-medium text-gray-500">Estado</span>
                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ring-1 ring-inset ${statusColors[product.status]?.bg} ${statusColors[product.status]?.text}`}>
                                    {statusColors[product.status]?.icon}
                                    {product.status?.toUpperCase()}
                                </span>
                            </div>
                            <div className="flex items-center justify-between py-2 border-b border-gray-100">
                                <span className="text-sm font-medium text-gray-500">Vendedor</span>
                                <span className="font-semibold text-gray-900">{product.vendor}</span>
                            </div>
                            <div className="flex items-center justify-between py-2">
                                <span className="text-sm font-medium text-gray-500">Fecha de Creación</span>
                                <span className="font-semibold text-gray-900 text-sm">{product.date}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-none shadow-sm">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg">Ventas e Impacto</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-3xl font-black text-gray-900">{product.sales}</p>
                                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Unidades Vendidas</p>
                                </div>
                                <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
                                    <Layers className="w-5 h-5 text-orange-600" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

function InfoBox({ label, value, icon, bg }: { label: string; value: string; icon: React.ReactNode; bg: string }) {
    return (
        <div className={`p-4 rounded-xl ${bg} space-y-1 border border-transparent hover:border-white/50 transition-colors`}>
            <div className="flex items-center gap-2 opacity-80">
                {icon}
                <span className="text-[10px] uppercase font-bold tracking-wider text-gray-600">{label}</span>
            </div>
            <p className="text-xl font-bold text-gray-900">{value}</p>
        </div>
    )
}
