import React from "react";
import { useCart } from "./CartContext";
import { Button } from "../components/ui/button";

export default function CartDrawer() {

  // 👇 NO desestructures "total" desde el contexto aquí
    const { state, inc, dec, remove, open, count } = useCart();

  // ✅ total siempre fresco, multiplicando por cantidad
  const computedTotal =
    Math.round(
      state.items.reduce(
        (acc, it) => acc + Number(it.product?.price ?? 0) * Number(it.qty ?? 0),
        0
      ) * 100
    ) / 100;
  return (
    <div
      className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-xl border-l transition-transform z-50 ${
        state.isOpen ? "translate-x-0" : "translate-x-full"
      }`}
      role="dialog"
      aria-label="Carrito"
    >
      <div className="p-4 border-b flex items-center justify-between">
        <h2 className="text-lg font-semibold">Tu carrito ({count})</h2>
        <Button variant="outline" onClick={() => open(false)}>Cerrar</Button>
      </div>

      <div className="p-4 space-y-4 overflow-y-auto h-[calc(100%-160px)]">
        {state.items.length === 0 ? (
          <p className="text-sm text-gray-600">Aún no agregas productos.</p>
        ) : (
          state.items.map(({ product, qty }) => (
            <div key={product.id} className="flex gap-3 border rounded-lg p-3">
              <img src={product.image} alt={product.name} className="w-20 h-20 object-cover rounded-md" />
              <div className="flex-1">
                <p className="font-medium">{product.name}</p>
                <p className="text-sm text-gray-600">S/ {Number(product.price).toFixed(2)}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Button variant="outline" onClick={() => dec(product.id)}>-</Button>
                  <span>{qty}</span>
                  <Button variant="outline" onClick={() => inc(product.id)}>+</Button>
                  <Button variant="outline" onClick={() => remove(product.id)}>Salir</Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

            <div className="p-4 border-t">
        <div className="flex items-center justify-between mb-3 font-semibold text-lg">
          <span>Total</span>
          <span>S/ {computedTotal.toFixed(2)}</span> {/* 👈 ESTE */}
        </div>

        <a href="/checkout">
          <Button className="w-full rounded-lg" onClick={() => open(false)}>Ir a pagar</Button>
        </a>
      </div>
    </div>
  );
}
