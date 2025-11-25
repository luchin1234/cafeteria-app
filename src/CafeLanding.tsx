import { useState } from "react";
import { motion } from "framer-motion";
import { Coffee, Menu as MenuIcon, X } from "lucide-react";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Badge } from "./components/ui/badge";

const menuItems = [
  {
    name: "Espresso clásico",
    desc: "Shot intenso de café arábica, notas a cacao.",
    price: "S/ 8",
    tag: "Más pedido",
    image:
      "https://images.unsplash.com/photo-1518057111178-44a106bad636?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Latte de vainilla",
    desc: "Espresso suave con leche vaporizada y toque de vainilla.",
    price: "S/ 12",
    tag: "Cremoso",
    image:
      "https://images.unsplash.com/photo-1503481766315-7a586b20f66d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Cold brew naranja",
    desc: "Café frío macerado 16h con notas cítricas refrescantes.",
    price: "S/ 14",
    tag: "Frío",
    image:
      "https://images.unsplash.com/photo-1509785307050-d4066910ec1e?q=80&w=1200&auto=format&fit=crop",
  },
];

const heroStats = [
  { label: "+20 bebidas", value: "Especialidad de temporada" },
  { label: "Panadería artesanal", value: "Horneada cada mañana" },
  { label: "Entrega rápida", value: "Recoge en tienda o pide a casa" },
];

export default function CafeLanding() {
  const [open, setOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>("Todos");
  const [search, setSearch] = useState("");

  const filters = ["Todos", "Más pedido", "Cremoso", "Frío"];

  const filteredMenu = menuItems.filter((item) => {
    const matchesFilter = activeFilter === "Todos" || item.tag === activeFilter;
    const matchesSearch =
      search.trim().length === 0 ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50/60 to-neutral-50">
      <header className="sticky top-0 z-30 bg-gradient-to-b from-amber-50/90 via-orange-50/80 to-transparent backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-amber-500/10 flex items-center justify-center">
              <Coffee className="h-5 w-5 text-amber-600" />
            </div>
            <div className="leading-tight">
              <p className="text-xs uppercase tracking-[0.2em] text-amber-500">CAFETERÍA AROMA</p>
              <p className="text-sm font-semibold text-neutral-900">El café que te hace volver</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-neutral-700">
            <a href="#menu" className="hover:text-amber-600 transition">
              Menú
            </a>
            <a href="#nosotros" className="hover:text-amber-600 transition">
              Nosotros
            </a>
            <a href="#galeria" className="hover:text-amber-600 transition">
              Galería
            </a>
            <a href="#contacto" className="hover:text-amber-600 transition">
              Contacto
            </a>
            <Button className="rounded-2xl bg-amber-600 hover:bg-amber-700 px-4 py-2 text-xs">
              Ver menú completo
            </Button>
          </nav>
          <button
            className="md:hidden inline-flex items-center justify-center rounded-full border border-neutral-200 p-2 bg-white/70"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t border-neutral-200 bg-white/95 backdrop-blur">
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3 text-sm text-neutral-800">
              <a onClick={() => setOpen(false)} href="#menu">
                Menú
              </a>
              <a onClick={() => setOpen(false)} href="#nosotros">
                Nosotros
              </a>
              <a onClick={() => setOpen(false)} href="#galeria">
                Galería
              </a>
              <a onClick={() => setOpen(false)} href="#contacto">
                Contacto
              </a>
              <Button className="rounded-2xl w-fit">Pedir ahora</Button>
            </div>
          </div>
        )}
      </header>

      <main className="max-w-6xl mx-auto px-4 py-10 space-y-16">
        {/* HERO */}
        <section className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-center">
          <div className="space-y-6 relative">
            <div className="absolute -top-10 -left-10 h-40 w-40 bg-amber-300/30 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -right-10 h-48 w-48 bg-orange-300/25 rounded-full blur-3xl" />

            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50/70 px-3 py-1 text-xs text-amber-800">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Recién tostado cada mañana
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-neutral-900">
              El café que te hace
              <span className="relative inline-block ml-2">
                <span className="absolute inset-x-0 bottom-0 h-3 bg-amber-200/80 rounded-full" />
                <span className="relative z-10">volver</span>
              </span>
            </h1>

            <p className="text-sm sm:text-base text-neutral-600 max-w-xl">
              Granos seleccionados, leche fresca y siropes caseros. Elige tu favorito y te lo preparamos al instante,
              para llevar o disfrutar en nuestro espacio.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button className="rounded-2xl bg-neutral-900 hover:bg-neutral-950 text-sm px-5 py-2">
                Ver menú
              </Button>
              <Button variant="outline" className="rounded-2xl text-sm border-amber-200 bg-white/70">
                Reservar mesa
              </Button>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-neutral-200/70 mt-2">
              {heroStats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <p className="text-xs font-semibold text-neutral-900">{stat.label}</p>
                  <p className="text-xs text-neutral-500">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -inset-6 bg-gradient-to-br from-amber-200/60 via-orange-200/40 to-transparent rounded-3xl blur-xl" />
            <div className="relative overflow-hidden rounded-3xl border border-amber-100 bg-white/80 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1477764227684-8c4e5bca6f0d?q=80&w=1200&auto=format&fit=crop"
                alt="Combo de café con panini"
                className="h-60 w-full object-cover"
              />
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-amber-700">Shot de energía + panini</p>
                    <p className="text-sm text-neutral-500">Combina tu café favorito con un panini artesanal.</p>
                  </div>
                  <Badge className="rounded-full bg-amber-500 text-white px-3 py-1 text-xs">Nuevo</Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <p>Disponible hasta las 11:30 a.m.</p>
                  <p className="font-semibold text-neutral-900">S/ 18</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* MENÚ DESTACADO */}
        <section id="menu" className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-amber-700 uppercase tracking-[0.2em]">Recomendados de hoy</p>
              <p className="text-base text-neutral-600">
                Busca tu bebida o filtra por estilo para encontrarla rápido.
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <input
                type="text"
                placeholder="Buscar café, latte, panini..."
                className="text-sm rounded-2xl border border-neutral-200 bg-white/80 px-3 py-2 outline-none focus:ring-2 focus:ring-amber-300"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-1">
            {filters.map((f) => (
              <Button
                key={f}
                size="sm"
                variant={f === activeFilter ? "default" : "outline"}
                className={`rounded-2xl text-xs ${
                  f === activeFilter ? "bg-amber-500 text-white border-amber-500" : "bg-white text-neutral-700"
                }`}
                onClick={() => setActiveFilter(f)}
              >
                {f}
              </Button>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mt-4">
            {filteredMenu.map((item) => (
              <Card
                key={item.name}
                className="rounded-2xl overflow-hidden border-0 shadow-sm bg-white/80 backdrop-blur flex flex-col"
              >
                <div className="relative h-36">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  {item.tag && (
                    <Badge className="absolute top-3 left-3 bg-amber-500 text-white rounded-2xl px-3 py-1 text-xs">
                      {item.tag}
                    </Badge>
                  )}
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-neutral-900">{item.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between pb-4 pt-0">
                  <p className="text-xs text-neutral-500 mb-3 line-clamp-2">{item.desc}</p>
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-amber-600 text-sm">{item.price}</p>
                    <Button className="rounded-2xl text-xs px-3 py-1.5">Agregar</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
