import { createContext, useContext } from "react";

export const CartToastContext = createContext(null);

export function useCartToast() {
  const showCartToast = useContext(CartToastContext);
  if (!showCartToast) throw new Error("useCartToast must be used inside CartToastProvider.");
  return showCartToast;
}
