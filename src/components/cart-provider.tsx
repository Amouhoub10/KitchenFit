import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type CartItem = {
  key: string;
  title: string;
  subtitle?: string;
  details: string[];
  quantity: number;
  price?: number;
  image?: string;
};

type AddCartItemInput = Omit<CartItem, "quantity"> & { quantity?: number };

type CartStorageState = {
  items: CartItem[];
  customerName: string;
  orderInstructions: string;
  deliveryAddress: string;
  isOpen: boolean;
};

const CART_STORAGE_KEY = "precision-plates-pro:cart";

const EMPTY_CART_STATE: CartStorageState = {
  items: [],
  customerName: "",
  orderInstructions: "",
  deliveryAddress: "",
  isOpen: false,
};

function readCartStorage(): CartStorageState {
  if (typeof window === "undefined") {
    return EMPTY_CART_STATE;
  }

  try {
    const rawValue = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!rawValue) {
      return EMPTY_CART_STATE;
    }

    const parsed = JSON.parse(rawValue) as Partial<CartStorageState>;

    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      customerName: typeof parsed.customerName === "string" ? parsed.customerName : "",
      orderInstructions: typeof parsed.orderInstructions === "string" ? parsed.orderInstructions : "",
      deliveryAddress: typeof parsed.deliveryAddress === "string" ? parsed.deliveryAddress : "",
      isOpen: typeof parsed.isOpen === "boolean" ? parsed.isOpen : false,
    };
  } catch {
    return EMPTY_CART_STATE;
  }
}

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  customerName: string;
  orderInstructions: string;
  deliveryAddress: string;
  isOpen: boolean;
  addItem: (item: AddCartItemInput) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, nextQuantity: number) => void;
  resetCart: () => void;
  setCustomerName: (name: string) => void;
  setOrderInstructions: (instructions: string) => void;
  setDeliveryAddress: (address: string) => void;
  setIsOpen: (open: boolean) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const initialState = readCartStorage();
  const [items, setItems] = useState<CartItem[]>(initialState.items);
  const [customerName, setCustomerName] = useState(initialState.customerName);
  const [orderInstructions, setOrderInstructions] = useState(initialState.orderInstructions);
  const [deliveryAddress, setDeliveryAddress] = useState(initialState.deliveryAddress);
  const [isOpen, setIsOpen] = useState(initialState.isOpen);

  const addItem = (item: AddCartItemInput) => {
    setItems((current) => {
      const existing = current.find((entry) => entry.key === item.key);
      if (!existing) {
        return [...current, { ...item, quantity: item.quantity ?? 1 }];
      }

      return current.map((entry) =>
        entry.key === item.key
          ? {
              ...entry,
              quantity: entry.quantity + (item.quantity ?? 1),
            }
          : entry
      );
    });
    setIsOpen(true);
  };

  const removeItem = (key: string) => {
    setItems((current) => current.filter((item) => item.key !== key));
  };

  const updateQuantity = (key: string, nextQuantity: number) => {
    if (nextQuantity <= 0) {
      removeItem(key);
      return;
    }

    setItems((current) =>
      current.map((item) => (item.key === key ? { ...item, quantity: nextQuantity } : item))
    );
  };

  const resetCart = () => {
    setItems([]);
    setCustomerName("");
    setOrderInstructions("");
    setDeliveryAddress("");
    setIsOpen(false);
  };

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const payload: CartStorageState = {
      items,
      customerName,
      orderInstructions,
      deliveryAddress,
      isOpen,
    };

    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(payload));
  }, [customerName, deliveryAddress, isOpen, items, orderInstructions]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      customerName,
      orderInstructions,
      deliveryAddress,
      isOpen,
      addItem,
      removeItem,
      updateQuantity,
      resetCart,
      setCustomerName,
      setOrderInstructions,
      setDeliveryAddress,
      setIsOpen,
    }),
    [customerName, deliveryAddress, isOpen, items, orderInstructions]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }

  return context;
}

export type { CartItem };
