import React, { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import RequireAuth from "../auth/RequireAuth";
import { addProduct, getCatalog, removeProduct } from "../catalog/catalog";
import type { Product } from "../catalog/catalog";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";

function AdminPanel() {
  const [form, setForm] = useState<Omit<Product, "id">>({
    name: "",
    desc: "",
    price: 0,
    image: "",
    tag: "",
  });

  const [items, setItems] = useState<Product[]>(getCatalog());
  const refresh = () => setItems(getCatalog());

  function save() {
    if (!form.name || !form.price || !form.image) return;
    addProduct({ ...form });
    setForm({ name: "", desc: "", price: 0, image: "", tag: "" });
    refresh();

    // notificar a otras pestañas
    localStorage.setItem(
      "catalog:custom",
      localStorage.getItem("catalog:custom") || "[]"
    );
  }

  function del(id: string) {
    removeProduct(id);
    refresh();
    localStorage.setItem(
      "catalog:custom",
      localStorage.getItem("catalog:custom") || "[]"
    );
  }

  return (
    <div className="mx-auto max-w-5xl p-6 grid md:grid-cols-2 gap-8">
      <div className="space-y-3">
        <h2 className="text-xl font-semibold">Nuevo producto</h2>

        <Input
          placeholder="Nombre"
          value={form.name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setForm((f) => ({ ...f, name: e.target.value }))
          }
        />

        <Textarea
          placeholder="Descripción"
          value={form.desc}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
            setForm((f) => ({ ...f, desc: e.target.value }))
          }
        />

        <div className="grid grid-cols-2 gap-3">
          <Input
            type="number"
            step="0.01"
            placeholder="Precio (S/)"
            value={form.price}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setForm((f) => ({ ...f, price: Number(e.target.value) }))
            }
          />

          <Input
            placeholder="Tag (opcional)"
            value={form.tag}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setForm((f) => ({ ...f, tag: e.target.value }))
            }
          />
        </div>

        <Input
          placeholder="URL de imagen"
          value={form.image}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setForm((f) => ({ ...f, image: e.target.value }))
          }
        />

        <Button className="rounded-lg" onClick={save}>
          Guardar
        </Button>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-3">Productos actuales</h2>
        <div className="space-y-3">
          {items.map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-3 border rounded-lg p-3"
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-16 h-16 object-cover rounded-md"
              />
              <div className="flex-1">
                <div className="font-medium">{p.name}</div>
                <div className="text-sm text-gray-600">
                  S/ {p.price.toFixed(2)}
                </div>
              </div>
              <Button variant="outline" onClick={() => del(p.id!)}>
                Eliminar
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Admin() {
  const { isAuth, login, logout } = useAuth();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  if (!isAuth) {
    return (
      <div className="mx-auto max-w-sm p-6">
        <h1 className="text-2xl font-bold mb-4">Login Administrador</h1>
        <div className="space-y-3">
          <Input
            placeholder="Email"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setEmail(e.target.value)
            }
          />

          <Input
            placeholder="Contraseña"
            type="password"
            value={pass}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setPass(e.target.value)
            }
          />

          {err && <p className="text-sm text-red-600">{err}</p>}

          <Button
            className="w-full rounded-lg"
            onClick={async () => {
              const ok = await login(email, pass);
              if (!ok)
                setErr(
                  "Credenciales inválidas (demo: admin@cafe.local / 123456)"
                );
            }}
          >
            Entrar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <RequireAuth>
      <div className="border-b bg-white">
        <div className="mx-auto max-w-5xl p-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Panel de administración</h1>
          <Button variant="outline" onClick={logout}>
            Salir
          </Button>
        </div>
      </div>
      <AdminPanel />
    </RequireAuth>
  );
}
