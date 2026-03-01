"use client"

import { useState, useEffect } from "react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import {
  Settings,
  Store,
  Globe,
  CreditCard,
  Truck,
  Bell,
  Shield,
  Palette,
  Mail,
  Save,
  Upload,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Smartphone,
  Banknote,
  Lock,
  MessageSquare,
  Calendar
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Initial Default Settings
const defaultSettings = {
  general: {
    shopName: "Tienda98",
    email: "contacto@tienda98.com",
    phone: "+593 98 123 4567",
    whatsapp: "+593 98 123 4567",
    address: "Quito, Ecuador",
    description: "Tu tienda online de confianza en Ecuador. Productos de calidad con envío a todo el país.",
    currency: "usd",
    language: "es",
    timezone: "america_guayaquil"
  },
  payments: {
    bankTransfer: true,
    payphone: true,
    card: true,
    paypal: false,
    cod: true,
    commission: 5,
    minWithdrawal: 20
  },
  shipping: {
    freeShipping: true,
    minAmount: 50,
    zones: [
      { id: 1, zone: "Quito", price: 3.00, time: "1-2 días" },
      { id: 2, zone: "Guayaquil", price: 5.00, time: "2-3 días" },
      { id: 3, zone: "Costa", price: 6.00, time: "3-4 días" },
      { id: 4, zone: "Sierra", price: 5.00, time: "2-3 días" },
      { id: 5, zone: "Oriente", price: 8.00, time: "4-5 días" },
    ]
  },
  notifications: {
    newOrder: true,
    orderCompleted: true,
    orderShipped: true,
    newUser: false,
    newVendor: true,
    lowStock: true
  },
  security: {
    twoFactor: false,
    failedAttempts: true,
    suspiciousLogin: true
  }
}

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(defaultSettings)
  const [isSaving, setIsSaving] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem("admin_settings")
    if (saved) {
      try {
        setSettings(JSON.parse(saved))
      } catch (e) {
        console.error("Error parsing settings", e)
      }
    }
    setIsLoading(false)
  }, [])

  const saveSettings = async (section: string) => {
    setIsSaving(section)
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    localStorage.setItem("admin_settings", JSON.stringify(settings))
    setIsSaving(null)
    toast.success("Configuración actualizada", {
      description: `Los cambios en la sección ${section.toUpperCase()} se han guardado correctamente.`
    })
  }

  const updateNested = (category: keyof typeof defaultSettings, field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value
      }
    }))
  }

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-orange-500" />
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-4xl font-black text-gray-900 tracking-tight">Configuración</h1>
        <p className="text-gray-500 font-medium text-lg">Control total sobre los parámetros de tu marketplace</p>
      </div>

      <Tabs defaultValue="general" className="space-y-8">
        <TabsList className="bg-slate-100 p-1.5 h-auto rounded-[24px] flex-wrap justify-start gap-1 inline-flex border border-slate-200/50">
          <TabsTrigger value="general" className="px-6 py-3 rounded-[18px] gap-2 data-[state=active]:bg-white data-[state=active]:text-orange-600 data-[state=active]:shadow-sm font-bold transition-all">
            <Store className="w-4 h-4" />
            General
          </TabsTrigger>
          <TabsTrigger value="pagos" className="px-6 py-3 rounded-[18px] gap-2 data-[state=active]:bg-white data-[state=active]:text-orange-600 data-[state=active]:shadow-sm font-bold transition-all">
            <CreditCard className="w-4 h-4" />
            Pagos
          </TabsTrigger>
          <TabsTrigger value="envios" className="px-6 py-3 rounded-[18px] gap-2 data-[state=active]:bg-white data-[state=active]:text-orange-600 data-[state=active]:shadow-sm font-bold transition-all">
            <Truck className="w-4 h-4" />
            Envíos
          </TabsTrigger>
          <TabsTrigger value="notificaciones" className="px-6 py-3 rounded-[18px] gap-2 data-[state=active]:bg-white data-[state=active]:text-orange-600 data-[state=active]:shadow-sm font-bold transition-all">
            <Bell className="w-4 h-4" />
            Notificaciones
          </TabsTrigger>
          <TabsTrigger value="seguridad" className="px-6 py-3 rounded-[18px] gap-2 data-[state=active]:bg-white data-[state=active]:text-orange-600 data-[state=active]:shadow-sm font-bold transition-all">
            <Shield className="w-4 h-4" />
            Seguridad
          </TabsTrigger>
        </TabsList>

        {/* General Settings */}
        <TabsContent value="general" className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
          <Card className="border-0 shadow-xl shadow-slate-200/50 rounded-[32px] overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-8 py-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center">
                  <Settings className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle className="text-xl font-bold">Información de la Tienda</CardTitle>
                  <CardDescription className="font-medium text-gray-500">Identidad básica y contacto de TIENDA98</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2.5">
                  <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Nombre de la tienda</Label>
                  <Input
                    value={settings.general.shopName}
                    onChange={(e) => updateNested("general", "shopName", e.target.value)}
                    className="h-12 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:ring-orange-500/20 font-semibold"
                  />
                </div>
                <div className="space-y-2.5">
                  <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Email Administrativo</Label>
                  <Input
                    type="email"
                    value={settings.general.email}
                    onChange={(e) => updateNested("general", "email", e.target.value)}
                    className="h-12 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:ring-orange-500/20 font-semibold"
                  />
                </div>
                <div className="space-y-2.5">
                  <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Teléfono Oficina</Label>
                  <Input
                    value={settings.general.phone}
                    onChange={(e) => updateNested("general", "phone", e.target.value)}
                    className="h-12 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:ring-orange-500/20 font-semibold"
                  />
                </div>
                <div className="space-y-2.5">
                  <Label className="text-xs font-black uppercase tracking-widest text-slate-400">WhatsApp Oficial</Label>
                  <Input
                    value={settings.general.whatsapp}
                    onChange={(e) => updateNested("general", "whatsapp", e.target.value)}
                    className="h-12 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:ring-orange-500/20 font-semibold"
                  />
                </div>
                <div className="space-y-2.5 md:col-span-2">
                  <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Dirección Física</Label>
                  <Input
                    value={settings.general.address}
                    onChange={(e) => updateNested("general", "address", e.target.value)}
                    className="h-12 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:ring-orange-500/20 font-semibold"
                  />
                </div>
                <div className="space-y-2.5 md:col-span-2">
                  <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Sobre la Tienda (SEO)</Label>
                  <Textarea
                    rows={4}
                    value={settings.general.description}
                    onChange={(e) => updateNested("general", "description", e.target.value)}
                    className="rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-orange-500/20 font-semibold resize-none"
                  />
                </div>
              </div>

              <hr className="border-slate-100" />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2.5">
                  <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Moneda Base</Label>
                  <Select
                    value={settings.general.currency}
                    onValueChange={(v) => updateNested("general", "currency", v)}
                  >
                    <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-transparent font-bold">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="usd">USD - Dólar USA</SelectItem>
                      <SelectItem value="eur">EUR - Euro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2.5">
                  <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Idioma Principal</Label>
                  <Select
                    value={settings.general.language}
                    onValueChange={(v) => updateNested("general", "language", v)}
                  >
                    <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-transparent font-bold">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="es">Español (EC)</SelectItem>
                      <SelectItem value="en">English (US)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2.5">
                  <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Zona Horaria</Label>
                  <Select
                    value={settings.general.timezone}
                    onValueChange={(v) => updateNested("general", "timezone", v)}
                  >
                    <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-transparent font-bold">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="america_guayaquil">Guayaquil (UTC-5)</SelectItem>
                      <SelectItem value="america_bogota">Bogotá (UTC-5)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button
                  onClick={() => saveSettings("general")}
                  disabled={isSaving === "general"}
                  className="h-14 px-10 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black shadow-lg shadow-orange-100 transition-all active:scale-95"
                >
                  {isSaving === "general" ? (
                    <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5 mr-3" />
                  )}
                  Guardar Cambios
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Payment Settings */}
        <TabsContent value="pagos" className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
          <Card className="border-0 shadow-xl shadow-slate-200/50 rounded-[32px] overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-8 py-6">
              <CardTitle className="text-xl font-bold flex items-center gap-3">
                <Banknote className="w-6 h-6 text-green-500" />
                Pasarelas de Pago
              </CardTitle>
              <CardDescription className="font-medium text-gray-500">Configura cómo cobran tus vendedores y cómo pagan los clientes</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              {[
                { id: "bankTransfer", name: "Transferencia Bancaria", icon: Banknote, color: "bg-emerald-50", text: "text-emerald-600" },
                { id: "payphone", name: "PayPhone (Ecuador)", icon: Smartphone, color: "bg-orange-50", text: "text-orange-600" },
                { id: "card", name: "Tarjeta de Crédito / Débito", icon: CreditCard, color: "bg-blue-50", text: "text-blue-600" },
                { id: "cod", name: "Pago Contra Entrega", icon: Truck, color: "bg-slate-100", text: "text-slate-600" },
              ].map((method) => (
                <div key={method.id} className="flex items-center justify-between p-6 bg-slate-50/50 rounded-[24px] border border-slate-100 hover:bg-white hover:shadow-md transition-all group">
                  <div className="flex items-center gap-5">
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", method.color)}>
                      <method.icon className={cn("w-7 h-7", method.text)} />
                    </div>
                    <div>
                      <p className="font-black text-slate-800 text-lg">{method.name}</p>
                      <p className="text-sm font-bold text-slate-400 uppercase tracking-tighter">
                        {settings.payments[method.id as keyof typeof settings.payments] ? "OPERATIVO" : "INACTIVO"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <Button variant="ghost" className="font-bold text-slate-500 hover:text-slate-900 rounded-xl">Configurar</Button>
                    <Switch
                      checked={settings.payments[method.id as keyof typeof settings.payments] as boolean}
                      onCheckedChange={(checked) => updateNested("payments", method.id, checked)}
                    />
                  </div>
                </div>
              ))}

              <div className="pt-8 border-t border-slate-100 mt-8">
                <h3 className="font-black text-slate-900 text-lg mb-6">Modelo de Negocio (Comisiones)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2.5 p-6 bg-slate-50 rounded-3xl">
                    <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Comisión Marketplace por Venta (%)</Label>
                    <div className="flex items-center gap-3 mt-1">
                      <Input
                        type="number"
                        value={settings.payments.commission}
                        onChange={(e) => updateNested("payments", "commission", parseInt(e.target.value))}
                        className="h-12 rounded-xl bg-white border-transparent font-black text-xl"
                      />
                      <span className="text-2xl font-black text-slate-300">%</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-2 font-medium">Este porcentaje se retendrá automáticamente de cada pedido.</p>
                  </div>
                  <div className="space-y-2.5 p-6 bg-slate-50 rounded-3xl">
                    <Label className="text-xs font-black uppercase tracking-widest text-slate-400">Monto Mínimo Retiro (USD)</Label>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-2xl font-black text-slate-300">$</span>
                      <Input
                        type="number"
                        value={settings.payments.minWithdrawal}
                        onChange={(e) => updateNested("payments", "minWithdrawal", parseInt(e.target.value))}
                        className="h-12 rounded-xl bg-white border-transparent font-black text-xl"
                      />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-2 font-medium">Balance mínimo necesario para solicitar transferencias.</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-6">
                <Button
                  onClick={() => saveSettings("pagos")}
                  disabled={isSaving === "pagos"}
                  className="h-14 px-10 rounded-2xl bg-slate-900 hover:bg-black text-white font-black shadow-lg transition-all active:scale-95"
                >
                  {isSaving === "pagos" ? (
                    <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5 mr-3" />
                  )}
                  Actualizar Finanzas
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Shipping Settings */}
        <TabsContent value="envios" className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
          <Card className="border-0 shadow-xl shadow-slate-200/50 rounded-[32px] overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-8 py-6">
              <CardTitle className="text-xl font-bold flex items-center gap-3">
                <Truck className="w-6 h-6 text-blue-500" />
                Zonas y Tarifas de Envío
              </CardTitle>
              <CardDescription className="font-medium text-gray-500">Gestiona los costos logísticos por región</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="grid grid-cols-1 gap-4">
                {settings.shipping.zones.map((zone) => (
                  <div key={zone.id} className="flex items-center justify-between p-5 bg-slate-50/50 rounded-2xl border border-slate-100 group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white shadow-sm rounded-lg flex items-center justify-center text-xs font-black text-slate-400 uppercase">
                        LOC
                      </div>
                      <div>
                        <p className="font-black text-slate-900">{zone.zone}</p>
                        <p className="text-xs font-bold text-slate-400 flex items-center gap-1 mt-0.5">
                          <Calendar className="w-3 h-3" /> Promedio: {zone.time}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className="font-black text-slate-900 text-lg">${zone.price.toFixed(2)}</span>
                      <Button variant="outline" size="sm" className="rounded-xl font-bold px-4 border-slate-200 text-slate-600 hover:bg-white hover:text-black">Editar</Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="ghost" className="w-full h-14 border-2 border-dashed border-slate-200 rounded-2xl font-black text-slate-400 hover:text-orange-500 hover:border-orange-500/50 hover:bg-orange-50/30 transition-all">
                + Añadir Nueva Región Logística
              </Button>

              <div className="p-8 bg-orange-50/30 rounded-[32px] border border-orange-100 mt-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                  <div className="space-y-1">
                    <h3 className="font-black text-orange-900 text-xl">Política de Envío Gratis</h3>
                    <p className="text-sm text-orange-700 font-medium">Incentiva compras de mayor volumen ofreciendo envío sin costo</p>
                  </div>
                  <Switch
                    checked={settings.shipping.freeShipping}
                    onCheckedChange={(c) => updateNested("shipping", "freeShipping", c)}
                    className="data-[state=checked]:bg-orange-500"
                  />
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-black uppercase tracking-widest text-orange-900/40">Monto Mínimo para Aplicar (USD)</Label>
                  <div className="flex items-center gap-4">
                    <div className="relative flex-1">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-orange-300 text-xl md:text-2xl">$</span>
                      <Input
                        type="number"
                        value={settings.shipping.minAmount}
                        onChange={(e) => updateNested("shipping", "minAmount", parseInt(e.target.value))}
                        className="h-16 pl-10 md:pl-12 rounded-2xl bg-white border-orange-200/50 font-black text-2xl md:text-3xl text-orange-900 focus:ring-orange-500/20"
                      />
                    </div>
                  </div>
                  <p className="text-[12px] text-orange-700 font-bold bg-orange-100/50 p-4 rounded-xl inline-block mt-2">
                    💡 Tip: Un monto de $50 o $75 suele ser el punto óptimo para el mercado ecuatoriano.
                  </p>
                </div>
              </div>

              <div className="flex justify-end pt-6">
                <Button
                  onClick={() => saveSettings("envios")}
                  disabled={isSaving === "envios"}
                  className="h-14 px-10 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-black shadow-lg shadow-orange-100 transition-all active:scale-95"
                >
                  {isSaving === "envios" ? (
                    <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5 mr-3" />
                  )}
                  Guardar Logística
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Settings */}
        <TabsContent value="notificaciones" className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
          <Card className="border-0 shadow-xl shadow-slate-200/50 rounded-[32px] overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-8 py-6">
              <CardTitle className="text-xl font-bold flex items-center gap-3">
                <Bell className="w-6 h-6 text-purple-500" />
                Notificaciones Automatizadas
              </CardTitle>
              <CardDescription className="font-medium text-gray-500">Configura cuándo disparar alertas vía email y sistema</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-4">
              {[
                { id: "newOrder", name: "Nuevo Pedido Confirmado", desc: "Alerta instantánea al administrador al recibir un pago", group: "Ventas" },
                { id: "orderCompleted", name: "Pedido Entregado/Cerrado", desc: "Notifica al cliente que su paquete llegó con éxito", group: "Ventas" },
                { id: "orderShipped", name: "Pedido en Tránsito", desc: "Envía el número de guía automáticamente al cliente", group: "Ventas" },
                { id: "newUser", name: "Nuevo Registro de Cliente", desc: "Bienvenida estándar al marketplace", group: "Usuarios" },
                { id: "newVendor", name: "Solicitud de Nueva Tienda", desc: "Alerta para moderación de nuevos vendedores", group: "Vendedores" },
                { id: "lowStock", name: "Alertas de Inventario Bajo", desc: "Notifica cuando un producto tiene menos de 5 unidades", group: "Admin" },
              ].map((notification) => (
                <div key={notification.id} className="flex items-center justify-between p-6 bg-white rounded-[24px] border border-slate-100 hover:border-purple-200 transition-colors">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-slate-100 text-[10px] font-black uppercase text-slate-400 rounded-md tracking-widest">{notification.group}</span>
                      <p className="font-black text-slate-800">{notification.name}</p>
                    </div>
                    <p className="text-sm text-gray-500 font-medium">{notification.desc}</p>
                  </div>
                  <Switch
                    checked={settings.notifications[notification.id as keyof typeof settings.notifications]}
                    onCheckedChange={(c) => updateNested("notifications", notification.id, c)}
                    className="data-[state=checked]:bg-purple-500"
                  />
                </div>
              ))}

              <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="h-16 rounded-2xl justify-between px-6 border-slate-200 text-slate-600 font-bold bg-transparent hover:bg-slate-50">
                  Configurar Plantillas de Email
                  <Mail className="w-5 h-5 text-slate-400" />
                </Button>
                <Button variant="outline" className="h-16 rounded-2xl justify-between px-6 border-slate-200 text-slate-600 font-bold bg-transparent hover:bg-slate-50">
                  Configurar Alertas WhatsApp
                  <MessageSquare className="w-5 h-5 text-slate-400" />
                </Button>
              </div>

              <div className="flex justify-end pt-6">
                <Button
                  onClick={() => saveSettings("notificaciones")}
                  disabled={isSaving === "notificaciones"}
                  className="h-14 px-10 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black shadow-lg shadow-purple-100 transition-all active:scale-95"
                >
                  {isSaving === "notificaciones" ? (
                    <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5 mr-3" />
                  )}
                  Activar Reglas
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="seguridad" className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
          <Card className="border-0 shadow-xl shadow-slate-200/50 rounded-[32px] overflow-hidden">
            <CardHeader className="bg-slate-50/50 border-b border-slate-100 px-8 py-6">
              <CardTitle className="text-xl font-bold flex items-center gap-3">
                <Shield className="w-6 h-6 text-red-500" />
                Blindaje del Administrador
              </CardTitle>
              <CardDescription className="font-medium text-gray-500">Protocolos de acceso y protección de datos</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="grid grid-cols-1 gap-4">
                {[
                  { id: "twoFactor", name: "Autenticación de 2 Factores (2FA)", desc: "Código vía SMS o App necesario para entrar", icon: Lock },
                  { id: "failedAttempts", name: "Bloqueo por Intentos Fallidos", desc: "Suspende la IP después de 5 errores de clave", icon: Shield },
                  { id: "suspiciousLogin", name: "Alertas de Inicio Inusual", desc: "Detecta accesos desde nuevas ciudades o IPs", icon: AlertCircle },
                ].map((sec) => (
                  <div key={sec.id} className="flex items-center justify-between p-7 bg-red-50/20 rounded-[28px] border border-red-100/30">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center">
                        <sec.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="font-black text-slate-900 leading-tight">{sec.name}</p>
                        <p className="text-sm text-red-700/60 font-medium mt-1">{sec.desc}</p>
                      </div>
                    </div>
                    <Switch
                      checked={settings.security[sec.id as keyof typeof settings.security]}
                      onCheckedChange={(c) => updateNested("security", sec.id, c)}
                      className="data-[state=checked]:bg-red-500"
                    />
                  </div>
                ))}
              </div>

              <div className="p-8 bg-slate-900 rounded-[32px] text-white mt-8 space-y-6">
                <div>
                  <h3 className="text-xl font-black mb-1 flex items-center gap-2">
                    <Lock className="w-5 h-5 text-red-400" />
                    Rotación de Contraseña
                  </h3>
                  <p className="text-slate-400 text-sm font-medium">Se recomienda cambiar tu clave cada 90 días</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Nueva Contraseña</Label>
                    <Input type="password" placeholder="••••••••" className="bg-slate-800 border-transparent h-12 rounded-xl focus:bg-slate-700 text-white font-mono" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em]">Confirmar Clave</Label>
                    <Input type="password" placeholder="••••••••" className="bg-slate-800 border-transparent h-12 rounded-xl focus:bg-slate-700 text-white font-mono" />
                  </div>
                </div>
                <div className="flex justify-end pt-2">
                  <Button className="h-12 rounded-xl bg-red-500 hover:bg-red-600 font-bold px-8 shadow-lg shadow-red-900/20 active:scale-95 transition-all">
                    Aplicar Nueva Clave
                  </Button>
                </div>
              </div>

              <div className="flex justify-end pt-6">
                <Button
                  onClick={() => saveSettings("seguridad")}
                  disabled={isSaving === "seguridad"}
                  className="h-14 px-10 rounded-2xl bg-white border border-slate-200 text-slate-900 hover:bg-slate-50 font-black shadow-sm transition-all active:scale-95"
                >
                  {isSaving === "seguridad" ? (
                    <Loader2 className="w-5 h-5 mr-3 animate-spin text-red-500" />
                  ) : (
                    <Shield className="w-5 h-5 mr-3 text-red-500" />
                  )}
                  Blindar Cuenta
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
