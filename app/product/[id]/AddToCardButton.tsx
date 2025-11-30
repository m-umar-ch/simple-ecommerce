"use client";
import { useCart } from "@/hooks/use-cart";
import { useState } from "react";

const AddToCardButton = ({ product }: { product: any }) => {
  const { addItem } = useCart();
  const [addedToCart, setAddedToCart] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product.id);
    }
    setAddedToCart(true);
  };

  return (
    <div className="flex gap-4">
      <div className="flex items-center border border-border rounded-lg">
        <button
          onClick={() => setQuantity(Math.max(1, quantity - 1))}
          className="px-4 py-2 hover:bg-muted transition"
        >
          −
        </button>
        <span className="px-6 py-2 font-semibold">{quantity}</span>
        <button
          onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
          className="px-4 py-2 hover:bg-muted transition"
        >
          +
        </button>
      </div>

      <button
        onClick={handleAddToCart}
        className={`flex-1 font-semibold rounded-lg transition ${
          addedToCart
            ? "bg-green-600 text-white"
            : "bg-primary text-primary-foreground hover:bg-primary/90"
        }`}
      >
        {addedToCart ? "Added to cart!" : "Add to cart"}
      </button>
    </div>
  );
};

export default AddToCardButton;
