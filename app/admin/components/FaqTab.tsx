"use client";

import React, { useState, useMemo } from "react";
import { 
  HelpCircle, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Tag, 
  Filter 
} from "lucide-react";
import { FAQItem, SiteContent } from "@/lib/site-content";

interface FaqTabProps {
  content: SiteContent;
  onUpdateFaqs: (faqs: FAQItem[]) => void;
  isSaving: boolean;
}

export default function FaqTab({ content, onUpdateFaqs, isSaving }: FaqTabProps) {
  const faqs = content.faqs || [];
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expandedPreviewId, setExpandedPreviewId] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<FAQItem>>({});
  const [showAddForm, setShowAddForm] = useState(false);

  const [newFaq, setNewFaq] = useState<Partial<FAQItem>>({
    category: "Fire Ratings & Standards",
    tag: "IS 3614 / BS 476",
    question: "",
    answer: "",
  });

  const categories = useMemo(() => {
    const set = new Set<string>();
    faqs.forEach((f) => {
      if (f.category) set.add(f.category);
    });
    return ["All", ...Array.from(set)];
  }, [faqs]);

  const filteredFaqs = useMemo(() => {
    return faqs.filter((f) => {
      const matchesCategory = selectedCategory === "All" || f.category === selectedCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q) ||
        f.tag.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [faqs, selectedCategory, searchQuery]);

  const handleStartEdit = (item: FAQItem) => {
    setEditingId(item.id);
    setEditForm({ ...item });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleSaveEdit = () => {
    if (!editingId) return;
    const updated = faqs.map((f) =>
      f.id === editingId ? ({ ...f, ...editForm } as FAQItem) : f
    );
    onUpdateFaqs(updated);
    setEditingId(null);
    setEditForm({});
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this FAQ entry?")) {
      const updated = faqs.filter((f) => f.id !== id);
      onUpdateFaqs(updated);
    }
  };

  const handleMove = (index: number, direction: "up" | "down") => {
    const newIdx = direction === "up" ? index - 1 : index + 1;
    if (newIdx < 0 || newIdx >= faqs.length) return;
    const copy = [...faqs];
    const [moved] = copy.splice(index, 1);
    copy.splice(newIdx, 0, moved);
    onUpdateFaqs(copy);
  };

  const handleAddFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaq.question || !newFaq.answer) {
      alert("Please provide both question and answer.");
      return;
    }
    const id = `q-${Date.now().toString().slice(-4)}`;
    const item: FAQItem = {
      id,
      category: newFaq.category || "Fire Ratings & Standards",
      tag: newFaq.tag || "Technical Spec",
      question: newFaq.question,
      answer: newFaq.answer,
    };
    onUpdateFaqs([...faqs, item]);
    setShowAddForm(false);
    setNewFaq({
      category: newFaq.category || "Fire Ratings & Standards",
      tag: "Technical Spec",
      question: "",
      answer: "",
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* HEADER & CONTROLS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-[#001647]">
            <HelpCircle className="h-5 w-5 text-[#FE5F01]" />
            <h3 className="text-lg font-black uppercase tracking-wider">
              Technical FAQ Knowledge Base ({faqs.length})
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            Manage buyer objections, regulatory compliance answers, delivery lead times, and engineering specifications.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#001647] hover:bg-[#002266] text-white font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
        >
          {showAddForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          <span>{showAddForm ? "Close Form" : "Add FAQ Question"}</span>
        </button>
      </div>

      {/* SEARCH & CATEGORY FILTER BAR */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <Filter className="h-3.5 w-3.5 text-slate-400 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#001647] text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px]">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search questions or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
          />
        </div>
      </div>

      {/* ADD NEW FAQ FORM */}
      {showAddForm && (
        <form onSubmit={handleAddFaq} className="bg-slate-50 p-6 rounded-xl border-2 border-[#001647]/30 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h4 className="text-sm font-black text-[#001647] uppercase tracking-wider flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-[#FE5F01]" />
              <span>Create New Technical Question</span>
            </h4>
            <span className="text-xs text-slate-500">Live preview on submit</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Category Domain
              </label>
              <input
                type="text"
                list="category-suggestions"
                placeholder="e.g. Fire Ratings & Standards"
                value={newFaq.category || ""}
                onChange={(e) => setNewFaq({ ...newFaq, category: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                required
              />
              <datalist id="category-suggestions">
                <option value="Fire Ratings & Standards" />
                <option value="Materials & Specs" />
                <option value="Certifications" />
                <option value="Procurement & Delivery" />
              </datalist>
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Badge / Tag
              </label>
              <input
                type="text"
                placeholder="e.g. IS 3614 / BS 476 or Vision Panels"
                value={newFaq.tag || ""}
                onChange={(e) => setNewFaq({ ...newFaq, tag: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Question
              </label>
              <input
                type="text"
                placeholder="e.g. What fire ratings do DORPRIME steel doors provide?"
                value={newFaq.question || ""}
                onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Detailed Technical Answer
              </label>
              <textarea
                rows={4}
                placeholder="Comprehensive technical response with standards references, materials, and testing verification..."
                value={newFaq.answer || ""}
                onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden leading-relaxed"
                required
              />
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
              {isSaving ? "Saving..." : "Save Question"}
            </button>
          </div>
        </form>
      )}

      {/* FAQ ITEMS ACCORDION LIST */}
      <div className="space-y-4">
        {filteredFaqs.length === 0 ? (
          <div className="bg-white p-8 rounded-xl border border-slate-200 text-center text-slate-400">
            <HelpCircle className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm font-semibold">No questions found matching your filter criteria.</p>
          </div>
        ) : (
          filteredFaqs.map((item, index) => {
            const isEditing = editingId === item.id;
            const isExpanded = expandedPreviewId === item.id;

            return (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:border-[#001647] transition-all"
              >
                {isEditing ? (
                  /* INLINE EDIT MODE */
                  <div className="p-6 space-y-4 text-xs bg-slate-50">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                      <span className="font-bold text-[#001647] uppercase">Edit FAQ Question</span>
                      <button onClick={handleCancelEdit} className="text-slate-400 hover:text-slate-600">
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 uppercase mb-0.5">Category</label>
                        <input
                          type="text"
                          value={editForm.category || ""}
                          onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                          className="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 uppercase mb-0.5">Tag</label>
                        <input
                          type="text"
                          value={editForm.tag || ""}
                          onChange={(e) => setEditForm({ ...editForm, tag: e.target.value })}
                          className="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-0.5">Question</label>
                      <input
                        type="text"
                        value={editForm.question || ""}
                        onChange={(e) => setEditForm({ ...editForm, question: e.target.value })}
                        className="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white font-semibold text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-0.5">Answer</label>
                      <textarea
                        rows={4}
                        value={editForm.answer || ""}
                        onChange={(e) => setEditForm({ ...editForm, answer: e.target.value })}
                        className="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white text-xs leading-relaxed"
                      />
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
                  /* CARD ACCORDION VIEW */
                  <div>
                    <div className="p-4 sm:p-5 flex items-start justify-between gap-4">
                      <div 
                        onClick={() => setExpandedPreviewId(isExpanded ? null : item.id)}
                        className="flex-1 cursor-pointer select-none space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-[#001647] border border-blue-100">
                            {item.category}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-600">
                            <Tag className="h-2.5 w-2.5" />
                            {item.tag}
                          </span>
                        </div>

                        <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-[#001647] flex items-center justify-between">
                          <span>{item.question}</span>
                        </h4>
                      </div>

                      {/* ACTIONS & TOGGLE */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => handleStartEdit(item)}
                          className="p-1.5 rounded hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                          title="Edit Question"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                          title="Delete Question"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setExpandedPreviewId(isExpanded ? null : item.id)}
                          className="p-1.5 rounded hover:bg-slate-100 text-slate-500 transition-colors cursor-pointer"
                        >
                          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    {/* EXPANDABLE ACCORDION BODY */}
                    {isExpanded && (
                      <div className="px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/60 animate-fadeIn">
                        <p>{item.answer}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
