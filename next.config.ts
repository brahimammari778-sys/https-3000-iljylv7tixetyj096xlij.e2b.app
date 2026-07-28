"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart-context";
import { useSettings } from "@/lib/settings-context";
import { ShoppingCart, Star, Package, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

interface Product {
  id: number;
  name: string;
  nameAr: string;
  price: string;
  imageUrl: string;
  description: string;
  descriptionAr: string;
  weight: string | null;
  featured: boolean;
  inStock: boolean;
  categoryId: number;
}

export default function ProductDetailPage() {
  const { addItem } = useCart();
  const { formatPrice, settings } = useSettings();
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    fetch("/api/products").then(r => r.json()).then((all: Product[]) => {
      const found = all.find((p: Product) => p.id === Number(params.id));
      setProduct(found || null);
    });
  }, [params.id]);

  if (!product) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin w-12 h-12 border-4 border-amber-300 border-t-amber-600 rounded-full mx-auto mb-4" />
            <p className="text-slate-600">جاري التحميل...</p>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      nameAr: product.nameAr,
      price: product.price,
      imageUrl: product.imageUrl,
      quantity,
      weight: product.weight,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center gap-2 text-slate-500 mb-6">
          <Link href="/" className="hover:text-amber-600 transition no-underline">الرئيسية</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/products" className="hover:text-amber-600 transition no-underline">المنتجات</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-amber-600 font-medium">{product.nameAr || product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src={product.imageUrl}
              alt={product.nameAr || product.name}
              className="w-full h-[500px] object-cover"
            />
            {product.featured && (
              <div className="absolute top-4 right-4 bg-amber-500 text-white px-4 py-2 rounded-full font-bold flex items-center gap-2">
                <Star className="w-4 h-4" /> مميز
              </div>
            )}
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">{product.nameAr || product.name}</h1>
            {product.name !== product.nameAr && (
              <p className="text-amber-600 font-medium mb-4">{product.name}</p>
            )}
            
            <div className="text-4xl font-bold text-amber-600 mb-6">
              {formatPrice(product.price)}
            </div>

            <p className="text-slate-600 leading-relaxed mb-6 text-lg">
              {product.descriptionAr || product.description}
            </p>

            {product.weight && (
              <div className="flex items-center gap-2 mb-6 text-slate-600">
                <Package className="w-5 h-5" />
                <span>الوزن: {product.weight}</span>
              </div>
            )}

            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-6 ${product.inStock ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
              {product.inStock ? "✓ متوفر" : "✗ غير متوفر"}
            </div>

            <div className="flex items-center gap-4 mb-4">
              <label className="text-slate-600 font-medium">الكمية:</label>
              <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 transition text-lg font-bold">-</button>
                <span className="px-6 py-2 font-bold text-lg">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 transition text-lg font-bold">+</button>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-3 mb-6 text-sm text-slate-500">
              💡 التوصيل: {parseFloat(settings.delivery_price)} {settings.currency_symbol} — مجاني للطلبات فوق {parseFloat(settings.delivery_free_threshold)} {settings.currency_symbol}
            </div>

            <button 
              onClick={handleAdd}
              disabled={!product.inStock}
              className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition ${added ? "bg-emerald-600 text-white" : product.inStock ? "btn-primary" : "bg-slate-300 text-slate-500 cursor-not-allowed"}`}
            >
              <ShoppingCart className="w-6 h-6" />
              {added ? "✓ تمت الإضافة للسلة" : "أضف إلى السلة"}
            </button>

            <Link href="/cart" className="w-full mt-3 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-center transition flex items-center justify-center gap-2 no-underline">
              🛒 عرض السلة
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
