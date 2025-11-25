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

/* ======================
       Cloudinary
====================== */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const db = getFirestore(app);

type CafeItem = {
  id?: string;
  name: string;
  desc: string;
  price: string;
  tag?: string;
  imageUrl?: string;
  createdAt?: any;
};

const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_PRESET;
const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

async function uploadImageToCloudinary(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Error al subir imagen");
  }

  const data = await res.json();
  return data.secure_url as string;
}

/* ======================
      UploadDropzone
====================== */

type UploadDropzoneProps = {
  value?: string;
  onChange: (url: string) => void;
};

function UploadDropzone({ value, onChange }: UploadDropzoneProps) {
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function uploadFile(file: File) {
    try {
      setUploading(true);
      const url = await uploadImageToCloudinary(file);
      onChange(url);
    } catch (e) {
      console.error(e);
      alert("No se pudo subir la imagen");
    } finally {
      setUploading(false);
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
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
          const file = e.dataTransfer.files?.[0];
          if (file) uploadFile(file);
        }}
        className={`flex flex-col items-center justify-center border-2 border-dashed rounded-2xl px-6 py-8 cursor-pointer transition ${
          dragOver ? "border-amber-400 bg-amber-50/40" : "border-neutral-200 bg-neutral-50/40"
        }`}
      >
        <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
        {uploading ? (
          <div className="flex flex-col items-center gap-2">
            <Loader2 className="h-6 w-6 animate-spin text-amber-500" />
            <p className="text-sm text-neutral-500">Subiendo imagen...</p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 text-neutral-700">
              <Upload className="h-5 w-5" />
              <span className="font-medium text-sm">Haz clic o arrastra una imagen</span>
            </div>
            <p className="mt-2 text-xs text-neutral-500 text-center">
              JPG, PNG, WEBP. Tamaño máximo 5MB. Se almacenará de forma segura con Cloudinary.
            </p>
          </>
        )}
      </label>
      {value && (
        <div className="mt-3 relative">
          <img src={value} alt="preview" className="rounded-xl h-40 w-full object-cover" />
        </div>
      )}
    </div>
  );
}

/* ======================
   Formulario de producto
====================== */

function NewItemForm({ onCreated }: { onCreated: () => void }) {
  const [form, setForm] = useState<CafeItem>({
    name: "",
    desc: "",
    price: "",
    tag: "",
    imageUrl: "",
  });
  const [saving, setSaving] = useState(false);

  async function saveItem() {
    if (!form.name || !form.price) {
      alert("Nombre y precio son obligatorios");
      return;
    }

    try {
      setSaving(true);
      await addDoc(collection(db, "cafeteria_items"), {
        ...form,
        createdAt: serverTimestamp(),
      });
      setForm({ name: "", desc: "", price: "", tag: "", imageUrl: "" });
      onCreated();
    } catch (e) {
      console.error(e);
      alert("No se pudo guardar el producto");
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
            placeholder="Precio (S/ 12)"
            value={form.price}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setForm((f) => ({ ...f, price: e.target.value }))
            }
          />
          <Input
            placeholder="Tag (Opcional)"
            value={form.tag}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setForm((f) => ({ ...f, tag: e.target.value }))
            }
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
                <X className="h-4 w-4 mr-1" />
                Quitar
              </Button>
            </div>
          ) : (
            <UploadDropzone
              value={form.imageUrl}
              onChange={(url) => setForm((f) => ({ ...f, imageUrl: url }))}
            />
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

function CafeItemCard({ item, onDelete }: { item: CafeItem; onDelete: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="rounded-2xl overflow-hidden border-0 shadow-sm bg-white/70 backdrop-blur">
        <div className="relative h-40">
          {item.imageUrl ? (
            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-100 to-orange-100">
              <ImageIcon className="h-10 w-10 text-amber-500/60" />
            </div>
          )}
          {item.tag && (
            <Badge className="absolute top-3 left-3 bg-amber-500 text-white rounded-2xl px-3 py-1 text-xs">
              {item.tag}
            </Badge>
          )}
          <Button
            variant="outline"
            className="absolute top-3 right-3 rounded-full h-8 w-8 bg-white/90 p-0"
            onClick={onDelete}
          >
            <Trash2 className="h-4 w-4 text-red-500" />
          </Button>
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-semibold text-neutral-900">{item.name}</h3>
              <p className="text-sm text-neutral-500 mt-1 line-clamp-2">{item.desc}</p>
            </div>
            <p className="font-semibold text-amber-600 whitespace-nowrap">{item.price}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

/* ======================
    Lista de productos
====================== */

export default function CafeIntegrated() {
  const [items, setItems] = useState<CafeItem[]>([]);
  const [filter, setFilter] = useState<string>("Todos");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "cafeteria_items"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      const data: CafeItem[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data() as CafeItem;
        data.push({ ...d, id: docSnap.id });
      });
      setItems(data);
      setLoading(false);
    });

    return () => unsub();
  }, []);

  async function deleteItem(id?: string) {
    if (!id) return;
    if (!confirm("¿Deseas eliminar este producto?")) return;
    try {
      await deleteDoc(doc(db, "cafeteria_items", id));
    } catch (e) {
      console.error(e);
      alert("No se pudo eliminar el producto");
    }
  }

  const tags = ["Todos", "Más pedido", "Nuevo", "Frío", "Caliente", "Cremoso"];

  const filteredItems =
    filter === "Todos" ? items : items.filter((i) => (i.tag || "").toLowerCase() === filter.toLowerCase());

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50/60 to-neutral-50">
      <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-amber-500/10 flex items-center justify-center">
              <Coffee className="h-6 w-6 text-amber-600" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-neutral-900">Panel de productos · Cafetería Aroma</h1>
              <p className="text-xs text-neutral-500">
                Gestiona tu carta en tiempo real, incluyendo imágenes, descripciones y precios.
              </p>
            </div>
          </div>
        </header>

        <main className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start">
          <NewItemForm onCreated={() => {}} />
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-neutral-900">Productos en carta</h2>
              <div className="flex flex-wrap gap-2">
                {tags.map((t) => (
                  <Button
                    key={t}
                    size="sm"
                    variant={t === filter ? "default" : "outline"}
                    className={`rounded-2xl text-xs ${
                      t === filter ? "bg-amber-500 text-white border-amber-500" : "bg-white text-neutral-700"
                    }`}
                    onClick={() => setFilter(t)}
                  >
                    {t}
                  </Button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-10 text-neutral-500 text-sm">
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Cargando productos...
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="py-10 text-center text-neutral-400 text-sm">
                No hay productos para esta categoría todavía.
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {filteredItems.map((item) => (
                  <CafeItemCard key={item.id} item={item} onDelete={() => deleteItem(item.id)} />
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
