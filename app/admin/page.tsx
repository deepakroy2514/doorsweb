"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  Phone,
  Mail,
  MapPin,
  Clock,
  FileCheck,
  Award,
  Layers,
  Image as ImageIcon,
  Upload,
  Save,
  LogOut,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Copy,
  Plus,
  Trash2,
  Sliders,
  Share2,
  Sparkles,
  Search,
  Check,
  AlertTriangle,
  FolderOpen,
  Eye,
  RefreshCw,
  X,
  Camera,
  ZoomIn,
  ArrowRight,
  ArrowUpRight,
  Filter,
  FileEdit,
  CheckCheck,
  SlidersHorizontal,
  Tag,
  FileText,
  ChevronRight,
  HelpCircle,
  MessageSquare,
  Globe,
  Database,
  ShieldCheck,
  LayoutDashboard
} from "lucide-react";
import { 
  SiteContent, 
  ProductItem, 
  ProductImages,
  CertificateItem,
  WhyChooseUsItem,
  FAQItem,
  TestimonialItem,
  ClientLogo,
  SEOSettings,
  WidgetSettings
} from "@/lib/site-content";
import OverviewTab from "./components/OverviewTab";
import CertificatesTab from "./components/CertificatesTab";
import WhyChooseUsTab from "./components/WhyChooseUsTab";
import FaqTab from "./components/FaqTab";
import TestimonialsTab from "./components/TestimonialsTab";
import SeoTab from "./components/SeoTab";
import WidgetsTab from "./components/WidgetsTab";
import BackupTab from "./components/BackupTab";

interface DetailedProductImage {
  id: string;
  name: string;
  slug: string;
  href: string;
  status: string;
  rating?: string;
  description?: string;
  slots: {
    primary: { url: string; exists: boolean; size?: number };
    banner: { url: string; exists: boolean; size?: number };
    showcase: { url: string; exists: boolean; size?: number };
    diagram: { url: string; exists: boolean; size?: number };
    gallery: Array<{ url: string; exists: boolean; size?: number }>;
  };
  stats: {
    missingCount: number;
    presentCount: number;
    isFullyConfigured: boolean;
  };
}

export type AdminTab = 
  | "overview"
  | "product-images"
  | "products"
  | "certificates"
  | "why-choose-us"
  | "faq"
  | "testimonials"
  | "company"
  | "hero"
  | "seo"
  | "widgets"
  | "media"
  | "social"
  | "backup";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [content, setContent] = useState<SiteContent | null>(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [storageStatus, setStorageStatus] = useState<{ kvConfigured: boolean; blobConfigured: boolean; isVercel: boolean; storageType: string } | null>(null);

  // Add Product modal state
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [newProductData, setNewProductData] = useState<Partial<ProductItem>>({
    name: "",
    slug: "",
    rating: "Certified Fire Rated",
    status: "active",
    image: "/images/metal-fire-door.jpg",
    description: "",
  });

  // Media upload state
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ name: string; url: string; size: number; createdAt: string }>>([]);
  const [systemFiles, setSystemFiles] = useState<Array<{ name: string; url: string; size: number; source: string }>>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  // Search filter for products in Products tab
  const [productSearch, setProductSearch] = useState("");

  // Product Images Studio State
  const [productImagesData, setProductImagesData] = useState<DetailedProductImage[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string>("metal-fire-doors");
  const [imagesFilter, setImagesFilter] = useState<"all" | "missing" | "configured">("all");
  const [productSearchQuery, setProductSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"all" | "fire" | "specialty" | "architectural">("all");
  const [isLoadingImages, setIsLoadingImages] = useState(false);

  // Draft inputs for custom URL editing per slot
  const [draftSlotUrls, setDraftSlotUrls] = useState<Record<string, string>>({});

  // Drag and drop state
  const [dragOverSlot, setDragOverSlot] = useState<string | null>(null);

  // Lightbox Modal state
  const [lightboxImage, setLightboxImage] = useState<{ url: string; title: string; subtitle?: string } | null>(null);

  // Modal for Media Vault Picker
  const [pickerModalOpen, setPickerModalOpen] = useState(false);
  const [targetSlotForPicker, setTargetSlotForPicker] = useState<{ productId: string; slot: "primary" | "banner" | "showcase" | "diagram" | "gallery" } | null>(null);
  const [vaultActiveTab, setVaultActiveTab] = useState<"uploads" | "system">("uploads");
  const [vaultSearch, setVaultSearch] = useState("");

  // Product Metadata Editor state
  const [metadataEdit, setMetadataEdit] = useState<{ name: string; rating: string; description: string; status: string }>({
    name: "",
    rating: "",
    description: "",
    status: "active",
  });
  const [isSavingMetadata, setIsSavingMetadata] = useState(false);
  const [metadataSuccess, setMetadataSuccess] = useState(false);

  // Check auth and load content
  const refreshAllData = async () => {
    try {
      const checkRes = await fetch("/api/admin/auth/check");
      const checkData = await checkRes.json();
      if (!checkData.authenticated) {
        router.replace("/admin/login");
        return;
      }

      const [contentRes, filesRes, pImagesRes] = await Promise.all([
        fetch("/api/admin/content"),
        fetch("/api/admin/upload"),
        fetch("/api/admin/product-images"),
      ]);

      if (contentRes.ok) {
        const cData = await contentRes.json();
        setContent(cData.data);
        if (cData.storageStatus) {
          setStorageStatus(cData.storageStatus);
        }
      }

      if (filesRes.ok) {
        const fData = await filesRes.json();
        setUploadedFiles(fData.files || []);
        setSystemFiles(fData.systemImages || []);
      }

      if (pImagesRes.ok) {
        const piData = await pImagesRes.json();
        setProductImagesData(piData.products || []);
        if (piData.products && piData.products.length > 0 && !selectedProductId) {
          setSelectedProductId(piData.products[0].id);
        }
      }
    } catch (err) {
      setErrorMessage("Failed to load administration data.");
    } finally {
      setInitialLoading(false);
      setIsLoadingImages(false);
    }
  };

  useEffect(() => {
    refreshAllData();
  }, [router]);

  // Handle Logout
  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      router.replace("/admin/login");
    } catch {
      router.replace("/admin/login");
    }
  };

  // Save Content Changes
  const handleSaveAll = async () => {
    if (!content) return;
    setIsSaving(true);
    setSaveSuccess(false);
    setErrorMessage("");

    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to save changes.");
      }

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
      refreshAllData();
    } catch (err: any) {
      setErrorMessage(err?.message || "Error saving content.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveDirect = async (dataToSave: SiteContent) => {
    setIsSaving(true);
    setSaveSuccess(false);
    setErrorMessage("");

    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataToSave),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to save changes.");
      }

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
      refreshAllData();
    } catch (err: any) {
      setErrorMessage(err?.message || "Error saving content.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleUpdateCertificates = (certificates: CertificateItem[]) => {
    if (!content) return;
    const updated = { ...content, certificates };
    setContent(updated);
    handleSaveDirect(updated);
  };

  const handleUpdateReasons = (whyChooseUs: WhyChooseUsItem[]) => {
    if (!content) return;
    const updated = { ...content, whyChooseUs };
    setContent(updated);
    handleSaveDirect(updated);
  };

  const handleUpdateFaqs = (faqs: FAQItem[]) => {
    if (!content) return;
    const updated = { ...content, faqs };
    setContent(updated);
    handleSaveDirect(updated);
  };

  const handleUpdateTestimonials = (testimonials: TestimonialItem[]) => {
    if (!content) return;
    const updated = { ...content, testimonials };
    setContent(updated);
    handleSaveDirect(updated);
  };

  const handleUpdateClientLogos = (clientLogos: ClientLogo[]) => {
    if (!content) return;
    const updated = { ...content, clientLogos };
    setContent(updated);
    handleSaveDirect(updated);
  };

  const handleUpdateSeo = (seo: SEOSettings) => {
    if (!content) return;
    const updated = { ...content, seo };
    setContent(updated);
    handleSaveDirect(updated);
  };

  const handleUpdateWidgets = (widgets: WidgetSettings) => {
    if (!content) return;
    const updated = { ...content, widgets };
    setContent(updated);
    handleSaveDirect(updated);
  };

  const handleRestoreContent = (restored: SiteContent) => {
    setContent(restored);
    handleSaveDirect(restored);
  };

  const handleAddNewProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content || !newProductData.name) return;
    const slug = (newProductData.slug || newProductData.name.toLowerCase().replace(/[^a-z0-9]/g, "-")).trim();
    const id = slug;
    const productToAdd: ProductItem = {
      id,
      name: newProductData.name,
      slug,
      href: `/products/${slug}`,
      status: (newProductData.status as any) || "active",
      rating: newProductData.rating || "Certified Steel System",
      image: newProductData.image || "/images/metal-fire-door.jpg",
      description: newProductData.description || "Engineered steel opening solution.",
      images: {
        primary: newProductData.image || "/images/metal-fire-door.jpg",
        banner: "",
        showcase: "",
        diagram: "",
        gallery: [],
      }
    };
    const updated = { ...content, products: [...content.products, productToAdd] };
    setContent(updated);
    handleSaveDirect(updated);
    setShowAddProductModal(false);
    setNewProductData({
      name: "",
      slug: "",
      rating: "Certified Fire Rated",
      status: "active",
      image: "/images/metal-fire-door.jpg",
      description: "",
    });
  };

  const handleDeleteProduct = (prodId: string) => {
    if (!content) return;
    if (!confirm("Are you sure you want to delete this product from the catalog?")) return;
    const updated = { ...content, products: content.products.filter(p => p.id !== prodId) };
    setContent(updated);
    handleSaveDirect(updated);
  };

  // Generic File Upload Handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, targetSlot?: { productId: string; slot: "primary" | "banner" | "showcase" | "diagram" | "gallery" }) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setUploadSuccess(false);
    setErrorMessage("");

    try {
      const formData = new FormData();
      formData.append("file", files[0]);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to upload file.");
      }

      const uploadedUrl = data.file.url;
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 4000);

      // If uploaded for a specific product slot, assign it immediately
      if (targetSlot) {
        await updateProductImageSlot(targetSlot.productId, targetSlot.slot, uploadedUrl);
      } else {
        await refreshAllData();
      }
    } catch (err: any) {
      setErrorMessage(err?.message || "Error uploading image.");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  };

  // Update a specific image slot for a product
  const updateProductImageSlot = async (
    productId: string,
    slot: "primary" | "banner" | "showcase" | "diagram" | "gallery" | "gallery_remove",
    url: string,
    galleryIndex?: number
  ) => {
    try {
      setIsLoadingImages(true);
      const res = await fetch("/api/admin/product-images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          slot: slot === "gallery" ? "gallery_add" : slot,
          url,
          index: galleryIndex,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to update product image");
      }

      // Refresh product images view
      await refreshAllData();
      setPickerModalOpen(false);
      setTargetSlotForPicker(null);
    } catch (err: any) {
      setErrorMessage(err?.message || "Failed to update image slot.");
    } finally {
      setIsLoadingImages(false);
    }
  };

  // Sync draft URLs and metadata when selected product changes
  useEffect(() => {
    const p = productImagesData.find((item) => item.id === selectedProductId);
    if (p) {
      setMetadataEdit({
        name: p.name || "",
        rating: p.rating || "",
        description: p.description || "",
        status: p.status || "active",
      });
      setDraftSlotUrls({
        primary: p.slots.primary.url || "",
        banner: p.slots.banner.url || "",
        showcase: p.slots.showcase.url || "",
        diagram: p.slots.diagram.url || "",
      });
    }
  }, [selectedProductId, productImagesData]);

  // Save product metadata (title, rating, description, status)
  const handleSaveMetadata = async () => {
    if (!selectedProductId) return;
    setIsSavingMetadata(true);
    setMetadataSuccess(false);
    try {
      const res = await fetch("/api/admin/product-images", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: selectedProductId,
          slot: "metadata",
          ...metadataEdit,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to save specifications");
      }
      setMetadataSuccess(true);
      setTimeout(() => setMetadataSuccess(false), 3000);
      await refreshAllData();
    } catch (err: any) {
      setErrorMessage(err?.message || "Failed to update product details");
    } finally {
      setIsSavingMetadata(false);
    }
  };

  // Drag & drop file upload directly onto slot
  const handleDropUpload = async (
    e: React.DragEvent,
    targetSlot: { productId: string; slot: "primary" | "banner" | "showcase" | "diagram" | "gallery" }
  ) => {
    e.preventDefault();
    setDragOverSlot(null);
    const files = e.dataTransfer.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setUploadSuccess(false);
    setErrorMessage("");

    try {
      const formData = new FormData();
      formData.append("file", files[0]);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to upload file.");
      }

      const uploadedUrl = data.file.url;
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 4000);

      await updateProductImageSlot(targetSlot.productId, targetSlot.slot, uploadedUrl);
    } catch (err: any) {
      setErrorMessage(err?.message || "Error uploading dropped file.");
    } finally {
      setIsUploading(false);
    }
  };

  // Save draft slot text URL
  const handleSaveDraftUrl = async (slot: "primary" | "banner" | "showcase" | "diagram") => {
    const url = draftSlotUrls[slot] ?? "";
    await updateProductImageSlot(selectedProductId, slot, url);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedUrl(text);
    setTimeout(() => setCopiedUrl(null), 2500);
  };

  // Update product field helper
  const updateProduct = (index: number, field: keyof ProductItem, value: any) => {
    if (!content) return;
    const updatedProducts = [...content.products];
    updatedProducts[index] = { ...updatedProducts[index], [field]: value };
    setContent({ ...content, products: updatedProducts });
  };

  if (initialLoading) {
    return (
      <div className="min-h-screen bg-[#001033] flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-[#FE5F01]" />
          <span className="text-sm font-bold uppercase tracking-wider text-slate-300">
            Loading Dorprime Administrative Console...
          </span>
        </div>
      </div>
    );
  }

  if (!content) return null;

  const currentSelectedProduct = productImagesData.find((p) => p.id === selectedProductId) || productImagesData[0];

  const filteredProducts = productImagesData.filter((p) => {
    // Search filter
    if (productSearchQuery.trim()) {
      const q = productSearchQuery.toLowerCase();
      const matches = p.name.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q) || p.href.toLowerCase().includes(q);
      if (!matches) return false;
    }

    // Health status filter
    if (imagesFilter === "missing" && p.stats.missingCount === 0) return false;
    if (imagesFilter === "configured" && !p.stats.isFullyConfigured) return false;

    // Category filter
    if (categoryFilter === "fire") {
      const isFire = p.slug.includes("fire") || p.name.toLowerCase().includes("fire");
      if (!isFire) return false;
    } else if (categoryFilter === "specialty") {
      const isSpecialty = p.slug.includes("clean-room") || p.slug.includes("lead-lined") || p.slug.includes("acoustic") || p.slug.includes("shaft");
      if (!isSpecialty) return false;
    } else if (categoryFilter === "architectural") {
      const isArch = p.slug.includes("upvc") || p.slug.includes("flush") || p.slug.includes("cable") || p.slug.includes("almirah") || p.slug.includes("wooden-finish");
      if (!isArch) return false;
    }

    return true;
  });

  const renderSlotCard = ({
    slotKey,
    slotNumber,
    slotTitle,
    aspectClass,
    objectFit,
    description,
    slotData,
  }: {
    slotKey: "primary" | "banner" | "showcase" | "diagram";
    slotNumber: number;
    slotTitle: string;
    aspectClass: string;
    objectFit: "object-contain" | "object-cover";
    description: string;
    slotData: { url: string; exists: boolean; size?: number };
  }) => {
    const isDragActive = dragOverSlot === slotKey;
    const currentUrl = draftSlotUrls[slotKey] ?? slotData.url ?? "";

    return (
      <div
        key={slotKey}
        className={`border rounded-lg p-4 sm:p-5 flex flex-col justify-between space-y-4 transition-all ${
          isDragActive
            ? "border-[#B00201] ring-2 ring-[#B00201]/20 bg-red-50/40"
            : "border-slate-200 bg-slate-50/50 hover:bg-slate-50"
        }`}
      >
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-black uppercase tracking-wider text-[#001647] flex items-center gap-1.5">
              <span className="h-4 w-4 rounded-full bg-[#001647] text-white flex items-center justify-center text-[10px] font-bold">
                {slotNumber}
              </span>
              <span>{slotTitle}</span>
            </span>

            {slotData.exists ? (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                <Check className="h-3 w-3" />
                <span>Active on Disk {slotData.size ? `(${(slotData.size / 1024).toFixed(0)} KB)` : ""}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                <AlertTriangle className="h-3 w-3" />
                <span>Missing Image</span>
              </span>
            )}
          </div>

          <p className="text-[11px] text-slate-500 mb-3 line-clamp-1">
            {description}
          </p>

          {/* Drag & Drop Visual Box */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOverSlot(slotKey);
            }}
            onDragLeave={() => setDragOverSlot(null)}
            onDrop={(e) => handleDropUpload(e, { productId: currentSelectedProduct.id, slot: slotKey })}
            className={`relative ${aspectClass} w-full rounded-md overflow-hidden bg-white border-2 border-dashed transition-all flex items-center justify-center group ${
              isDragActive
                ? "border-[#B00201] bg-red-50"
                : slotData.exists
                ? "border-slate-200"
                : "border-amber-300 bg-amber-50/20"
            }`}
          >
            {slotData.url && slotData.exists ? (
              <>
                <Image
                  src={slotData.url}
                  alt={slotTitle}
                  fill
                  className={`${objectFit} p-1`}
                />
                {/* Hover overlay with Inspect & Quick Replace */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={() =>
                      setLightboxImage({
                        url: slotData.url,
                        title: `${currentSelectedProduct.name} — ${slotTitle}`,
                        subtitle: slotData.url,
                      })
                    }
                    className="bg-white/90 hover:bg-white text-slate-800 text-xs font-bold px-3 py-1.5 rounded shadow flex items-center gap-1 cursor-pointer"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                    <span>Zoom</span>
                  </button>

                  <label className="bg-[#001647] hover:bg-[#B00201] text-white text-xs font-bold px-3 py-1.5 rounded shadow flex items-center gap-1 cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Replace</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, { productId: currentSelectedProduct.id, slot: slotKey })}
                      className="hidden"
                    />
                  </label>
                </div>
              </>
            ) : (
              <div className="text-center p-6 text-slate-400 space-y-1.5">
                <Upload className="h-7 w-7 mx-auto stroke-1 text-slate-400" />
                <span className="text-xs font-bold text-slate-600 block">Drag & drop image here</span>
                <span className="text-[10px] text-slate-400 block">or use the buttons below</span>
              </div>
            )}
          </div>

          {/* Current Path Input */}
          <div className="mt-3">
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Active Path / URL:
              </label>
              {slotData.url && (
                <button
                  onClick={() => copyToClipboard(slotData.url)}
                  className="text-[10px] text-slate-500 hover:text-slate-800 inline-flex items-center gap-1"
                >
                  <Copy className="h-2.5 w-2.5" />
                  <span>{copiedUrl === slotData.url ? "Copied!" : "Copy"}</span>
                </button>
              )}
            </div>
            <div className="flex items-center gap-1">
              <input
                type="text"
                value={currentUrl}
                onChange={(e) =>
                  setDraftSlotUrls({ ...draftSlotUrls, [slotKey]: e.target.value })
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSaveDraftUrl(slotKey);
                }}
                placeholder="/images/... or /uploads/..."
                className="flex-1 text-xs font-mono border border-slate-300 rounded px-2.5 py-1.5 focus:outline-none focus:border-[#001647]"
              />
              {currentUrl !== slotData.url && (
                <button
                  onClick={() => handleSaveDraftUrl(slotKey)}
                  className="bg-[#001647] hover:bg-[#B00201] text-white text-xs font-bold px-2.5 py-1.5 rounded transition-colors cursor-pointer"
                  title="Apply custom path"
                >
                  Apply
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex items-center gap-2">
          <label className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#001647] hover:bg-[#B00201] text-white py-2 px-3 rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-xs">
            <Upload className="h-3.5 w-3.5" />
            <span>Upload New</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleFileUpload(e, { productId: currentSelectedProduct.id, slot: slotKey })}
              className="hidden"
            />
          </label>

          <button
            onClick={() => {
              setTargetSlotForPicker({ productId: currentSelectedProduct.id, slot: slotKey });
              setPickerModalOpen(true);
            }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 py-2 px-3 rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <FolderOpen className="h-3.5 w-3.5" />
            <span>Pick Vault</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans pb-28">
      
      {/* 1. TOP ADMIN BAR */}
      <header className="sticky top-0 z-40 bg-[#001647] text-white border-b border-white/10 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 bg-[#B00201] text-white rounded-md flex items-center justify-center font-black text-sm">
              DP
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight block text-white">
                DORPRIME Management Studio
              </span>
              <span className="text-[10px] text-slate-300 uppercase tracking-widest flex items-center gap-2">
                <span>Operations Center</span>
                {storageStatus && (
                  <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 text-[9px] font-bold rounded ${
                    storageStatus.kvConfigured && storageStatus.blobConfigured
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : storageStatus.kvConfigured
                      ? "bg-blue-500/20 text-blue-300 border border-blue-500/40"
                      : "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                  }`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${
                      storageStatus.kvConfigured && storageStatus.blobConfigured ? "bg-emerald-400 animate-pulse" : "bg-amber-400"
                    }`} />
                    {storageStatus.kvConfigured && storageStatus.blobConfigured ? "Cloud Active" : "Storage Setup"}
                  </span>
                )}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-3 py-1.5 rounded-sm transition-colors"
            >
              <span>View Live Site</span>
              <ExternalLink className="h-3 w-3" />
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-500/30 text-xs font-semibold px-3 py-1.5 rounded-sm transition-colors cursor-pointer"
            >
              <LogOut className="h-3 w-3" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. NAVIGATION TABS */}
      <nav className="bg-white border-b border-slate-200 sticky top-16 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto space-x-1 sm:space-x-2 py-2">
          
          <button
            onClick={() => setActiveTab("overview")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "overview"
                ? "bg-[#001647] text-white shadow-xs"
                : "text-slate-600 hover:text-[#001647] hover:bg-slate-100"
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5 text-[#FE5F01]" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => setActiveTab("product-images")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "product-images"
                ? "bg-[#B00201] text-white shadow-xs"
                : "text-slate-600 hover:text-[#001647] hover:bg-slate-100"
            }`}
          >
            <Camera className="h-3.5 w-3.5" />
            <span>Image Slots</span>
          </button>

          <button
            onClick={() => setActiveTab("products")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "products"
                ? "bg-[#001647] text-white shadow-xs"
                : "text-slate-600 hover:text-[#001647] hover:bg-slate-100"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Catalog ({content.products?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab("certificates")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "certificates"
                ? "bg-[#001647] text-white shadow-xs"
                : "text-slate-600 hover:text-[#001647] hover:bg-slate-100"
            }`}
          >
            <Award className="h-3.5 w-3.5 text-emerald-500" />
            <span>Certifications ({content.certificates?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab("why-choose-us")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "why-choose-us"
                ? "bg-[#001647] text-white shadow-xs"
                : "text-slate-600 hover:text-[#001647] hover:bg-slate-100"
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-indigo-500" />
            <span>Why Choose Us ({content.whyChooseUs?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab("faq")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "faq"
                ? "bg-[#001647] text-white shadow-xs"
                : "text-slate-600 hover:text-[#001647] hover:bg-slate-100"
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5 text-purple-500" />
            <span>FAQ Studio ({content.faqs?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab("testimonials")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "testimonials"
                ? "bg-[#001647] text-white shadow-xs"
                : "text-slate-600 hover:text-[#001647] hover:bg-slate-100"
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5 text-amber-500" />
            <span>Reviews & Logos</span>
          </button>

          <button
            onClick={() => setActiveTab("company")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "company"
                ? "bg-[#001647] text-white shadow-xs"
                : "text-slate-600 hover:text-[#001647] hover:bg-slate-100"
            }`}
          >
            <Building2 className="h-3.5 w-3.5" />
            <span>Company</span>
          </button>

          <button
            onClick={() => setActiveTab("hero")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "hero"
                ? "bg-[#001647] text-white shadow-xs"
                : "text-slate-600 hover:text-[#001647] hover:bg-slate-100"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Hero & Stats</span>
          </button>

          <button
            onClick={() => setActiveTab("seo")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "seo"
                ? "bg-[#001647] text-white shadow-xs"
                : "text-slate-600 hover:text-[#001647] hover:bg-slate-100"
            }`}
          >
            <Globe className="h-3.5 w-3.5 text-teal-500" />
            <span>SEO & Analytics</span>
          </button>

          <button
            onClick={() => setActiveTab("widgets")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "widgets"
                ? "bg-[#001647] text-white shadow-xs"
                : "text-slate-600 hover:text-[#001647] hover:bg-slate-100"
            }`}
          >
            <Sliders className="h-3.5 w-3.5 text-[#FE5F01]" />
            <span>Widgets</span>
          </button>

          <button
            onClick={() => setActiveTab("media")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "media"
                ? "bg-[#001647] text-white shadow-xs"
                : "text-slate-600 hover:text-[#001647] hover:bg-slate-100"
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            <span>Media Vault</span>
          </button>

          <button
            onClick={() => setActiveTab("social")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "social"
                ? "bg-[#001647] text-white shadow-xs"
                : "text-slate-600 hover:text-[#001647] hover:bg-slate-100"
            }`}
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>Social</span>
          </button>

          <button
            onClick={() => setActiveTab("backup")}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === "backup"
                ? "bg-[#FE5F01] text-white shadow-xs"
                : "text-slate-600 hover:text-[#001647] hover:bg-slate-100"
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            <span>Backup & JSON</span>
          </button>
        </div>
      </nav>

      {/* 3. NOTIFICATION BANNERS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {errorMessage && (
          <div className="mb-4 flex items-center justify-between bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded text-xs">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
            <button onClick={() => setErrorMessage("")} className="font-bold hover:underline">
              Dismiss
            </button>
          </div>
        )}

        {saveSuccess && (
          <div className="mb-4 flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded text-xs font-medium">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span>All modifications have been saved and written to the site data vault successfully!</span>
          </div>
        )}
      </div>

      {/* 4. MAIN CONTENT CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        
        {/* TAB 0: EXECUTIVE OVERVIEW DASHBOARD */}
        {activeTab === "overview" && (
          <OverviewTab
            content={content}
            onNavigateTab={(tab) => setActiveTab(tab)}
            productStats={{
              totalProducts: productImagesData.length,
              totalImagesTracked: productImagesData.reduce((acc, p) => acc + (p.stats.presentCount || 0) + (p.stats.missingCount || 0), 0),
              totalPresent: productImagesData.reduce((acc, p) => acc + (p.stats.presentCount || 0), 0),
              totalMissing: productImagesData.reduce((acc, p) => acc + (p.stats.missingCount || 0), 0),
            }}
            storageStatus={storageStatus}
          />
        )}

        {/* TAB: PRODUCT IMAGES EXPLORER (Requested feature) */}
        {activeTab === "product-images" && (
          <div className="space-y-6">
            
            {/* Top Overview KPI Bar */}
            <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B00201] mb-1">
                    <Camera className="h-4 w-4" />
                    <span>Product Image & Spec Studio</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#001647]">
                    Product Visual Inspector & Asset Studio
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Select any product on the left to see all active images on disk, drag-and-drop to replace imagery, or edit live specifications.
                  </p>
                </div>

                {/* Health & Completeness Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-md flex items-center gap-2">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Products:</span>
                    <span className="text-xs font-black text-[#001647]">{productImagesData.length}</span>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-md flex items-center gap-1.5 text-emerald-800 text-xs font-bold">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>{productImagesData.filter((p) => p.stats.isFullyConfigured).length} Ready</span>
                  </div>
                  {productImagesData.some((p) => p.stats.missingCount > 0) && (
                    <div className="bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-md flex items-center gap-1.5 text-amber-800 text-xs font-bold">
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                      <span>{productImagesData.filter((p) => p.stats.missingCount > 0).length} Needs Action</span>
                    </div>
                  )}
                  <button
                    onClick={refreshAllData}
                    disabled={isLoadingImages}
                    className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer"
                    title="Reload from disk"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${isLoadingImages ? "animate-spin" : ""}`} />
                    <span>Refresh</span>
                  </button>
                </div>
              </div>

              {/* Category & Status Filter Ribbon */}
              <div className="mt-5 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-2">Category:</span>
                  <button
                    onClick={() => setCategoryFilter("all")}
                    className={`px-3 py-1 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                      categoryFilter === "all"
                        ? "bg-[#001647] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    All ({productImagesData.length})
                  </button>
                  <button
                    onClick={() => setCategoryFilter("fire")}
                    className={`px-3 py-1 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                      categoryFilter === "fire"
                        ? "bg-[#001647] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    Fire Doors
                  </button>
                  <button
                    onClick={() => setCategoryFilter("specialty")}
                    className={`px-3 py-1 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                      categoryFilter === "specialty"
                        ? "bg-[#001647] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    Clean Room & Specialty
                  </button>
                  <button
                    onClick={() => setCategoryFilter("architectural")}
                    className={`px-3 py-1 text-xs font-bold rounded-full transition-colors cursor-pointer ${
                      categoryFilter === "architectural"
                        ? "bg-[#001647] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    Architectural & UPVC
                  </button>
                </div>

                {/* Health Filter Chips */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setImagesFilter("all")}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded transition-colors cursor-pointer ${
                      imagesFilter === "all" ? "bg-slate-800 text-white" : "text-slate-500 hover:bg-slate-100"
                    }`}
                  >
                    Show All
                  </button>
                  <button
                    onClick={() => setImagesFilter("missing")}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded transition-colors cursor-pointer ${
                      imagesFilter === "missing" ? "bg-amber-600 text-white" : "text-amber-700 bg-amber-50 hover:bg-amber-100"
                    }`}
                  >
                    ⚠️ Missing Only
                  </button>
                  <button
                    onClick={() => setImagesFilter("configured")}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded transition-colors cursor-pointer ${
                      imagesFilter === "configured" ? "bg-emerald-600 text-white" : "text-emerald-700 bg-emerald-50 hover:bg-emerald-100"
                    }`}
                  >
                    ✓ Complete Only
                  </button>
                </div>
              </div>
            </div>

            {/* TWO-COLUMN STUDIO WORKSPACE */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* LEFT COLUMN: Product Directory Sidebar (4 cols) */}
              <div className="lg:col-span-4 bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden flex flex-col sticky top-20">
                {/* Search Bar */}
                <div className="p-3.5 border-b border-slate-200 bg-slate-50/80">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                    <input
                      type="text"
                      value={productSearchQuery}
                      onChange={(e) => setProductSearchQuery(e.target.value)}
                      placeholder="Search 15 products..."
                      className="w-full bg-white border border-slate-300 rounded-md pl-8 pr-7 py-2 text-xs focus:outline-none focus:border-[#001647] font-medium"
                    />
                    {productSearchQuery && (
                      <button
                        onClick={() => setProductSearchQuery("")}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2 px-1">
                    <span>Showing {filteredProducts.length} of {productImagesData.length} products</span>
                    {filteredProducts.length === 0 && (
                      <span className="text-amber-600 font-bold">No matches</span>
                    )}
                  </div>
                </div>

                {/* Product Scrollable List */}
                <div className="divide-y divide-slate-100 max-h-[calc(100vh-290px)] overflow-y-auto p-2 space-y-1.5">
                  {filteredProducts.map((p) => {
                    const isSelected = p.id === (currentSelectedProduct?.id || selectedProductId);
                    const hasMissing = p.stats.missingCount > 0;
                    return (
                      <div
                        key={p.id}
                        onClick={() => setSelectedProductId(p.id)}
                        className={`p-3 rounded-md transition-all cursor-pointer flex items-center gap-3 relative ${
                          isSelected
                            ? "bg-[#001647] text-white shadow-sm ring-2 ring-[#001647]"
                            : "bg-white hover:bg-slate-50 text-slate-800 border border-slate-200/80"
                        }`}
                      >
                        {/* Thumbnail */}
                        <div className="relative h-12 w-12 rounded bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                          {p.slots.primary.url && p.slots.primary.exists ? (
                            <Image
                              src={p.slots.primary.url}
                              alt={p.name}
                              fill
                              className="object-contain p-0.5"
                            />
                          ) : (
                            <ImageIcon className={`h-5 w-5 ${isSelected ? "text-slate-300" : "text-slate-400"}`} />
                          )}
                        </div>

                        {/* Title & Badges */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <h4 className={`text-xs font-bold truncate ${isSelected ? "text-white" : "text-[#001647]"}`}>
                              {p.name}
                            </h4>
                            <ChevronRight className={`h-3.5 w-3.5 shrink-0 ${isSelected ? "text-[#FE5F01]" : "text-slate-300"}`} />
                          </div>
                          
                          <p className={`text-[10px] font-mono truncate mt-0.5 ${isSelected ? "text-slate-300" : "text-slate-500"}`}>
                            {p.href}
                          </p>

                          <div className="flex items-center gap-1.5 mt-1.5">
                            {hasMissing ? (
                              <span className={`inline-flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.5 rounded ${
                                isSelected ? "bg-amber-500/30 text-amber-200" : "bg-amber-50 text-amber-800 border border-amber-200"
                              }`}>
                                <AlertTriangle className="h-2.5 w-2.5" />
                                <span>{p.stats.missingCount} Missing</span>
                              </span>
                            ) : (
                              <span className={`inline-flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.5 rounded ${
                                isSelected ? "bg-emerald-500/30 text-emerald-200" : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                              }`}>
                                <Check className="h-2.5 w-2.5" />
                                <span>4/4 Active</span>
                              </span>
                            )}

                            {p.rating && (
                              <span className={`text-[9px] font-semibold truncate px-1.5 py-0.5 rounded ${
                                isSelected ? "bg-white/10 text-slate-200" : "bg-slate-100 text-slate-600"
                              }`}>
                                {p.rating}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT COLUMN: Active Product Visual Inspector (8 cols) */}
              <div className="lg:col-span-8 space-y-6">
                {currentSelectedProduct ? (
                  <>
                    {/* Active Product Header Banner */}
                    <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-5 sm:p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="text-xs font-mono font-bold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded">
                              {currentSelectedProduct.href}
                            </span>
                            {currentSelectedProduct.stats.missingCount === 0 ? (
                              <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                                <CheckCircle2 className="h-3 w-3" />
                                <span>4/4 Standard Images Active</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                                <AlertTriangle className="h-3 w-3" />
                                <span>{currentSelectedProduct.stats.missingCount} Image Slot(s) Missing</span>
                              </span>
                            )}
                          </div>
                          <h3 className="text-xl sm:text-2xl font-black text-[#001647]">
                            {currentSelectedProduct.name}
                          </h3>
                        </div>

                        <div className="flex items-center gap-2">
                          <Link
                            href={currentSelectedProduct.href}
                            target="_blank"
                            className="inline-flex items-center gap-1.5 bg-[#001647] hover:bg-[#B00201] text-white text-xs font-bold px-3.5 py-2 rounded transition-colors shadow-xs"
                          >
                            <span>Open Live Page</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Quick Specifications & Metadata Editor */}
                    <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-5 sm:p-6">
                      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#001647]">
                          <FileEdit className="h-4 w-4 text-[#B00201]" />
                          <span>Product Details & Technical Specifications</span>
                        </div>
                        {metadataSuccess && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded">
                            <Check className="h-3.5 w-3.5" />
                            <span>Details Saved Successfully</span>
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                            Product Display Title
                          </label>
                          <input
                            type="text"
                            value={metadataEdit.name}
                            onChange={(e) => setMetadataEdit({ ...metadataEdit, name: e.target.value })}
                            className="w-full text-xs font-semibold border border-slate-300 rounded px-3 py-2 focus:outline-none focus:border-[#001647]"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                            Fire Rating / Specification Tag
                          </label>
                          <input
                            type="text"
                            value={metadataEdit.rating}
                            onChange={(e) => setMetadataEdit({ ...metadataEdit, rating: e.target.value })}
                            placeholder="e.g. 120 Mins / 2 Hours Fire Rated"
                            className="w-full text-xs font-semibold border border-slate-300 rounded px-3 py-2 focus:outline-none focus:border-[#001647]"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                            Overview / Description Summary
                          </label>
                          <textarea
                            rows={2}
                            value={metadataEdit.description}
                            onChange={(e) => setMetadataEdit({ ...metadataEdit, description: e.target.value })}
                            className="w-full text-xs border border-slate-300 rounded px-3 py-2 focus:outline-none focus:border-[#001647]"
                          />
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-end gap-3">
                        <button
                          onClick={handleSaveMetadata}
                          disabled={isSavingMetadata}
                          className="inline-flex items-center gap-1.5 bg-[#001647] hover:bg-[#B00201] text-white text-xs font-bold px-4 py-2 rounded transition-colors cursor-pointer disabled:opacity-50"
                        >
                          {isSavingMetadata ? (
                            <>
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              <span>Saving Details...</span>
                            </>
                          ) : (
                            <>
                              <Save className="h-3.5 w-3.5" />
                              <span>Save Product Details</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Visual Asset Studio: 4 Core Image Slots */}
                    <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-5 sm:p-6 space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
                        <div>
                          <h4 className="text-sm font-black uppercase tracking-wider text-[#001647] flex items-center gap-2">
                            <ImageIcon className="h-4 w-4 text-[#FE5F01]" />
                            <span>Core Product Image Slots (4 Standard Assets)</span>
                          </h4>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Tip: You can drag and drop any image file directly onto any card below to replace it instantly!
                          </p>
                        </div>
                      </div>

                      {/* 2x2 Image Slots Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        {/* SLOT 1: PRIMARY CATALOG THUMBNAIL */}
                        {renderSlotCard({
                          slotKey: "primary",
                          slotNumber: 1,
                          slotTitle: "Primary Catalog Thumbnail",
                          aspectClass: "aspect-[4/3]",
                          objectFit: "object-contain",
                          description: "Shown on homepage grid, category catalogs, and navigation dropdowns.",
                          slotData: currentSelectedProduct.slots.primary,
                        })}

                        {/* SLOT 2: HERO PAGE BANNER */}
                        {renderSlotCard({
                          slotKey: "banner",
                          slotNumber: 2,
                          slotTitle: "Hero Page Header Banner",
                          aspectClass: "aspect-[16/9]",
                          objectFit: "object-cover",
                          description: "Wide architectural backdrop banner at the top of the product landing page.",
                          slotData: currentSelectedProduct.slots.banner,
                        })}

                        {/* SLOT 3: SHOWCASE / INSTALLATION */}
                        {renderSlotCard({
                          slotKey: "showcase",
                          slotNumber: 3,
                          slotTitle: "Showcase / Site Application",
                          aspectClass: "aspect-[16/9]",
                          objectFit: "object-cover",
                          description: "Real-world installation, architectural project, or finished site application.",
                          slotData: currentSelectedProduct.slots.showcase,
                        })}

                        {/* SLOT 4: TECHNICAL DIAGRAM */}
                        {renderSlotCard({
                          slotKey: "diagram",
                          slotNumber: 4,
                          slotTitle: "Technical Section / Blueprint",
                          aspectClass: "aspect-[16/9]",
                          objectFit: "object-contain",
                          description: "Engineering blueprint, CAD cross-section detail, or dimensional schema.",
                          slotData: currentSelectedProduct.slots.diagram,
                        })}

                      </div>
                    </div>

                    {/* Additional Gallery Studio */}
                    <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-5 sm:p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
                        <div>
                          <h4 className="text-sm font-black uppercase tracking-wider text-[#001647]">
                            Additional Gallery & Variation Images ({currentSelectedProduct.slots.gallery.length})
                          </h4>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Extra angles, hardware closeups, lock options, or project installations.
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <label className="inline-flex items-center gap-1.5 bg-[#001647] hover:bg-[#B00201] text-white text-xs font-bold px-3 py-1.5 rounded transition-colors cursor-pointer shadow-xs">
                            <Upload className="h-3.5 w-3.5" />
                            <span>Upload to Gallery</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleFileUpload(e, { productId: currentSelectedProduct.id, slot: "gallery" })}
                              className="hidden"
                            />
                          </label>

                          <button
                            onClick={() => {
                              setTargetSlotForPicker({ productId: currentSelectedProduct.id, slot: "gallery" });
                              setPickerModalOpen(true);
                            }}
                            className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold px-3 py-1.5 rounded transition-colors cursor-pointer"
                          >
                            <FolderOpen className="h-3.5 w-3.5" />
                            <span>Add from Vault</span>
                          </button>
                        </div>
                      </div>

                      {/* Dropzone for Gallery */}
                      <div
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragOverSlot("gallery");
                        }}
                        onDragLeave={() => setDragOverSlot(null)}
                        onDrop={(e) => handleDropUpload(e, { productId: currentSelectedProduct.id, slot: "gallery" })}
                        className={`mt-4 p-4 border-2 border-dashed rounded-lg transition-all text-center ${
                          dragOverSlot === "gallery"
                            ? "border-[#B00201] bg-red-50/50"
                            : "border-slate-300 bg-slate-50/60 hover:bg-slate-50"
                        }`}
                      >
                        <p className="text-xs font-bold text-slate-600">
                          Drag & drop photos here to add directly to this product's gallery
                        </p>
                      </div>

                      {/* Gallery Items Grid */}
                      {currentSelectedProduct.slots.gallery.length === 0 ? (
                        <div className="text-center py-8 text-xs text-slate-400">
                          No extra gallery images added yet for this product.
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
                          {currentSelectedProduct.slots.gallery.map((gItem, gIdx) => (
                            <div key={gIdx} className="relative group bg-white border border-slate-200 rounded-lg p-2.5 shadow-xs hover:shadow-md transition-all">
                              <div className="relative aspect-square w-full rounded overflow-hidden bg-slate-100 mb-2 border border-slate-100">
                                {gItem.exists ? (
                                  <Image
                                    src={gItem.url}
                                    alt="Gallery item"
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform"
                                  />
                                ) : (
                                  <div className="flex flex-col items-center justify-center h-full text-amber-500 gap-1">
                                    <AlertTriangle className="h-5 w-5" />
                                    <span className="text-[10px] font-bold">Missing</span>
                                  </div>
                                )}

                                {/* Hover Zoom */}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                  <button
                                    onClick={() => setLightboxImage({ url: gItem.url, title: `${currentSelectedProduct.name} - Gallery #${gIdx + 1}` })}
                                    className="bg-white/90 hover:bg-white text-slate-800 p-1.5 rounded-full shadow cursor-pointer"
                                    title="Zoom"
                                  >
                                    <ZoomIn className="h-4 w-4" />
                                  </button>
                                </div>
                              </div>

                              <span className="text-[10px] font-mono text-slate-500 truncate block">
                                {gItem.url}
                              </span>

                              <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between">
                                <span className="text-[10px] text-slate-400 font-medium">#{gIdx + 1}</span>
                                <button
                                  onClick={() => updateProductImageSlot(currentSelectedProduct.id, "gallery_remove", "", gIdx)}
                                  className="inline-flex items-center gap-1 text-red-600 hover:text-red-800 text-[10px] font-bold transition-colors cursor-pointer"
                                >
                                  <Trash2 className="h-3 w-3" />
                                  <span>Remove</span>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="bg-white rounded-lg border border-slate-200 p-12 text-center text-slate-400">
                    <AlertTriangle className="h-10 w-10 mx-auto text-slate-300 mb-2" />
                    <p className="font-bold text-sm">No product selected</p>
                    <p className="text-xs mt-1">Select a product from the directory on the left to start inspecting.</p>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* TAB 1: COMPANY & CONTACT INFO */}
        {activeTab === "company" && (
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 sm:p-8 space-y-8">
            <div>
              <h2 className="text-xl font-bold text-[#001647]">Company Profile & Contact Coordinates</h2>
              <p className="text-xs text-slate-500 mt-1">
                These values are globally reflected across header navigation, top bar, footers, and contact sections.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Brand Name
                </label>
                <input
                  type="text"
                  value={content.companyInfo.name}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      companyInfo: { ...content.companyInfo, name: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#001647]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Legal Entity Name
                </label>
                <input
                  type="text"
                  value={content.companyInfo.legalName}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      companyInfo: { ...content.companyInfo, legalName: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#001647]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Tagline
                </label>
                <input
                  type="text"
                  value={content.companyInfo.tagline}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      companyInfo: { ...content.companyInfo, tagline: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#001647]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Primary Phone Number
                </label>
                <input
                  type="text"
                  value={content.companyInfo.phone}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      companyInfo: { ...content.companyInfo, phone: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm font-semibold focus:outline-none focus:border-[#001647]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  WhatsApp Support
                </label>
                <input
                  type="text"
                  value={content.companyInfo.whatsapp}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      companyInfo: { ...content.companyInfo, whatsapp: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#001647]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  General Contact Email
                </label>
                <input
                  type="email"
                  value={content.companyInfo.email}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      companyInfo: { ...content.companyInfo, email: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm font-semibold focus:outline-none focus:border-[#001647]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Support / Sales Email
                </label>
                <input
                  type="email"
                  value={content.companyInfo.supportEmail}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      companyInfo: { ...content.companyInfo, supportEmail: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#001647]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Working Hours
                </label>
                <input
                  type="text"
                  value={content.companyInfo.workingHours}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      companyInfo: { ...content.companyInfo, workingHours: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#001647]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  GST Registration
                </label>
                <input
                  type="text"
                  value={content.companyInfo.gstNumber}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      companyInfo: { ...content.companyInfo, gstNumber: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#001647]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Udyam MSME Registration
                </label>
                <input
                  type="text"
                  value={content.companyInfo.udyamNumber}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      companyInfo: { ...content.companyInfo, udyamNumber: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#001647]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Plant Commitment / Top Announcement Banner
                </label>
                <input
                  type="text"
                  value={content.companyInfo.announcementText}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      companyInfo: { ...content.companyInfo, announcementText: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#001647]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Head Office Address
                </label>
                <textarea
                  rows={3}
                  value={content.companyInfo.headOffice}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      companyInfo: { ...content.companyInfo, headOffice: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#001647]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Factory & Manufacturing Plant Address
                </label>
                <textarea
                  rows={3}
                  value={content.companyInfo.factoryAddress}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      companyInfo: { ...content.companyInfo, factoryAddress: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#001647]"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS CATALOG */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-slate-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-[#001647]">Official Product Catalog ({content.products.length} Items)</h2>
                <p className="text-xs text-slate-500 mt-1">
                  Configure titles, badges, descriptions, primary images, and active status.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={() => setShowAddProductModal(!showAddProductModal)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#001647] hover:bg-[#002266] text-white text-xs font-bold uppercase tracking-wider shrink-0 cursor-pointer shadow-sm"
                >
                  {showAddProductModal ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  <span>{showAddProductModal ? "Close Form" : "Add Product"}</span>
                </button>

                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Filter products..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded text-xs focus:outline-none focus:border-[#001647]"
                  />
                </div>
              </div>
            </div>

            {/* ADD PRODUCT FORM */}
            {showAddProductModal && (
              <form onSubmit={handleAddNewProduct} className="bg-slate-50 p-6 rounded-xl border-2 border-[#001647]/30 shadow-md space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <h4 className="text-sm font-black text-[#001647] uppercase tracking-wider flex items-center gap-2">
                    <Layers className="h-4 w-4 text-[#FE5F01]" />
                    <span>Register New Catalog Product</span>
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Product Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Clean Room Double Door"
                      value={newProductData.name || ""}
                      onChange={(e) => {
                        const val = e.target.value;
                        const slug = val.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-");
                        setNewProductData({ ...newProductData, name: val, slug });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                      URL Slug
                    </label>
                    <input
                      type="text"
                      placeholder="clean-room-double-door"
                      value={newProductData.slug || ""}
                      onChange={(e) => setNewProductData({ ...newProductData, slug: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 font-mono text-xs focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                      required
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Rating / Spec Badge
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 120 Mins / 2 Hours Fire Rated"
                      value={newProductData.rating || ""}
                      onChange={(e) => setNewProductData({ ...newProductData, rating: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Primary Image URL
                    </label>
                    <input
                      type="text"
                      placeholder="/images/your-product.jpg"
                      value={newProductData.image || ""}
                      onChange={(e) => setNewProductData({ ...newProductData, image: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono text-xs text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Catalog Status
                    </label>
                    <select
                      value={newProductData.status || "active"}
                      onChange={(e) => setNewProductData({ ...newProductData, status: e.target.value as any })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 font-bold focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                    >
                      <option value="active">Active (Visible)</option>
                      <option value="pending">Pending / Draft</option>
                    </select>
                  </div>

                  <div className="sm:col-span-3">
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Product Description
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Detailed engineering overview of features, certifications, and capabilities..."
                      value={newProductData.description || ""}
                      onChange={(e) => setNewProductData({ ...newProductData, description: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 focus:ring-2 focus:ring-[#001647] focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-2 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => setShowAddProductModal(false)}
                    className="px-4 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="px-5 py-1.5 rounded-lg bg-[#FE5F01] hover:bg-[#e05300] text-white font-bold text-xs uppercase"
                  >
                    {isSaving ? "Saving..." : "Add Product to Catalog"}
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 gap-6">
              {content.products
                .map((product, idx) => ({ product, idx }))
                .filter(({ product }) =>
                  product.name.toLowerCase().includes(productSearch.toLowerCase()) ||
                  product.slug.toLowerCase().includes(productSearch.toLowerCase())
                )
                .map(({ product, idx }) => (
                  <div
                    key={product.id || idx}
                    className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 hover:border-[#001647]/50 transition-all"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                      {/* Product Image Preview */}
                      <div className="lg:col-span-3 flex flex-col items-center justify-center p-4 bg-slate-50 border border-slate-200 rounded-md">
                        <div className="relative h-28 w-28 rounded overflow-hidden bg-white mb-2">
                          <Image
                            src={product.image || "/placeholder.png"}
                            alt={product.name}
                            fill
                            className="object-contain p-1"
                          />
                        </div>
                        <span className="text-[10px] text-slate-500 truncate max-w-full font-mono">
                          {product.image}
                        </span>
                      </div>

                      {/* Product Fields */}
                      <div className="lg:col-span-9 space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="sm:col-span-2">
                            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                              Product Name
                            </label>
                            <input
                              type="text"
                              value={product.name}
                              onChange={(e) => updateProduct(idx, "name", e.target.value)}
                              className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm font-bold text-[#001647] focus:outline-none focus:border-[#001647]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                              Status
                            </label>
                            <select
                              value={product.status}
                              onChange={(e) => updateProduct(idx, "status", e.target.value as "active" | "pending")}
                              className="w-full border border-slate-300 rounded px-3 py-1.5 text-xs font-semibold focus:outline-none focus:border-[#001647]"
                            >
                              <option value="active">Active (Has Dedicated Page)</option>
                              <option value="pending">Pending Page</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                              Route / URL
                            </label>
                            <input
                              type="text"
                              value={product.href}
                              onChange={(e) => updateProduct(idx, "href", e.target.value)}
                              className="w-full border border-slate-300 rounded px-3 py-1.5 text-xs font-mono text-slate-700 focus:outline-none focus:border-[#001647]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                              Rating / Feature Badge
                            </label>
                            <input
                              type="text"
                              value={product.rating}
                              onChange={(e) => updateProduct(idx, "rating", e.target.value)}
                              className="w-full border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-[#001647]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                              Image Path / URL
                            </label>
                            <input
                              type="text"
                              value={product.image}
                              onChange={(e) => updateProduct(idx, "image", e.target.value)}
                              className="w-full border border-slate-300 rounded px-3 py-1.5 text-xs font-mono text-slate-700 focus:outline-none focus:border-[#001647]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                            Short Description
                          </label>
                          <textarea
                            rows={2}
                            value={product.description}
                            onChange={(e) => updateProduct(idx, "description", e.target.value)}
                            className="w-full border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-[#001647]"
                          />
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <button
                            onClick={() => {
                              setSelectedProductId(product.id);
                              setActiveTab("product-images");
                            }}
                            className="text-xs text-[#B00201] font-bold hover:underline inline-flex items-center gap-1"
                          >
                            <Camera className="h-3.5 w-3.5" />
                            <span>Manage All Images For This Product →</span>
                          </button>

                          <div className="flex items-center gap-3">
                            <Link
                              href={product.href}
                              target="_blank"
                              className="text-xs text-[#001647] font-bold hover:underline inline-flex items-center gap-1"
                            >
                              <span>Open Page</span>
                              <ExternalLink className="h-3 w-3" />
                            </Link>

                            <button
                              onClick={() => handleDeleteProduct(product.id)}
                              className="text-xs text-red-600 font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
                              title="Delete Product"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* TAB 3: MEDIA STUDIO & IMAGE UPLOAD */}
        {activeTab === "media" && (
          <div className="space-y-8">
            {/* Uploader Card */}
            <div className="bg-white rounded-lg border border-slate-200 p-8 shadow-sm">
              <div className="max-w-xl mx-auto text-center space-y-4">
                <div className="h-14 w-14 bg-[#001647]/5 text-[#001647] rounded-full flex items-center justify-center mx-auto">
                  <Upload className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold text-[#001647]">
                  Upload New Website Asset or Product Image
                </h3>
                <p className="text-xs text-slate-500">
                  Select a PNG, JPG, WebP, or SVG file (up to 15MB). The file will be saved locally into <code className="bg-slate-100 px-1 py-0.5 rounded font-mono">/public/uploads/</code> and assigned a permanent URL.
                </p>

                <div className="pt-2">
                  <label className="inline-flex items-center justify-center gap-2 bg-[#001647] hover:bg-[#B00201] text-white px-6 py-3 rounded-md text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-md">
                    {isUploading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Uploading...</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" />
                        <span>Browse & Upload Image</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      disabled={isUploading}
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {uploadSuccess && (
                  <div className="flex items-center justify-center gap-2 text-xs font-bold text-emerald-600 pt-2">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>File uploaded and ready to use!</span>
                  </div>
                )}
              </div>
            </div>

            {/* Key Page Images Registry */}
            <div className="bg-white rounded-lg border border-slate-200 p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-[#001647]">Master Site & Section Image Bindings</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Replace image URLs for high-impact sections across the website.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {Object.entries(content.pageImages).map(([key, url]) => (
                  <div key={key} className="flex items-center gap-4 bg-slate-50 p-4 rounded border border-slate-200">
                    <div className="relative h-16 w-16 bg-white rounded border border-slate-300 shrink-0 overflow-hidden">
                      <Image
                        src={url || "/placeholder.png"}
                        alt={key}
                        fill
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 truncate mb-1">
                        {key.replace(/_/g, " ")}
                      </label>
                      <input
                        type="text"
                        value={url}
                        onChange={(e) =>
                          setContent({
                            ...content,
                            pageImages: { ...content.pageImages, [key]: e.target.value },
                          })
                        }
                        className="w-full border border-slate-300 rounded px-2.5 py-1 text-xs font-mono focus:outline-none focus:border-[#001647]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Uploaded Media Gallery */}
            <div className="bg-white rounded-lg border border-slate-200 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-[#001647]">Local Media Vault ({uploadedFiles.length} files)</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Click "Copy Link" to paste into any product or page image input.
                  </p>
                </div>
              </div>

              {uploadedFiles.length === 0 ? (
                <div className="text-center py-10 text-xs text-slate-400">
                  No uploaded files in <code className="font-mono">/public/uploads/</code> yet. Use the uploader above to add assets.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {uploadedFiles.map((file) => (
                    <div
                      key={file.name}
                      className="group relative bg-slate-50 border border-slate-200 rounded-md p-3 flex flex-col justify-between hover:border-[#001647] transition-all"
                    >
                      <div className="relative aspect-video w-full rounded overflow-hidden bg-white mb-2 border border-slate-200">
                        <Image
                          src={file.url}
                          alt={file.name}
                          fill
                          className="object-contain p-1"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[11px] font-bold text-slate-800 truncate block">
                          {file.name}
                        </span>
                        <span className="text-[10px] text-slate-400 block">
                          {(file.size / 1024).toFixed(1)} KB
                        </span>
                      </div>

                      <button
                        onClick={() => copyToClipboard(file.url)}
                        className="mt-3 w-full inline-flex items-center justify-center gap-1 bg-white hover:bg-[#001647] hover:text-white border border-slate-300 text-slate-700 py-1.5 px-2 rounded text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        {copiedUrl === file.url ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy Link</span>
                          </>
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: HOMEPAGE HERO & STATS */}
        {activeTab === "hero" && (
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 sm:p-8 space-y-8">
            <div>
              <h2 className="text-xl font-bold text-[#001647]">Homepage Banner & Key Performance Metrics</h2>
              <p className="text-xs text-slate-500 mt-1">
                Customize the first impression text and statistical proof points seen by visitors on the homepage.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Top Pill Badge
                </label>
                <input
                  type="text"
                  value={content.hero.badge}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      hero: { ...content.hero, badge: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#001647]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Main Headline (H1)
                </label>
                <input
                  type="text"
                  value={content.hero.title}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      hero: { ...content.hero, title: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded px-3 py-2 text-base font-bold text-[#001647] focus:outline-none focus:border-[#001647]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Subtitle Description
                </label>
                <textarea
                  rows={3}
                  value={content.hero.subtitle}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      hero: { ...content.hero, subtitle: e.target.value },
                    })
                  }
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#001647]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Primary CTA Button Text
                  </label>
                  <input
                    type="text"
                    value={content.hero.ctaText}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        hero: { ...content.hero, ctaText: e.target.value },
                      })
                    }
                    className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#001647]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Primary CTA Link
                  </label>
                  <input
                    type="text"
                    value={content.hero.ctaLink}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        hero: { ...content.hero, ctaLink: e.target.value },
                      })
                    }
                    className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#001647]"
                  />
                </div>
              </div>

              {/* Stats Counters */}
              <div className="pt-6 border-t border-slate-100">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-4">
                  Homepage Metric Stat Counters
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {content.hero.stats.map((stat, idx) => (
                    <div key={idx} className="bg-slate-50 p-4 rounded border border-slate-200 space-y-2">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">
                          Counter Value
                        </label>
                        <input
                          type="text"
                          value={stat.value}
                          onChange={(e) => {
                            const newStats = [...content.hero.stats];
                            newStats[idx].value = e.target.value;
                            setContent({ ...content, hero: { ...content.hero, stats: newStats } });
                          }}
                          className="w-full border border-slate-300 rounded px-2 py-1 text-sm font-black text-[#B00201] focus:outline-none focus:border-[#001647]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">
                          Label
                        </label>
                        <input
                          type="text"
                          value={stat.label}
                          onChange={(e) => {
                            const newStats = [...content.hero.stats];
                            newStats[idx].label = e.target.value;
                            setContent({ ...content, hero: { ...content.hero, stats: newStats } });
                          }}
                          className="w-full border border-slate-300 rounded px-2 py-1 text-xs text-slate-700 focus:outline-none focus:border-[#001647]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SOCIAL CHANNELS */}
        {activeTab === "social" && (
          <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#001647]">Social Media Channel Links</h2>
              <p className="text-xs text-slate-500 mt-1">
                Configure corporate profiles displayed in footer and communication hubs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {Object.entries(content.socialLinks).map(([network, link]) => (
                <div key={network}>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    {network} Profile URL
                  </label>
                  <input
                    type="url"
                    value={link}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        socialLinks: { ...content.socialLinks, [network]: e.target.value },
                      })
                    }
                    className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#001647]"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: ACCREDITED CERTIFICATIONS */}
        {activeTab === "certificates" && (
          <CertificatesTab
            content={content}
            onUpdateCertificates={handleUpdateCertificates}
            isSaving={isSaving}
          />
        )}

        {/* TAB 7: WHY CHOOSE US / VALUE PILLARS */}
        {activeTab === "why-choose-us" && (
          <WhyChooseUsTab
            content={content}
            onUpdateReasons={handleUpdateReasons}
            isSaving={isSaving}
          />
        )}

        {/* TAB 8: FAQ KNOWLEDGE BASE */}
        {activeTab === "faq" && (
          <FaqTab
            content={content}
            onUpdateFaqs={handleUpdateFaqs}
            isSaving={isSaving}
          />
        )}

        {/* TAB 9: TESTIMONIALS & PARTNER CLIENT LOGOS */}
        {activeTab === "testimonials" && (
          <TestimonialsTab
            content={content}
            onUpdateTestimonials={handleUpdateTestimonials}
            onUpdateClientLogos={handleUpdateClientLogos}
            isSaving={isSaving}
          />
        )}

        {/* TAB 10: SEO & ANALYTICS */}
        {activeTab === "seo" && (
          <SeoTab
            content={content}
            onUpdateSeo={handleUpdateSeo}
            isSaving={isSaving}
          />
        )}

        {/* TAB 11: FLOATING WIDGETS & TICKER */}
        {activeTab === "widgets" && (
          <WidgetsTab
            content={content}
            onUpdateWidgets={handleUpdateWidgets}
            isSaving={isSaving}
          />
        )}

        {/* TAB 12: DATABASE & 1-CLICK BACKUP */}
        {activeTab === "backup" && (
          <BackupTab
            content={content}
            onRestoreContent={handleRestoreContent}
            isSaving={isSaving}
          />
        )}
      </main>

      {/* 5. FLOATING PERSISTENT SAVE CONTROLLER BAR */}
      <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-300 py-3.5 px-4 sm:px-8 shadow-2xl z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="hidden sm:inline">Local Vault Sync Active • Changes ready to persist</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSaveAll}
              disabled={isSaving}
              className="inline-flex items-center gap-2 bg-[#B00201] hover:bg-[#840000] text-white px-6 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-[#B00201]/30 disabled:opacity-50 cursor-pointer"
            >
              {isSaving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Saving to File...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Save All Changes</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 6. ENHANCED MEDIA VAULT PICKER MODAL */}
      {pickerModalOpen && targetSlotForPicker && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden border border-slate-200">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#B00201] mb-0.5">
                  <FolderOpen className="h-3.5 w-3.5" />
                  <span>Media Asset Vault</span>
                </div>
                <h3 className="font-bold text-sm sm:text-base text-[#001647]">
                  Assign Image to {targetSlotForPicker.slot.toUpperCase()} Slot
                </h3>
                <p className="text-[11px] text-slate-500">
                  Click any asset below to assign it immediately to this product slot.
                </p>
              </div>
              <button
                onClick={() => {
                  setPickerModalOpen(false);
                  setTargetSlotForPicker(null);
                  setVaultSearch("");
                }}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Search & Tabs Controls */}
            <div className="px-6 py-3 border-b border-slate-200 bg-white flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {/* Tab Selector */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                <button
                  onClick={() => setVaultActiveTab("uploads")}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                    vaultActiveTab === "uploads"
                      ? "bg-[#001647] text-white shadow-xs"
                      : "text-slate-600 hover:text-[#001647]"
                  }`}
                >
                  Uploads ({uploadedFiles.length})
                </button>
                <button
                  onClick={() => setVaultActiveTab("system")}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                    vaultActiveTab === "system"
                      ? "bg-[#001647] text-white shadow-xs"
                      : "text-slate-600 hover:text-[#001647]"
                  }`}
                >
                  System Images ({systemFiles.length})
                </button>
              </div>

              {/* Search input */}
              <div className="relative flex-1 sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={vaultSearch}
                  onChange={(e) => setVaultSearch(e.target.value)}
                  placeholder="Filter images by filename..."
                  className="w-full text-xs border border-slate-300 rounded-md pl-8 pr-7 py-1.5 focus:outline-none focus:border-[#001647]"
                />
                {vaultSearch && (
                  <button
                    onClick={() => setVaultSearch("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Modal Body: Image Cards Grid */}
            <div className="p-6 overflow-y-auto flex-1 bg-slate-50/50">
              {(() => {
                const activeList = vaultActiveTab === "uploads" ? uploadedFiles : systemFiles;
                const filteredList = activeList.filter((f) =>
                  f.name.toLowerCase().includes(vaultSearch.toLowerCase())
                );

                if (filteredList.length === 0) {
                  return (
                    <div className="text-center py-16 text-slate-400 space-y-2">
                      <ImageIcon className="h-10 w-10 mx-auto stroke-1" />
                      <p className="text-xs font-bold">No matching image assets found.</p>
                      <p className="text-[11px] text-slate-400">
                        {vaultSearch ? "Try clearing your search query" : "Upload a new image below to add to the vault."}
                      </p>
                    </div>
                  );
                }

                return (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                    {filteredList.map((file) => (
                      <div
                        key={file.url}
                        onClick={() =>
                          updateProductImageSlot(
                            targetSlotForPicker.productId,
                            targetSlotForPicker.slot,
                            file.url
                          )
                        }
                        className="group cursor-pointer border border-slate-200 hover:border-[#B00201] rounded-lg p-2 bg-white hover:shadow-md transition-all flex flex-col justify-between"
                      >
                        <div className="relative aspect-square w-full rounded overflow-hidden bg-slate-100 mb-2 border border-slate-100">
                          <Image
                            src={file.url}
                            alt={file.name}
                            fill
                            className="object-contain p-1 group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <div>
                          <span className="text-[11px] font-bold text-slate-800 truncate block group-hover:text-[#B00201]">
                            {file.name}
                          </span>
                          <div className="flex items-center justify-between text-[10px] text-slate-400 mt-1">
                            <span>{(file.size / 1024).toFixed(0)} KB</span>
                            <span className="text-[#B00201] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                              Select →
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 border-t border-slate-200 bg-white flex items-center justify-between">
              <label className="inline-flex items-center gap-1.5 bg-[#001647] hover:bg-[#B00201] text-white text-xs font-bold px-3.5 py-2 rounded-md transition-colors cursor-pointer shadow-xs">
                <Upload className="h-3.5 w-3.5" />
                <span>Upload New File to Vault</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, targetSlotForPicker)}
                  className="hidden"
                />
              </label>

              <button
                onClick={() => {
                  setPickerModalOpen(false);
                  setTargetSlotForPicker(null);
                  setVaultSearch("");
                }}
                className="text-xs text-slate-600 font-semibold hover:underline cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. FULLSCREEN LIGHTBOX PREVIEW MODAL */}
      {lightboxImage && (
        <div 
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-white/20 rounded-xl overflow-hidden shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col cursor-default"
          >
            {/* Header */}
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between bg-black/40">
              <div className="min-w-0 pr-4">
                <h3 className="font-bold text-sm text-white truncate">
                  {lightboxImage.title}
                </h3>
                {lightboxImage.subtitle && (
                  <p className="text-[11px] font-mono text-slate-400 truncate">
                    {lightboxImage.subtitle}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => copyToClipboard(lightboxImage.url)}
                  className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-2.5 py-1.5 rounded transition-colors cursor-pointer"
                >
                  <Copy className="h-3 w-3" />
                  <span>{copiedUrl === lightboxImage.url ? "Copied!" : "Copy Path"}</span>
                </button>
                <button
                  onClick={() => setLightboxImage(null)}
                  className="text-slate-400 hover:text-white p-1 rounded transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Main Image Stage */}
            <div className="relative flex-1 min-h-[300px] max-h-[70vh] bg-black/60 flex items-center justify-center p-4">
              <div className="relative w-full h-full max-h-[65vh] flex items-center justify-center">
                <Image
                  src={lightboxImage.url}
                  alt={lightboxImage.title}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-2.5 bg-black/40 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
              <span>Full resolution asset preview</span>
              <button
                onClick={() => setLightboxImage(null)}
                className="text-white hover:underline font-semibold cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
