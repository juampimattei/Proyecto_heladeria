import { useState, useEffect } from "react";
import axios from "axios";
import { Header } from "./components/Header";
import { ProductCard } from "./components/ProductCard";
import { Cart } from "./components/Cart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./components/ui/carousel";
import { toast } from "sonner";
import { Toaster } from "./components/ui/sonner";

import chocolateElga from "../img/chocolate_elga.jpg";
import fresaNatural from "../img/fresa_natural.jpg";
import vainillaBourbon from "../img/vainilla_bourbon.jpg";
import pistachoSiciliano from "../img/pistacho_siciliano.webp";
import mangoTropical from "../img/mango_tropical.webp";
import cookiesCream from "../img/cookies_cream.jpg";
import dulceDeLeche from "../img/dulce_de_lece.webp";
import limonMediterraneo from "../img/limon_mediterraneo.jpg";
import batidoChocolate from "../img/batido_chocolate.webp";
import batidoFresa from "../img/batido_fresa.webp";
import batidoDulceLeche from "../img/batido_dulce_leche.jpg";

const imageMap = {
  "chocolate_elga.jpg": chocolateElga,
  "fresa_natural.jpg": fresaNatural,
  "vainilla_bourbon.jpg": vainillaBourbon,
  "pistacho_siciliano.webp": pistachoSiciliano,
  "mango_tropical.webp": mangoTropical,
  "cookies_cream.jpg": cookiesCream,
  "dulce_de_lece.webp": dulceDeLeche,
  "limon_mediterraneo.jpg": limonMediterraneo,
  "batido_chocolate.webp": batidoChocolate,
  "batido_fresa.webp": batidoFresa,
  "batido_dulce_leche.jpg": batidoDulceLeche
};

const iceCreamImages = [
  chocolateElga,
  fresaNatural,
  vainillaBourbon,
  mangoTropical,
  cookiesCream,
  pistachoSiciliano,
  dulceDeLeche,
  limonMediterraneo,
  batidoChocolate,
  batidoFresa,
  batidoDulceLeche
];

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('/api/products'); // Cambia esta URL por la de tu backend
        const productsWithImages = response.data.map(product => ({
          ...product,
          image: imageMap[product.image] || product.image
        }));
        setProducts(productsWithImages);
      } catch (error) {
        console.error('Error fetching products:', error);
        // Fallback a datos locales si falla la API
        setProducts([
          {
            id: 1,
            name: "Chocolate Belga",
            description: "Intenso sabor a chocolate oscuro con trozos de cacao",
            price: 4.50,
            category: "Clásico",
            image: chocolateElga
          },
          {
            id: 2,
            name: "Fresa Natural",
            description: "Cremoso helado con fresas frescas de temporada",
            price: 4.00,
            category: "Frutal",
            image: fresaNatural
          },
          {
            id: 3,
            name: "Vainilla Bourbon",
            description: "Vainilla premium con semillas de Madagascar",
            price: 3.80,
            category: "Clásico",
            image: vainillaBourbon
          },
          {
            id: 4,
            name: "Pistacho Siciliano",
            description: "Auténtico gelato italiano con pistachos de Sicilia",
            price: 5.50,
            category: "Premium",
            image: pistachoSiciliano
          },
          {
            id: 5,
            name: "Mango Tropical",
            description: "Sorbet refrescante de mango maduro",
            price: 4.20,
            category: "Frutal",
            image: mangoTropical
          },
          {
            id: 6,
            name: "Cookies & Cream",
            description: "Vainilla con generosos trozos de galletas Oreo",
            price: 4.80,
            category: "Clásico",
            image: cookiesCream
          },
          {
            id: 7,
            name: "Dulce de Leche",
            description: "Cremoso helado con auténtico dulce de leche argentino",
            price: 4.60,
            category: "Premium",
            image: dulceDeLeche
          },
          {
            id: 8,
            name: "Limón Mediterráneo",
            description: "Refrescante sorbete de limón natural",
            price: 3.50,
            category: "Frutal",
            image: limonMediterraneo
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        toast.success(`Se agregó otra unidad de ${product.name}`);
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      toast.success(`${product.name} agregado al carrito`);
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (productId) => {
    const item = cartItems.find((item) => item.id === productId);
    if (item) {
      toast.error(`${item.name} eliminado del carrito`);
    }
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };

  const handleCheckout = () => {
    toast.success("¡Gracias por tu compra! Procesando pedido...");
    setCartItems([]);
    setIsCartOpen(false);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const categories = ["all", "Clásico", "Frutal", "Premium"];
  const filteredProducts = activeCategory === "all"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <Toaster position="top-right" />

      <Header cartCount={totalItems} onCartClick={() => setIsCartOpen(true)} />

      <section className="bg-white shadow-sm rounded-b-3xl border border-pink-100 mx-4 md:mx-8 -mt-6 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 py-10 px-6 md:px-10 items-center">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Bienvenidos a Gelato Paradiso,
              <span className="block text-pink-600">los mejores helados artesanales y exóticos</span>
            </h2>
            <p className="text-gray-600 text-base md:text-lg">
              Disfruta de sabores únicos y frescura en cada bocha. Nuestro helado es preparado con ingredientes premium y mucho cariño.
            </p>
          </div>
          <div className="overflow-hidden rounded-[2rem] shadow-2xl">
            <img
              src={mangoTropical}
              alt="Bienvenida Gelato Paradiso"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <p className="text-lg">Cargando productos...</p>
        </div>
      ) : (
        <>
          {/* Carrusel de fotos de helados */}
          <section className="py-12 bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Nuestros Helados Artesanales y Exóticos
          </h2>
          <Carousel className="w-full max-w-5xl mx-auto">
            <CarouselContent>
              {iceCreamImages.map((image, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <img
                      src={image}
                      alt={`Helado artesanal ${index + 1}`}
                      className="w-full h-64 object-cover rounded-lg shadow-lg"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-3">
            Nuestros Sabores
          </h2>
          <p className="text-gray-600 text-lg">
            Helados artesanales hechos con amor e ingredientes premium
          </p>
        </div>

        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mb-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-4">
            <TabsTrigger value="all">Todos</TabsTrigger>
            <TabsTrigger value="Clásico">Clásicos</TabsTrigger>
            <TabsTrigger value="Frutal">Frutales</TabsTrigger>
            <TabsTrigger value="Premium">Premium</TabsTrigger>
          </TabsList>

          <TabsContent value={activeCategory} className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No hay productos en esta categoría</p>
          </div>
        )}
      </main>

      {isCartOpen && (
        <Cart
          items={cartItems}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          onClose={() => setIsCartOpen(false)}
          onCheckout={handleCheckout}
        />
      )}

      <footer className="bg-gray-800 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Gelato Paradiso</h3>
              <p className="text-gray-400 mb-4">
                Helados artesanales hechos con amor e ingredientes premium desde 2010.
              </p>
              <p className="text-gray-400">
                Abierto todos los días de 10:00 AM a 10:00 PM
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contacto</h4>
              <p className="text-gray-400 mb-2">
                📞 Teléfono: (123) 456-7890
              </p>
              <p className="text-gray-400 mb-2">
                📧 Email: info@heladeriadelizia.com
              </p>
              <p className="text-gray-400">
                🌐 Web: www.heladeriadelizia.com
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Ubicación</h4>
              <p className="text-gray-400 mb-2">
                📍 Calle Principal 123
              </p>
              <p className="text-gray-400 mb-2">
                Ciudad, Estado 12345
              </p>
              <p className="text-gray-400">
                🇲🇽 México
              </p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Gelato Paradiso. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
      </>
      )}
    </div>
  );
}