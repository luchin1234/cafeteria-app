import React, { useState } from "react";
import { Coffee, Menu as MenuIcon, X, ShoppingCart } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { motion } from "framer-motion";
import { useCatalog } from "../catalog/useCatalog";
import { useCart } from "../cart/CartContext";
import CartDrawer from "../cart/CartDrawer";

export default function Home(){
  const items = useCatalog();
  const [open, setOpen] = useState(false);
  const { add, count, open: openCart } = useCart();

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white text-neutral-900">
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a href="/" className="inline-flex items-center gap-2">
              <Coffee className="h-6 w-6" />
              <span className="font-semibold tracking-tight">Cafetería Aroma</span>
            </a>
            <nav className="hidden md:flex gap-6 items-center">
              <a className="text-sm" href="/menu">Menú</a>
              <a className="text-sm" href="#nosotros">Nosotros</a>
              <a className="text-sm" href="#contacto">Contacto</a>
              <div className="relative">
                <Button className="rounded-2xl" onClick={() => openCart(true)}>
                  <ShoppingCart className="h-4 w-4 mr-2" /> Carrito
                </Button>
                {count > 0 && (
                  <span className="absolute -top-2 -right-2 text-xs bg-black text-white px-2 py-0.5 rounded-full">{count}</span>
                )}
              </div>
            </nav>
            <button className="md:hidden p-2" onClick={() => setOpen(v=>!v)} aria-label="Abrir menú">
              {open ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero muy simple */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl md:text-6xl font-extrabold">El café que te hace volver</h1>
        <p className="mt-3 text-lg text-gray-600">Tostamos en casa. ¡Pide ahora!</p>
        <div className="mt-6">
          <a href="/menu"><Button className="rounded-2xl">Ver menú</Button></a>
        </div>
      </section>

      {/* Menú destacado */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Menú destacado</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
              <Card className="overflow-hidden rounded-2xl shadow-sm">
                <img src={item.image} alt={item.name} className="h-40 w-full object-cover" />
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl font-semibold">{item.name}</CardTitle>
                    {item.tag && <Badge className="rounded-2xl" variant="secondary">{item.tag}</Badge>}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-gray-600">{item.desc}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-semibold">S/ {item.price.toFixed(2)}</span>
                    <Button size="sm" className="rounded-2xl" onClick={() => add(item)}>Añadir</Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <CartDrawer />
    </div>
  );
}
