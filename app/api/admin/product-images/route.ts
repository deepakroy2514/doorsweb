import { NextResponse } from "next/server";
import { isAuthenticatedAdmin } from "@/lib/admin-auth";
import { getSiteContentAsync, saveSiteContentAsync, ProductItem } from "@/lib/site-content";
import fs from "fs";
import path from "path";

function checkFileExists(urlPath: string | undefined | null): { exists: boolean; size?: number } {
  if (!urlPath || typeof urlPath !== "string" || !urlPath.trim()) {
    return { exists: false };
  }

  // Cloud URLs (e.g. Vercel Blob) are considered existing
  if (urlPath.startsWith("http://") || urlPath.startsWith("https://")) {
    return { exists: true };
  }

  const cleanPath = urlPath.split("?")[0];
  const relativePath = cleanPath.startsWith("/") ? cleanPath.slice(1) : cleanPath;
  const publicDir = path.resolve(process.cwd(), "public");
  const fullPath = path.resolve(publicDir, relativePath);

  // Security check: ensure path stays within public directory
  if (!fullPath.startsWith(publicDir)) {
    return { exists: false };
  }

  try {
    if (fs.existsSync(fullPath)) {
      const stats = fs.statSync(fullPath);
      return { exists: true, size: stats.size };
    }
  } catch {
    // ignore
  }

  return { exists: false };
}

export async function GET() {
  const isAuth = await isAuthenticatedAdmin();
  if (!isAuth) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const siteContent = await getSiteContentAsync();
    const products = siteContent.products || [];

    let totalImagesTracked = 0;
    let totalPresent = 0;
    let totalMissing = 0;

    const detailedProducts = products.map((p) => {
      const images = p.images || {
        primary: p.image || "",
        banner: "",
        showcase: "",
        diagram: "",
        gallery: [],
      };

      const primaryCheck = checkFileExists(images.primary);
      const bannerCheck = checkFileExists(images.banner);
      const showcaseCheck = checkFileExists(images.showcase);
      const diagramCheck = checkFileExists(images.diagram);

      const galleryChecks = (images.gallery || []).map((gUrl) => {
        const check = checkFileExists(gUrl);
        totalImagesTracked++;
        if (check.exists) totalPresent++;
        else totalMissing++;
        return { url: gUrl, ...check };
      });

      // Track standard 4 slots
      const standardSlots = [
        { slot: "primary", url: images.primary, ...primaryCheck },
        { slot: "banner", url: images.banner, ...bannerCheck },
        { slot: "showcase", url: images.showcase, ...showcaseCheck },
        { slot: "diagram", url: images.diagram, ...diagramCheck },
      ];

      standardSlots.forEach((s) => {
        totalImagesTracked++;
        if (s.exists) totalPresent++;
        else totalMissing++;
      });

      const missingSlotsCount = standardSlots.filter((s) => !s.exists).length;
      const presentSlotsCount = standardSlots.filter((s) => s.exists).length + galleryChecks.filter((g) => g.exists).length;

      return {
        id: p.id,
        name: p.name,
        slug: p.slug,
        href: p.href,
        status: p.status,
        rating: p.rating || "",
        description: p.description || "",
        slots: {
          primary: { url: images.primary || "", ...primaryCheck },
          banner: { url: images.banner || "", ...bannerCheck },
          showcase: { url: images.showcase || "", ...showcaseCheck },
          diagram: { url: images.diagram || "", ...diagramCheck },
          gallery: galleryChecks,
        },
        stats: {
          missingCount: missingSlotsCount,
          presentCount: presentSlotsCount,
          isFullyConfigured: missingSlotsCount === 0,
        },
      };
    });

    return NextResponse.json({
      success: true,
      stats: {
        totalProducts: products.length,
        totalImagesTracked,
        totalPresent,
        totalMissing,
      },
      products: detailedProducts,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const isAuth = await isAuthenticatedAdmin();
  if (!isAuth) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { productId, slot, url, index, name, rating, description, status } = body;

    if (!productId) {
      return NextResponse.json(
        { success: false, message: "Missing productId" },
        { status: 400 }
      );
    }

    const siteContent = await getSiteContentAsync();
    const prodIndex = siteContent.products.findIndex((p) => p.id === productId);

    if (prodIndex === -1) {
      return NextResponse.json(
        { success: false, message: "Product not found" },
        { status: 404 }
      );
    }

    const product = siteContent.products[prodIndex];
    if (!product.images) {
      product.images = {
        primary: product.image || "",
        banner: "",
        showcase: "",
        diagram: "",
        gallery: [],
      };
    }

    // Handle Metadata Update
    if (slot === "metadata") {
      if (name !== undefined) product.name = name;
      if (rating !== undefined) product.rating = rating;
      if (description !== undefined) product.description = description;
      if (status !== undefined) product.status = status;
    } 
    // Handle Image Slot Updates
    else if (slot === "primary") {
      product.images.primary = url || "";
      product.image = url || ""; // sync legacy field
    } else if (slot === "banner") {
      product.images.banner = url || "";
    } else if (slot === "showcase") {
      product.images.showcase = url || "";
    } else if (slot === "diagram") {
      product.images.diagram = url || "";
    } else if (slot === "gallery_add") {
      if (!product.images.gallery) product.images.gallery = [];
      if (url && !product.images.gallery.includes(url)) {
        product.images.gallery.push(url);
      }
    } else if (slot === "gallery_remove") {
      if (product.images.gallery && typeof index === "number") {
        product.images.gallery.splice(index, 1);
      } else if (url && product.images.gallery) {
        product.images.gallery = product.images.gallery.filter((g) => g !== url);
      }
    }

    siteContent.products[prodIndex] = product;
    await saveSiteContentAsync(siteContent);

    return NextResponse.json({
      success: true,
      message: `Product ${product.name} updated successfully`,
      product,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message }, { status: 500 });
  }
}
