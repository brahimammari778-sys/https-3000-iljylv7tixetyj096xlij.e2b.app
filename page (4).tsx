"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Layers, FolderOpen, Package, ClipboardList, Settings, Store, ChevronLeft } from "lucide-react";
import AdminGuard from "@/components/AdminGuard";

const navItems = [
  { href: "/admin", label: "لوحة التحكم", icon: LayoutDashboard },
  { href: "/admin/sections", label: "أقسام الموقع", icon: Layers },
  { href: "/admin/categories", label: "التصنيفات", icon: FolderOpen },
  { href: "/admin/products", label: "المنتجات", icon: Package },
  { href: "/admin/orders", label: "الطلبات", icon: ClipboardList },
  { href: "/admin/settings", label: "الإعدادات", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <AdminGuard>
      <div className="min-h-screen dark-gradient text-white">
        <div className="flex">
          {/* Sidebar */}
          <aside className="w-64 min-h-screen bg-slate-900 border-r border-slate-700 p-4 flex-shrink-0 hidden md:block">
            <div className="mb-8">
              <Link href="/" className="flex items-center gap-2 text-amber-400 font-bold text-lg no-underline">
                <Store className="w-6 h-6" />
                دار الحلوى
              </Link>
              <p className="text-slate-500 text-sm mt-1">لوحة التحكم</p>
            </div>

            <nav className="space-y-1">
              {navItems.map(item => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link 
                    key={item.href} 
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition no-underline ${
                      active 
                        ? "bg-amber-500/20 text-amber-400 font-semibold" 
                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-8 pt-4 border-t border-slate-700">
              <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition no-underline text-sm">
                <ChevronLeft className="w-4 h-4" />
                العودة للمتجر
              </Link>
            </div>
          </aside>

          {/* Mobile nav */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-700 z-40">
            <div className="flex justify-around p-2">
              {navItems.slice(0, 5).map(item => {
                const Icon = item.icon;
                const active = pathname === item.href;
                return (
                  <Link 
                    key={item.href} 
                    href={item.href}
                    className={`flex flex-col items-center gap-1 p-2 rounded-lg no-underline ${
                      active ? "text-amber-400" : "text-slate-400"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Main content */}
          <main className="flex-grow p-6 md:p-8 pb-20 md:pb-8 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </AdminGuard>
  );
}
