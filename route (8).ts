"use client";

import { useEffect, useState } from "react";
import { Plus, Edit, Trash2, Save, X, Star } from "lucide-react";
import ImageUpload from "@/components/ImageUpload";

interface Category {
  id: number;
  nameAr: string;
}

interface Product {
  id: number;
  categoryId: number | null;
  name: string;
  nameAr: string;
  slug: string;
  description: string | null;
  descriptionAr: string | null;
  price: string;
  imageUrl: string | null;
  featured: boolean | null;
  inStock: boolean | null;
  order: number | null;
  weight: string | null;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);
  const [newProd, setNewProd] = useState<Partial<Product>>({ name: "", nameAr: "", slug: "", price: "0", featured: false, inStock: true, order: 0 });

  const load = () => {
    Promise.all([
      fetch("/api/products").then(r => r.json()),
      fetch("/api/categories").then(r => r.json()),
    ]).then(([prods, cats]: any[]) => {
      setProducts(prods);
      setCategories(cats);
    });
  };

  useEffect(() => { load(); }, []);

  const handleSave = async (prod: Product) => {
    await fetch("/api/products", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(prod) });
    setEditing(null);
    load();
  };

  const handleCreate = async () => {
    await fetch("/api/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(newProd) });
    setCreating(false);
    setNewProd({ name: "", nameAr: "", slug: "", price: "0", featured: false, inStock: true, order: 0 });
    load();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("هل تريد حذف هذا المنتج؟")) return;
    await fetch(`/api/products?id=${id}`, { method: "DELETE" });
    load();
  };

  const getCatName = (id: number | null) => {
    if (!id) return "—";
    const cat = categories.find(c => c.id === id);
    return cat ? cat.nameAr : "—";
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">إدارة المنتجات</h1>
          <p className="text-slate-400">{products.length} منتج</p>
        </div>
        <button onClick={() => setCreating(true)} className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" /> إضافة منتج
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-right">
          <thead>
            <tr className="text-slate-400 border-b border-slate-700">
              <th className="py-3 px-3">الصورة</th>
              <th className="py-3 px-3">الاسم</th>
              <th className="py-3 px-3">التصنيف</th>
              <th className="py-3 px-3">السعر</th>
              <th className="py-3 px-3">مميز</th>
              <th className="py-3 px-3">متوفر</th>
              <th className="py-3 px-3">الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {products.map(prod => (
              <tr key={prod.id} className="border-b border-slate-700/50 hover:bg-slate-800/30">
                {editing && editing.id === prod.id ? (
                  <>
                    <td colSpan={7} className="py-4 px-3">
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        <div>
                          <label className="text-slate-300 text-xs mb-1 block">الاسم (EN)</label>
                          <input value={editing.name} onChange={e => setEditing({...editing, name: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-3 py-2 text-white" />
                        </div>
                        <div>
                          <label className="text-slate-300 text-xs mb-1 block">الاسم (AR)</label>
                          <input value={editing.nameAr} onChange={e => setEditing({...editing, nameAr: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-3 py-2 text-white" />
                        </div>
                        <div>
                          <label className="text-slate-300 text-xs mb-1 block">Slug</label>
                          <input value={editing.slug} onChange={e => setEditing({...editing, slug: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-3 py-2 text-white" />
                        </div>
                        <div>
                          <label className="text-slate-300 text-xs mb-1 block">التصنيف</label>
                          <select value={editing.categoryId || 0} onChange={e => setEditing({...editing, categoryId: Number(e.target.value)})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-3 py-2 text-white">
                            <option value={0}>— بدون —</option>
                            {categories.map(c => <option key={c.id} value={c.id}>{c.nameAr}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="text-slate-300 text-xs mb-1 block">السعر</label>
                          <input value={editing.price} onChange={e => setEditing({...editing, price: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-3 py-2 text-white" />
                        </div>
                        <div>
                          <label className="text-slate-300 text-xs mb-1 block">الوزن</label>
                          <input value={editing.weight || ""} onChange={e => setEditing({...editing, weight: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-3 py-2 text-white" />
                        </div>
                        <div className="sm:col-span-2 lg:col-span-3">
                          <label className="text-slate-300 text-xs mb-1 block">الوصف (AR)</label>
                          <textarea rows={2} value={editing.descriptionAr || ""} onChange={e => setEditing({...editing, descriptionAr: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-3 py-2 text-white resize-none" />
                        </div>
                        <div className="sm:col-span-2 lg:col-span-3">
                          <ImageUpload 
                            currentUrl={editing.imageUrl || ""} 
                            onUpload={url => setEditing({...editing, imageUrl: url})}
                            label="صورة المنتج"
                          />
                        </div>
                        <div className="flex items-center gap-4">
                          <label className="flex items-center gap-2 text-slate-300">
                            <input type="checkbox" checked={editing.featured || false} onChange={e => setEditing({...editing, featured: e.target.checked})} /> مميز
                          </label>
                          <label className="flex items-center gap-2 text-slate-300">
                            <input type="checkbox" checked={editing.inStock || false} onChange={e => setEditing({...editing, inStock: e.target.checked})} /> متوفر
                          </label>
                          <input type="number" value={editing.order || 0} onChange={e => setEditing({...editing, order: Number(e.target.value)})} className="bg-slate-900 border border-slate-600 rounded-xl px-3 py-2 text-white w-20" placeholder="ترتيب" />
                        </div>
                        <div className="flex gap-3 pt-3">
                          <button onClick={() => handleSave(editing)} className="btn-secondary flex items-center gap-2"><Save className="w-4 h-4" /> حفظ</button>
                          <button onClick={() => setEditing(null)} className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-xl text-white transition"><X className="w-4 h-4" /> إلغاء</button>
                        </div>
                      </div>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="py-3 px-3">
                      <div className="w-16 h-16 rounded-xl overflow-hidden">
                        <img src={prod.imageUrl || ""} className="w-full h-full object-cover" alt="" />
                      </div>
                    </td>
                    <td className="py-3 px-3 text-white font-medium">{prod.nameAr}<br/><span className="text-slate-400 text-xs">{prod.name}</span></td>
                    <td className="py-3 px-3 text-slate-300">{getCatName(prod.categoryId)}</td>
                    <td className="py-3 px-3 text-amber-400 font-bold">{prod.price}</td>
                    <td className="py-3 px-3">{prod.featured ? <Star className="w-5 h-5 text-amber-400 fill-amber-400" /> : <Star className="w-5 h-5 text-slate-500" />}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${prod.inStock ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"}`}>
                        {prod.inStock ? "متوفر" : "غير متوفر"}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex gap-2">
                        <button onClick={() => setEditing(prod)} className="p-1 bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 rounded-lg transition"><Edit className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(prod.id)} className="p-1 bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 rounded-lg transition"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {creating && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6 max-w-lg w-full max-h-[90vh] overflow-auto">
            <h2 className="text-xl font-bold text-amber-400 mb-4">إضافة منتج جديد</h2>
            <div className="space-y-3">
              <div>
                <label className="text-slate-300 text-sm mb-1 block">الاسم (AR)</label>
                <input value={newProd.nameAr || ""} onChange={e => setNewProd({...newProd, nameAr: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-1 block">الاسم (EN)</label>
                <input value={newProd.name || ""} onChange={e => setNewProd({...newProd, name: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-1 block">Slug</label>
                <input value={newProd.slug || ""} onChange={e => setNewProd({...newProd, slug: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-1 block">التصنيف</label>
                <select value={newProd.categoryId || 0} onChange={e => setNewProd({...newProd, categoryId: Number(e.target.value)})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white">
                  <option value={0}>— بدون —</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.nameAr}</option>)}
                </select>
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-1 block">السعر</label>
                <input value={newProd.price || "0"} onChange={e => setNewProd({...newProd, price: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-1 block">الوزن</label>
                <input value={newProd.weight || ""} onChange={e => setNewProd({...newProd, weight: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-1 block">الوصف (AR)</label>
                <textarea rows={3} value={newProd.descriptionAr || ""} onChange={e => setNewProd({...newProd, descriptionAr: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white resize-none" />
              </div>
              <div>
                <ImageUpload 
                  currentUrl={newProd.imageUrl || ""} 
                  onUpload={url => setNewProd({...newProd, imageUrl: url})}
                  label="صورة المنتج"
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 text-slate-300">
                  <input type="checkbox" checked={newProd.featured || false} onChange={e => setNewProd({...newProd, featured: e.target.checked})} /> مميز
                </label>
                <label className="flex items-center gap-2 text-slate-300">
                  <input type="checkbox" checked={newProd.inStock || false} onChange={e => setNewProd({...newProd, inStock: e.target.checked})} /> متوفر
                </label>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={handleCreate} className="btn-secondary flex items-center gap-2"><Save className="w-4 h-4" /> إنشاء</button>
                <button onClick={() => setCreating(false)} className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-xl text-white transition"><X className="w-4 h-4" /> إلغاء</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
