"use client"

import { useState, useEffect, useMemo } from "react"
import Image from "next/image"
import { toast } from "sonner"
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Calendar,
  Link as LinkIcon,
  ImageIcon,
  X,
  ArrowUpRight,
  TrendingUp,
  LayoutGrid,
  CheckCircle,
  Clock,
  ExternalLink,
  Upload,
  Globe,
  AlertTriangle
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
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

interface Banner {
  id: number
  title: string
  subtitle: string
  image: string
  mobileImage?: string
  link: string
  position: "hero" | "promo" | "sidebar" | "footer" | "category" | "minimal" | "moda" | "hogar" | "artesanias"
  order: number
  startDate: string
  endDate: string
  active: boolean
  clicks: number
  impressions: number
}

const initialBanners: Banner[] = [
  // 1. CAROUSEL PRINCIPAL (HeroCarousel)
  {
    id: 1,
    title: "Todo En Un Solo Lugar, Seguro Y Más Barato",
    subtitle: "El marketplace más grande de Ecuador",
    image: "/hero-marketplace-shopping.jpg",
    link: "/informacion",
    position: "hero",
    order: 1,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 12543,
    impressions: 85678,
  },
  {
    id: 2,
    title: "Ventas y Arriendo de casas, departamentos locales",
    subtitle: "Y mucho más... Encuentra tu hogar",
    image: "/happy-shoppers-with-colorful-bags.jpg",
    link: "/productos",
    position: "hero",
    order: 2,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 8432,
    impressions: 45678,
  },
  {
    id: 3,
    title: "¿Buscas un vehículo?",
    subtitle: "Compra a los mejores precios del mercado",
    image: "/modern-electronics.png",
    link: "/categorias/vehiculos",
    position: "hero",
    order: 3,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 3421,
    impressions: 21000,
  },

  // 2. SECCIÓN DE MODA (ModaSection)
  {
    id: 4,
    title: "Viste a la moda",
    subtitle: "Lo mejor de la moda 2025",
    image: "/fashion-streetwear-models.png",
    link: "/categorias/moda-y-accesorios",
    position: "moda",
    order: 1,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 5678,
    impressions: 34567,
  },
  {
    id: 5,
    title: "Hombres",
    subtitle: "Ropa y accesorios",
    image: "/stylish-man.png",
    link: "/categorias/hombres",
    position: "moda",
    order: 2,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 1200,
    impressions: 15000,
  },
  {
    id: 6,
    title: "Mujeres",
    subtitle: "Ropa y accesorios",
    image: "/stylish-woman-city.png",
    link: "/categorias/mujeres",
    position: "moda",
    order: 3,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 1500,
    impressions: 18000,
  },
  {
    id: 15,
    title: "Niños",
    subtitle: "Para los más pequeños",
    image: "/stylish-kids.png",
    link: "/categorias/ninos",
    position: "moda",
    order: 4,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 900,
    impressions: 11000,
  },
  {
    id: 16,
    title: "Calzado",
    subtitle: "Para hombres y mujeres",
    image: "/stylish-fashionable-shoes-and-sneakers-display.jpg",
    link: "/categorias/calzado",
    position: "moda",
    order: 5,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 2100,
    impressions: 22000,
  },

  // 3. CATEGORÍAS (CategorySection)
  {
    id: 7,
    title: "Moda y Accesorios (F)",
    subtitle: "Categoría Principal",
    image: "/category-moda.jpg",
    link: "/categorias/moda-y-accesorios",
    position: "category",
    order: 1,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 2300,
    impressions: 40000,
  },
  {
    id: 8,
    title: "Tecnología (F)",
    subtitle: "Categoría Principal",
    image: "/category-tecnologia.jpg",
    link: "/categorias/tecnologia",
    position: "category",
    order: 2,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 3100,
    impressions: 50000,
  },
  {
    id: 9,
    title: "Vehículos",
    subtitle: "Categoría",
    image: "/category-vehiculos.jpg",
    link: "/categorias/vehiculos",
    position: "category",
    order: 3,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 1800,
    impressions: 25000,
  },
  {
    id: 17,
    title: "Hogar y Jardín",
    subtitle: "Categoría",
    image: "/category-hogar.jpg",
    link: "/categorias/hogar-y-jardin",
    position: "category",
    order: 4,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 1200,
    impressions: 19000,
  },
  {
    id: 18,
    title: "Alimentos",
    subtitle: "Categoría",
    image: "/category-alimentos.jpg",
    link: "/categorias/alimentos",
    position: "category",
    order: 5,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 800,
    impressions: 14000,
  },
  {
    id: 19,
    title: "Belleza",
    subtitle: "Categoría",
    image: "/category-belleza.jpg",
    link: "/categorias/belleza",
    position: "category",
    order: 6,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 600,
    impressions: 11000,
  },
  {
    id: 20,
    title: "Deportes",
    subtitle: "Categoría",
    image: "/category-deportes.jpg",
    link: "/categorias/deportes",
    position: "category",
    order: 7,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 1400,
    impressions: 18000,
  },

  // 4. HOGAR (HogarSection)
  {
    id: 10,
    title: "Decoración 1",
    subtitle: "Esencia de Hogar",
    image: "/home-decor-.jpg?height=300&width=300&query=home decor 1",
    link: "/categorias/hogar-y-jardin",
    position: "hogar",
    order: 1,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 980,
    impressions: 12000,
  },
  {
    id: 21,
    title: "Decoración 2",
    subtitle: "Esencia de Hogar",
    image: "/home-decor-.jpg?height=300&width=300&query=home decor 2",
    link: "/categorias/hogar-y-jardin",
    position: "hogar",
    order: 2,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 450,
    impressions: 8000,
  },

  // 5. PROMO CARDS (PromoCards)
  {
    id: 11,
    title: "¿Repuestos? Todas las marcas",
    subtitle: "Autos, Motos y bicicletas",
    image: "/auto-parts-professional.png",
    link: "/categorias/vehiculos",
    position: "promo",
    order: 1,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 4500,
    impressions: 28000,
  },

  // 6. ARTESANIAS (ArtesaniasSection)
  {
    id: 12,
    title: "Artesanías Ecuatorianas",
    subtitle: "Hecho en Ecuador",
    image: "/ecuador-artisan-products.jpg",
    link: "/categorias/hecho-en-ecuador",
    position: "artesanias",
    order: 1,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 1100,
    impressions: 9000,
  },
  {
    id: 13,
    title: "Almacén de tienda98",
    subtitle: "Productos directos",
    image: "/warehouse-store.jpg",
    link: "/categorias/tienda98",
    position: "artesanias",
    order: 2,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 750,
    impressions: 6000,
  },

  // 7. MINIMAL BANNER (MinimalBanner)
  {
    id: 14,
    title: "El marketplace ecuatoriano que todos aman",
    subtitle: "Conectamos a vendedores locales con compradores de todo el país",
    image: "/hero-marketplace-shopping.jpg",
    link: "/informacion",
    position: "minimal",
    order: 1,
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    active: true,
    clicks: 3421,
    impressions: 128900,
  },
]

export default function AdminBannersPage() {
  const [banners, setBanners] = useState<Banner[]>([])
  const [isClient, setIsClient] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterPosition, setFilterPosition] = useState("all")
  const [showModal, setShowModal] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [bannerToDelete, setBannerToDelete] = useState<number | null>(null)
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    image: "",
    mobileImage: "",
    link: "",
    position: "hero" as Banner["position"],
    startDate: "",
    endDate: "",
    active: true,
    imageType: "url" as "url" | "upload"
  })

  const positionLabels: Record<string, string> = {
    hero: "Carrusel Principal",
    category: "Categorías",
    moda: "Sección de Moda",
    hogar: "Hogar y Decoración",
    promo: "Bloques Promocionales",
    artesanias: "Hecho en Ecuador",
    minimal: "Banner Minimalista"
  }

  // 1. Initial Load & Persistence Check
  useEffect(() => {
    setIsClient(true)
    const saved = localStorage.getItem("admin_banners")
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) {
          setBanners(parsed)
        } else {
          setBanners(initialBanners)
          localStorage.setItem("admin_banners", JSON.stringify(initialBanners))
        }
      } catch (e) {
        setBanners(initialBanners)
      }
    } else {
      setBanners(initialBanners)
      localStorage.setItem("admin_banners", JSON.stringify(initialBanners))
    }
  }, [])

  // 2. Continuous Persistence
  useEffect(() => {
    if (isClient) {
      localStorage.setItem("admin_banners", JSON.stringify(banners))
    }
  }, [banners, isClient])

  useEffect(() => {
    if (searchTerm || filterPosition !== "all") {
      setIsLoading(true)
      const timer = setTimeout(() => setIsLoading(false), 300)
      return () => clearTimeout(timer)
    }
  }, [searchTerm, filterPosition])

  const filteredBanners = useMemo(() => {
    return banners.filter((banner) => {
      const matchesSearch = banner.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        banner.subtitle.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesPosition = filterPosition === "all" || banner.position === filterPosition
      return matchesSearch && matchesPosition
    })
  }, [banners, searchTerm, filterPosition])

  const handleEdit = (banner: Banner) => {
    setEditingBanner(banner)
    setFormData({
      title: banner.title,
      subtitle: banner.subtitle,
      image: banner.image,
      mobileImage: banner.mobileImage || "",
      link: banner.link,
      position: banner.position,
      startDate: banner.startDate,
      endDate: banner.endDate,
      active: banner.active,
      imageType: "url"
    })
    setShowModal(true)
  }

  const handleDeleteClick = (id: number) => {
    setBannerToDelete(id)
    setShowDeleteDialog(true)
  }

  const confirmDelete = () => {
    if (bannerToDelete !== null) {
      setBanners(prev => prev.filter(b => b.id !== bannerToDelete))
      toast.success("Banner eliminado correctamente")
      setShowDeleteDialog(false)
      setBannerToDelete(null)
    }
  }

  const toggleActive = (id: number) => {
    setBanners(prev => prev.map((b) => (b.id === id ? { ...b, active: !b.active } : b)))
    const banner = banners.find(b => b.id === id)
    toast.success(!banner?.active ? "Banner activado" : "Banner desactivado")
  }

  const handleSubmit = () => {
    if (!formData.title || !formData.image) {
      toast.error("Faltan campos", {
        description: "El título y la imagen son obligatorios."
      })
      return
    }

    if (editingBanner) {
      setBanners(prev =>
        prev.map((b) =>
          b.id === editingBanner.id
            ? { ...b, ...formData }
            : b
        )
      )
      toast.success("Banner actualizado correctamente")
    } else {
      const newBanner: Banner = {
        ...formData,
        id: Date.now(),
        order: banners.length + 1,
        clicks: 0,
        impressions: 0,
      }
      setBanners(prev => [newBanner, ...prev])
      toast.success("Banner creado con éxito")
    }
    setShowModal(false)
    setEditingBanner(null)
    setFormData({
      title: "",
      subtitle: "",
      image: "",
      mobileImage: "",
      link: "",
      position: "hero",
      startDate: "",
      endDate: "",
      active: true,
      imageType: "url"
    })
  }

  const getCTR = (banner: Banner) => {
    if (banner.impressions === 0) return "0.00"
    return ((banner.clicks / banner.impressions) * 100).toFixed(2)
  }

  const isExpired = (endDate: string) => endDate && new Date(endDate) < new Date()
  const isScheduled = (startDate: string) => startDate && new Date(startDate) > new Date()

  if (!isClient) return <div className="p-8 text-center text-gray-500">Cargando gestión de banners...</div>

  return (
    <div className="space-y-8 p-1 md:p-2 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight font-sans">Publicidad y Banners</h1>
          <p className="text-gray-500 font-medium">Administra carruseles, promociones y visuales de la tienda</p>
        </div>
        <Button
          className="h-12 px-6 rounded-2xl bg-orange-500 hover:bg-orange-600 font-bold text-white shadow-lg shadow-orange-100 transition-all active:scale-95"
          onClick={() => {
            setEditingBanner(null)
            setFormData({
              title: "",
              subtitle: "",
              image: "",
              mobileImage: "",
              link: "",
              position: "hero",
              startDate: "",
              endDate: "",
              active: true,
              imageType: "url"
            })
            setShowModal(true)
          }}
        >
          <Plus className="w-5 h-5 mr-2" />
          Nuevo Banner
        </Button>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <BannerStatCard
          title="Total Banners"
          value={banners.length}
          icon={<ImageIcon className="text-blue-600" />}
          bg="bg-blue-50"
        />
        <BannerStatCard
          title="Activos"
          value={banners.filter(b => b.active && !isExpired(b.endDate)).length}
          icon={<Eye className="text-green-600" />}
          bg="bg-green-50"
        />
        <BannerStatCard
          title="Clicks Totales"
          value={banners.reduce((acc, b) => acc + b.clicks, 0).toLocaleString()}
          icon={<TrendingUp className="text-purple-600" />}
          bg="bg-purple-50"
          trend="up"
        />
        <BannerStatCard
          title="Impresiones"
          value={banners.reduce((acc, b) => acc + b.impressions, 0).toLocaleString()}
          icon={<Globe className="text-orange-600" />}
          bg="bg-orange-50"
        />
      </div>

      {/* Filters Bar */}
      <Card className="border-none shadow-sm bg-white overflow-hidden rounded-3xl">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
              <Input
                placeholder="Buscar por título o contenido..."
                className="pl-11 h-12 bg-gray-50/50 border-gray-100 rounded-xl focus:bg-white transition-all font-medium"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={filterPosition} onValueChange={setFilterPosition}>
              <SelectTrigger className="w-full md:w-64 h-12 rounded-xl border-gray-100 bg-gray-50/50 font-semibold px-4">
                <div className="flex items-center gap-2">
                  <LayoutGrid className="w-4 h-4 text-gray-400" />
                  <SelectValue placeholder="Todas las posiciones" />
                </div>
              </SelectTrigger>
              <SelectContent className="rounded-xl border-gray-100 shadow-xl">
                <SelectItem value="all" className="font-medium">Todas las posiciones</SelectItem>
                <SelectItem value="hero" className="font-bold text-orange-600">Carrusel Principal (Hero)</SelectItem>
                <SelectItem value="category">Grilla de Categorías</SelectItem>
                <SelectItem value="moda">Sección de Moda</SelectItem>
                <SelectItem value="hogar">Hogar y Decoración</SelectItem>
                <SelectItem value="promo">Bloques Promocionales</SelectItem>
                <SelectItem value="artesanias">Hecho en Ecuador / Almacén</SelectItem>
                <SelectItem value="minimal">Banner Minimalista</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Grid of Banners */}
      <div className={`grid grid-cols-1 xl:grid-cols-2 gap-6 transition-opacity duration-300 ${isLoading ? "opacity-40" : "opacity-100"}`}>
        {filteredBanners.map((banner) => (
          <Card
            key={banner.id}
            className={cn(
              "group border-none shadow-sm hover:shadow-xl transition-all duration-500 rounded-[32px] overflow-hidden bg-white",
              !banner.active && "grayscale-[0.5] opacity-80"
            )}
          >
            <div className="relative aspect-[21/9] overflow-hidden">
              <Image
                src={banner.image || "/placeholder.svg"}
                alt={banner.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Badges Overlay */}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md text-gray-900 text-[10px] font-black uppercase tracking-widest rounded-full shadow-sm">
                  {positionLabels[banner.position]}
                </span>
                {isExpired(banner.endDate) && (
                  <span className="px-3 py-1.5 bg-red-500/90 text-white text-[10px] font-black uppercase tracking-widest rounded-full flex items-center gap-1.5">
                    <Clock className="w-3 h-3" /> Expirado
                  </span>
                )}
                {isScheduled(banner.startDate) && (
                  <span className="px-3 py-1.5 bg-blue-500/90 text-white text-[10px] font-black uppercase tracking-widest rounded-full">
                    Programado
                  </span>
                )}
                {!isScheduled(banner.startDate) && !isExpired(banner.endDate) && banner.active && (
                  <span className="px-3 py-1.5 bg-green-500/90 text-white text-[10px] font-black uppercase tracking-widest rounded-full">
                    Activo
                  </span>
                )}
              </div>

              {/* Quick Switch */}
              <div className="absolute top-4 right-4">
                <Switch
                  checked={banner.active}
                  onCheckedChange={() => toggleActive(banner.id)}
                  className="data-[state=checked]:bg-green-500"
                />
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-bold text-white mb-1 drop-shadow-md">{banner.title}</h3>
                <p className="text-white/80 font-medium text-sm line-clamp-1">{banner.subtitle}</p>
                <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[10px] font-black uppercase tracking-widest text-orange-400 bg-orange-400/10 px-2 py-1 rounded-md border border-orange-400/20">
                    URL: {banner.link}
                  </span>
                </div>
              </div>
            </div>

            <CardContent className="p-6">
              <div className="grid grid-cols-3 gap-6 mb-6">
                <div className="space-y-1 text-center">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Vistas</p>
                  <div className="flex items-center justify-center gap-1.5">
                    <Globe className="w-4 h-4 text-blue-500" />
                    <p className="text-lg font-bold text-gray-900">{banner.impressions.toLocaleString()}</p>
                  </div>
                </div>
                <div className="space-y-1 text-center">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Clics</p>
                  <div className="flex items-center justify-center gap-1.5">
                    <ArrowUpRight className="w-4 h-4 text-green-500" />
                    <p className="text-lg font-bold text-gray-900">{banner.clicks.toLocaleString()}</p>
                  </div>
                </div>
                <div className="space-y-1 text-center">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">CTR</p>
                  <div className="flex items-center justify-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-purple-500" />
                    <p className="text-lg font-bold text-purple-600 font-sans">{getCTR(banner)}%</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                <div className="flex items-center gap-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(banner.startDate).toLocaleDateString("es-EC")} - {new Date(banner.endDate).toLocaleDateString("es-EC")}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-10 w-10 rounded-xl hover:bg-orange-50 hover:text-orange-600 transition-colors"
                    onClick={() => handleEdit(banner)}
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-10 w-10 rounded-xl hover:bg-red-50 hover:text-red-600 transition-colors"
                    onClick={() => handleDeleteClick(banner.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredBanners.length === 0 && (
        <div className="bg-white rounded-[40px] p-20 text-center shadow-sm border border-dashed border-gray-200">
          <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <ImageIcon className="w-10 h-10 text-gray-300" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No tienes banners aquí</h3>
          <p className="text-gray-500 font-medium">Ajusta tus filtros o crea un nuevo contenido publicitario.</p>
          <Button
            variant="outline"
            className="mt-8 rounded-xl font-bold border-gray-200 px-8"
            onClick={() => { setSearchTerm(""); setFilterPosition("all"); }}
          >
            Ver todos los banners
          </Button>
        </div>
      )}

      {/* Main Management Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-2xl rounded-[40px] border-none shadow-2xl p-0 overflow-hidden bg-white">
          <div className="bg-slate-900 p-8 text-white relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full -mr-32 -mt-32 blur-3xl" />
            <DialogHeader className="relative">
              <DialogTitle className="text-2xl font-bold text-white font-sans">
                {editingBanner ? "Propiedades del Banner" : "Diseñar Nuevo Banner"}
              </DialogTitle>
              <DialogDescription className="text-gray-400 font-medium">
                Configura los detalles visuales y el período de tiempo de esta pieza publicitaria.
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
            {/* Asset Selection */}
            <div className="space-y-4">
              <Label className="text-xs font-black uppercase tracking-widest text-gray-400">Medios del Banner</Label>
              <Tabs value={formData.imageType} onValueChange={(v) => setFormData(prev => ({ ...prev, imageType: v as any }))} className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-gray-100 p-1 rounded-2xl h-12">
                  <TabsTrigger value="url" className="rounded-xl font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm">
                    <Globe className="w-4 h-4 mr-2" /> URL de Imagen
                  </TabsTrigger>
                  <TabsTrigger value="upload" className="rounded-xl font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm text-gray-400">
                    <Upload className="w-4 h-4 mr-2" /> Subir Archivo
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="url" className="mt-4 space-y-4">
                  <div className="relative group">
                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="https://images.tienda98.com/banner-hero.jpg"
                      className="pl-11 h-12 rounded-2xl bg-gray-50 border-gray-100 font-medium focus:bg-white transition-all"
                      value={formData.image}
                      onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                    />
                  </div>
                </TabsContent>
                <TabsContent value="upload" className="mt-4">
                  <div className="border-2 border-dashed border-gray-100 rounded-[32px] p-10 text-center bg-gray-50/50 hover:bg-white hover:border-orange-200 transition-all cursor-not-allowed group">
                    <Upload className="w-12 h-12 text-gray-300 mx-auto mb-3 group-hover:text-orange-500 transition-colors" />
                    <p className="text-sm font-bold text-gray-600">Sube una foto directamente</p>
                    <p className="text-xs text-gray-400 mt-1 uppercase tracking-tighter">Próximamente disponible</p>
                  </div>
                </TabsContent>
              </Tabs>

              {formData.image && (
                <div className="relative aspect-[21/9] rounded-[32px] overflow-hidden shadow-2xl bg-gray-100 border-4 border-white">
                  <Image src={formData.image} alt="Preview" fill className="object-cover" unoptimized />
                  <Button
                    size="icon"
                    variant="destructive"
                    className="absolute top-4 right-4 h-10 w-10 rounded-full shadow-lg hover:scale-110 transition-transform"
                    onClick={() => setFormData(prev => ({ ...prev, image: "" }))}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="space-y-2 md:col-span-2">
                <Label className="text-xs font-black uppercase tracking-widest text-gray-400">Título Visual *</Label>
                <Input
                  className="h-12 rounded-2xl bg-gray-50 border-gray-100 font-bold focus:bg-white transition-all"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Ej: Nuevos Arribos Tech"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label className="text-xs font-black uppercase tracking-widest text-gray-400">Subtítulo Descriptivo</Label>
                <Input
                  className="h-12 rounded-2xl bg-gray-50 border-gray-100 font-medium focus:bg-white transition-all"
                  value={formData.subtitle}
                  onChange={(e) => setFormData(prev => ({ ...prev, subtitle: e.target.value }))}
                  placeholder="Ej: Lo último en tecnología a precios locales"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label className="text-xs font-black uppercase tracking-widest text-gray-400">Link de Acción (URL completa o interna)</Label>
                <div className="relative">
                  <ExternalLink className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    className="pl-11 h-12 rounded-2xl bg-gray-50 border-gray-100 font-bold text-blue-600 focus:bg-white transition-all"
                    value={formData.link}
                    onChange={(e) => setFormData(prev => ({ ...prev, link: e.target.value }))}
                    placeholder="/categorias/tecnologia"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-gray-400">Posición en la Tienda</Label>
                <Select
                  value={formData.position}
                  onValueChange={(val) => setFormData(prev => ({ ...prev, position: val as any }))}
                >
                  <SelectTrigger className="h-12 rounded-2xl border-gray-100 bg-gray-50 font-bold px-4">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-gray-100 shadow-xl">
                    <SelectItem value="hero" className="font-bold">Carrusel Principal</SelectItem>
                    <SelectItem value="category">Grilla de Categorías</SelectItem>
                    <SelectItem value="moda">Sección de Moda</SelectItem>
                    <SelectItem value="hogar">Hogar y Decoración</SelectItem>
                    <SelectItem value="promo">Bloques Promocionales</SelectItem>
                    <SelectItem value="artesanias">Hecho en Ecuador / Almacén</SelectItem>
                    <SelectItem value="minimal">Banner Minimalista (Full Width)</SelectItem>
                    <SelectItem value="sidebar">Barra Lateral</SelectItem>
                    <SelectItem value="footer">Pie de Página</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-gray-400">Orden de Prioridad</Label>
                <Input type="number" className="h-12 rounded-2xl bg-gray-50 border-gray-100 font-bold focus:bg-white" defaultValue={1} />
              </div>

              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-gray-400">Desde (Auto-Publicación)</Label>
                <Input
                  type="date"
                  className="h-12 rounded-2xl bg-gray-50 border-gray-100 font-semibold focus:bg-white"
                  value={formData.startDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-black uppercase tracking-widest text-gray-400">Hasta (Auto-Expiración)</Label>
                <Input
                  type="date"
                  className="h-12 rounded-2xl bg-gray-50 border-gray-100 font-semibold focus:bg-white"
                  value={formData.endDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-7 bg-orange-50/50 rounded-[32px] border border-orange-100/50 mt-6">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm transition-colors",
                  formData.active ? "bg-green-100 text-green-600" : "bg-white text-gray-400"
                )}>
                  {formData.active ? <CheckCircle className="w-6 h-6" /> : <EyeOff className="w-6 h-6" />}
                </div>
                <div>
                  <p className="font-black text-gray-900 leading-tight uppercase text-[11px] tracking-widest">Banner Publicado</p>
                  <p className="text-xs text-gray-500 font-medium mt-0.5">Si se desactiva, el banner desaparecerá de la tienda.</p>
                </div>
              </div>
              <Switch
                checked={formData.active}
                onCheckedChange={(v) => setFormData(prev => ({ ...prev, active: v }))}
                className="data-[state=checked]:bg-green-500"
              />
            </div>
          </div>

          <DialogFooter className="p-8 bg-gray-50 border-t border-white gap-3">
            <Button
              variant="ghost"
              onClick={() => setShowModal(false)}
              className="h-12 px-6 rounded-2xl font-bold uppercase text-[10px] tracking-widest text-gray-500 hover:bg-gray-200"
            >
              Cerrar
            </Button>
            <Button
              className="h-12 px-10 rounded-2xl bg-slate-900 hover:bg-orange-600 font-black uppercase text-[10px] tracking-widest text-white shadow-xl transition-all active:scale-95"
              onClick={handleSubmit}
            >
              {editingBanner ? "Guardar Cambios" : "Lanzar Banner"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog for Deletion */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="max-w-md rounded-[40px] border-none shadow-2xl p-0 overflow-hidden">
          <div className="p-8 text-center space-y-4">
            <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-10 h-10" />
            </div>
            <DialogHeader>
              <DialogTitle className="text-2xl font-black text-gray-900 text-center">¿Estás seguro?</DialogTitle>
              <DialogDescription className="text-gray-500 text-center font-medium">
                Esta acción eliminará permanentemente este banner y todos sus datos de rendimiento. No se puede deshacer.
              </DialogDescription>
            </DialogHeader>
            <div className="pt-4 flex flex-col gap-3">
              <Button
                variant="destructive"
                className="h-14 rounded-2xl font-black uppercase text-xs tracking-widest shadow-lg shadow-red-100"
                onClick={confirmDelete}
              >
                Sí, Eliminar Permanentemente
              </Button>
              <Button
                variant="ghost"
                className="h-14 rounded-2xl font-bold uppercase text-[10px] tracking-widest text-gray-500"
                onClick={() => setShowDeleteDialog(false)}
              >
                Cancelar y Volver
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function BannerStatCard({ title, value, icon, bg, trend }: { title: string, value: string | number, icon: React.ReactNode, bg: string, trend?: "up" | "down" }) {
  return (
    <Card className="border-none shadow-sm bg-white hover:shadow-md transition-all group rounded-[32px] overflow-hidden">
      <CardContent className="p-7">
        <div className="flex items-center gap-5">
          <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform", bg)}>
            {icon}
          </div>
          <div>
            <p className="text-3xl font-black text-gray-900 leading-tight tracking-tight">{value}</p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">{title}</p>
            {trend && (
              <div className="flex items-center gap-1 mt-1.5 text-green-600">
                <TrendingUp className="w-3.5 h-3.5" />
                <span className="text-[10px] font-black uppercase">12% este mes</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function Loading() {
  return (
    <div className="space-y-8 animate-pulse p-4">
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <div className="h-10 w-64 bg-gray-200 rounded-2xl" />
          <div className="h-4 w-96 bg-gray-200 rounded-xl" />
        </div>
        <div className="h-12 w-40 bg-gray-200 rounded-2xl" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map(i => <div key={i} className="h-32 bg-gray-200 rounded-[32px]" />)}
      </div>
      <div className="h-16 bg-gray-200 rounded-3xl" />
      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-6`}>
        {[1, 2].map(i => <div key={i} className="aspect-[21/9] bg-gray-200 rounded-[40px]" />)}
      </div>
    </div>
  )
}

export { Loading }
