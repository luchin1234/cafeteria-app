import { products as defaults } from "../data/products";

export type Product = {
  id: string;
  name: string;
  desc: string;
  price: number;
  image: string;
  tag?: string;
};

const KEY = "catalog:custom";

export function loadCustom(): Product[] {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}
export function saveCustom(list: Product[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function getCatalog(): Product[] {
  const custom = loadCustom();
  // los custom van primero
  return [...custom, ...defaults];
}

export function addProduct(p: Omit<Product, "id">) {
  const list = loadCustom();
  const id = crypto.randomUUID();
  list.unshift({ ...p, id });
  saveCustom(list);
  return id;
}

export function removeProduct(id: string) {
  const list = loadCustom().filter((p) => p.id !== id);
  saveCustom(list);
}

export function clearCatalog() { saveCustom([]); }
