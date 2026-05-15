import { ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

export function Header({ cartCount, onCartClick }) {
  return (
    <header className="bg-gradient-to-r from-pink-500 to-purple-500 text-white py-6 px-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-[0.12em] uppercase leading-tight">Gelato <span className="text-yellow-200">Paradiso</span></h1>
          <p className="text-sm md:text-base opacity-90">Helados artesanales con sabor único</p>
        </div>

        <Button
          onClick={onCartClick}
          className="relative bg-white text-purple-600 hover:bg-purple-50"
        >
          <ShoppingCart className="w-5 h-5" />
          {cartCount > 0 && (
            <Badge className="absolute -top-2 -right-2 bg-red-500 text-white px-2 py-0.5">
              {cartCount}
            </Badge>
          )}
        </Button>
      </div>
    </header>
  );
}