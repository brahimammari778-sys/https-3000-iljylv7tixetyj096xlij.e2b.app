"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";

export default function SettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({
    site_name: "",
    site_name_ar: "",
    currency: "",
    currency_symbol: "",
    phone: "",
    email: "",
    address: "",
    whatsapp: "",
    instagram: "",
    facebook: "",
    delivery_price: "25",
    delivery_free_threshold: "200",
    facebook_pixel_id: "",
    tiktok_pixel_id: "",
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings").then(r => r.json()).then(data => {
      setSettings(prev => ({ ...prev, ...data }));
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">إعدادات المتجر</h1>
          <p className="text-slate-400">تعديل المعلومات العامة للمتجر</p>
        </div>
        <button onClick={handleSave} disabled={saving} className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition ${saved ? "bg-emerald-600 text-white" : "bg-emerald-600 hover:bg-emerald-700 text-white"}`}>
          <Save className="w-5 h-5" /> {saving ? "جاري الحفظ..." : saved ? "✓ تم الحفظ!" : "حفظ الإعدادات"}
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {/* Basic info */}
        <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-6">
          <h2 className="text-amber-400 font-bold mb-4">📋 المعلومات الأساسية</h2>
          <div className="space-y-4">
            <div>
              <label className="text-slate-300 text-sm mb-1 block">اسم المتجر (EN)</label>
              <input value={settings.site_name} onChange={e => setSettings({...settings, site_name: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white" />
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-1 block">اسم المتجر (AR)</label>
              <input value={settings.site_name_ar} onChange={e => setSettings({...settings, site_name_ar: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white" />
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-1 block">العملة (Currency Code)</label>
              <input value={settings.currency} onChange={e => setSettings({...settings, currency: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white" placeholder="MAD, EUR, USD..." />
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-1 block">رمز العملة (Symbol)</label>
              <input value={settings.currency_symbol} onChange={e => setSettings({...settings, currency_symbol: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white" placeholder="د.م, €, $..." />
            </div>
          </div>
        </div>

        {/* Contact info */}
        <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-6">
          <h2 className="text-amber-400 font-bold mb-4">📞 معلومات الاتصال</h2>
          <div className="space-y-4">
            <div>
              <label className="text-slate-300 text-sm mb-1 block">رقم الهاتف</label>
              <input value={settings.phone} onChange={e => setSettings({...settings, phone: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white" />
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-1 block">البريد الإلكتروني</label>
              <input value={settings.email} onChange={e => setSettings({...settings, email: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white" />
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-1 block">العنوان</label>
              <textarea rows={2} value={settings.address} onChange={e => setSettings({...settings, address: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white resize-none" />
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-1 block">واتساب</label>
              <input value={settings.whatsapp} onChange={e => setSettings({...settings, whatsapp: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white" />
            </div>
          </div>
        </div>

        {/* Delivery settings */}
        <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-6">
          <h2 className="text-amber-400 font-bold mb-4">🚚 إعدادات التوصيل</h2>
          <div className="space-y-4">
            <div>
              <label className="text-slate-300 text-sm mb-1 block">سعر التوصيل (بالعملة المحددة)</label>
              <input type="number" step="0.01" value={settings.delivery_price} onChange={e => setSettings({...settings, delivery_price: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white" />
              <p className="text-slate-500 text-xs mt-1">مثال: 25 — سيظهر في صفحة السلة والدفع</p>
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-1 block">حد التوصيل المجاني</label>
              <input type="number" step="0.01" value={settings.delivery_free_threshold} onChange={e => setSettings({...settings, delivery_free_threshold: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white" />
              <p className="text-slate-500 text-xs mt-1">مثال: 200 — التوصيل مجاني عندما يتجاوز الطلب هذا المبلغ</p>
            </div>
          </div>
        </div>

        {/* Social media */}
        <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-6">
          <h2 className="text-amber-400 font-bold mb-4">🌐 حسابات التواصل الاجتماعي</h2>
          <div className="space-y-4">
            <div>
              <label className="text-slate-300 text-sm mb-1 block">Instagram</label>
              <input value={settings.instagram} onChange={e => setSettings({...settings, instagram: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white" />
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-1 block">Facebook</label>
              <input value={settings.facebook} onChange={e => setSettings({...settings, facebook: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white" />
            </div>
          </div>
        </div>

        {/* Pixel tracking */}
        <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-6 sm:col-span-2">
          <h2 className="text-amber-400 font-bold mb-4">📊 تتبع الحركة (Pixel Tracking)</h2>
          <p className="text-slate-400 text-sm mb-4">ضع بيكسل الفيسبوك أو تيك توك لتتبع حركة الزوار وتحسين الحملات الإعلانية</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-slate-300 text-sm mb-1 block">🟦 Facebook Pixel ID</label>
              <input 
                value={settings.facebook_pixel_id} 
                onChange={e => setSettings({...settings, facebook_pixel_id: e.target.value})} 
                className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white" 
                placeholder="مثال: 123456789012345"
              />
              <p className="text-slate-500 text-xs mt-1">احصل عليه من Facebook Events Manager → Pixel → ID</p>
            </div>
            <div>
              <label className="text-slate-300 text-sm mb-1 block">🎵 TikTok Pixel ID</label>
              <input 
                value={settings.tiktok_pixel_id} 
                onChange={e => setSettings({...settings, tiktok_pixel_id: e.target.value})} 
                className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white" 
                placeholder="مثال: ABCDEFG12345"
              />
              <p className="text-slate-500 text-xs mt-1">احصل عليه من TikTok Ads Manager → Pixel → ID</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
