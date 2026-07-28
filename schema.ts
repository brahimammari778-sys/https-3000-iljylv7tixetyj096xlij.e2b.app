"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart-context";
import { useSettings } from "@/lib/settings-context";
import { CreditCard, Phone, MapPin, User, CheckCircle, Truck } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const { formatPrice, getDeliveryPrice, settings } = useSettings();
  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    customerAddress: "",
    customerCity: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const deliveryPrice = getDeliveryPrice(total);
  const grandTotal = total + deliveryPrice;
  const isFreeDelivery = total >= parseFloat(settings.delivery_free_threshold || "0");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      setError("السلة فارغة");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          total: grandTotal.toFixed(2),
          items: items.map(i => ({
            productId: i.id,
            name: i.name,
            nameAr: i.nameAr,
            price: i.price,
            quantity: i.quantity,
            weight: i.weight,
            imageUrl: i.imageUrl,
          })),
        }),
      });

      if (res.ok) {
        setSuccess(true);
        clearCart();
      } else {
        setError("حدث خطأ في إرسال الطلب. حاول مرة أخرى.");
      }
    } catch {
      setError("حدث خطأ في الاتصال. حاول مرة أخرى.");
    }
    setLoading(false);
  };

  if (success) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center bg-white rounded-2xl shadow-lg p-8 max-w-md">
            <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 mb-2">تم إرسال طلبك بنجاح! 🎉</h2>
            <p className="text-slate-600 mb-2">سنتواصل معك قريبًا لتأكيد الطلب وتحديد موعد التوصيل</p>
            <p className="text-amber-600 font-bold mb-4">المبلغ: {formatPrice(grandTotal)}</p>
            <Link href="/products" className="btn-primary no-underline inline-block">تصفح المزيد من المنتجات</Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="min-h-screen">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-700 mb-2">سلة المشتريات فارغة</h2>
            <Link href="/products" className="btn-primary no-underline inline-block mt-4">تصفح المنتجات</Link>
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
          <CreditCard className="w-8 h-8" /> إتمام الطلب
        </h1>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Order summary */}
          <div className="md:col-span-1 order-2 md:order-1">
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24">
              <h3 className="text-lg font-bold text-slate-900 mb-4">ملخص الطلب</h3>
              <div className="space-y-3 mb-4">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-slate-600">{item.nameAr || item.name} × {item.quantity}</span>
                    <span className="font-medium">{formatPrice(parseFloat(item.price) * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-200 pt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">المجموع الفرعي</span>
                  <span className="font-medium">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">
                    <Truck className="w-4 h-4 inline mr-1" /> التوصيل
                  </span>
                  <span className={`font-medium ${isFreeDelivery ? "text-emerald-600" : ""}`}>
                    {isFreeDelivery ? "مجاني 🎉" : formatPrice(deliveryPrice)}
                  </span>
                </div>
                <div className="border-t border-slate-200 pt-3 flex justify-between">
                  <span className="text-lg font-bold text-slate-900">المجموع الكلي</span>
                  <span className="text-lg font-bold text-amber-600">{formatPrice(grandTotal)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Customer form */}
          <div className="md:col-span-2 order-1 md:order-2">
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-6">معلومات العميل</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-600 font-medium mb-1 flex items-center gap-2">
                      <User className="w-4 h-4" /> الاسم الكامل *
                    </label>
                    <input 
                      type="text" 
                      required 
                      value={form.customerName}
                      onChange={e => setForm({...form, customerName: e.target.value})}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3"
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>
                  <div>
                    <label className="text-slate-600 font-medium mb-1 flex items-center gap-2">
                      <Phone className="w-4 h-4" /> رقم الهاتف *
                    </label>
                    <input 
                      type="tel" 
                      required 
                      value={form.customerPhone}
                      onChange={e => setForm({...form, customerPhone: e.target.value})}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3"
                      placeholder="+212 6XX XXX XXX"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-600 font-medium mb-1">البريد الإلكتروني</label>
                  <input 
                    type="email" 
                    value={form.customerEmail}
                    onChange={e => setForm({...form, customerEmail: e.target.value})}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3"
                    placeholder="email@example.com"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-600 font-medium mb-1 flex items-center gap-2">
                      <MapPin className="w-4 h-4" /> المدينة *
                    </label>
                    <select 
                      required
                      value={form.customerCity}
                      onChange={e => setForm({...form, customerCity: e.target.value})}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3"
                    >
                      <option value="">اختر المدينة</option>
                      <option value="Casablanca">الدار البيضاء</option>
                      <option value="Rabat">الرباط</option>
                      <option value="Fez">فاس</option>
                      <option value="Marrakech">مراكش</option>
                      <option value="Tangier">طنجة</option>
                      <option value="Agadir">أكادير</option>
                      <option value="Meknes">مكناس</option>
                      <option value="Oujda">وجدة</option>
                      <option value="Other">مدينة أخرى</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-slate-600 font-medium mb-1">العنوان</label>
                    <input 
                      type="text" 
                      value={form.customerAddress}
                      onChange={e => setForm({...form, customerAddress: e.target.value})}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3"
                      placeholder="العنوان الكامل"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-600 font-medium mb-1">ملاحظات</label>
                  <textarea 
                    rows={3}
                    value={form.notes}
                    onChange={e => setForm({...form, notes: e.target.value})}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 resize-none"
                    placeholder="ملاحظات خاصة بالطلب..."
                  />
                </div>

                {error && (
                  <div className="bg-rose-50 text-rose-600 p-3 rounded-xl text-sm">{error}</div>
                )}

                {/* Delivery info */}
                <div className={`rounded-xl p-3 text-sm ${isFreeDelivery ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                  {isFreeDelivery ? (
                    "🎉 التوصيل مجاني — طلبك يتجاوز الحد الأدنى!"
                  ) : (
                    `💡 التوصيل: ${formatPrice(deliveryPrice)} — اطلب فوق ${formatPrice(settings.delivery_free_threshold)} لتحصل على توصيل مجاني`
                  )}
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
                  ) : (
                    <CreditCard className="w-5 h-5" />
                  )}
                  {loading ? "جاري الإرسال..." : `إرسال الطلب — ${formatPrice(grandTotal)}`}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
