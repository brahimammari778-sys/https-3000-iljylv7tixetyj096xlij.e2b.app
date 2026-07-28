"use client";

import { useEffect, useState } from "react";
import { Eye, Edit, Trash2, Save, X } from "lucide-react";

interface Order {
  id: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string | null;
  customerAddress: string | null;
  customerCity: string | null;
  total: string;
  status: string;
  items: any[];
  notes: string | null;
  createdAt: string;
}

const statusOptions = [
  { value: "pending", label: "معلق", color: "amber" },
  { value: "confirmed", label: "مؤكد", color: "emerald" },
  { value: "shipped", label: "مشحون", color: "blue" },
  { value: "delivered", label: "تم التوصيل", color: "emerald" },
  { value: "cancelled", label: "ملغي", color: "rose" },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selected, setSelected] = useState<Order | null>(null);
  const [updating, setUpdating] = useState(false);

  const load = () => {
    fetch("/api/orders").then(r => r.json()).then(setOrders);
  };

  useEffect(() => { load(); }, []);

  const handleStatusChange = async (order: Order, newStatus: string) => {
    setUpdating(true);
    await fetch("/api/orders", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: order.id, status: newStatus }),
    });
    setUpdating(false);
    load();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("هل تريد حذف هذا الطلب؟")) return;
    await fetch(`/api/orders?id=${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">إدارة الطلبات</h1>
          <p className="text-slate-400">{orders.length} طلب</p>
        </div>
      </div>

      {/* Order detail modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6 max-w-2xl w-full max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-amber-400">تفاصيل الطلب #{selected.id}</h2>
              <button onClick={() => setSelected(null)} className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white transition"><X className="w-5 h-5" /></button>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-900/50 rounded-xl p-4">
                <h3 className="text-slate-400 font-medium mb-2">معلومات العميل</h3>
                <p className="text-white">الاسم: {selected.customerName}</p>
                <p className="text-white">الهاتف: {selected.customerPhone}</p>
                {selected.customerEmail && <p className="text-white">البريد: {selected.customerEmail}</p>}
                {selected.customerCity && <p className="text-white">المدينة: {selected.customerCity}</p>}
                {selected.customerAddress && <p className="text-white">العنوان: {selected.customerAddress}</p>}
                {selected.notes && <p className="text-white">ملاحظات: {selected.notes}</p>}
              </div>

              <div className="bg-slate-900/50 rounded-xl p-4">
                <h3 className="text-slate-400 font-medium mb-2">المنتجات</h3>
                {selected.items && selected.items.map((item: any, i: number) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-slate-700/50 last:border-0">
                    <div className="flex items-center gap-3">
                      {item.imageUrl && <div className="w-10 h-10 rounded overflow-hidden"><img src={item.imageUrl} className="w-full h-full object-cover" /></div>}
                      <span className="text-white">{item.nameAr || item.name}</span>
                    </div>
                    <div className="text-slate-300">
                      {item.quantity} × {item.price} د.م = {(parseFloat(item.price) * item.quantity).toFixed(2)} د.م
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between bg-amber-500/10 rounded-xl p-4">
                <span className="text-amber-400 font-bold text-lg">المجموع</span>
                <span className="text-amber-400 font-bold text-2xl">{selected.total} د.م</span>
              </div>

              <div>
                <label className="text-slate-300 text-sm mb-1 block">تحديث الحالة</label>
                <select 
                  value={selected.status}
                  onChange={e => handleStatusChange(selected, e.target.value)}
                  disabled={updating}
                  className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white"
                >
                  {statusOptions.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-right">
          <thead>
            <tr className="text-slate-400 border-b border-slate-700">
              <th className="py-3 px-4">#</th>
              <th className="py-3 px-4">الاسم</th>
              <th className="py-3 px-4">الهاتف</th>
              <th className="py-3 px-4">المدينة</th>
              <th className="py-3 px-4">المبلغ</th>
              <th className="py-3 px-4">الحالة</th>
              <th className="py-3 px-4">التاريخ</th>
              <th className="py-3 px-4">الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id} className="border-b border-slate-700/50 hover:bg-slate-800/30">
                <td className="py-3 px-4 text-amber-400 font-bold">{order.id}</td>
                <td className="py-3 px-4 text-white">{order.customerName}</td>
                <td className="py-3 px-4 text-slate-300">{order.customerPhone}</td>
                <td className="py-3 px-4 text-slate-300">{order.customerCity || "-"}</td>
                <td className="py-3 px-4 text-amber-400 font-bold">{order.total} د.م</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    order.status === "pending" ? "bg-amber-500/20 text-amber-400" :
                    order.status === "confirmed" ? "bg-emerald-500/20 text-emerald-400" :
                    order.status === "shipped" ? "bg-blue-500/20 text-blue-400" :
                    order.status === "delivered" ? "bg-emerald-500/20 text-emerald-400" :
                    "bg-rose-500/20 text-rose-400"
                  }`}>
                    {statusOptions.find(s => s.value === order.status)?.label}
                  </span>
                </td>
                <td className="py-3 px-4 text-slate-300 text-sm">{new Date(order.createdAt).toLocaleDateString("ar-MA")}</td>
                <td className="py-3 px-4">
                  <div className="flex gap-2">
                    <button onClick={() => setSelected(order)} className="p-1 bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 rounded-lg transition"><Eye className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(order.id)} className="p-1 bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 rounded-lg transition"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {orders.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <p className="text-xl">لا توجد طلبات حتى الآن</p>
        </div>
      )}
    </div>
  );
}
