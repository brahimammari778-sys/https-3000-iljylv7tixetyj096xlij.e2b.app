"use client";

import { useEffect, useState } from "react";
import { Plus, Edit, Trash2, Eye, EyeOff, Save, X } from "lucide-react";
import ImageUpload from "@/components/ImageUpload";

interface Section {
  id: number;
  type: string;
  title: string | null;
  titleAr: string | null;
  subtitle: string | null;
  subtitleAr: string | null;
  content: string | null;
  contentAr: string | null;
  imageUrl: string | null;
  buttonText: string | null;
  buttonTextAr: string | null;
  buttonLink: string | null;
  order: number | null;
  active: boolean | null;
}

const sectionTypes = [
  { value: "hero", label: "القسم الرئيسي (Hero)" },
  { value: "about", label: "من نحن" },
  { value: "featured", label: "المنتجات المميزة" },
  { value: "testimonials", label: "آراء الزبائن" },
  { value: "contact", label: "اتصل بنا" },
  { value: "footer", label: "الأسفل (Footer)" },
];

export default function SectionsPage() {
  const [sections, setSections] = useState<Section[]>([]);
  const [editing, setEditing] = useState<Section | null>(null);
  const [creating, setCreating] = useState(false);
  const [newSection, setNewSection] = useState<Partial<Section>>({ type: "hero", active: true, order: 0 });
  const [loading, setLoading] = useState(true);

  const loadSections = () => {
    setLoading(true);
    fetch("/api/sections").then(r => r.json()).then(data => {
      setSections(data);
      setLoading(false);
    });
  };

  useEffect(() => { loadSections(); }, []);

  const handleSave = async (section: Section) => {
    await fetch("/api/sections", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(section),
    });
    setEditing(null);
    loadSections();
  };

  const handleCreate = async () => {
    await fetch("/api/sections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newSection),
    });
    setCreating(false);
    setNewSection({ type: "hero", active: true, order: 0 });
    loadSections();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("هل تريد حذف هذا القسم؟")) return;
    await fetch(`/api/sections?id=${id}`, { method: "DELETE" });
    loadSections();
  };

  const handleToggleActive = async (section: Section) => {
    await fetch("/api/sections", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...section, active: !section.active }),
    });
    loadSections();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">إدارة أقسام الموقع</h1>
          <p className="text-slate-400">تعديل وتحكم في كل قسم من الصفحة الرئيسية</p>
        </div>
        <button onClick={() => setCreating(true)} className="btn-primary flex items-center gap-2">
          <Plus className="w-5 h-5" /> إضافة قسم
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="animate-spin w-12 h-12 border-4 border-amber-300 border-t-amber-600 rounded-full" />
        </div>
      ) : (
        <div className="space-y-4">
          {sections.map(section => (
            <div key={section.id} className="bg-slate-800/50 rounded-2xl border border-slate-700 p-6">
              {editing && editing.id === section.id ? (
                <div className="space-y-4">
                  <h3 className="text-amber-400 font-bold text-lg">تعديل: {sectionTypes.find(t => t.value === section.type)?.label}</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-slate-300 text-sm mb-1 block">العنوان (EN)</label>
                      <input value={editing.title || ""} onChange={e => setEditing({...editing, title: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
                    </div>
                    <div>
                      <label className="text-slate-300 text-sm mb-1 block">العنوان (AR)</label>
                      <input value={editing.titleAr || ""} onChange={e => setEditing({...editing, titleAr: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
                    </div>
                    <div>
                      <label className="text-slate-300 text-sm mb-1 block">العنوان الفرعي (EN)</label>
                      <input value={editing.subtitle || ""} onChange={e => setEditing({...editing, subtitle: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
                    </div>
                    <div>
                      <label className="text-slate-300 text-sm mb-1 block">العنوان الفرعي (AR)</label>
                      <input value={editing.subtitleAr || ""} onChange={e => setEditing({...editing, subtitleAr: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-slate-300 text-sm mb-1 block">المحتوى (EN)</label>
                      <textarea rows={4} value={editing.content || ""} onChange={e => setEditing({...editing, content: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white resize-none" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-slate-300 text-sm mb-1 block">المحتوى (AR)</label>
                      <textarea rows={4} value={editing.contentAr || ""} onChange={e => setEditing({...editing, contentAr: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white resize-none" />
                    </div>
                    <div className="sm:col-span-2">
                      <ImageUpload 
                        currentUrl={editing.imageUrl || ""} 
                        onUpload={url => setEditing({...editing, imageUrl: url})}
                        label="صورة القسم"
                      />
                    </div>
                    <div>
                      <label className="text-slate-300 text-sm mb-1 block">نص الزر (EN)</label>
                      <input value={editing.buttonText || ""} onChange={e => setEditing({...editing, buttonText: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
                    </div>
                    <div>
                      <label className="text-slate-300 text-sm mb-1 block">نص الزر (AR)</label>
                      <input value={editing.buttonTextAr || ""} onChange={e => setEditing({...editing, buttonTextAr: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
                    </div>
                    <div>
                      <label className="text-slate-300 text-sm mb-1 block">رابط الزر</label>
                      <input value={editing.buttonLink || ""} onChange={e => setEditing({...editing, buttonLink: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
                    </div>
                    <div>
                      <label className="text-slate-300 text-sm mb-1 block">الترتيب</label>
                      <input type="number" value={editing.order || 0} onChange={e => setEditing({...editing, order: Number(e.target.value)})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
                    </div>
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button onClick={() => handleSave(editing)} className="btn-secondary flex items-center gap-2">
                      <Save className="w-5 h-5" /> حفظ
                    </button>
                    <button onClick={() => setEditing(null)} className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-xl text-white transition flex items-center gap-2">
                      <X className="w-5 h-5" /> إلغاء
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between">
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-amber-400 font-bold text-lg">{sectionTypes.find(t => t.value === section.type)?.label}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${section.active ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-500/20 text-slate-400"}`}>
                        {section.active ? "نشط" : "غير نشط"}
                      </span>
                    </div>
                    <p className="text-white font-medium mb-1">{section.titleAr || section.title || "—"}</p>
                    <p className="text-slate-400 text-sm mb-2">{section.subtitleAr || section.subtitle || "—"}</p>
                    {section.imageUrl && (
                      <div className="w-24 h-16 rounded-lg overflow-hidden mb-2">
                        <img src={section.imageUrl} className="w-full h-full object-cover" alt="" />
                      </div>
                    )}
                    <p className="text-slate-500 text-xs">الترتيب: {section.order} | النوع: {section.type}</p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button onClick={() => handleToggleActive(section)} className={`p-2 rounded-lg transition ${section.active ? "bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30" : "bg-slate-500/20 text-slate-400 hover:bg-slate-500/30"}`}>
                      {section.active ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                    </button>
                    <button onClick={() => setEditing(section)} className="p-2 bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 rounded-lg transition">
                      <Edit className="w-5 h-5" />
                    </button>
                    <button onClick={() => handleDelete(section.id)} className="p-2 bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 rounded-lg transition">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Create modal */}
      {creating && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6 max-w-lg w-full">
            <h2 className="text-xl font-bold text-amber-400 mb-4">إضافة قسم جديد</h2>
            <div className="space-y-4">
              <div>
                <label className="text-slate-300 text-sm mb-1 block">نوع القسم</label>
                <select value={newSection.type} onChange={e => setNewSection({...newSection, type: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white">
                  {sectionTypes.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-1 block">العنوان (AR)</label>
                <input value={newSection.titleAr || ""} onChange={e => setNewSection({...newSection, titleAr: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-1 block">العنوان الفرعي (AR)</label>
                <input value={newSection.subtitleAr || ""} onChange={e => setNewSection({...newSection, subtitleAr: e.target.value})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
              </div>
              <div>
                <ImageUpload 
                  currentUrl={newSection.imageUrl || ""} 
                  onUpload={url => setNewSection({...newSection, imageUrl: url})}
                  label="صورة القسم"
                />
              </div>
              <div>
                <label className="text-slate-300 text-sm mb-1 block">الترتيب</label>
                <input type="number" value={newSection.order || 0} onChange={e => setNewSection({...newSection, order: Number(e.target.value)})} className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-2 text-white" />
              </div>
              <div className="flex gap-3 pt-4">
                <button onClick={handleCreate} className="btn-secondary flex items-center gap-2">
                  <Save className="w-5 h-5" /> إنشاء
                </button>
                <button onClick={() => setCreating(false)} className="bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-xl text-white transition flex items-center gap-2">
                  <X className="w-5 h-5" /> إلغاء
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
