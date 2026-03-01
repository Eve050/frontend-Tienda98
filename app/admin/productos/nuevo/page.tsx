"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { toast } from "sonner"
import {
  ArrowLeft,
  Upload,
  X,
  Plus,
  Trash2,
  Save,
  Eye,
  Package,
  DollarSign,
  Tag,
  Layers,
  Settings,
  Check,
  AlertCircle,
  Clock,
  CheckCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Standard Categories to match the List Page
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

export default function NewProductPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [isClient, setIsClient] = useState(false)

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    category: "",
    price: "",
    stock: "",
    status: "publicado",
    description: "",
  })
  const [images, setImages] = useState<string[]>([])

  useEffect(() => {
    setIsClient(true)
  }, [])

  const handleSubmit = async (targetStatus?: string) => {
    const status = targetStatus || formData.status

    // Validation
    if (!formData.name.trim()) {
      toast.error("El nombre del producto es obligatorio")
      return
    }
    if (!formData.category) {
      toast.error("Selecciona una categoría")
      return
    }
    if (!formData.price || isNaN(parseFloat(formData.price))) {
      toast.error("Ingresa un precio válido")
      return
    }

    setSaving(true)

    // Simulate Network
    await new Promise(resolve => setTimeout(resolve, 600))

    try {
      const newProduct = {
        id: Date.now(),
        name: formData.name,
        sku: formData.sku || `SKU-${Math.floor(Math.random() * 10000)}`,
        category: formData.category,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock) || 0,
        status: status,
        vendor: "Admin Store",
        sales: 0,
        date: new Date().toISOString().split('T')[0],
        image: images[0] || "/placeholder.svg"
      }

      // 1. Get existing
      const saved = localStorage.getItem("admin_products")
      let currentList = []
      if (saved) {
        currentList = JSON.parse(saved)
      }

      // 2. Append (to top)
      currentList.unshift(newProduct)

      // 3. Save back
      localStorage.setItem("admin_products", JSON.stringify(currentList))

      toast.success(status === "publicado" ? "¡Producto publicado con éxito!" : "Borrador guardado")

      // 4. Redirect
      router.push("/admin/productos")
    } catch (error) {
      toast.error("Error al guardar el producto")
    } finally {
      setSaving(false)
    }
  }

  if (!isClient) return null

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20 animate-in fade-in duration-500">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Nuevo Producto</h1>
            <p className="text-gray-500">Crea una nueva entrada en tu catálogo</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="bg-white border-gray-200"
            disabled={saving}
            onClick={() => handleSubmit("borrador")}
          >
            Guardar Borrador
          </Button>
          <Button
            className="bg-orange-600 hover:bg-orange-700 text-white shadow-md px-8"
            disabled={saving}
            onClick={() => handleSubmit("publicado")}
          >
            {saving ? "Guardando..." : "Publicar Ahora"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Form Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Información General</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-semibold">Nombre del Producto *</Label>
                <Input
                  id="name"
                  placeholder="Ej: Samsung Galaxy S24 Ultra"
                  className="h-11"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="sku" className="text-sm font-semibold">SKU / Referencia</Label>
                  <Input
                    id="sku"
                    placeholder="SGS24U-BLK"
                    className="h-11 font-mono"
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-semibold">Estado Inicial</Label>
                  <Select value={formData.status} onValueChange={(val) => setFormData({ ...formData, status: val })}>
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
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-semibold">Descripción del Producto</Label>
                <Textarea
                  id="description"
                  placeholder="Describe las características principales..."
                  className="min-h-[150px] resize-none"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Multimedia</CardTitle>
              <CardDescription>Sube la foto principal de tu producto</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-4">
                {images.length > 0 ? (
                  images.map((img, i) => (
                    <div key={i} className="relative w-32 h-32 rounded-xl overflow-hidden border">
                      <Image src={img} alt="Preview" fill className="object-cover" />
                      <button
                        onClick={() => setImages([])}
                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full shadow-md"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))
                ) : (
                  <button
                    onClick={() => setImages(["/modern-smartphone.png"])}
                    className="w-full h-32 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center gap-2 hover:bg-orange-50 hover:border-orange-200 transition-all text-gray-500"
                  >
                    <Upload className="w-6 h-6" />
                    <span className="text-sm font-medium">Subir Imagen Principal</span>
                  </button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Organization & Pricing */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-orange-50/30">
            <CardHeader>
              <CardTitle className="text-xl">Precios y Stock</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="price" className="text-sm font-semibold">Precio de Venta ($) *</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    placeholder="299.99"
                    className="pl-8 h-11 bg-white"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="stock" className="text-sm font-semibold">Stock Disponible</Label>
                <div className="relative">
                  <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="stock"
                    type="number"
                    placeholder="10"
                    className="pl-9 h-11 bg-white"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Categoría</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label className="text-sm font-semibold">Seleccionar Categoría *</Label>
                <Select value={formData.category} onValueChange={(val) => setFormData({ ...formData, category: val })}>
                  <SelectTrigger className="h-11 bg-white">
                    <SelectValue placeholder="Elegir..." />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="mt-6 pt-6 border-t flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm">Visibilidad</p>
                  <p className="text-xs text-gray-500">Visible en la tienda pública</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
