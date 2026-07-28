"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart-context";
import { useSettings } from "@/lib/settings-context";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, Truck } from "lucide-react";

export default function CartPage() {
  const { items, removeItem, updateQuantity, total, itemCount, clearCart } = useCart();
  const { formatPrice, getDeliveryPrice, settings } = useSettings();

  const deliveryPrice = getDeliveryPrice(total);
  const grandTotal = total + deliveryPrice;
  const isFreeDelivery = total >= parseFloat(settings.delivery_free_threshold || "0");

  if (items.length === 0) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <ShoppingBag className="w-20 h-20 text-slate-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-700 mb-2">سلة المشتريات فارغة</h2>
            <p className="text-slate-500 mb-6">لم تقم بإضافة أي منتجات بعد</p>
            <Link href="/products" className="btn-primary no-underline inline-flex items-center gap-2">
              <ArrowLeft className="w-5 h-5" /> تصفح المنتجات
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="hero-gradient py-8 text-center text-white">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-3">
          <ShoppingBag className="w-8 h-8" /> سلة المشتريات
        </h1>
        <p className="text-amber-200">{itemCount} منتجات</p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="space-y-4">
          {items.map(item => (
            <div key={item.id} className="bg-white rounded-2xl shadow-md p-4 flex gap-4 items-center card-hover">
              <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                <img src={item.imageUrl} alt={item.nameAr || item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow">
                <h3 className="font-bold text-slate-900">{item.nameAr || item.name}</h3>
                {item.weight && <p className="text-sm text-slate-500">{item.weight}</p>}
                <p className="text-amber-600 font-bold text-lg">{formatPrice(item.price)}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 bg-slate-100 hover:bg-slate-200 transition">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3 py-1 font-bold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 bg-slate-100 hover:bg-slate-200 transition">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <p className="font-bold text-slate-900 text-lg min-w-[80px] text-center">
                  {formatPrice(parseFloat(item.price) * item.quantity)}
                </p>
                <button onClick={() => removeItem(item.id)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-white rounded-2xl shadow-md p-6">
          {/* Delivery info */}
          <div className="flex items-center gap-3 bg-emerald-50 rounded-xl p-4 mb-4">
            <Truck className="w-6 h-6 text-emerald-600" />
            {isFreeDelivery ? (
              <div>
                <p className="text-emerald-700 font-bold">🎉 التوصيل مجاني!</p>
                <p className="text-emerald-600 text-sm">طلبك يتجاوز {formatPrice(settings.delivery_free_threshold)} — التوصيل مجاني</p>
              </div>
            ) : (
              <div>
                <p className="text-slate-700 font-bold">سعر التوصيل: {formatPrice(deliveryPrice)}</p>
                <p className="text-emerald-600 text-sm">اطلب فوق {formatPrice(settings.delivery_free_threshold)} لتحصل على توصيل مجاني! (تحتاج {formatPrice(parseFloat(settings.delivery_free_threshold) - total)} أكثر)</p>
              </div>
            )}
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex justify-between items-center text-slate-600">
              <span>المجموع الفرعي</span>
              <span className="font-bold">{formatPrice(total)}</span>
            </div>
            <div className="flex justify-between items-center text-slate-600">
              <span>التوصيل</span>
              <span className={`font-bold ${isFreeDelivery ? "text-emerald-600" : ""}`}>
                {isFreeDelivery ? "مجاني" : formatPrice(deliveryPrice)}
              </span>
            </div>
            <div className="border-t border-slate-200 pt-3 flex justify-between items-center">
              <span className="text-slate-900 text-lg font-bold">المجموع الكلي</span>
              <span className="text-3xl font-bold text-amber-600">{formatPrice(grandTotal)}</span>
            </div>
          </div>
          <div className="flex gap-4">
            <Link href="/checkout" className="btn-primary flex-grow text-center no-underline py-4 text-lg">
              إتمام الطلب
            </Link>
            <button onClick={clearCart} className="px-6 py-4 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-600 font-medium transition">
              مسح السلة
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
