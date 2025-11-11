import React from "react";
import { useCatalog } from "../catalog/useCatalog";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { useCart } from "../cart/CartContext";

export default function Menu(){
  const { add } = useCart();
  const items = useCatalog();
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl md:text-4xl font-bold">Nuestro Menú</h1>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(p => (
          <Card key={p.id} className="overflow-hidden rounded-2xl">
            <img src={p.image} alt={p.name} className="h-44 w-full object-cover" />
            <CardHeader className="pb-2"><CardTitle>{p.name}</CardTitle></CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-gray-600">{p.desc}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-semibold">S/ {p.price.toFixed(2)}</span>
                <Button size="sm" onClick={() => add(p)}>Añadir</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
