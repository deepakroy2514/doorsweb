"use client";

import React, { useState } from "react";
import { 
  Database, 
  Download, 
  Upload, 
  RotateCcw, 
  CheckCircle2, 
  AlertTriangle, 
  FileCode, 
  Copy, 
  Save, 
  RefreshCw 
} from "lucide-react";
import { SiteContent } from "@/lib/site-content";

interface BackupTabProps {
  content: SiteContent;
  onRestoreContent: (restored: SiteContent) => void;
  isSaving: boolean;
}

export default function BackupTab({
  content,
  onRestoreContent,
  isSaving,
}: BackupTabProps) {
  const [jsonText, setJsonText] = useState(() => JSON.stringify(content, null, 2));
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  // Sync json text when content prop changes
  const handleRefreshJson = () => {
    setJsonText(JSON.stringify(content, null, 2));
    setJsonError(null);
  };

  // 1-Click Download
  const handleDownloadBackup = () => {
    const filename = `dorprime-site-backup-${new Date().toISOString().slice(0, 10)}.json`;
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // File Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const parsed = JSON.parse(text);
        if (!parsed || typeof parsed !== "object") {
          throw new Error("Invalid JSON root format: must be an object.");
        }
        setJsonText(JSON.stringify(parsed, null, 2));
        setJsonError(null);
        setImportStatus(`File "${file.name}" loaded successfully. Review and click "Apply & Save to Server" below.`);
      } catch (err: any) {
        setJsonError(`Failed to parse uploaded JSON: ${err?.message || "Syntax error"}`);
      }
    };
    reader.readAsText(file);
  };

  // Validate and Apply
  const handleApplyJson = () => {
    try {
      setJsonError(null);
      const parsed = JSON.parse(jsonText);
      if (!parsed || typeof parsed !== "object") {
        throw new Error("Root configuration must be an object.");
      }
      if (!parsed.companyInfo || !parsed.products) {
        if (!confirm("The uploaded JSON seems to be missing standard keys like companyInfo or products. Proceed anyway?")) {
          return;
        }
      }
      onRestoreContent(parsed as SiteContent);
      setImportStatus("Database restored and synchronized successfully!");
      setTimeout(() => setImportStatus(null), 5000);
    } catch (err: any) {
      setJsonError(`JSON Syntax Error: ${err?.message || "Invalid JSON"}`);
    }
  };

  // Copy to clipboard
  const handleCopyClipboard = () => {
    navigator.clipboard.writeText(jsonText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-[#001647]">
            <Database className="h-5 w-5 text-[#FE5F01]" />
            <h3 className="text-lg font-black uppercase tracking-wider">
              System Backup, Export & Raw JSON Studio
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-xl">
            Export snapshot archives, import content bundles from other environments, or edit the underlying data structure directly.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleDownloadBackup}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#001647] hover:bg-[#002266] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
          >
            <Download className="h-4 w-4" />
            <span>Export Backup (.json)</span>
          </button>
        </div>
      </div>

      {/* STATUS & FEEDBACK ALERTS */}
      {importStatus && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>{importStatus}</span>
        </div>
      )}

      {jsonError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-red-600 shrink-0" />
          <span>{jsonError}</span>
        </div>
      )}

      {/* IMPORT / RESTORE ACTION CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upload Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-[#001647]">
            <Upload className="h-5 w-5 text-[#FE5F01]" />
            <h4 className="font-extrabold text-sm uppercase tracking-wider">
              Upload JSON Backup File
            </h4>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Select a previous backup JSON file to populate into the editor. You can review the structure before committing it live to the website.
          </p>

          <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 hover:bg-slate-100/70 transition-colors cursor-pointer">
            <FileCode className="h-8 w-8 text-slate-400 mb-2" />
            <span className="text-xs font-bold text-[#001647]">Click to browse JSON file</span>
            <span className="text-[11px] text-slate-400 mt-0.5">Maximum file size: 5MB</span>
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Database Health Summary */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-[#001647]">
            <Database className="h-5 w-5 text-blue-600" />
            <h4 className="font-extrabold text-sm uppercase tracking-wider">
              Database Entity Statistics
            </h4>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Current in-memory snapshot of catalog and configuration elements stored in JSON.
          </p>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex justify-between">
              <span className="text-slate-500">Products</span>
              <span className="font-bold text-slate-900">{content.products?.length || 0}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex justify-between">
              <span className="text-slate-500">Certificates</span>
              <span className="font-bold text-slate-900">{content.certificates?.length || 0}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex justify-between">
              <span className="text-slate-500">Value Pillars</span>
              <span className="font-bold text-slate-900">{content.whyChooseUs?.length || 0}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex justify-between">
              <span className="text-slate-500">FAQs</span>
              <span className="font-bold text-slate-900">{content.faqs?.length || 0}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex justify-between">
              <span className="text-slate-500">Testimonials</span>
              <span className="font-bold text-slate-900">{content.testimonials?.length || 0}</span>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex justify-between">
              <span className="text-slate-500">Client Logos</span>
              <span className="font-bold text-slate-900">{content.clientLogos?.length || 0}</span>
            </div>
          </div>
        </div>
      </div>

      {/* RAW JSON LIVE EDITOR */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="bg-slate-900 px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-white">
          <div className="flex items-center gap-2">
            <FileCode className="h-5 w-5 text-[#FE5F01]" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider">
              data/site-content.json Live Editor
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRefreshJson}
              className="px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Reload from current state"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Reload State</span>
            </button>

            <button
              onClick={handleCopyClipboard}
              className="px-3 py-1.5 rounded bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>{isCopied ? "Copied!" : "Copy JSON"}</span>
            </button>

            <button
              onClick={handleApplyJson}
              disabled={isSaving}
              className="px-4 py-1.5 rounded bg-[#FE5F01] hover:bg-[#e05300] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{isSaving ? "Saving..." : "Apply & Save to Server"}</span>
            </button>
          </div>
        </div>

        <div className="p-4 bg-slate-950">
          <textarea
            value={jsonText}
            onChange={(e) => {
              setJsonText(e.target.value);
              setJsonError(null);
            }}
            rows={20}
            className="w-full bg-transparent text-emerald-400 font-mono text-xs leading-relaxed focus:outline-hidden resize-y"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}
