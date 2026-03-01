"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart3,
  Download,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  Calendar,
  FileText,
  PieChart as PieChartIcon,
  ArrowUpRight,
  ArrowDownRight,
  Loader2,
  FileSpreadsheet
} from "lucide-react"
import {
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
  AreaChart,
  Area,
} from "recharts"

// Chart data
const salesData = [
  { name: "Ene", ventas: 12500, pedidos: 156, usuarios: 89 },
  { name: "Feb", ventas: 15800, pedidos: 198, usuarios: 112 },
  { name: "Mar", ventas: 14200, pedidos: 178, usuarios: 95 },
  { name: "Abr", ventas: 18900, pedidos: 236, usuarios: 145 },
  { name: "May", ventas: 22100, pedidos: 276, usuarios: 178 },
  { name: "Jun", ventas: 19500, pedidos: 244, usuarios: 156 },
  { name: "Jul", ventas: 25800, pedidos: 323, usuarios: 201 },
  { name: "Ago", ventas: 28400, pedidos: 355, usuarios: 234 },
  { name: "Sep", ventas: 31200, pedidos: 390, usuarios: 267 },
  { name: "Oct", ventas: 35600, pedidos: 445, usuarios: 312 },
  { name: "Nov", ventas: 42300, pedidos: 529, usuarios: 378 },
  { name: "Dic", ventas: 45679, pedidos: 571, usuarios: 412 },
]

const categoryData = [
  { name: "Tecnologia", value: 38, color: "#f97316" },
  { name: "Moda", value: 28, color: "#3b82f6" },
  { name: "Hogar", value: 18, color: "#10b981" },
  { name: "Repuestos", value: 10, color: "#8b5cf6" },
  { name: "Otros", value: 6, color: "#6b7280" },
]

const weeklyData = [
  { name: "Lun", ventas: 4200, pedidos: 52 },
  { name: "Mar", ventas: 5100, pedidos: 64 },
  { name: "Mie", ventas: 4800, pedidos: 60 },
  { name: "Jue", ventas: 6200, pedidos: 78 },
  { name: "Vie", ventas: 7800, pedidos: 98 },
  { name: "Sab", ventas: 9200, pedidos: 115 },
  { name: "Dom", ventas: 8400, pedidos: 105 },
]

export default function AdminReportesPage() {
  const [dateRange, setDateRange] = useState("mes");
  const [chartView, setChartView] = useState<"diario" | "semanal" | "mensual">("semanal")
  const [generatingReports, setGeneratingReports] = useState<Record<string, boolean>>({})
  const [isExportingAll, setIsExportingAll] = useState(false)

  const downloadCSV = (title: string, data: any[]) => {
    const headers = Object.keys(data[0]).join(",")
    const rows = data.map(obj => Object.values(obj).join(",")).join("\n")
    const csvContent = `data:text/csv;charset=utf-8,${headers}\n${rows}`
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", `${title.toLowerCase().replace(/\s+/g, "_")}_${new Date().toISOString().split('T')[0]}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleGenerateReport = async (title: string) => {
    setGeneratingReports(prev => ({ ...prev, [title]: true }))

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Mock data based on type
    let data = salesData
    if (title.includes("Usuarios")) data = salesData.map(d => ({ Mes: d.name, UsuariosNuevos: d.usuarios })) as any
    if (title.includes("Pedidos")) data = salesData.map(d => ({ Mes: d.name, Pedidos: d.pedidos })) as any

    downloadCSV(title, data)

    setGeneratingReports(prev => ({ ...prev, [title]: false }))
    toast.success(`${title} generado correctamente`, {
      description: "El archivo CSV se ha descargado."
    })
  }

  const handleExportAll = async () => {
    setIsExportingAll(true)
    await new Promise(resolve => setTimeout(resolve, 2000))

    downloadCSV("Reporte_Consolidado_Tienda98", salesData)

    setIsExportingAll(false)
    toast.success("Todos los reportes exportados", {
      description: "Se ha descargado un consolidado de las métricas principales."
    })
  }

  const reportes = [
    {
      title: "Reporte de Ventas",
      description: "Ventas totales, por categoría y por vendedor",
      icon: DollarSign,
      color: "bg-green-500",
      lastGenerated: "Hace 2 horas"
    },
    {
      title: "Reporte de Pedidos",
      description: "Estado de pedidos, tiempos de entrega y devoluciones",
      icon: ShoppingCart,
      color: "bg-blue-500",
      lastGenerated: "Hace 1 día"
    },
    {
      title: "Reporte de Usuarios",
      description: "Nuevos registros, actividad y retención",
      icon: Users,
      color: "bg-purple-500",
      lastGenerated: "Hace 3 horas"
    },
    {
      title: "Reporte de Inventario",
      description: "Stock disponible, productos agotados y rotación",
      icon: Package,
      color: "bg-orange-500",
      lastGenerated: "Hace 5 horas"
    },
    {
      title: "Reporte de Vendedores",
      description: "Rendimiento, comisiones y productos más vendidos",
      icon: BarChart3,
      color: "bg-indigo-500",
      lastGenerated: "Hace 1 hora"
    },
    {
      title: "Reporte Financiero",
      description: "Ingresos, gastos, comisiones y balance general",
      icon: FileText,
      color: "bg-emerald-500",
      lastGenerated: "Hace 4 horas"
    }
  ]

  const metricas = [
    {
      label: "Ventas del Mes",
      value: "$45,678.90",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign
    },
    {
      label: "Pedidos Completados",
      value: "1,234",
      change: "+8.2%",
      trend: "up",
      icon: ShoppingCart
    },
    {
      label: "Nuevos Usuarios",
      value: "456",
      change: "+15.3%",
      trend: "up",
      icon: Users
    },
    {
      label: "Tasa de Conversion",
      value: "3.2%",
      change: "-0.5%",
      trend: "down",
      icon: PieChartIcon
    }
  ]

  const topProductos = [
    { nombre: "iPhone 15 Pro Max", ventas: 45, ingresos: "$52,155.00" },
    { nombre: "MacBook Pro M3", ventas: 32, ingresos: "$76,768.00" },
    { nombre: "AirPods Pro 2", ventas: 89, ingresos: "$22,221.00" },
    { nombre: "PlayStation 5", ventas: 28, ingresos: "$13,972.00" },
    { nombre: "Samsung Galaxy S24", ventas: 36, ingresos: "$35,964.00" }
  ]

  const topVendedores = [
    { nombre: "TechStore EC", ventas: 234, ingresos: "$45,678.00", comision: "$4,567.80" },
    { nombre: "ModaStyle", ventas: 189, ingresos: "$23,456.00", comision: "$2,345.60" },
    { nombre: "AutoPartes Pro", ventas: 156, ingresos: "$34,567.00", comision: "$3,456.70" },
    { nombre: "Hogar & Deco", ventas: 134, ingresos: "$18,234.00", comision: "$1,823.40" },
    { nombre: "SportLife", ventas: 98, ingresos: "$12,345.00", comision: "$1,234.50" }
  ]

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight font-sans text-balance">Reportes y Análisis</h1>
          <p className="text-gray-500 font-medium">Genera y descarga reportes detallados de rendimiento</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="h-12 px-4 border border-gray-100 bg-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 font-semibold shadow-sm transition-all"
          >
            <option value="hoy">Hoy</option>
            <option value="semana">Esta Semana</option>
            <option value="mes">Este Mes</option>
            <option value="trimestre">Este Trimestre</option>
            <option value="año">Este Año</option>
          </select>
          <Button
            onClick={handleExportAll}
            disabled={isExportingAll}
            className="h-12 rounded-2xl bg-orange-500 hover:bg-orange-600 font-bold text-white shadow-lg shadow-orange-100 transition-all active:scale-95"
          >
            {isExportingAll ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <FileSpreadsheet className="w-4 h-4 mr-2" />
            )}
            Exportar Todo
          </Button>
        </div>
      </div>

      {/* Métricas Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metricas.map((metrica, index) => (
          <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-all rounded-3xl overflow-hidden group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">{metrica.label}</p>
                  <p className="text-3xl font-black text-gray-900 leading-tight">{metrica.value}</p>
                  <div className={`flex items-center gap-1 mt-2 text-[13px] font-bold ${metrica.trend === "up" ? "text-green-600" : "text-red-600"
                    }`}>
                    {metrica.trend === "up" ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4" />
                    )}
                    {metrica.change} <span className="text-gray-400 font-medium">vs mes anterior</span>
                  </div>
                </div>
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110",
                  metrica.trend === "up" ? "bg-green-50" : "bg-red-50"
                )}>
                  <metrica.icon className={cn(
                    "w-7 h-7",
                    metrica.trend === "up" ? "text-green-600" : "text-red-600"
                  )} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tipos de Reportes */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <FileText className="w-5 h-5 text-orange-500" />
          Generar Reportes Especializados
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reportes.map((reporte, index) => (
            <Card key={index} className="border-0 shadow-sm hover:shadow-xl transition-all duration-300 rounded-[32px] overflow-hidden bg-white group border-transparent hover:border-orange-100 border">
              <CardContent className="p-7">
                <div className="flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg", reporte.color)}>
                      <reporte.icon className="w-7 h-7" />
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black uppercase tracking-[0.15em] text-gray-300">Último Generado</p>
                      <p className="text-[12px] font-bold text-gray-500 flex items-center justify-end gap-1 mt-0.5">
                        <Calendar className="w-3 h-3" />
                        {reporte.lastGenerated}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-gray-900 leading-tight">{reporte.title}</h3>
                    <p className="text-sm text-gray-500 font-medium line-clamp-2 leading-relaxed">{reporte.description}</p>
                  </div>

                  <div className="pt-2">
                    <Button
                      onClick={() => handleGenerateReport(reporte.title)}
                      disabled={generatingReports[reporte.title]}
                      className="w-full h-12 rounded-xl bg-gray-50 hover:bg-slate-900 hover:text-white text-slate-900 font-bold transition-all border border-gray-100"
                    >
                      {generatingReports[reporte.title] ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Download className="w-4 h-4 mr-2" />
                      )}
                      Descargar Ahora
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Tablas de Top */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Productos */}
        <Card className="border-0 shadow-sm rounded-[32px] overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-gray-50 px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <CardTitle className="text-lg font-bold text-slate-900">Productos Destacados</CardTitle>
                <p className="text-xs text-gray-500 font-medium">Los 5 más vendidos del período</p>
              </div>
              <Button size="sm" variant="ghost" className="text-orange-500 font-bold hover:bg-orange-50 rounded-xl">
                Ver todos
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-5">
              {topProductos.map((producto, index) => (
                <div key={index} className="flex items-center justify-between group cursor-default p-1">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-slate-100 text-slate-500 rounded-lg flex items-center justify-center text-xs font-black group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                      0{index + 1}
                    </div>
                    <span className="font-bold text-gray-800 group-hover:text-orange-600 transition-colors">{producto.nombre}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-gray-900 leading-tight">{producto.ingresos}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{producto.ventas} VENTAS</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Vendedores */}
        <Card className="border-0 shadow-sm rounded-[32px] overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-gray-50 px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <CardTitle className="text-lg font-bold text-slate-900">Mejores Vendedores</CardTitle>
                <p className="text-xs text-gray-500 font-medium">Mayor rendimiento comercial</p>
              </div>
              <Button size="sm" variant="ghost" className="text-orange-500 font-bold hover:bg-orange-50 rounded-xl">
                Ver todos
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-5">
              {topVendedores.map((vendedor, index) => (
                <div key={index} className="flex items-center justify-between group p-1">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-slate-100 text-slate-500 rounded-lg flex items-center justify-center text-xs font-black group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
                      0{index + 1}
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 group-hover:text-indigo-600 transition-colors">{vendedor.nombre}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{vendedor.ventas} ventas concretadas</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-gray-900 leading-tight">{vendedor.ingresos}</p>
                    <p className="text-[10px] font-black text-green-600 uppercase tracking-tighter mt-0.5">COM: {vendedor.comision}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Graficos de Ventas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        {/* Grafico de Ventas Principal */}
        <Card className="border-0 shadow-sm lg:col-span-2 rounded-[32px] overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <CardTitle className="text-xl font-bold text-slate-900">Tendencia de Ingresos</CardTitle>
                <p className="text-sm text-gray-500 font-medium">Proyección monetaria del {dateRange}</p>
              </div>
              <div className="flex items-center p-1 bg-gray-50 rounded-2xl border border-gray-100 self-start">
                {(["diario", "semanal", "mensual"] as const).map((view) => (
                  <Button
                    key={view}
                    size="sm"
                    variant="ghost"
                    className={cn(
                      "h-9 px-4 rounded-xl text-xs font-bold uppercase tracking-widest transition-all",
                      chartView === view ? "bg-white text-orange-600 shadow-sm" : "text-gray-400 hover:text-gray-600"
                    )}
                    onClick={() => setChartView(view)}
                  >
                    {view}
                  </Button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8 pt-0">
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartView === "semanal" ? weeklyData : salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorVentas" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis
                    dataKey="name"
                    stroke="#94a3b8"
                    fontSize={11}
                    fontWeight={700}
                    axisLine={false}
                    tickLine={false}
                    tick={{ dy: 10 }}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={11}
                    fontWeight={700}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(value) => `$${value / 1000}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(15, 23, 42, 0.9)",
                      border: "none",
                      borderRadius: "16px",
                      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                      color: "#fff",
                      padding: "12px 16px"
                    }}
                    itemStyle={{ color: "#fff", fontWeight: "bold" }}
                    labelStyle={{ color: "rgba(255,255,255,0.6)", fontSize: "10px", textTransform: "uppercase", marginBottom: "4px" }}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, "Ventas Brutas"]}
                    cursor={{ stroke: '#f97316', strokeWidth: 2, strokeDasharray: '5 5' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="ventas"
                    stroke="#f97316"
                    strokeWidth={4}
                    fillOpacity={1}
                    fill="url(#colorVentas)"
                    animationDuration={1500}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Grafico de Categorias */}
        <Card className="border-0 shadow-sm rounded-[32px] overflow-hidden flex flex-col">
          <CardHeader className="p-8 pb-2">
            <CardTitle className="text-xl font-bold text-slate-900">Mix de Productos</CardTitle>
            <p className="text-sm text-gray-500 font-medium">Distribución por volumen</p>
          </CardHeader>
          <CardContent className="p-8 pt-0 flex-1 flex flex-col justify-center">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={95}
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [`${value}%`, "Market Share"]}
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "none",
                      borderRadius: "12px",
                      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 mt-6">
              {categoryData.map((item) => (
                <div key={item.name} className="flex items-center justify-between p-2 rounded-xl bg-gray-50/50 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-[11px] font-bold text-slate-600 tracking-tight">{item.name}</span>
                  </div>
                  <span className="text-[11px] font-black text-slate-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
