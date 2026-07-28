"use client";

import { useEffect, useState } from "react";
import { Plus, Edit, Trash2, Save, X } from "lucide-react";
import ImageUpload from "@/components/ImageUpload";

interface Category {
  id: number;
  name: string;
  nameAr: string;
  slug: string;
  description: string | null;
  descriptionAr: string | null;
  imageUrl: string | null;
  order: number | null;
  active: boolean | null;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [editing, setEditing] = useState<Category | null>(null);
  const [creating, setCreating] = useState(false);
  const [newCat, setNewCat] = useState<Partial<Category>>({ name: "", nameAr: "", slug: "", active: true, order: 0 });

  const load = () => {
    fetch("/api/categories").then(r => r.json()).then(setCategories);
  };

  useEffect(() => { load(); }, []);

  const handleSave = async (cat: Category) => {
    await fetch("/api/categories", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cat) });
    setEditing(null);
    load();
  };

  const handleCreate = async () => {
    await fetch("/api/categories", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(newCat) });
    setCreating(false);
    setNewCat({ name: "", nameAr: "", slug: "", active: true, order: 0 });
    load();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("هل تريد حذف هذا التصنيف؟")) return;
    await fetch(`/api/categories?id=${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">إدارة التصنيفات</h1>
          <p className="text-slate-400">{categories.length} تصنيف</p>
        </div>
        <button onClick={() => setCreating(true)} className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" /> إضافة تصنيف
        </button>
      </div>

      <div className="space-y-4">
        {categories.map(cat => (
          <div key={cat.id} className="bg-slate-800/50 rounded-2xl border border-slate-700 p-5">
            {editing && editing.id === cat.id ? (
              <div className="space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-300 text-sm mb-1 block">الاسم (EN)</label>
                    <input value={editing.name} onChange={e => setEditing({...editing, name: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
                  </div>
                  <div>
                    <label className="text-slate-300 text-sm mb-1 block">الاسم (AR)</label>
                    <input value={editing.nameAr} onChange={e => setEditing({...editing, nameAr: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
                  </div>
                  <div>
                    <label className="text-slate-300 text-sm mb-1 block">Slug</label>
                    <input value={editing.slug} onChange={e => setEditing({...editing, slug: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
                  </div>
                  <div>
                    <label className="text-slate-300 text-sm mb-1 block">الترتيب</label>
                    <input type="number" value={editing.order || 0} onChange={e => setEditing({...editing, order: Number(e.target.value)})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-slate-300 text-sm mb-1 block">الوصف (AR)</label>
                    <textarea rows={2} value={editing.descriptionAr || ""} onChange={e => setEditing({...editing, descriptionAr: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white resize-none" />
                  </div>
                  <div className="sm:col-span-2">
                    <ImageUpload 
                      currentUrl={editing.imageUrl || ""} 
                      onUpload={url => setEditing({...editing, imageUrl: url})}
                      label="صورة التصنيف"
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => handleSave(editing)} className="btn-secondary flex items-center gap-2"><Save className="w-4 h-4" /> حفظ</button>
                  <button onClick={() => setEditing(null)} className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-xl text-white transition"><X className="w-4 h-4" /> إلغاء</button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {cat.imageUrl && (
                    <div className="w-16 h-16 rounded-xl overflow-hidden">
                      <img src={cat.imageUrl} className="w-full h-full object-cover" alt="" />
                    </div>
                  )}
                  <div>
                    <h3 className="text-white font-bold text-lg">{cat.nameAr}</h3>
                    <p className="text-slate-400 text-sm">{cat.name} — {cat.slug}</p>
                    <p className="text-slate-500 text-xs">ترتيب: {cat.order}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setEditing(cat)} className="p-2 bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 rounded-lg transition"><Edit className="w-5 h-5" /></button>
                  <button onClick={() => handleDelete(cat.id)} className="p-2 bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 rounded-lg transition"><Trash2 className="w-5 h-5" /></button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {creating && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6 max-w-lg w-full">
            <h2 className="text-xl font-bold text-amber-400 mb-4">إضافة تصنيف جديد</h2>
            <div className="space-y-3">
              <div>
                <label className="text-slate-300 text-sm mb-1 block">الاسم (EN)</label>
                <input value={newCat.name || ""} onChange={e => setNewCat({...newCat, name: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-1 block">الاسم (AR)</label>
                <input value={newCat.nameAr || ""} onChange={e => setNewCat({...newCat, nameAr: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-1 block">Slug</label>
                <input value={newCat.slug || ""} onChange={e => setNewCat({...newCat, slug: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-1 block">الوصف (AR)</label>
                <textarea rows={2} value={newCat.descriptionAr || ""} onChange={e => setNewCat({...newCat, descriptionAr: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white resize-none" />
              </div>
              <div>
                <ImageUpload 
                  currentUrl={newCat.imageUrl || ""} 
                  onUpload={url => setNewCat({...newCat, imageUrl: url})}
                  label="صورة التصنيف"
                />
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
