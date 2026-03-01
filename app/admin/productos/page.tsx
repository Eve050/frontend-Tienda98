"use client"

import React, { useState, useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { toast } from "sonner"
import {
  Search,
  Plus,
  Filter,
  Download,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
  Package,
  CheckCircle,
  XCircle,
  AlertCircle,
  Clock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"

// Initial mock data as fallback
const initialProducts = [
  {
    id: 1,
    name: "iPhone 15 Pro Max 256GB",
    sku: "IPH15PM256",
    image: "/modern-smartphone.png",
    category: "Tecnologia",
    price: 1299.00,
    stock: 45,
    status: "publicado",
    vendor: "TechStore EC",
    sales: 156,
    date: "2025-01-15",
  },
  {
    id: 2,
    name: "MacBook Pro M3 14\"",
    sku: "MBP14M3",
    image: "/modern-laptop-workspace.png",
    category: "Tecnologia",
    price: 1999.00,
    stock: 12,
    status: "publicado",
    vendor: "TechStore EC",
    sales: 89,
    date: "2025-01-14",
  },
  {
    id: 3,
    name: "Nike Air Max 90",
    sku: "NAM90-BLK",
    image: "/nike-sneakers.jpg",
    category: "Moda y Accesorios",
    price: 129.00,
    stock: 0,
    status: "agotado",
    vendor: "ModaStyle",
    sales: 234,
    date: "2025-01-13",
  },
  {
    id: 4,
    name: "Sofá Moderno 3 Plazas",
    sku: "SOF-MOD-3P",
    image: "/comfortable-living-room-sofa.png",
    category: "Hogar y Jardin",
    price: 599.00,
    stock: 8,
    status: "publicado",
    vendor: "HomeDecor",
    sales: 45,
    date: "2025-01-12",
  },
  {
    id: 5,
    name: "Kit de Frenos Delanteros",
    sku: "KFD-001",
    image: "/auto-parts-professional.png",
    category: "Vehiculos",
    price: 89.00,
    stock: 67,
    status: "borrador",
    vendor: "AutoParts Pro",
    sales: 0,
    date: "2025-01-11",
  },
  {
    id: 6,
    name: "AirPods Pro 2da Gen",
    sku: "APP2-WHT",
    image: "/wireless-headphones.png",
    category: "Tecnologia",
    price: 249.00,
    stock: 5,
    status: "publicado",
    vendor: "TechStore EC",
    sales: 178,
    date: "2025-01-10",
  },
  {
    id: 7,
    name: "Chaqueta de Cuero",
    sku: "CHQ-CUE-M",
    image: "/classic-leather-jacket.png",
    category: "Moda y Accesorios",
    price: 199.00,
    stock: 23,
    status: "publicado",
    vendor: "ModaStyle",
    sales: 67,
    date: "2025-01-09",
  },
  {
    id: 8,
    name: "PlayStation 5",
    sku: "PS5-STD",
    image: "/playstation-5-console.png",
    category: "Tecnologia",
    price: 499.00,
    stock: 3,
    status: "publicado",
    vendor: "TechStore EC",
    sales: 134,
    date: "2025-01-08",
  },
]

const statusColors: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
  publicado: { bg: "bg-green-100", text: "text-green-700", icon: <CheckCircle className="w-4 h-4" /> },
  borrador: { bg: "bg-gray-100", text: "text-gray-700", icon: <Clock className="w-4 h-4" /> },
  agotado: { bg: "bg-red-100", text: "text-red-700", icon: <XCircle className="w-4 h-4" /> },
  pendiente: { bg: "bg-yellow-100", text: "text-yellow-700", icon: <AlertCircle className="w-4 h-4" /> },
}

function AdminProductsPage() {
  const router = useRouter()

  // CORE STATE
  const [productsList, setProductsList] = useState<any[]>([])
  const [isClient, setIsClient] = useState(false)

  // FILTERS STATE
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  // SELECTION & ACTIONS
  const [selectedProducts, setSelectedProducts] = useState<number[]>([])
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [productToDelete, setProductToDelete] = useState<any>(null)

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 7

  // 1. Initial Load & Persistence Check
  useEffect(() => {
    setIsClient(true)
    const saved = localStorage.getItem("admin_products")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProductsList(parsed)
        } else {
          setProductsList(initialProducts)
          localStorage.setItem("admin_products", JSON.stringify(initialProducts))
        }
      } catch (e) {
        setProductsList(initialProducts)
      }
    } else {
      setProductsList(initialProducts)
      localStorage.setItem("admin_products", JSON.stringify(initialProducts))
    }
  }, [])

  // 2. Continuous Persistence
  useEffect(() => {
    if (isClient) {
      localStorage.setItem("admin_products", JSON.stringify(productsList))
    }
  }, [productsList, isClient])

  // 3. Computed Filtered List
  const filteredProducts = useMemo(() => {
    return productsList.filter((product) => {
      const nameMatch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
      const skuMatch = product.sku.toLowerCase().includes(searchTerm.toLowerCase())
      const categoryMatch = selectedCategory === "all" || product.category === selectedCategory
      const statusMatch = selectedStatus === "all" || product.status === selectedStatus

      return (nameMatch || skuMatch) && categoryMatch && statusMatch
    })
  }, [productsList, searchTerm, selectedCategory, selectedStatus])

  // 4. Computed Paginated List
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage
    return filteredProducts.slice(start, start + itemsPerPage)
  }, [filteredProducts, currentPage])

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, selectedCategory, selectedStatus])

  // HANDLERS
  const handleDeleteProduct = (product: any) => {
    setProductToDelete(product)
    setDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (productToDelete) {
      setProductsList(prev => prev.filter(p => p.id !== productToDelete.id))
      setSelectedProducts(prev => prev.filter(id => id !== productToDelete.id))
      toast.success("Producto eliminado correctamente")
    }
    setDeleteDialogOpen(false)
    setProductToDelete(null)
  }

  const toggleStatus = (id: number, newStatus: string) => {
    setProductsList(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p))
    toast.success(`Estado actualizado a ${newStatus}`)
  }

  const handleBulkDelete = () => {
    if (confirm(`¿Estás seguro de eliminar ${selectedProducts.length} productos?`)) {
      setProductsList(prev => prev.filter(p => !selectedProducts.includes(p.id)))
      setSelectedProducts([])
      toast.success(`${selectedProducts.length} productos eliminados`)
    }
  }

  // Hydration Guard
  if (!isClient) return <div className="p-8 text-center text-gray-500">Cargando panel de productos...</div>

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Gestión de Productos</h1>
          <p className="text-gray-500">Administra el inventario, precios y estados de tu tienda</p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="gap-2 bg-white"
            onClick={() => {
              toast.info("Función de exportación en desarrollo")
            }}
          >
            <Download className="w-4 h-4" />
            Exportar
          </Button>
          <Button
            asChild
            className="bg-orange-600 hover:bg-orange-700 text-white gap-2 shadow-sm"
          >
            <Link href="/admin/productos/nuevo">
              <Plus className="w-4 h-4" />
              Añadir Producto
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total" value={productsList.length} icon={<Package className="text-blue-600" />} bg="bg-blue-50" />
        <StatCard title="Publicados" value={productsList.filter(p => p.status === 'publicado').length} icon={<CheckCircle className="text-green-600" />} bg="bg-green-50" />
        <StatCard title="Stock Bajo" value={productsList.filter(p => p.stock > 0 && p.stock < 10).length} icon={<AlertCircle className="text-yellow-600" />} bg="bg-yellow-50" />
        <StatCard title="Agotados" value={productsList.filter(p => p.stock === 0).length} icon={<XCircle className="text-red-600" />} bg="bg-red-50" />
      </div>

      {/* Control Bar: Search & Filters */}
      <Card className="border-none shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Buscar por nombre o SKU..."
                className="pl-9 h-11"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap gap-3 items-center">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full sm:w-[200px] h-11 bg-white">
                  <SelectValue placeholder="Categoría" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las categorías</SelectItem>
                  <SelectItem value="Moda y Accesorios">Moda y Accesorios</SelectItem>
                  <SelectItem value="Tecnologia">Tecnología</SelectItem>
                  <SelectItem value="Vehiculos">Vehículos</SelectItem>
                  <SelectItem value="Hogar y Jardin">Hogar y Jardín</SelectItem>
                  <SelectItem value="Alimentos">Alimentos</SelectItem>
                  <SelectItem value="Belleza">Belleza</SelectItem>
                  <SelectItem value="Deportes">Deportes</SelectItem>
                  <SelectItem value="Medicina">Medicina</SelectItem>
                  <SelectItem value="Juegos y Juguetes">Juegos y Juguetes</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-full sm:w-[160px] h-11 bg-white">
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los estados</SelectItem>
                  <SelectItem value="publicado">Publicado</SelectItem>
                  <SelectItem value="borrador">Borrador</SelectItem>
                  <SelectItem value="agotado">Agotado</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                size="sm"
                className="h-9 px-3 gap-2 bg-white border-gray-200 text-gray-600 hover:bg-gray-50 transition-all text-xs font-normal whitespace-nowrap"
                onClick={() => toast.info("Filtros avanzados disponibles pronto")}
              >
                <Filter className="w-3 h-3" />
                Más filtros
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bulk Actions Banner */}
      {selectedProducts.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-center justify-between shadow-sm animate-in slide-in-from-top-4">
          <p className="text-orange-900 font-medium">
            {selectedProducts.length} producto(s) seleccionado(s)
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="bg-white" onClick={() => toast.info("Acción masiva en desarrollo")}>
              Cambiar Estado
            </Button>
            <Button variant="destructive" size="sm" onClick={handleBulkDelete}>
              Eliminar
            </Button>
          </div>
        </div>
      )}

      {/* Main Table */}
      <div className="max-w-[1200px]">
        <Card className="border-none shadow-sm overflow-hidden">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50/50 border-b">
                  <tr>
                    <th className="w-12 px-4 py-4 text-center">
                      <Checkbox
                        checked={selectedProducts.length === filteredProducts.length && filteredProducts.length > 0}
                        onCheckedChange={() => {
                          if (selectedProducts.length === filteredProducts.length) setSelectedProducts([])
                          else setSelectedProducts(filteredProducts.map(p => p.id))
                        }}
                      />
                    </th>
                    <th className="px-4 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-[350px]">Producto</th>
                    <th className="px-4 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-[120px]">SKU</th>
                    <th className="px-4 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-[120px]">Precio</th>
                    <th className="px-4 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-[100px]">Stock</th>
                    <th className="px-4 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-[150px]">Estado</th>
                    <th className="px-4 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-[100px]">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {paginatedProducts.length > 0 ? (
                    paginatedProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-gray-50/80 transition-colors group">
                        <td className="px-4 py-4 text-center">
                          <Checkbox
                            checked={selectedProducts.includes(product.id)}
                            onCheckedChange={() => {
                              if (selectedProducts.includes(product.id)) setSelectedProducts(prev => prev.filter(id => id !== product.id))
                              else setSelectedProducts(prev => [...prev, product.id])
                            }}
                          />
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg border border-gray-100 overflow-hidden flex-shrink-0 bg-gray-50">
                              <Image
                                src={product.image || "/placeholder.svg"}
                                alt={product.name}
                                width={40}
                                height={40}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                              />
                            </div>
                            <div className="max-w-[280px]">
                              <p className="font-semibold text-gray-900 truncate text-sm">{product.name}</p>
                              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">{product.category}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-xs text-gray-600 font-mono">{product.sku}</td>
                        <td className="px-4 py-4 text-sm font-semibold text-gray-900">${product.price.toFixed(2)}</td>
                        <td className="px-4 py-4">
                          <span className={`text-xs font-semibold ${product.stock === 0 ? 'text-red-600' : product.stock < 10 ? 'text-orange-600' : 'text-gray-900'}`}>
                            {product.stock} un.
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold ring-1 ring-inset ${statusColors[product.status].bg} ${statusColors[product.status].text}`}>
                            {statusColors[product.status].icon}
                            {product.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="hover:bg-gray-100">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start" className="w-48">
                              <DropdownMenuLabel>Opciones</DropdownMenuLabel>
                              <DropdownMenuItem asChild>
                                <Link href={`/admin/productos/${product.id}`} className="flex items-center">
                                  <Eye className="w-4 h-4 mr-2" /> Ver detalles
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuItem asChild>
                                <Link href={`/admin/productos/${product.id}/editar`} className="flex items-center">
                                  <Edit className="w-4 h-4 mr-2" /> Editar datos
                                </Link>
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuLabel className="text-[10px] uppercase text-gray-400">Cambiar estado</DropdownMenuLabel>
                              <DropdownMenuItem onClick={() => toggleStatus(product.id, 'publicado')}>
                                <CheckCircle className="w-3.5 h-3.5 mr-2 text-green-600" /> Publicado
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => toggleStatus(product.id, 'borrador')}>
                                <Clock className="w-3.5 h-3.5 mr-2 text-gray-400" /> Borrador
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => toggleStatus(product.id, 'agotado')}>
                                <XCircle className="w-3.5 h-3.5 mr-2 text-red-600" /> Agotado
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600 focus:bg-red-50 focus:text-red-700" onClick={() => handleDeleteProduct(product)}>
                                <Trash2 className="w-4 h-4 mr-2" /> Eliminar
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="px-4 py-12 text-center text-gray-500">
                        No se encontraron productos con estos filtros
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            {totalPages > 0 && (
              <div className="flex items-center justify-between px-6 py-4 border-t bg-gray-50/50">
                <p className="text-sm text-gray-500">
                  Mostrando <span className="font-semibold">{paginatedProducts.length}</span> de <span className="font-semibold">{filteredProducts.length}</span>
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="w-9 h-9"
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <Button
                        key={page}
                        variant={currentPage === page ? "default" : "outline"}
                        className={`w-9 h-9 font-bold ${currentPage === page ? "bg-orange-600 hover:bg-orange-700" : ""}`}
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </Button>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    className="w-9 h-9"
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Manual Reset Tool */}
      <div className="flex justify-center pt-8 opacity-20 hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="sm"
          className="text-[10px] text-gray-400"
          onClick={() => {
            if (confirm("¿Reiniciar toda la base de productos?")) {
              localStorage.removeItem("admin_products")
              window.location.reload()
            }
          }}
        >
          Resetear Base de Datos Local
        </Button>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <AlertCircle className="w-5 h-5" />
              Confirmar Eliminación
            </DialogTitle>
            <DialogDescription className="pt-2">
              ¿Estás completamente seguro de que quieres eliminar <span className="font-bold text-gray-900">"{productToDelete?.name}"</span>?
              Esta acción es permanente y no se podrá recuperar el registro.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)} className="flex-1">
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDelete} className="flex-1">
              Eliminar Permanentemente
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Subcomponent for Stats
function StatCard({ title, value, icon, bg }: { title: string; value: number; icon: React.ReactNode; bg: string }) {
  return (
    <Card className="border-none shadow-sm overflow-hidden h-full">
      <CardContent className="p-5 flex items-center gap-4 h-full">
        <div className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center shrink-0`}>
          {icon}
        </div>
        <div>
          <p className="text-3xl font-black text-gray-900">{value.toLocaleString()}</p>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{title}</p>
        </div>
      </CardContent>
    </Card>
  )
}

export default function Page() {
  return <AdminProductsPage />
}