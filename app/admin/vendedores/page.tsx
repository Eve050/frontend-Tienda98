"use client"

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
  Store,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  Package,
  Star,
  TrendingUp,
  Ban,
  Check,
  TrendingDown,
  ChevronDown,
  UserCheck,
  Mail
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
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
import Link from "next/link"
import React, { useState, useEffect } from "react"
import { toast } from "sonner"

const initialVendors = [
  {
    id: 1,
    name: "TechStore EC",
    owner: "Carlos Mendoza",
    email: "techstore@email.com",
    phone: "0998765432",
    status: "activo",
    products: 156,
    sales: 45230.00,
    balance: 4523.00,
    commission: 5,
    rating: 4.9,
    reviews: 234,
    registered: "2024-03-10",
    verified: true,
  },
  {
    id: 2,
    name: "ModaStyle",
    owner: "María Fernández",
    email: "modastyle@email.com",
    phone: "0965432109",
    status: "activo",
    products: 89,
    sales: 32100.00,
    balance: 3210.00,
    commission: 5,
    rating: 4.7,
    reviews: 156,
    registered: "2024-05-22",
    verified: true,
  },
  {
    id: 3,
    name: "AutoParts Pro",
    owner: "Roberto García",
    email: "autoparts@email.com",
    phone: "0954321098",
    status: "activo",
    products: 234,
    sales: 28500.00,
    balance: 2850.00,
    commission: 5,
    rating: 4.8,
    reviews: 89,
    registered: "2024-04-15",
    verified: true,
  },
  {
    id: 4,
    name: "HomeDecor",
    owner: "Ana López",
    email: "homedecor@email.com",
    phone: "0943210987",
    status: "activo",
    products: 67,
    sales: 19800.00,
    balance: 1980.00,
    commission: 5,
    rating: 4.5,
    reviews: 67,
    registered: "2024-06-01",
    verified: true,
  },
  {
    id: 5,
    name: "Il Giornale",
    owner: "Terry Mendieta",
    email: "ilgiornale@email.com",
    phone: "0981990203",
    status: "activo",
    products: 11,
    sales: 1250.00,
    balance: 125.00,
    commission: 5,
    rating: 4.6,
    reviews: 12,
    registered: "2024-12-01",
    verified: true,
  },
  {
    id: 6,
    name: "GadgetWorld",
    owner: "Pedro Sánchez",
    email: "gadgetworld@email.com",
    phone: "0932109876",
    status: "pendiente",
    products: 0,
    sales: 0,
    balance: 0,
    commission: 5,
    rating: 0,
    reviews: 0,
    registered: "2025-01-20",
    verified: false,
  },
  {
    id: 7,
    name: "SportZone",
    owner: "Luis Martínez",
    email: "sportzone@email.com",
    phone: "0921098765",
    status: "suspendido",
    products: 45,
    sales: 8900.00,
    balance: 890.00,
    commission: 5,
    rating: 3.2,
    reviews: 23,
    registered: "2024-08-10",
    verified: true,
  },
]

const initialRequests = [
  {
    id: 101,
    name: "TechWorld",
    owner: "Juan Pérez",
    email: "techworld@email.com",
    phone: "0912345678",
    category: "Tecnología",
    requestDate: "2025-01-22",
    documents: true,
  },
  {
    id: 102,
    name: "FashionHub",
    owner: "Laura García",
    email: "fashionhub@email.com",
    phone: "0923456789",
    category: "Moda",
    requestDate: "2025-01-21",
    documents: true,
  },
  {
    id: 103,
    name: "EcoProducts",
    owner: "Miguel Torres",
    email: "ecoproducts@email.com",
    phone: "0934567890",
    category: "Hogar",
    requestDate: "2025-01-20",
    documents: false,
  },
]

const statusColors: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
  activo: { bg: "bg-green-100", text: "text-green-700", icon: <CheckCircle className="w-4 h-4" /> },
  pendiente: { bg: "bg-yellow-100", text: "text-yellow-700", icon: <Clock className="w-4 h-4" /> },
  suspendido: { bg: "bg-red-100", text: "text-red-700", icon: <Ban className="w-4 h-4" /> },
}

// Subcomponent for Stats - Premium pattern
function VendorStatCard({ title, value, icon, bg, trend, trendValue }: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  bg: string;
  trend?: "up" | "down";
  trendValue?: string;
}) {
  return (
    <Card className="border-none shadow-sm overflow-hidden h-full hover:shadow-md transition-shadow">
      <CardContent className="p-5 flex items-center gap-4 h-full">
        <div className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center shrink-0`}>
          {icon}
        </div>
        <div className="flex-1">
          <p className="text-2xl font-bold text-gray-900 leading-tight">{value}</p>
          <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest">{title}</p>
          {trend && (
            <div className={`flex items-center gap-1 mt-1 ${trend === "up" ? "text-green-600" : "text-red-600"}`}>
              {trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingUp className="w-3 h-3 rotate-180" />}
              <span className="text-[10px] font-bold">{trendValue}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default function AdminVendorsPage() {
  const [allVendors, setAllVendors] = useState(initialVendors)
  const [pendingVendors, setPendingVendors] = useState(initialRequests)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedVendors, setSelectedVendors] = useState<number[]>([])
  const [viewVendor, setViewVendor] = useState<typeof initialVendors[0] | null>(null)
  const [approveDialog, setApproveDialog] = useState<typeof initialRequests[0] | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)

  const filteredVendors = allVendors.filter((vendor) => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vendor.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vendor.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || vendor.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => setIsLoading(false), 500)
    return () => clearTimeout(timer)
  }, [searchTerm, selectedStatus])

  const handleExportVendors = () => {
    setIsDownloading(true)
    const toastId = toast.loading("Exportando lista de vendedores...")

    setTimeout(() => {
      const csvContent = "data:text/csv;charset=utf-8,"
        + "Tienda,Propietario,Email,Estado,Productos,Ventas,Balance,Rating\n"
        + filteredVendors.map(v => `${v.name},${v.owner},${v.email},${v.status},${v.products},${v.sales},${v.balance},${v.rating}`).join("\n")

      const encodedUri = encodeURI(csvContent)
      const link = document.createElement("a")
      link.setAttribute("href", encodedUri)
      link.setAttribute("download", `vendedores_tienda98_${new Date().toISOString().split('T')[0]}.csv`)
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      toast.success("Exportación completada", {
        id: toastId,
        description: `${filteredVendors.length} vendedores procesados.`
      })
      setIsDownloading(false)
    }, 1500)
  }

  const handleApproveVendor = (request: typeof initialRequests[0]) => {
    const newVendor = {
      id: request.id,
      name: request.name,
      owner: request.owner,
      email: request.email,
      phone: request.phone,
      status: "activo",
      products: 0,
      sales: 0,
      balance: 0,
      commission: 5,
      rating: 0,
      reviews: 0,
      registered: new Date().toISOString().split('T')[0],
      verified: true
    }

    setAllVendors([newVendor, ...allVendors])
    setPendingVendors(pendingVendors.filter(p => p.id !== request.id))
    setApproveDialog(null)
    toast.success(`${request.name} ha sido aprobado como vendedor`)
  }

  const handleRejectRequest = (id: number) => {
    setPendingVendors(pendingVendors.filter(p => p.id !== id))
    toast.error("Solicitud rechazada")
  }

  const handleStatusChange = (vendorId: number, newStatus: string) => {
    setAllVendors(allVendors.map(v => v.id === vendorId ? { ...v, status: newStatus } : v))
    toast.success(`Estado actualizado a ${newStatus}`)
  }

  const handleDeleteVendor = (vendorId: number) => {
    setAllVendors(allVendors.filter(v => v.id !== vendorId))
    toast.success("Vendedor eliminado correctamente")
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-[1400px]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Vendedores</h1>
          <p className="text-gray-500 text-sm font-medium">Gestiona todos los vendedores de la plataforma</p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="gap-2 bg-white h-11 px-6 shadow-sm border-gray-200 text-gray-700 hover:bg-gray-50 transition-all font-bold uppercase text-[10px] tracking-widest"
            onClick={handleExportVendors}
            disabled={isDownloading}
          >
            <Download className={`w-4 h-4 ${isDownloading ? "animate-spin" : ""}`} />
            Exportar
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <VendorStatCard
          title="Total Vendedores"
          value="48"
          icon={<Store className="text-blue-600" />}
          bg="bg-blue-50"
          trend="up"
          trendValue="+3"
        />
        <VendorStatCard
          title="Vendedores Activos"
          value="42"
          icon={<CheckCircle className="text-green-600" />}
          bg="bg-green-50"
        />
        <VendorStatCard
          title="Solicitudes"
          value={pendingVendors.length}
          icon={<Clock className="text-yellow-600" />}
          bg="bg-yellow-50"
          trend={pendingVendors.length > 0 ? "up" : undefined}
          trendValue={pendingVendors.length > 0 ? `+${pendingVendors.length}` : undefined}
        />
        <VendorStatCard
          title="Comisiones Por Pagar"
          value="$12.5k"
          icon={<DollarSign className="text-purple-600" />}
          bg="bg-purple-50"
          trend="down"
          trendValue="-5%"
        />
      </div>

      {/* Pending Requests */}
      {pendingVendors.length > 0 && (
        <Card className="border-none shadow-sm overflow-hidden bg-white">
          <CardHeader className="border-b border-gray-100 bg-gray-50/50">
            <CardTitle className="flex items-center gap-2 text-lg font-bold text-gray-900">
              <Clock className="w-5 h-5 text-yellow-600" />
              Solicitudes Pendientes ({pendingVendors.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {pendingVendors.map((request) => (
                <div key={request.id} className="p-5 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-50 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110" />

                  <div className="relative">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center shadow-sm">
                        <Store className="w-6 h-6 text-yellow-600" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 leading-tight">{request.name}</p>
                        <p className="text-xs text-gray-500 font-semibold uppercase tracking-tighter">{request.owner}</p>
                      </div>
                    </div>

                    <div className="text-xs text-gray-600 space-y-2 mb-6 font-medium">
                      <div className="flex items-center gap-2">
                        <Package className="w-3.5 h-3.5 text-gray-400" />
                        Categoría: <span className="text-gray-900 font-semibold">{request.category}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-gray-400" />
                        Fecha: <span className="text-gray-900 font-semibold">{request.requestDate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${request.documents ? "bg-green-500" : "bg-red-500"}`} />
                        Documentación: <span className={`font-semibold ${request.documents ? "text-green-600" : "text-red-600"}`}>
                          {request.documents ? "Completada" : "Incompleta"}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="flex-1 bg-green-600 hover:bg-green-700 h-10 shadow-sm font-bold"
                        onClick={() => setApproveDialog(request)}
                      >
                        <Check className="w-4 h-4 mr-1.5" />
                        Aprobar
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50 h-10 font-bold"
                        onClick={() => handleRejectRequest(request.id)}
                      >
                        <XCircle className="w-4 h-4 mr-1.5" />
                        Rechazar
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <Card className="border-none shadow-sm bg-white overflow-hidden">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
              <Input
                placeholder="Buscar por nombre, propietario o email..."
                className="pl-11 h-12 bg-gray-50/50 border-gray-100 focus:bg-white transition-all rounded-xl font-medium"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full sm:w-48 h-12 bg-gray-50/50 border-gray-100 rounded-xl font-bold">
                <SelectValue placeholder="Filtrar por Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all" className="font-bold">Todos los Estados</SelectItem>
                <SelectItem value="activo" className="font-bold text-green-600">Activos</SelectItem>
                <SelectItem value="pendiente" className="font-bold text-yellow-600">Pendientes</SelectItem>
                <SelectItem value="suspendido" className="font-bold text-red-600">Suspendidos</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Vendors Table */}
      <Card className="border-none shadow-sm bg-white overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/50 border-b border-gray-100">
                <tr>
                  <th className="w-12 px-6 py-4">
                    <Checkbox className="rounded-md border-gray-200" />
                  </th>
                  <th className="px-6 py-4 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-widest">Tienda</th>
                  <th className="px-6 py-4 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-widest">Estado</th>
                  <th className="px-6 py-4 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-widest text-center">Productos</th>
                  <th className="px-6 py-4 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-widest">Ventas</th>
                  <th className="px-6 py-4 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-widest">Balance</th>
                  <th className="px-6 py-4 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-widest">Rating</th>
                  <th className="px-6 py-4 text-right text-[10px] font-semibold text-gray-500 uppercase tracking-widest">Acciones</th>
                </tr>
              </thead>
              <tbody className={`divide-y divide-gray-50 transition-opacity duration-300 ${isLoading ? "opacity-40 pointer-events-none" : "opacity-100"}`}>
                {filteredVendors.map((vendor) => (
                  <tr key={vendor.id} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <Checkbox className="rounded-md border-gray-200 group-hover:border-orange-200 transition-colors" />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 bg-orange-100 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-105">
                          <Store className="w-5 h-5 text-orange-600" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-bold text-gray-900 leading-tight">{vendor.name}</p>
                            {vendor.verified && (
                              <CheckCircle className="w-3.5 h-3.5 text-blue-500 fill-blue-50" />
                            )}
                          </div>
                          <p className="text-xs text-gray-500 font-medium">{vendor.owner}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusColors[vendor.status].bg} ${statusColors[vendor.status].text} shadow-sm border border-white/20`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${vendor.status === 'activo' ? 'bg-green-500' : vendor.status === 'suspendido' ? 'bg-red-500' : 'bg-yellow-500'} animate-pulse`} />
                        {vendor.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-sm font-semibold text-gray-900 bg-gray-100 px-2 py-1 rounded-lg">{vendor.products}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold text-green-600">${vendor.sales.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4 font-bold text-sm text-gray-900">
                      ${vendor.balance.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-bold text-sm text-gray-900">{vendor.rating}</span>
                        <span className="text-gray-400 text-[10px] font-semibold leading-none">({vendor.reviews})</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-100 transition-all">
                            <MoreVertical className="w-4 h-4 text-gray-500" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48 p-2 rounded-2xl border-gray-100 shadow-xl">
                          <DropdownMenuItem onClick={() => setViewVendor(vendor)} className="rounded-xl p-3 font-bold text-xs gap-3">
                            <Eye className="w-4 h-4 text-blue-500" />
                            Ver Detalles
                          </DropdownMenuItem>
                          <DropdownMenuItem className="rounded-xl p-3 font-bold text-xs gap-3">
                            <Edit className="w-4 h-4 text-orange-500" />
                            Editar Info
                          </DropdownMenuItem>
                          <DropdownMenuItem className="rounded-xl p-3 font-bold text-xs gap-3">
                            <DollarSign className="w-4 h-4 text-green-500" />
                            Comisión
                          </DropdownMenuItem>
                          <DropdownMenuSeparator className="my-2 bg-gray-50" />

                          {vendor.status === "activo" ? (
                            <DropdownMenuItem
                              onClick={() => handleStatusChange(vendor.id, "suspendido")}
                              className="rounded-xl p-3 font-bold text-xs gap-3 text-red-600 focus:text-red-600 focus:bg-red-50"
                            >
                              <Ban className="w-4 h-4" />
                              Suspender
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem
                              onClick={() => handleStatusChange(vendor.id, "activo")}
                              className="rounded-xl p-3 font-bold text-xs gap-3 text-green-600 focus:text-green-600 focus:bg-green-50"
                            >
                              <CheckCircle className="w-4 h-4" />
                              Reactivar
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem
                            onClick={() => handleDeleteVendor(vendor.id)}
                            className="rounded-xl p-3 font-bold text-xs gap-3 text-red-600 focus:text-red-600 focus:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                            Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-6 border-t border-gray-50 bg-gray-50/30">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
              Mostrando {filteredVendors.length} de {allVendors.length} vendedores
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled className="rounded-xl border-gray-200">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button size="sm" className="bg-orange-500 text-white hover:bg-orange-600 rounded-xl font-bold shadow-md shadow-orange-200 min-w-[36px]">
                1
              </Button>
              <Button variant="outline" size="sm" className="rounded-xl border-gray-200">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* View Vendor Dialog */}
      {viewVendor && (
        <Dialog open={!!viewVendor} onOpenChange={() => setViewVendor(null)}>
          <DialogContent className="max-w-2xl rounded-3xl border-none shadow-2xl p-0 overflow-hidden">
            <div className="bg-orange-500 p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl text-white" />
              <DialogHeader className="relative">
                <DialogTitle className="text-2xl font-bold text-white">Perfil del Vendedor</DialogTitle>
                <DialogDescription className="text-orange-100 font-medium">Información detallada de la tienda y métricas de rendimiento.</DialogDescription>
              </DialogHeader>
            </div>

            <div className="p-8 space-y-8">
              <div className="flex items-center gap-6 pb-6 border-b border-gray-100">
                <div className="w-24 h-24 bg-orange-100 rounded-3xl flex items-center justify-center shadow-inner shrink-0 scale-110 -translate-y-2">
                  <Store className="w-12 h-12 text-orange-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-3xl font-bold text-gray-900 leading-none">{viewVendor.name}</h3>
                    {viewVendor.verified && <CheckCircle className="w-6 h-6 text-blue-500 fill-blue-50 shadow-sm rounded-full" />}
                  </div>
                  <p className="text-gray-500 font-semibold uppercase tracking-widest text-xs flex items-center gap-2">
                    Propietario: <span className="text-gray-900">{viewVendor.owner}</span>
                  </p>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-1.5 bg-yellow-50 px-3 py-1 rounded-full border border-yellow-100">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="font-bold text-sm text-yellow-700">{viewVendor.rating}</span>
                    </div>
                    <span className="text-gray-400 text-xs font-semibold uppercase tracking-tighter">({viewVendor.reviews} Reviews)</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-2">
                    <Mail className="w-3 h-3" /> Email
                  </p>
                  <p className="font-bold text-sm text-gray-900 break-words">{viewVendor.email}</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-2">
                    <Clock className="w-3 h-3" /> Registrado
                  </p>
                  <p className="font-bold text-sm text-gray-900">{viewVendor.registered}</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-2">
                    <TrendingUp className="w-3 h-3" /> Ventas Totales
                  </p>
                  <p className="font-bold text-lg text-green-600">${viewVendor.sales.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-2">
                    <Package className="w-3 h-3" /> Productos
                  </p>
                  <p className="font-bold text-sm text-gray-900">{viewVendor.products} en stock</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-2">
                    <DollarSign className="w-3 h-3" /> Comisión
                  </p>
                  <p className="font-bold text-sm text-gray-900 font-mono tracking-tighter bg-gray-100 w-fit px-2 rounded-md">{viewVendor.commission}% aplicado</p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-2">
                    <UserCheck className="w-3 h-3" /> Estado Actual
                  </p>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusColors[viewVendor.status].bg} ${statusColors[viewVendor.status].text}`}>
                    {statusColors[viewVendor.status].icon}
                    {viewVendor.status}
                  </span>
                </div>
              </div>
            </div>

            <DialogFooter className="p-8 bg-gray-50/50 border-t border-gray-100 gap-3">
              <Button variant="outline" onClick={() => setViewVendor(null)} className="h-12 px-6 rounded-2xl font-bold uppercase text-[10px] tracking-widest border-gray-200">
                Cerrar
              </Button>
              <Link href={`/tiendas/${viewVendor.id}`}>
                <Button className="h-12 px-8 rounded-2xl bg-gray-900 hover:bg-black font-bold uppercase text-[10px] tracking-widest shadow-lg shadow-gray-200">
                  Ver Tienda Pública
                </Button>
              </Link>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Approve Dialog */}
      <Dialog open={!!approveDialog} onOpenChange={() => setApproveDialog(null)}>
        <DialogContent className="rounded-3xl border-none shadow-2xl overflow-hidden p-0">
          <div className="bg-green-600 p-8 text-white relative">
            <div className="absolute inset-0 bg-white/5 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/20 to-transparent" />
            <DialogHeader className="relative">
              <DialogTitle className="text-2xl font-bold">Aprobar Vendedor</DialogTitle>
              <DialogDescription className="text-green-50 font-medium opacity-90">
                ¿Estás seguro de que deseas aprobar a "{approveDialog?.name}" en la plataforma?
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="p-8 space-y-6">
            <div className="p-5 bg-green-50 border border-green-100 rounded-2xl">
              <p className="text-xs font-semibold text-green-800 uppercase tracking-widest mb-4">Privilegios Concedidos:</p>
              <ul className="space-y-3">
                {[
                  "Publicar productos ilimitados",
                  "Gestionar inventario y precios",
                  "Vínculo con pasarela de pagos",
                  "Acceso al panel de estadísticas real-time"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-green-700 font-bold leading-tight">
                    <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <DialogFooter className="p-8 bg-gray-50 border-t border-gray-100 gap-3">
            <Button variant="outline" onClick={() => setApproveDialog(null)} className="h-12 px-6 rounded-2xl font-bold uppercase text-[10px] tracking-widest">
              Cancelar
            </Button>
            <Button
              className="h-12 px-8 rounded-2xl bg-green-600 hover:bg-green-700 font-bold uppercase text-[10px] tracking-widest shadow-lg shadow-green-100"
              onClick={() => approveDialog && handleApproveVendor(approveDialog)}
            >
              Confirmar Aprobación
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function Loading() {
  return (
    <div className="space-y-6 animate-pulse p-6">
      <div className="h-10 w-48 bg-gray-200 rounded-xl" />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-24 bg-gray-200 rounded-2xl" />
        ))}
      </div>
      <div className="h-64 bg-gray-200 rounded-3xl" />
    </div>
  )
}

export { Loading }
