import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Coffee, Upload, X, Image as ImageIcon, Trash2, Loader2 } from "lucide-react";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import { Badge } from "./components/ui/badge";

/* ======================
   Firebase (Firestore)
====================== */
import { initializeApp, getApps } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
  query,
  orderBy,
  deleteDoc,
  doc,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string,
};

const firebaseApp = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

/* ======================
       Cloudinary
====================== */
const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string;     // p.ej. "demo"
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET as string; // preset UNSIGNED
const CLOUDINARY_UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

/* ======================
          Tipos
====================== */
interface MenuItem {
  id?: string;
  name: string;
  desc: string;
  price: string; // "S/ 12"
  tag?: string;
  imageUrl?: string | null;
  createdAt?: any;
}

/* ======================
   Hook: leer menú en tiempo real
====================== */
function useMenuItems() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "menuItems"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      const data: MenuItem[] = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));
      setItems(data);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return { items, loading };
}

/* ======================
   Uploader Cloudinary
====================== */
function CloudinaryUploader({ onUploaded }: { onUploaded: (url: string) => void }) {
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function uploadFile(file: File) {
    setError(null);
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("upload_preset", UPLOAD_PRESET || "");

      const res = await fetch(CLOUDINARY_UPLOAD_URL, { method: "POST", body: form });
      if (!res.ok) throw new Error("Fallo al subir imagen a Cloudinary");
      const json = await res.json();
      onUploaded(json.secure_url);
    } catch (e: any) {
      setError(e.message || "Error de carga");
    } finally {
      setUploading(false);
    }
  }

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) uploadFile(f);
  }

  return (
    <div>
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const f = e.dataTransfer.files?.[0];
          if (f) uploadFile(f);
        }}
        className={`flex flex-col items-center justify-center gap-3 rounded-2xl border p-6 text-center cursor-pointer ${
          dragOver ? "bg-neutral-50" : "bg-white"
        }`}
      >
        <input type="file" accept="image/*" className="hidden" onChange={onChange} />
        {uploading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Upload className="h-6 w-6" />}
        <div className="text-sm">
          <p className="font-medium">Arrastra una imagen o haz clic para seleccionar</p>
          <p className="text-gray-600">.jpg .png .webp (hasta 5MB)</p>
        </div>
      </label>
      {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
    </div>
  );
}

/* ======================
  Formulario: crear ítems
====================== */
function AdminMenuForm({ onCreated }: { onCreated?: (item: MenuItem) => void }) {
  const [form, setForm] = useState<MenuItem>({
    name: "",
    desc: "",
    price: "S/ ",
    tag: "",
    imageUrl: "",
  });
  const [saving, setSaving] = useState(false);

  async function saveItem() {
    if (!form.name || !form.price) return;
    setSaving(true);
    try {
      const ref = await addDoc(collection(db, "menuItems"), {
        name: form.name,
        desc: form.desc,
        price: form.price,
        tag: form.tag || null,
        imageUrl: form.imageUrl || null,
        createdAt: serverTimestamp(),
      });
      onCreated?.({ ...form, id: ref.id });
      setForm({ name: "", desc: "", price: "S/ ", tag: "", imageUrl: "" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle>Nuevo producto</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <Input
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        />
        <Textarea
          placeholder="Descripción"
          value={form.desc}
          onChange={(e) => setForm((f) => ({ ...f, desc: e.target.value }))}
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            placeholder="Precio (S/ 12)"
            value={form.price}
            onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
          />
          <Input
            placeholder="Tag (Opcional)"
            value={form.tag}
            onChange={(e) => setForm((f) => ({ ...f, tag: e.target.value }))}
          />
        </div>
        <div className="grid gap-2">
          <p className="text-sm font-medium">Imagen</p>
          {form.imageUrl ? (
            <div className="relative">
              <img src={form.imageUrl || ""} alt="preview" className="rounded-xl h-40 w-full object-cover" />
              <Button
                variant="outline"
                size="sm"
                className="absolute top-2 right-2 rounded-xl"
                onClick={() => setForm((f) => ({ ...f, imageUrl: "" }))}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <CloudinaryUploader onUploaded={(url) => setForm((f) => ({ ...f, imageUrl: url }))} />
          )}
        </div>
        <div className="flex justify-end">
          <Button disabled={saving} onClick={saveItem} className="rounded-2xl">
            {saving ? "Guardando..." : "Guardar"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

/* ======================
  Tarjeta de producto
====================== */
function ProductCard({ item }: { item: MenuItem }) {
  async function remove() {
    if (!item.id) return;
    await deleteDoc(doc(db, "menuItems", item.id));
  }
  return (
    <Card className="overflow-hidden rounded-2xl shadow-sm">
      {item.imageUrl ? (
        <img src={item.imageUrl} alt={item.name} className="h-40 w-full object-cover" />
      ) : (
        <div className="h-40 w-full grid place-items-center bg-neutral-100">
          <ImageIcon className="h-6 w-6" />
        </div>
      )}
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-semibold">{item.name}</CardTitle>
          {item.tag && (
            <Badge className="rounded-2xl" variant="secondary">
              {item.tag}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-gray-600">{item.desc}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-semibold">{item.price}</span>
          <div className="flex items-center gap-2">
            <Button size="sm" className="rounded-2xl">Añadir</Button>
            {item.id && (
              <Button size="sm" variant="outline" className="rounded-2xl" onClick={remove}>
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/* ======================
   Página
====================== */
export default function CafeIntegrated() {
  const { items, loading } = useMenuItems();

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      <header className="border-b bg-white sticky top-0 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="inline-flex items-center gap-2">
            <Coffee className="h-6 w-6" />
            <span className="font-semibold tracking-tight">Cafetería Aroma</span>
          </div>
          <div className="text-sm text-gray-600">Cloudinary + Firebase</div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-[2fr,1fr] gap-8 items-start">
          <section>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Menú</h2>
            <p className="text-gray-600 mt-1">Productos en vivo desde Firestore.</p>
            {loading ? (
              <p className="mt-6 text-sm text-gray-600">Cargando...</p>
            ) : items.length === 0 ? (
              <p className="mt-6 text-sm text-gray-600">Aún no hay productos. Crea el primero 👉</p>
            ) : (
              <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((it, i) => (
                  <motion.div
                    key={it.id || i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <ProductCard item={it} />
                  </motion.div>
                ))}
              </div>
            )}
          </section>

          <aside className="space-y-4">
            <AdminMenuForm />
            <div className="rounded-2xl border p-4 bg-neutral-50 text-xs leading-relaxed">
              <p className="font-medium">Notas de seguridad</p>
              <ul className="list-disc pl-4 mt-2 space-y-1">
                <li>Usa <span className="font-medium">upload presets UNSIGNED</span> solo en desarrollo; para producción, usa firma en servidor.</li>
                <li>Guarda las claves en <code>.env</code> (no las subas al repositorio público).</li>
                <li>Ajusta reglas de Firestore para permitir solo lo necesario.</li>
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
