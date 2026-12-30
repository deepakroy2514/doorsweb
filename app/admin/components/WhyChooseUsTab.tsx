"use client";

import React, { useState } from "react";
import { 
  ShieldCheck, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  ListPlus, 
  ChevronUp, 
  ChevronDown 
} from "lucide-react";
import { WhyChooseUsItem, SiteContent } from "@/lib/site-content";

interface WhyChooseUsTabProps {
  content: SiteContent;
  onUpdateReasons: (reasons: WhyChooseUsItem[]) => void;
  isSaving: boolean;
}

export default function WhyChooseUsTab({
  content,
  onUpdateReasons,
  isSaving,
}: WhyChooseUsTabProps) {
  const reasons = content.whyChooseUs || [];
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<WhyChooseUsItem>>({});
  const [showAddForm, setShowAddForm] = useState(false);
  
  const [newReason, setNewReason] = useState<Partial<WhyChooseUsItem>>({
    num: `0${reasons.length + 1}`,
    title: "",
    desc: "",
    points: [""],
  });

  const handleStartEdit = (item: WhyChooseUsItem) => {
    setEditingId(item.id);
    setEditForm({ ...item, points: [...item.points] });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleSaveEdit = () => {
    if (!editingId) return;
    const cleanPoints = (editForm.points || []).filter((p) => p.trim().length > 0);
    const updated = reasons.map((r) =>
      r.id === editingId ? ({ ...r, ...editForm, points: cleanPoints } as WhyChooseUsItem) : r
    );
    onUpdateReasons(updated);
    setEditingId(null);
    setEditForm({});
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this engineering pillar?")) {
      const updated = reasons.filter((r) => r.id !== id);
      onUpdateReasons(updated);
    }
  };

  const handleMove = (index: number, direction: "up" | "down") => {
    const newIdx = direction === "up" ? index - 1 : index + 1;
    if (newIdx < 0 || newIdx >= reasons.length) return;
    const copy = [...reasons];
    const [moved] = copy.splice(index, 1);
    copy.splice(newIdx, 0, moved);
    onUpdateReasons(copy);
  };

  const handleAddReason = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReason.title || !newReason.desc) {
      alert("Please enter a title and description for this engineering pillar.");
      return;
    }
    const cleanPoints = (newReason.points || []).filter((p) => p.trim().length > 0);
    const id = `reason-${Date.now().toString().slice(-4)}`;
    const item: WhyChooseUsItem = {
      id,
      num: newReason.num || `0${reasons.length + 1}`,
      title: newReason.title,
      desc: newReason.desc,
      points: cleanPoints.length > 0 ? cleanPoints : ["Zero-tolerance engineering benchmark"],
    };
    onUpdateReasons([...reasons, item]);
    setShowAddForm(false);
    setNewReason({
      num: `0${reasons.length + 2}`,
      title: "",
      desc: "",
      points: [""],
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-[#001647]">
            <ShieldCheck className="h-5 w-5 text-[#FE5F01]" />
            <h3 className="text-lg font-black uppercase tracking-wider">
              Engineering USPs & "Why Choose Us" Pillars ({reasons.length})
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            Customize the high-impact value proposition cards, factory capabilities, and technical points displayed on the homepage.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#001647] hover:bg-[#002266] text-white font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
        >
          {showAddForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          <span>{showAddForm ? "Close Form" : "Add New Pillar"}</span>
        </button>
      </div>

      {/* ADD NEW PILLAR FORM */}
      {showAddForm && (
        <form onSubmit={handleAddReason} className="bg-slate-50 p-6 rounded-xl border-2 border-[#001647]/30 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h4 className="text-sm font-black text-[#001647] uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#FE5F01]" />
              <span>Create New Value Pillar</span>
            </h4>
            <span className="text-xs text-slate-500">Number badge + Title + Points</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Badge Number
              </label>
              <input
                type="text"
                placeholder="01"
                value={newReason.num || ""}
                onChange={(e) => setNewReason({ ...newReason, num: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 font-bold focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                required
              />
            </div>

            <div className="md:col-span-3">
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Pillar Title Headline
              </label>
              <input
                type="text"
                placeholder="e.g. UL 10C & Global Fire Certifications"
                value={newReason.title || ""}
                onChange={(e) => setNewReason({ ...newReason, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                required
              />
            </div>

            <div className="md:col-span-4">
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Detailed Explanation
              </label>
              <textarea
                rows={3}
                placeholder="Comprehensive technical paragraph outlining your plant capabilities or engineering standards..."
                value={newReason.desc || ""}
                onChange={(e) => setNewReason({ ...newReason, desc: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                required
              />
            </div>

            <div className="md:col-span-4 space-y-2">
              <label className="block font-bold text-slate-700 uppercase tracking-wider">
                Bullet Points (Checklist)
              </label>
              {(newReason.points || [""]).map((point, pIdx) => (
                <div key={pIdx} className="flex gap-2 items-center">
                  <span className="text-slate-400 font-mono text-xs w-4">{pIdx + 1}.</span>
                  <input
                    type="text"
                    placeholder="Key technical feature or spec..."
                    value={point}
                    onChange={(e) => {
                      const copy = [...(newReason.points || [])];
                      copy[pIdx] = e.target.value;
                      setNewReason({ ...newReason, points: copy });
                    }}
                    className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-xs focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const copy = [...(newReason.points || [])];
                      copy.splice(pIdx, 1);
                      setNewReason({ ...newReason, points: copy.length > 0 ? copy : [""] });
                    }}
                    className="p-1.5 text-slate-400 hover:text-red-600 rounded"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={() => setNewReason({ ...newReason, points: [...(newReason.points || []), ""] })}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Bullet Point</span>
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 font-semibold text-xs uppercase"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-5 py-2 rounded-lg bg-[#FE5F01] hover:bg-[#e05300] text-white font-bold text-xs uppercase tracking-wider cursor-pointer shadow-sm"
            >
              {isSaving ? "Saving..." : "Save Pillar"}
            </button>
          </div>
        </form>
      )}

      {/* REASONS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reasons.map((item, index) => {
          const isEditing = editingId === item.id;

          return (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              {isEditing ? (
                /* INLINE EDIT */
                <div className="p-6 space-y-4 text-xs bg-slate-50 flex-1">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="font-bold text-[#001647] uppercase">Edit Engineering Pillar</span>
                    <button onClick={handleCancelEdit} className="text-slate-400 hover:text-slate-600">
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-0.5">Num</label>
                      <input
                        type="text"
                        value={editForm.num || ""}
                        onChange={(e) => setEditForm({ ...editForm, num: e.target.value })}
                        className="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white font-bold text-xs"
                      />
                    </div>
                    <div className="col-span-3">
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-0.5">Title</label>
                      <input
                        type="text"
                        value={editForm.title || ""}
                        onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                        className="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white text-xs font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-0.5">Description</label>
                    <textarea
                      rows={3}
                      value={editForm.desc || ""}
                      onChange={(e) => setEditForm({ ...editForm, desc: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white text-xs"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold text-slate-600 uppercase">Points</label>
                    {(editForm.points || []).map((pt, ptIdx) => (
                      <div key={ptIdx} className="flex gap-2 items-center">
                        <input
                          type="text"
                          value={pt}
                          onChange={(e) => {
                            const copy = [...(editForm.points || [])];
                            copy[ptIdx] = e.target.value;
                            setEditForm({ ...editForm, points: copy });
                          }}
                          className="flex-1 px-2.5 py-1 rounded border border-slate-300 bg-white text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const copy = [...(editForm.points || [])];
                            copy.splice(ptIdx, 1);
                            setEditForm({ ...editForm, points: copy });
                          }}
                          className="text-slate-400 hover:text-red-500"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => setEditForm({ ...editForm, points: [...(editForm.points || []), ""] })}
                      className="px-2.5 py-1 rounded bg-slate-200 hover:bg-slate-300 text-slate-700 text-[11px] font-bold"
                    >
                      + Add Point
                    </button>
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                    <button
                      onClick={handleCancelEdit}
                      className="px-3 py-1.5 rounded border border-slate-300 bg-white text-slate-600 font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveEdit}
                      className="px-3.5 py-1.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center gap-1"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Update</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* LIVE PREVIEW CARD VIEW (MATCHING LIVE THEME) */
                <>
                  <div className="p-6 flex-1 space-y-4 bg-gradient-to-b from-slate-900 to-[#001647] text-white">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-2xl font-black text-[#FE5F01] border-b-2 border-[#FE5F01] pb-0.5">
                        {item.num}
                      </span>
                      <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                        Pillar #{index + 1}
                      </span>
                    </div>

                    <h4 className="text-lg font-black text-white leading-snug tracking-tight">
                      {item.title}
                    </h4>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      {item.desc}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-white/10">
                      {item.points.map((pt, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-2 text-xs text-slate-200">
                          <Check className="h-3.5 w-3.5 text-[#FE5F01] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ACTION FOOTER */}
                  <div className="bg-slate-100 px-5 py-3 border-t border-slate-200 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleMove(index, "up")}
                        disabled={index === 0}
                        title="Move Up"
                        className="p-1 rounded text-slate-500 hover:text-slate-800 disabled:opacity-30 cursor-pointer"
                      >
                        <ChevronUp className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleMove(index, "down")}
                        disabled={index === reasons.length - 1}
                        title="Move Down"
                        className="p-1 rounded text-slate-500 hover:text-slate-800 disabled:opacity-30 cursor-pointer"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleStartEdit(item)}
                        className="p-1.5 rounded hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                        title="Edit Pillar"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-1.5 rounded hover:bg-red-50 text-red-600 transition-colors cursor-pointer"
                        title="Delete Pillar"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
