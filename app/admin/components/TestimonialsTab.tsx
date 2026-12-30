"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  MessageSquare, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  Star, 
  Building2, 
  Image as ImageIcon 
} from "lucide-react";
import { TestimonialItem, ClientLogo, SiteContent } from "@/lib/site-content";

interface TestimonialsTabProps {
  content: SiteContent;
  onUpdateTestimonials: (testimonials: TestimonialItem[]) => void;
  onUpdateClientLogos: (logos: ClientLogo[]) => void;
  isSaving: boolean;
  onOpenMediaPicker?: (callback: (url: string) => void) => void;
}

export default function TestimonialsTab({
  content,
  onUpdateTestimonials,
  onUpdateClientLogos,
  isSaving,
  onOpenMediaPicker,
}: TestimonialsTabProps) {
  const testimonials = content.testimonials || [];
  const clientLogos = content.clientLogos || [];

  // Testimonial states
  const [editingTestId, setEditingTestId] = useState<string | null>(null);
  const [testForm, setTestForm] = useState<Partial<TestimonialItem>>({});
  const [showAddTest, setShowAddTest] = useState(false);
  const [newTest, setNewTest] = useState<Partial<TestimonialItem>>({
    author: "",
    role: "",
    company: "",
    quote: "",
    rating: 5,
  });

  // Client logo states
  const [showAddLogo, setShowAddLogo] = useState(false);
  const [newLogo, setNewLogo] = useState<Partial<ClientLogo>>({
    name: "",
    logo: "",
  });

  /* TESTIMONIAL HANDLERS */
  const handleStartEditTest = (item: TestimonialItem) => {
    setEditingTestId(item.id);
    setTestForm({ ...item });
  };

  const handleSaveEditTest = () => {
    if (!editingTestId) return;
    const updated = testimonials.map((t) =>
      t.id === editingTestId ? ({ ...t, ...testForm } as TestimonialItem) : t
    );
    onUpdateTestimonials(updated);
    setEditingTestId(null);
    setTestForm({});
  };

  const handleDeleteTest = (id: string) => {
    if (confirm("Delete this client testimonial?")) {
      const updated = testimonials.filter((t) => t.id !== id);
      onUpdateTestimonials(updated);
    }
  };

  const handleAddTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTest.author || !newTest.quote) {
      alert("Please provide at least the author's name and testimonial quote.");
      return;
    }
    const id = `test-${Date.now().toString().slice(-4)}`;
    const item: TestimonialItem = {
      id,
      author: newTest.author,
      role: newTest.role || "Project Lead",
      company: newTest.company || "Enterprise Infrastructure",
      quote: newTest.quote,
      rating: newTest.rating || 5,
    };
    onUpdateTestimonials([...testimonials, item]);
    setShowAddTest(false);
    setNewTest({ author: "", role: "", company: "", quote: "", rating: 5 });
  };

  /* CLIENT LOGO HANDLERS */
  const handleAddLogo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLogo.name) {
      alert("Please provide the company name.");
      return;
    }
    const id = `c-${Date.now().toString().slice(-4)}`;
    const item: ClientLogo = {
      id,
      name: newLogo.name,
      logo: newLogo.logo || "/images/clients/partner.png",
    };
    onUpdateClientLogos([...clientLogos, item]);
    setShowAddLogo(false);
    setNewLogo({ name: "", logo: "" });
  };

  const handleDeleteLogo = (id: string) => {
    if (confirm("Remove this client partner logo?")) {
      const updated = clientLogos.filter((c) => c.id !== id);
      onUpdateClientLogos(updated);
    }
  };

  return (
    <div className="space-y-10 animate-fadeIn">
      {/* 1. TESTIMONIALS SECTION */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
          <div>
            <div className="flex items-center gap-2 text-[#001647]">
              <MessageSquare className="h-5 w-5 text-[#FE5F01]" />
              <h3 className="text-lg font-black uppercase tracking-wider">
                Client Testimonials & Executive Reviews ({testimonials.length})
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-xl">
              Quotes from chief architects, MEP directors, and project directors backing your fire endurance and build quality.
            </p>
          </div>

          <button
            onClick={() => setShowAddTest(!showAddTest)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#001647] hover:bg-[#002266] text-white font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
          >
            {showAddTest ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            <span>{showAddTest ? "Close Form" : "Add Testimonial"}</span>
          </button>
        </div>

        {/* ADD TESTIMONIAL FORM */}
        {showAddTest && (
          <form onSubmit={handleAddTest} className="bg-slate-50 p-6 rounded-xl border-2 border-[#001647]/30 shadow-md space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h4 className="text-sm font-black text-[#001647] uppercase tracking-wider">
                Add Client Testimonial
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Author Full Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rajesh Malhotra"
                  value={newTest.author || ""}
                  onChange={(e) => setNewTest({ ...newTest, author: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Professional Role / Designation
                </label>
                <input
                  type="text"
                  placeholder="e.g. Chief MEP Consultant"
                  value={newTest.role || ""}
                  onChange={(e) => setNewTest({ ...newTest, role: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Company / Project Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Apex Commercial Towers"
                  value={newTest.company || ""}
                  onChange={(e) => setNewTest({ ...newTest, company: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Star Rating (1 - 5)
                </label>
                <select
                  value={newTest.rating || 5}
                  onChange={(e) => setNewTest({ ...newTest, rating: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden font-bold"
                >
                  <option value={5}>5 Stars ★★★★★</option>
                  <option value={4}>4 Stars ★★★★☆</option>
                  <option value={3}>3 Stars ★★★☆☆</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Client Review Quote
                </label>
                <textarea
                  rows={3}
                  placeholder="Specific feedback regarding on-time delivery, fire test certification, soundproofing, or installation support..."
                  value={newTest.quote || ""}
                  onChange={(e) => setNewTest({ ...newTest, quote: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setShowAddTest(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 font-semibold text-xs uppercase"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-5 py-2 rounded-lg bg-[#FE5F01] hover:bg-[#e05300] text-white font-bold text-xs uppercase tracking-wider cursor-pointer shadow-sm"
              >
                {isSaving ? "Saving..." : "Save Testimonial"}
              </button>
            </div>
          </form>
        )}

        {/* TESTIMONIALS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((item) => {
            const isEditing = editingTestId === item.id;

            return (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                {isEditing ? (
                  /* INLINE EDIT */
                  <div className="space-y-3 text-xs bg-slate-50 p-2 rounded">
                    <input
                      type="text"
                      placeholder="Author"
                      value={testForm.author || ""}
                      onChange={(e) => setTestForm({ ...testForm, author: e.target.value })}
                      className="w-full p-1.5 border rounded bg-white"
                    />
                    <input
                      type="text"
                      placeholder="Role"
                      value={testForm.role || ""}
                      onChange={(e) => setTestForm({ ...testForm, role: e.target.value })}
                      className="w-full p-1.5 border rounded bg-white"
                    />
                    <input
                      type="text"
                      placeholder="Company"
                      value={testForm.company || ""}
                      onChange={(e) => setTestForm({ ...testForm, company: e.target.value })}
                      className="w-full p-1.5 border rounded bg-white"
                    />
                    <textarea
                      rows={3}
                      value={testForm.quote || ""}
                      onChange={(e) => setTestForm({ ...testForm, quote: e.target.value })}
                      className="w-full p-1.5 border rounded bg-white"
                    />
                    <div className="flex justify-end gap-2 pt-1">
                      <button onClick={() => setEditingTestId(null)} className="px-2 py-1 text-slate-500">
                        Cancel
                      </button>
                      <button onClick={handleSaveEditTest} className="px-3 py-1 bg-emerald-600 text-white rounded font-bold">
                        Update
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3">
                      {/* Rating Stars */}
                      <div className="flex items-center gap-1 text-[#FE5F01]">
                        {Array.from({ length: item.rating || 5 }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>

                      <p className="text-xs text-slate-700 italic leading-relaxed">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-4">
                      <div>
                        <h4 className="font-bold text-slate-900 text-xs">{item.author}</h4>
                        <p className="text-[11px] text-slate-500">{item.role} • {item.company}</p>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleStartEditTest(item)}
                          className="p-1 rounded text-slate-400 hover:text-slate-700"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteTest(item.id)}
                          className="p-1 rounded text-slate-400 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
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

      {/* 2. ENTERPRISE CLIENT LOGOS SECTION */}
      <div className="space-y-6 pt-6 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
          <div>
            <div className="flex items-center gap-2 text-[#001647]">
              <Building2 className="h-5 w-5 text-[#FE5F01]" />
              <h3 className="text-lg font-black uppercase tracking-wider">
                Enterprise Client & Partner Logos ({clientLogos.length})
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-xl">
              Brand logos displayed across trust banners (e.g. L&T, Tata Projects, DLF, Godrej, Max Healthcare).
            </p>
          </div>

          <button
            onClick={() => setShowAddLogo(!showAddLogo)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#001647] hover:bg-[#002266] text-white font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
          >
            {showAddLogo ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            <span>{showAddLogo ? "Close Form" : "Add Client Logo"}</span>
          </button>
        </div>

        {/* ADD LOGO FORM */}
        {showAddLogo && (
          <form onSubmit={handleAddLogo} className="bg-slate-50 p-5 rounded-xl border-2 border-[#001647]/30 shadow-md space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Enterprise Client Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Larsen & Toubro"
                  value={newLogo.name || ""}
                  onChange={(e) => setNewLogo({ ...newLogo, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Logo Asset Path / URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="/images/clients/partner.png"
                    value={newLogo.logo || ""}
                    onChange={(e) => setNewLogo({ ...newLogo, logo: e.target.value })}
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono text-xs focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                  />
                  {onOpenMediaPicker && (
                    <button
                      type="button"
                      onClick={() => onOpenMediaPicker((url) => setNewLogo({ ...newLogo, logo: url }))}
                      className="px-3 py-2 rounded-lg bg-slate-200 text-slate-700 font-bold text-xs"
                    >
                      Browse
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowAddLogo(false)}
                className="px-4 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-4 py-1.5 rounded-lg bg-[#FE5F01] text-white font-bold text-xs"
              >
                Add Logo
              </button>
            </div>
          </form>
        )}

        {/* LOGOS GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {clientLogos.map((item) => (
            <div
              key={item.id}
              className="group relative bg-white rounded-xl border border-slate-200 p-4 flex flex-col items-center justify-center text-center shadow-xs hover:border-[#001647] transition-all"
            >
              <button
                onClick={() => handleDeleteLogo(item.id)}
                className="absolute top-2 right-2 p-1 rounded-full text-slate-300 hover:text-red-600 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
                title="Remove Logo"
              >
                <Trash2 className="h-3 w-3" />
              </button>

              <div className="h-10 w-full flex items-center justify-center">
                {item.logo ? (
                  <span className="font-bold text-xs text-slate-800 line-clamp-1">{item.name}</span>
                ) : (
                  <span className="font-bold text-xs text-slate-700">{item.name}</span>
                )}
              </div>
              <span className="text-[10px] text-slate-400 mt-1 truncate max-w-full">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
