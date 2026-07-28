"use client";

import { useEffect, useState } from "react";
import { Package, FolderOpen, ClipboardList, TrendingUp, DollarSign } from "lucide-react";
import Link from "next/link";

interface Stats {
  products: number;
  categories: number;
  orders: number;
  pendingOrders: number;
  totalRevenue: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ products: 0, categories: 0, orders: 0, pendingOrders: 0, totalRevenue: 0 });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);

  useEffect(() => {
    Promise.all([
      fetch("/api/products").then(r => r.json()),
      fetch("/api/categories").then(r => r.json()),
      fetch("/api/orders").then(r => r.json()),
    ]).then(([products, categories, orders]: any[]) => {
      setStats({
        products: products.length,
        categories: categories.length,
        orders: orders.length,
        pendingOrders: orders.filter((o: any) => o.status === "pending").length,
        totalRevenue: orders.reduce((sum: number, o: any) => sum + parseFloat(o.total || "0"), 0),
      });
      setRecentOrders(orders.slice(0, 5));
    });
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-2">لوحة التحكم</h1>
      <p className="text-slate-400 mb-8">إدارة متجر الحلويات المغربية</p>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700">
          <div className="flex items-center justify-between mb-3">
            <Package className="w-8 h-8 text-amber-400" />
            <Link href="/admin/products" className="text-amber-400 text-sm hover:text-amber-300 no-underline">عرض</Link>
          </div>
          <p className="text-2xl font-bold text-white">{stats.products}</p>
          <p className="text-slate-400 text-sm">المنتجات</p>
        </div>
        <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700">
          <div className="flex items-center justify-between mb-3">
            <FolderOpen className="w-8 h-8 text-emerald-400" />
            <Link href="/admin/categories" className="text-emerald-400 text-sm hover:text-emerald-300 no-underline">عرض</Link>
          </div>
          <p className="text-2xl font-bold text-white">{stats.categories}</p>
          <p className="text-slate-400 text-sm">التصنيفات</p>
        </div>
        <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700">
          <div className="flex items-center justify-between mb-3">
            <ClipboardList className="w-8 h-8 text-rose-400" />
            <Link href="/admin/orders" className="text-rose-400 text-sm hover:text-rose-300 no-underline">عرض</Link>
          </div>
          <p className="text-2xl font-bold text-white">{stats.orders}</p>
          <p className="text-slate-400 text-sm">الطلبات ({stats.pendingOrders} جديدة)</p>
        </div>
        <div className="bg-slate-800/50 rounded-2xl p-5 border border-slate-700">
          <div className="flex items-center justify-between mb-3">
            <DollarSign className="w-8 h-8 text-amber-400" />
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-white">{stats.totalRevenue.toFixed(2)}</p>
          <p className="text-slate-400 text-sm">د.م - إجمالي المبيعات</p>
        </div>
      </div>

      {/* Recent orders */}
      <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-6">
        <h2 className="text-xl font-bold text-white mb-4">الطلبات الأخيرة</h2>
        {recentOrders.length === 0 ? (
          <p className="text-slate-400">لا توجد طلبات حتى الآن</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead>
                <tr className="text-slate-400 border-b border-slate-700">
                  <th className="py-3 px-4">#</th>
                  <th className="py-3 px-4">الاسم</th>
                  <th className="py-3 px-4">المدينة</th>
                  <th className="py-3 px-4">المبلغ</th>
                  <th className="py-3 px-4">الحالة</th>
                  <th className="py-3 px-4">التاريخ</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(order => (
                  <tr key={order.id} className="border-b border-slate-700/50 hover:bg-slate-800">
                    <td className="py-3 px-4 text-amber-400 font-bold">{order.id}</td>
                    <td className="py-3 px-4 text-white">{order.customerName}</td>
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
                        {order.status === "pending" ? "معلق" :
                         order.status === "confirmed" ? "مؤكد" :
                         order.status === "shipped" ? "مشحون" :
                         order.status === "delivered" ? "تم التوصيل" : "ملغي"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-300 text-sm">{new Date(order.createdAt).toLocaleDateString("ar-MA")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Link href="/admin/orders" className="text-amber-400 hover:text-amber-300 no-underline mt-4 inline-block">عرض جميع الطلبات →</Link>
      </div>
    </div>
  );
}
