// hooks/use-cart.ts
import { create } from "zustand";
import { Product, ProductVariant } from "@/types";
import { createJSONStorage, persist } from "zustand/middleware";
import toast from "react-hot-toast";

export interface CartItem extends Product {
  quantity: number;
  /** Set when the product has variants; carts saved before variants existed have none. */
  variantId?: string;
  variantLabel?: string;
  /** Stock known when the line was added; the server still checks at checkout. */
  maxStock?: number;
}

// A cart line is a product, or a product in one size and colour.
export const lineKey = (item: { id: string; variantId?: string }) =>
  item.variantId ? `${item.id}:${item.variantId}` : item.id;

export const variantLabel = (variant: ProductVariant) => `${variant.size.name}, ${variant.color.name}`;

interface CartStore {
  items: CartItem[];
  addItem: (data: Product, quantity?: number, variant?: ProductVariant) => void;
  removeItem: (key: string) => void;
  removeAll: () => void;
  increaseQuantity: (key: string) => void;
  decreaseQuantity: (key: string) => void;
}

const useCart = create(
  persist<CartStore>(
    (set, get) => ({
      items: [],
      addItem: (data, quantity = 1, variant) => {
        // A product with variants can only be added as one of them.
        if (data.variants?.length && !variant) return;
        // A cart belongs to one store: adding from another store starts a fresh cart.
        const sameStore = get().items.every((item) => item.storeId === data.storeId);
        if (!sameStore) set({ items: [] });
        const currentItems = get().items;

        // The variants list is large and stale as soon as it is saved, so the line keeps only the choice.
        const { variants: _variants, ...product } = data;
        void _variants;
        const line: CartItem = {
          ...product,
          quantity,
          // The line shows the chosen size and colour, not the product's default ones.
          ...(variant && {
            size: variant.size,
            color: variant.color,
            variantId: variant.id,
            variantLabel: variantLabel(variant),
            maxStock: variant.stock,
          }),
        };
        const key = lineKey(line);
        const existingItem = currentItems.find((item) => lineKey(item) === key);

        if (existingItem) {
          const max = line.maxStock ?? existingItem.maxStock;
          const next = existingItem.quantity + quantity;
          if (max !== undefined && next > max) {
            set({
              items: currentItems.map((item) =>
                lineKey(item) === key ? { ...item, quantity: Math.min(next, max), maxStock: max } : item
              ),
            });
            if (existingItem.quantity >= max) toast.error(`Only ${max} available`);
            else toast.success("Increased quantity!");
            return;
          }
          // just increase quantity
          set({
            items: currentItems.map((item) =>
              lineKey(item) === key ? { ...item, quantity: next, maxStock: max } : item
            ),
          });
          toast.success("Increased quantity!");
          return;
        }

        const start = line.maxStock !== undefined ? Math.min(quantity, line.maxStock) : quantity;
        set({ items: [...currentItems, { ...line, quantity: start }] });
        toast.success("Item added to cart");
      },
      removeItem: (key) => {
        set({ items: get().items.filter((item) => lineKey(item) !== key) });
        toast.success("Item removed from the cart!");
      },
      removeAll: () => {
        set({ items: [] });
        toast.success("Cart cleared!");
      },
      increaseQuantity: (key) => {
        set({
          items: get().items.map((item) =>
            lineKey(item) === key && (item.maxStock === undefined || item.quantity < item.maxStock)
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        });
      },
      decreaseQuantity: (key) => {
        set({
          items: get().items
            .map((item) =>
              lineKey(item) === key
                ? { ...item, quantity: Math.max(1, item.quantity - 1) }
                : item
            )
            // optionally auto-remove if quantity hits 0
            .filter((item) => item.quantity > 0),
        });
      },
    }),
    { name: "cart-storage", storage: createJSONStorage(() => localStorage) }
  )
);

export default useCart;
