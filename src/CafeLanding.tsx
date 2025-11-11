import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Coffee,
  Menu as MenuIcon,
  X,
  Clock,
  MapPin,
  Phone,
  Mail,
  Star,
  Instagram,
  Facebook,
} from "lucide-react";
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
    name: "Capuccino",
    desc: "Espresso con espuma de leche sedosa.",
    price: "S/ 12",
    tag: "Cremoso",
    image:
      "https://images.unsplash.com/photo-1494314671902-399b18174975?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Latte de vainilla",
    desc: "Latte suave con toque de vainilla natural.",
    price: "S/ 14",
    tag: "Dulce",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Cold brew",
    desc: "24h de extracción en frío, súper refrescante.",
    price: "S/ 13",
    tag: "Frío",
    image:
      "https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=1200&auto=format&fit=crop",
  },
];

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
    >
      {children}
    </a>
  );
}

export default function CafeLanding() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white text-neutral-900">
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a href="#inicio" className="inline-flex items-center gap-2">
              <Coffee className="h-6 w-6" />
              <span className="font-semibold tracking-tight">Cafetería Aroma</span>
            </a>
            <nav className="hidden md:flex gap-6 items-center">
              <NavLink href="#menu">Menú</NavLink>
              <NavLink href="#nosotros">Nosotros</NavLink>
              <NavLink href="#galeria">Galería</NavLink>
              <NavLink href="#contacto">Contacto</NavLink>
              <Button className="rounded-2xl">Pedir ahora</Button>
            </nav>
            <button
              className="md:hidden p-2"
              onClick={() => setOpen((v) => !v)}
              aria-label="Abrir menú"
            >
              {open ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
        {open && (
          <div className="md:hidden border-t bg-white">
            <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-3">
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

      {/* HERO */}
      <section id="inicio" className="relative">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1920&auto=format&fit=crop"
            alt="Tazas de café"
            className="h-full w-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-white" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1]">
              El café que te hace volver
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Tostamos en casa, trabajamos con productores locales y servimos con cariño.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button className="rounded-2xl">Ver menú</Button>
              <Button variant="outline" className="rounded-2xl" asChild>
                <a href="#contacto">Contactar</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MENÚ */}
      <section id="menu" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Menú destacado</h2>
        <p className="text-gray-600 mt-2">
          Granos seleccionados, leche fresca y siropes caseros.
        </p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Card className="overflow-hidden rounded-2xl shadow-sm">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-40 w-full object-cover"
                />
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl font-semibold">{item.name}</CardTitle>
                    <Badge className="rounded-2xl" variant="secondary">
                      {item.tag}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-gray-600">{item.desc}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-semibold">{item.price}</span>
                    <Button size="sm" className="rounded-2xl">
                      Añadir
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t bg-white py-8 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} Cafetería Aroma — Todos los derechos reservados.
      </footer>
    </div>
  );
}
