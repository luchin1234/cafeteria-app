import React, { useState } from "react";
import { useCart } from "../cart/CartContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";

export default function Checkout() {
  const { state, total, clear } = useCart();
  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    direccion: "",
    notas: "",
  });

  const onNombre = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, nombre: e.target.value }));
  const onTelefono = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, telefono: e.target.value }));
  const onDireccion = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, direccion: e.target.value }));
  const onNotas = (e: React.ChangeEvent<HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, notas: e.target.value }));

  const disable =
    !form.nombre || !form.telefono || !form.direccion || state.items.length === 0;

  function confirmar() {
    const pedido = {
      ...form,
      items: state.items.map((i) => ({
        id: i.product.id,
        name: i.product.name,
        qty: i.qty,
        price: i.product.price,
      })),
      total,
      fecha: new Date().toISOString(),
    };
    localStorage.setItem("pedido:last", JSON.stringify(pedido));
    clear();
    alert("¡Pedido confirmado! (guardado en localStorage → pedido:last)");
    window.location.href = "/";
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl md:text-4xl font-bold">Finalizar compra</h1>

      <div className="grid md:grid-cols-2 gap-8 mt-8">
        <div className="space-y-3">
          <Input placeholder="Nombre y apellido" value={form.nombre} onChange={onNombre} />
          <Input placeholder="Teléfono" value={form.telefono} onChange={onTelefono} />
          <Input placeholder="Dirección de entrega" value={form.direccion} onChange={onDireccion} />
          <Textarea placeholder="Notas (opcional)" value={form.notas} onChange={onNotas} />
        </div>

        {/* ...resto igual... */}
      </div>
    </div>
  );
}
