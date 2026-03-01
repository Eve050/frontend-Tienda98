"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Store,
  CreditCard,
  Truck,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  MoreVertical,
  Download,
  Search,
  MessageSquare,
} from "lucide-react"
import React from "react"
import { Button } from "@/components/ui/button"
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
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const statusColors: Record<string, string> = {
  completado: "bg-green-100 text-green-700",
  procesando: "bg-blue-100 text-blue-700",
  pendiente: "bg-yellow-100 text-yellow-700",
  "en-espera": "bg-orange-100 text-orange-700",
  cancelado: "bg-red-100 text-red-700",
}
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import Link from "next/link"
import { productCatalog } from "@/lib/product-catalog"

const initialSalesData = [
  { name: "Ene", ventas: 4000, pedidos: 240 },
  { name: "Feb", ventas: 3000, pedidos: 198 },
  { name: "Mar", ventas: 5000, pedidos: 300 },
  { name: "Abr", ventas: 4500, pedidos: 278 },
  { name: "May", ventas: 6000, pedidos: 389 },
  { name: "Jun", ventas: 5500, pedidos: 349 },
  { name: "Jul", ventas: 7000, pedidos: 430 },
]

const initialCategoryData = [
  { name: "Tecnología", value: 45, color: "#f97316" },
  { name: "Moda y Accesorios", value: 20, color: "#3b82f6" },
  { name: "Hogar", value: 12, color: "#10b981" },
  { name: "Deportes", value: 8, color: "#8b5cf6" },
  { name: "Vehículos", value: 5, color: "#ef4444" },
  { name: "Mascotas", value: 5, color: "#a855f7" },
  { name: "Otros", value: 5, color: "#6b7280" },
]

const initialTopProducts = [
  { name: "PlayStation 5 Digital Edition", sales: 245, revenue: "$193,547", image: "/playstation-5-console.png" },
  { name: "iPhone 15 Pro Max", sales: 189, revenue: "$245,689", image: "/modern-smartphone.png" },
  { name: "Nintendo Switch OLED", sales: 156, revenue: "$54,444", image: "/nintendo-switch-console.png" },
  { name: "iPad Air 5ta Gen", sales: 134, revenue: "$80,266", image: "/ipad-air.png" },
  { name: "Sony WH-CH520", sales: 122, revenue: "$8,784", image: "/wireless-headphones.png" },
  { name: "Logitech MX Master 3S", sales: 98, revenue: "$9,799", image: "/wireless-computer-mouse.png" },
  { name: "Smartwatch Amazfit GTS 4", sales: 85, revenue: "$9,945", image: "/modern-smartwatch.png" },
  { name: "Zapatillas Nike Air Max", sales: 76, revenue: "$11,399", image: "/nike-sneakers.jpg" },
]

const initialRecentOrders = [
  { id: "#10992", customer: "Juan Pérez", store: "TechStore EC", total: "$125.00", status: "completado", date: "Hace 5 min" },
  { id: "#10991", customer: "María García", store: "ModaStyle", total: "$89.50", status: "procesando", date: "Hace 15 min" },
  { id: "#10990", customer: "Carlos López", store: "AutoParts Pro", total: "$250.00", status: "pendiente", date: "Hace 30 min" },
  { id: "#10989", customer: "Ana Martínez", store: "HomeDecor", total: "$45.00", status: "completado", date: "Hace 1 hora" },
  { id: "#10988", customer: "Terry Mendieta", store: "TechStore EC", total: "$50.00", status: "en-espera", date: "Hace 2 horas" },
]

const topVendors = [
  { name: "TechStore EC", sales: "$45,230", products: 156, rating: 4.9 },
  { name: "ModaStyle", sales: "$32,100", products: 89, rating: 4.7 },
  { name: "AutoParts Pro", sales: "$28,500", products: 234, rating: 4.8 },
  { name: "HomeDecor", sales: "$19,800", products: 67, rating: 4.5 },
]


// Subcomponent for Stats - Identical pattern to Products page
function StatCard({ title, value, icon, bg, trend, trendValue }: {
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
          <p className="text-2xl font-black text-gray-900 leading-tight">{value}</p>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{title}</p>
          {trend && (
            <div className={`flex items-center gap-1 mt-1 ${trend === "up" ? "text-green-600" : "text-red-600"}`}>
              {trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              <span className="text-[10px] font-bold">{trendValue}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default function AdminDashboard() {
  const router = useRouter()
  const [dateRange, setDateRange] = useState("7d")
  const [isLoading, setIsLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  const [displayStats, setDisplayStats] = useState({
    ventas: "$45,231",
    pedidos: "856",
    productos: productCatalog.length.toString(),
    usuarios: "2,451"
  })
  const [currentSalesData, setCurrentSalesData] = useState(initialSalesData)
  const [currentCategoryData, setCurrentCategoryData] = useState(initialCategoryData)
  const [currentTopProducts, setCurrentTopProducts] = useState(initialTopProducts)
  const [currentRecentOrders, setCurrentRecentOrders] = useState(initialRecentOrders)
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownloadReport = () => {
    setIsDownloading(true)
    const toastId = toast.loading("Preparando reporte de ventas...")

    setTimeout(() => {
      // Crear un archivo CSV real (simulado pero funcional para descarga)
      const csvContent = "data:text/csv;charset=utf-8,"
        + "Producto,Ventas,Ingresos\n"
        + currentTopProducts.map(p => `${p.name},${p.sales},${p.revenue.replace(/[^0-9]/g, '')}`).join("\n")

      const encodedUri = encodeURI(csvContent)
      const link = document.createElement("a")
      link.setAttribute("href", encodedUri)
      link.setAttribute("download", `reporte_administracion_${dateRange}.csv`)
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      toast.success("Reporte descargado correctamente", {
        id: toastId,
        description: `Se ha guardado reporte_administracion_${dateRange}.csv`
      })
      setIsDownloading(false)
    }, 2000)
  }

  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      // Simulación de cambio de datos según el rango
      const multiplier = dateRange === "today" ? 0.1 : dateRange === "30d" ? 4 : dateRange === "year" ? 50 : 1

      setDisplayStats({
        ventas: `$${Math.floor(45231 * multiplier).toLocaleString()}`,
        pedidos: Math.floor(856 * multiplier).toString(),
        productos: productCatalog.length.toString(),
        usuarios: Math.floor(2451 * multiplier).toString()
      })

      // Actualizar datos del gráfico para que cambien con el filtro
      setCurrentSalesData(initialSalesData.map(d => ({
        ...d,
        ventas: Math.floor(d.ventas * multiplier),
        pedidos: Math.floor(d.pedidos * multiplier)
      })))

      // Variar levemente las categorías para efecto visual
      setCurrentCategoryData(initialCategoryData.map(c => ({
        ...c,
        value: Math.max(5, Math.floor(c.value * (0.8 + Math.random() * 0.4)))
      })))

      // Variar productos más vendidos
      setCurrentTopProducts([...initialTopProducts].sort(() => Math.random() - 0.5).map(p => ({
        ...p,
        sales: Math.floor(p.sales * multiplier),
        revenue: `$${Math.floor(parseInt(p.revenue.replace(/[^0-9]/g, '')) * multiplier).toLocaleString()}`
      })))

      // Variar pedidos recientes
      setCurrentRecentOrders(initialRecentOrders.map(o => ({
        ...o,
        total: `$${Math.floor(parseFloat(o.total.replace(/[^0-9.]/g, '')) * multiplier).toLocaleString()}`
      })))

      setIsLoading(false)
      if (dateRange !== "7d") {
        const labels: Record<string, string> = {
          today: "Hoy",
          "30d": "Últimos 30 días",
          "90d": "Últimos 90 días",
          year: "Este año"
        }
        toast.info(`Mostrando datos de: ${labels[dateRange] || dateRange}`)
      }
    }, 600)
    return () => clearTimeout(timer)
  }, [dateRange])

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-[1400px]">
      {/* Header Section - Same look as Products Page */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Panel de Administración</h1>
          <p className="text-gray-500 text-sm">Resumen general y métricas de rendimiento de Tienda98</p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            className="gap-2 bg-white h-11 px-6 shadow-sm border-gray-200 text-gray-700 hover:bg-gray-50"
            onClick={handleDownloadReport}
            disabled={isDownloading}
          >
            <Download className={`w-4 h-4 ${isDownloading ? "animate-spin" : ""}`} />
            {isDownloading ? "Generando..." : "Descargar Reporte"}
          </Button>
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-[180px] h-11 bg-white shadow-sm border-gray-200">
              <Clock className="w-4 h-4 mr-2 text-gray-400" />
              <SelectValue placeholder="Periodo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Hoy</SelectItem>
              <SelectItem value="7d">Últimos 7 días</SelectItem>
              <SelectItem value="30d">Últimos 30 días</SelectItem>
              <SelectItem value="year">Este año</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Ventas Totales"
          value={displayStats.ventas}
          icon={<DollarSign className="text-orange-600" />}
          bg="bg-orange-50"
          trend="up"
          trendValue="+12.5% vs previo"
        />
        <StatCard
          title="Pedidos"
          value={displayStats.pedidos}
          icon={<ShoppingCart className="text-blue-600" />}
          bg="bg-blue-50"
          trend="up"
          trendValue="+8.2% vs previo"
        />
        <StatCard
          title="Productos Activos"
          value={displayStats.productos}
          icon={<Package className="text-green-600" />}
          bg="bg-green-50"
        />
        <StatCard
          title="Clientes"
          value={displayStats.usuarios}
          icon={<Users className="text-purple-600" />}
          bg="bg-purple-50"
          trend="up"
          trendValue="+5.4% de crecimiento"
        />
      </div>

      {/* Secondary Quick Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickLinkCard icon={<Store />} title="Vendedores" value="48" href="/admin/vendedores" color="bg-orange-600" />
        <QuickLinkCard icon={<Clock />} title="Pendientes" value="23" href="/admin/pedidos" color="bg-blue-600" />
        <QuickLinkCard icon={<Truck />} title="En camino" value="156" href="/admin/pedidos" color="bg-green-600" />
        <QuickLinkCard icon={<CreditCard />} title="Pagos" value="$12.5k" href="/admin/vendedores/retiros" color="bg-purple-600" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <Card className="lg:col-span-2 border-none shadow-sm overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between bg-gray-50/50 border-b">
            <CardTitle className="text-lg font-bold">Rendimiento de Ventas</CardTitle>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-gray-200">
                  <MoreVertical className="w-4 h-4 text-gray-500" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => toast.success("Exportando datos del gráfico...")}>
                  Exportar CSV
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push("/admin/reportes")}>
                  Ver reporte detallado
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </CardHeader>
          <CardContent className="p-6">
            <div className={`h-[350px] transition-opacity duration-300 ${isLoading ? "opacity-30" : "opacity-100"}`}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={currentSalesData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line type="monotone" dataKey="ventas" stroke="#f97316" strokeWidth={4} dot={false} activeDot={{ r: 6, strokeWidth: 0 }} />
                  <Line type="monotone" dataKey="pedidos" stroke="#3b82f6" strokeWidth={4} dot={false} activeDot={{ r: 6, strokeWidth: 0 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center gap-6 mt-6 justify-center">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-orange-500" />
                <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">Ventas</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">Pedidos</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Categories Chart */}
        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-gray-50/50 border-b">
            <CardTitle className="text-lg font-bold">Categorías Top</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className={`h-[250px] transition-opacity duration-300 ${isLoading ? "opacity-30" : "opacity-100"}`}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={currentCategoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={85}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {currentCategoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-8 space-y-3">
              {currentCategoryData.slice(0, 5).map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm text-gray-600 font-medium">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tables Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between bg-gray-50/50 border-b">
            <CardTitle className="text-lg font-bold">Pedidos Recientes</CardTitle>
            <Button
              variant="outline"
              size="sm"
              className="text-xs font-bold bg-white h-8 hover:bg-orange-50 hover:text-orange-600 border-none px-4"
              onClick={() => router.push("/admin/pedidos")}
            >
              VER TODOS
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className={`divide-y divide-gray-100 transition-opacity duration-300 ${isLoading ? "opacity-30" : "opacity-100"}`}>
              {currentRecentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors cursor-pointer group"
                  onClick={() => router.push("/admin/pedidos")}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center group-hover:bg-white border border-transparent group-hover:border-gray-200 transition-all">
                      <ShoppingCart className="w-5 h-5 text-gray-500" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{order.id}</p>
                      <p className="text-xs text-gray-500">{order.customer}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-gray-900">{order.total}</p>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusColors[order.status]}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Selling Products */}
        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between bg-gray-50/50 border-b">
            <CardTitle className="text-lg font-bold">Productos Populares</CardTitle>
            <Button
              variant="outline"
              size="sm"
              className="text-xs font-bold bg-white h-8 hover:bg-orange-50 hover:text-orange-600 border-none px-4"
              onClick={() => router.push("/admin/productos")}
            >
              CATÁLOGO
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className={`divide-y divide-gray-100 transition-opacity duration-300 ${isLoading ? "opacity-30" : "opacity-100"}`}>
              {currentTopProducts.slice(0, 5).map((product, idx) => (
                <div
                  key={product.name}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors cursor-pointer group"
                  onClick={() => router.push("/admin/productos")}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gray-100 overflow-hidden group-hover:scale-105 transition-transform">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900 group-hover:text-orange-600 transition-colors truncate max-w-[200px]">{product.name}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{product.sales} vendidos</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-green-600">{product.revenue}</p>
                    <p className="text-[10px] text-gray-400 font-black">#0{idx + 1}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Activity and Alerts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader className="border-b bg-gray-50/50">
            <CardTitle className="text-lg font-bold">Actividad en Vivo</CardTitle>
          </CardHeader>
          <CardContent className="p-2">
            {[
              { icon: CheckCircle, color: "text-green-600", bg: "bg-green-100", text: "Pedido #10992 completado", time: "Hace 5 min" },
              { icon: Users, color: "text-blue-600", bg: "bg-blue-100", text: "Nuevo registro: María García", time: "Hace 15 min" },
              { icon: Store, color: "text-purple-600", bg: "bg-purple-100", text: "Solicitud de vendedor: TechWorld", time: "Hace 30 min" },
              { icon: Package, color: "text-orange-600", bg: "bg-orange-100", text: "Stock agotado: AirPods Pro", time: "Hace 1 hora" },
            ].map((activity, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors group">
                <div className={`w-10 h-10 ${activity.bg} rounded-full flex items-center justify-center shrink-0`}>
                  <activity.icon className={`w-5 h-5 ${activity.color}`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 group-hover:text-orange-600 transition-colors">{activity.text}</p>
                  <p className="text-xs text-gray-400">{activity.time}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-orange-500 transition-colors" />
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-4">
          <AlertBox icon={<AlertCircle />} title="Stock Bajo" desc="5 productos por agotarse" color="bg-red-50 text-red-700 border-red-100" />
          <AlertBox icon={<Clock />} title="Pendientes" desc="23 pedidos sin procesar" color="bg-orange-50 text-orange-700 border-orange-100" />
          <AlertBox icon={<MessageSquare />} title="Soporte" desc="3 mensajes sin responder" color="bg-blue-50 text-blue-700 border-blue-100" />
        </div>
      </div>
    </div>
  )
}

// Extra subcomponents for consistent look
function QuickLinkCard({ icon, title, value, href, color }: any) {
  const router = useRouter();
  return (
    <div
      onClick={() => router.push(href)}
      className={`${color} p-4 rounded-2xl text-white shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer flex items-center gap-4`}
    >
      <div className="p-2 bg-white/20 rounded-lg">
        {React.cloneElement(icon as React.ReactElement<any>, { className: "w-6 h-6" })}
      </div>
      <div>
        <p className="text-xl font-black">{value}</p>
        <p className="text-xs opacity-90 font-bold uppercase tracking-wider">{title}</p>
      </div>
    </div>
  )
}

function AlertBox({ icon, title, desc, color }: any) {
  return (
    <div className={`p-4 rounded-2xl border ${color} flex items-start gap-3 hover:shadow-sm transition-all cursor-pointer`}>
      <div className="p-2 bg-white/50 rounded-lg shrink-0">
        {React.cloneElement(icon as React.ReactElement<any>, { className: "w-5 h-5" })}
      </div>
      <div>
        <p className="text-sm font-bold leading-none">{title}</p>
        <p className="text-xs opacity-80 mt-1">{desc}</p>
      </div>
    </div>
  )
}
