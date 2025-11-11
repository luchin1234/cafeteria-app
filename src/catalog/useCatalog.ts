import { useEffect, useState } from "react";
import { getCatalog } from "./catalog";
import type { Product } from "./catalog"; // ⬅️ type-only import


export function useCatalog() {
  const [items, setItems] = useState<Product[]>(getCatalog());

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === "catalog:custom") setItems(getCatalog());
    };
    window.addEventListener("storage", onStorage);
    // ping inicial y cuando la pestaña actual cambie el storage
    const i = setInterval(() => setItems(getCatalog()), 300);
    return () => { window.removeEventListener("storage", onStorage); clearInterval(i); };
  }, []);

  return items;
}
