"use client";

import React, { useState } from "react";
import Image from "next/image";
import { 
  Award, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  ChevronUp, 
  ChevronDown, 
  ExternalLink,
  ShieldCheck,
  Image as ImageIcon
} from "lucide-react";
import { CertificateItem, SiteContent } from "@/lib/site-content";

interface CertificatesTabProps {
  content: SiteContent;
  onUpdateCertificates: (certificates: CertificateItem[]) => void;
  isSaving: boolean;
  onOpenMediaPicker?: (callback: (url: string) => void) => void;
}

export default function CertificatesTab({
  content,
  onUpdateCertificates,
  isSaving,
  onOpenMediaPicker,
}: CertificatesTabProps) {
  const certificates = content.certificates || [];
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<CertificateItem>>({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCert, setNewCert] = useState<Partial<CertificateItem>>({
    code: "",
    name: "",
    authority: "",
    image: "/images/certificates/iso-9001.png",
    validity: "Active / Verified",
  });

  const handleStartEdit = (cert: CertificateItem) => {
    setEditingId(cert.id);
    setEditForm({ ...cert });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleSaveEdit = () => {
    if (!editingId) return;
    const updated = certificates.map((c) =>
      c.id === editingId ? ({ ...c, ...editForm } as CertificateItem) : c
    );
    onUpdateCertificates(updated);
    setEditingId(null);
    setEditForm({});
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this certificate?")) {
      const updated = certificates.filter((c) => c.id !== id);
      onUpdateCertificates(updated);
    }
  };

  const handleMove = (index: number, direction: "up" | "down") => {
    const newIdx = direction === "up" ? index - 1 : index + 1;
    if (newIdx < 0 || newIdx >= certificates.length) return;
    const copy = [...certificates];
    const [moved] = copy.splice(index, 1);
    copy.splice(newIdx, 0, moved);
    onUpdateCertificates(copy);
  };

  const handleAddCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCert.name || !newCert.code) {
      alert("Please provide both certificate code and title name.");
      return;
    }
    const id = newCert.code.toLowerCase().replace(/[^a-z0-9]/g, "-") + "-" + Date.now().toString().slice(-4);
    const item: CertificateItem = {
      id,
      code: newCert.code || "ISO 9001",
      name: newCert.name || "Quality Management System",
      authority: newCert.authority || "Accredited Certification Authority",
      image: newCert.image || "/images/certificates/iso-9001.png",
      validity: newCert.validity || "Active / Verified",
    };
    onUpdateCertificates([...certificates, item]);
    setShowAddForm(false);
    setNewCert({
      code: "",
      name: "",
      authority: "",
      image: "/images/certificates/iso-9001.png",
      validity: "Active / Verified",
    });
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* HEADER BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-[#001647]">
            <Award className="h-5 w-5 text-[#FE5F01]" />
            <h3 className="text-lg font-black uppercase tracking-wider">
              Accredited Certifications & Quality Credentials ({certificates.length})
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            Configure the verified third-party laboratory accreditations, ISO quality systems, and government authorizations showcased on the website.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#001647] hover:bg-[#002266] text-white font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
        >
          {showAddForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          <span>{showAddForm ? "Close Form" : "Add New Certificate"}</span>
        </button>
      </div>

      {/* ADD NEW CERTIFICATE MODAL / EXPANDED FORM */}
      {showAddForm && (
        <form onSubmit={handleAddCertificate} className="bg-slate-50 p-6 rounded-xl border-2 border-[#001647]/30 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h4 className="text-sm font-black text-[#001647] uppercase tracking-wider flex items-center gap-2">
              <Award className="h-4 w-4 text-[#FE5F01]" />
              <span>Register New Industry Certificate</span>
            </h4>
            <span className="text-xs text-slate-500">Live preview below</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Certificate Code / Standard
              </label>
              <input
                type="text"
                placeholder="e.g. ISO 9001:2015 or UL 10C"
                value={newCert.code || ""}
                onChange={(e) => setNewCert({ ...newCert, code: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Certificate Full Name
              </label>
              <input
                type="text"
                placeholder="e.g. Quality Management System"
                value={newCert.name || ""}
                onChange={(e) => setNewCert({ ...newCert, name: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Issuing Authority / Agency
              </label>
              <input
                type="text"
                placeholder="e.g. ICS International Certification (IAF / NAF)"
                value={newCert.authority || ""}
                onChange={(e) => setNewCert({ ...newCert, authority: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Validity / Status Badge
              </label>
              <input
                type="text"
                placeholder="e.g. Active / Verified or 2026-2029"
                value={newCert.validity || ""}
                onChange={(e) => setNewCert({ ...newCert, validity: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Certificate Scan Image URL
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="/images/certificates/your-certificate.png"
                  value={newCert.image || ""}
                  onChange={(e) => setNewCert({ ...newCert, image: e.target.value })}
                  className="flex-1 px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 font-mono text-xs focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                  required
                />
                {onOpenMediaPicker && (
                  <button
                    type="button"
                    onClick={() => onOpenMediaPicker((url) => setNewCert({ ...newCert, image: url }))}
                    className="px-3 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <ImageIcon className="h-4 w-4" />
                    <span>Media Picker</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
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
              {isSaving ? "Saving..." : "Save Certificate"}
            </button>
          </div>
        </form>
      )}

      {/* CERTIFICATES LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {certificates.map((cert, index) => {
          const isEditing = editingId === cert.id;

          return (
            <div
              key={cert.id}
              className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              {isEditing ? (
                /* INLINE EDIT MODE */
                <div className="p-5 space-y-3 text-xs bg-slate-50/80 flex-1">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="font-bold text-[#001647] uppercase">Edit Certificate</span>
                    <button onClick={handleCancelEdit} className="text-slate-400 hover:text-slate-600">
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-0.5">Code</label>
                    <input
                      type="text"
                      value={editForm.code || ""}
                      onChange={(e) => setEditForm({ ...editForm, code: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-0.5">Title Name</label>
                    <input
                      type="text"
                      value={editForm.name || ""}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-0.5">Authority</label>
                    <input
                      type="text"
                      value={editForm.authority || ""}
                      onChange={(e) => setEditForm({ ...editForm, authority: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-0.5">Validity</label>
                    <input
                      type="text"
                      value={editForm.validity || ""}
                      onChange={(e) => setEditForm({ ...editForm, validity: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 uppercase mb-0.5">Image URL</label>
                    <input
                      type="text"
                      value={editForm.image || ""}
                      onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded border border-slate-300 bg-white font-mono text-[11px]"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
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
                /* NORMAL CARD VIEW */
                <>
                  <div className="p-5 flex-1 space-y-4">
                    {/* Top Badges */}
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-md bg-[#001647] text-white font-bold text-[11px] tracking-wider uppercase">
                        {cert.code}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <ShieldCheck className="h-3 w-3" />
                        {cert.validity || "Active"}
                      </span>
                    </div>

                    {/* Image Preview Box */}
                    <div className="relative h-44 w-full rounded-lg bg-slate-100 overflow-hidden border border-slate-200 flex items-center justify-center p-2">
                      {cert.image ? (
                        <Image
                          src={cert.image}
                          alt={cert.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-contain p-2 hover:scale-105 transition-transform"
                        />
                      ) : (
                        <div className="text-slate-400 text-center">
                          <ImageIcon className="h-8 w-8 mx-auto mb-1 opacity-50" />
                          <span className="text-[11px]">No Image File Set</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <h4 className="font-extrabold text-slate-900 text-sm leading-snug">{cert.name}</h4>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">{cert.authority}</p>
                    </div>
                  </div>

                  {/* Card Action Controls Footer */}
                  <div className="bg-slate-50 px-5 py-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleMove(index, "up")}
                        disabled={index === 0}
                        title="Move Up"
                        className="p-1 rounded text-slate-400 hover:text-slate-700 disabled:opacity-30 cursor-pointer"
                      >
                        <ChevronUp className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleMove(index, "down")}
                        disabled={index === certificates.length - 1}
                        title="Move Down"
                        className="p-1 rounded text-slate-400 hover:text-slate-700 disabled:opacity-30 cursor-pointer"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleStartEdit(cert)}
                        className="p-1.5 rounded hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                        title="Edit Certificate"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(cert.id)}
                        className="p-1.5 rounded hover:bg-red-50 text-red-600 transition-colors cursor-pointer"
                        title="Delete Certificate"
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
