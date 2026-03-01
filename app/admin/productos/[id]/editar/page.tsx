"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Save, Check, Package, Tag, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const CATEGORIES = [
    "Moda y Accesorios",
    "Tecnologia",
    "Vehiculos",
    "Hogar y Jardin",
    "Alimentos",
    "Belleza",
    "Deportes",
    "Medicina",
    "Juegos y Juguetes"
]

export default function EditProductPage() {
    const params = useParams()
    const router = useRouter()
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [isClient, setIsClient] = useState(false)

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        stock: "",
        category: "",
        status: ""
    })

    useEffect(() => {
        setIsClient(true)
        const savedProducts = localStorage.getItem("admin_products")
        if (savedProducts) {
            try {
                const list = JSON.parse(savedProducts)
                const found = list.find((p: any) => p.id.toString() === params.id)
                if (found) {
                    setFormData({
                        name: found.name || "",
                        price: (found.price || 0).toString(),
                        stock: (found.stock || 0).toString(),
                        category: found.category || "",
                        status: found.status || "publicado"
                    })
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

    const handleSave = async () => {
        if (!formData.name.trim() || !formData.category) {
            toast.error("Nombre y categoría son obligatorios")
            return
        }

        setSaving(true)
        // Simulate network
        await new Promise(r => setTimeout(r, 500))

        const savedProducts = localStorage.getItem("admin_products")
        if (savedProducts) {
            try {
                const list = JSON.parse(savedProducts)
                const newList = list.map((p: any) =>
                    p.id.toString() === params.id
                        ? {
                            ...p,
                            name: formData.name,
                            category: formData.category,
                            status: formData.status,
                            price: parseFloat(formData.price) || 0,
                            stock: parseInt(formData.stock) || 0
                        }
                        : p
                )
                localStorage.setItem("admin_products", JSON.stringify(newList))
                toast.success("Producto actualizado correctamente")
                router.push("/admin/productos")
            } catch (e) {
                toast.error("Error al guardar cambios")
            }
        }
        setSaving(false)
    }

    if (!isClient || loading) return <div className="p-12 text-center text-gray-500">Cargando editor...</div>

    return (
        <div className="max-w-3xl mx-auto space-y-6 pb-20 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Editar Producto</h1>
                        <p className="text-sm text-gray-500">ID: {params.id}</p>
                    </div>
                </div>
                <Button
                    className="bg-orange-600 hover:bg-orange-700 text-white gap-2 px-8 shadow-sm"
                    onClick={handleSave}
                    disabled={saving}
                >
                    {saving ? "Guardando..." : (
                        <>
                            <Check className="w-4 h-4" />
                            Guardar Cambios
                        </>
                    )}
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                    <Card className="border-none shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-xl">Detalles Principales</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label className="text-sm font-semibold">Nombre del Producto</Label>
                                <Input
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="h-11"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-sm font-semibold">Precio de Venta ($)</Label>
                                    <div className="relative">
                                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <Input
                                            type="number"
                                            value={formData.price}
                                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                            className="pl-9 h-11"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-sm font-semibold">Stock Actual</Label>
                                    <div className="relative">
                                        <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <Input
                                            type="number"
                                            value={formData.stock}
                                            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                            className="pl-9 h-11"
                                        />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="border-none shadow-sm">
                        <CardHeader>
                            <CardTitle className="text-xl">Categorización</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label className="text-sm font-semibold">Categoría</Label>
                                <Select
                                    value={formData.category}
                                    onValueChange={(val) => setFormData({ ...formData, category: val })}
                                >
                                    <SelectTrigger className="h-11 bg-white">
                                        <SelectValue placeholder="Seleccionar..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {CATEGORIES.map(cat => (
                                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2 pt-2">
                                <Label className="text-sm font-semibold">Estado del Producto</Label>
                                <Select
                                    value={formData.status}
                                    onValueChange={(val) => setFormData({ ...formData, status: val })}
                                >
                                    <SelectTrigger className="h-11 bg-white">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="publicado">Publicado</SelectItem>
                                        <SelectItem value="borrador">Borrador</SelectItem>
                                        <SelectItem value="agotado">Agotado</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
