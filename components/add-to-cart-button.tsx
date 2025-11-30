"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { toast } from "sonner";

interface AddToCartButtonProps {
  productId: string;
}

export function AddToCartButton({ productId }: AddToCartButtonProps) {
  const { addItem } = useCart();

  return (
    <button
      onClick={() => {
        addItem(productId);
        toast.success("Item added to cart");
      }}
      className="p-2 bg-primary cursor-pointer text-primary-foreground rounded-lg hover:invert hover:border hover:bg-primary/90 transition"
      title="Add to cart"
    >
      <ShoppingCart className="w-5 h-5" />
    </button>
  );
}
