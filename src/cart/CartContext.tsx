import React, { createContext, useContext, useEffect, useReducer } from "react";
import type { Product } from "../data/products";

type CartItem = { product: Product; qty: number };
type State = { items: CartItem[]; isOpen: boolean };

type Action =
  | { type: "ADD"; product: Product }
  | { type: "INC"; id: string }
  | { type: "DEC"; id: string }
  | { type: "REMOVE"; id: string }
  | { type: "CLEAR" }
  | { type: "OPEN"; value: boolean };

const KEY = "cart:v1";

const Ctx = createContext<{
  state: State;
  add: (p: Product) => void;
  inc: (id: string) => void;
  dec: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  open: (v: boolean) => void;
  total: number;
  count: number;
} | null>(null);

function readLocal(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as State;
      return { items: parsed.items ?? [], isOpen: false };
    }
  } catch {}
  return { items: [], isOpen: false };
}

function reducer(state: State, a: Action): State {
  switch (a.type) {
    case "ADD": {
      const i = state.items.findIndex(x => x.product.id === a.product.id);
      if (i >= 0) {
        const items = [...state.items];
        items[i] = { ...items[i], qty: items[i].qty + 1 };
        return { ...state, items };
      }
      return { ...state, items: [...state.items, { product: a.product, qty: 1 }] };
    }
    case "INC":
      return { ...state, items: state.items.map(x => x.product.id === a.id ? { ...x, qty: x.qty + 1 } : x) };
    case "DEC":
      return {
        ...state,
        items: state.items
          .map(x => (x.product.id === a.id ? { ...x, qty: x.qty - 1 } : x))
          .filter(x => x.qty > 0),
      };
    case "REMOVE":
      return { ...state, items: state.items.filter(x => x.product.id !== a.id) };
    case "CLEAR":
      return { ...state, items: [] };
    case "OPEN":
      return { ...state, isOpen: a.value };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined as any, readLocal);

  // Persistir solo cuando cambian los items
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify({ ...state, isOpen: false }));
  }, [state.items]);

  // Cálculos SIEMPRE frescos
  const total = Math.round(
    state.items.reduce((acc, it) => acc + Number(it.product.price ?? 0) * it.qty, 0) * 100
  ) / 100;
  const count = state.items.reduce((acc, it) => acc + it.qty, 0);

  const value = {
    state,
    add:    (p: Product) => dispatch({ type: "ADD", product: p }),
    inc:    (id: string) => dispatch({ type: "INC", id }),
    dec:    (id: string) => dispatch({ type: "DEC", id }),
    remove: (id: string) => dispatch({ type: "REMOVE", id }),
    clear:  () => dispatch({ type: "CLEAR" }),
    open:   (v: boolean) => dispatch({ type: "OPEN", value: v }),
    total,
    count,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart debe ir dentro de <CartProvider>");
  return c;
}
