import { NextResponse } from "next/server";
import { isAuthenticatedAdmin } from "@/lib/admin-auth";
import { put, list, del } from "@vercel/blob";
import fs from "fs";
import path from "path";

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
const IMAGES_DIR = path.join(process.cwd(), "public", "images");

function ensureUploadsDir() {
  try {
    if (!fs.existsSync(UPLOADS_DIR)) {
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    }
    return true;
  } catch {
    return false;
  }
}

export async function GET() {
  const isAuth = await isAuthenticatedAdmin();
  if (!isAuth) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const uploadItems: Array<{ name: string; url: string; size: number; createdAt: string | Date; source: string }> = [];

    // 1. Fetch from Vercel Blob if configured
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      try {
        const { blobs } = await list();
        for (const blob of blobs) {
          uploadItems.push({
            name: blob.pathname.replace(/^uploads\//, ""),
            url: blob.url,
            size: blob.size,
            createdAt: blob.uploadedAt,
            source: "blob",
          });
        }
      } catch (blobErr) {
        console.error("Vercel Blob list error:", blobErr);
      }
    }

    // 2. Fetch local uploads (if directory exists on disk)
    try {
      if (fs.existsSync(UPLOADS_DIR)) {
        const uploadedFiles = fs.readdirSync(UPLOADS_DIR).filter((f) => !f.startsWith("."));
        for (const name of uploadedFiles) {
          const stats = fs.statSync(path.join(UPLOADS_DIR, name));
          // Avoid duplicate entries if name is already added
          if (!uploadItems.some((item) => item.name === name)) {
            uploadItems.push({
              name,
              url: `/uploads/${name}`,
              size: stats.size,
              createdAt: stats.birthtime,
              source: "uploads",
            });
          }
        }
      }
    } catch {
      // Ignore filesystem access failure on serverless
    }

    // Sort newest first
    uploadItems.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    // 3. System Images from /images
    let systemItems: Array<{ name: string; url: string; size: number; source: string }> = [];
    try {
      if (fs.existsSync(IMAGES_DIR)) {
        const imgFiles = fs.readdirSync(IMAGES_DIR).filter((f) => !f.startsWith(".") && !fs.statSync(path.join(IMAGES_DIR, f)).isDirectory());
        systemItems = imgFiles.map((name) => {
          const stats = fs.statSync(path.join(IMAGES_DIR, name));
          return {
            name,
            url: `/images/${name}`,
            size: stats.size,
            source: "images",
          };
        });
      }
    } catch {
      // Ignore
    }

    return NextResponse.json({ 
      success: true, 
      files: uploadItems,
      systemImages: systemItems,
      blobConfigured: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const isAuth = await isAuthenticatedAdmin();
  if (!isAuth) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, message: "No file provided" },
        { status: 400 }
      );
    }

    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml", "image/avif"];
    if (!validTypes.includes(file.type)) {
      return NextResponse.json(
        { success: false, message: "Only image files (JPEG, PNG, WebP, GIF, SVG, AVIF) are allowed." },
        { status: 400 }
      );
    }

    // Limit size: 25MB
    if (file.size > 25 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, message: "File size exceeds 25MB limit" },
        { status: 400 }
      );
    }

    const originalName = file.name || "upload.png";
    const ext = path.extname(originalName).toLowerCase();
    const allowedExts = [".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg", ".avif"];
    if (!allowedExts.includes(ext)) {
      return NextResponse.json(
        { success: false, message: "Invalid file extension. Only images allowed." },
        { status: 400 }
      );
    }

    const sanitizedBase = path
      .basename(originalName, ext)
      .replace(/[^a-zA-Z0-9_-]/g, "_")
      .slice(0, 40);

    const filename = `${sanitizedBase || "asset"}_${Date.now()}${ext}`;

    // Cloud upload path: Vercel Blob
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const blob = await put(`uploads/${filename}`, file, {
        access: "public",
        addRandomSuffix: false,
      });

      return NextResponse.json({
        success: true,
        message: "Image uploaded to Vercel Blob successfully",
        file: {
          name: filename,
          url: blob.url,
          size: file.size,
          source: "blob",
        },
      });
    }

    // Local filesystem upload fallback (Local development)
    const dirReady = ensureUploadsDir();
    if (!dirReady && process.env.VERCEL) {
      return NextResponse.json(
        { 
          success: false, 
          message: "Vercel storage not configured. Please enable Vercel Blob in your Vercel Dashboard (Storage -> Create Blob) so your client can upload images directly." 
        },
        { status: 500 }
      );
    }

    const filePath = path.join(UPLOADS_DIR, filename);
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    fs.writeFileSync(filePath, buffer);
    const publicUrl = `/uploads/${filename}`;

    return NextResponse.json({
      success: true,
      message: "Image uploaded successfully",
      file: {
        name: filename,
        url: publicUrl,
        size: file.size,
        source: "uploads",
      },
    });
  } catch (error: any) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { success: false, message: error?.message || "Upload failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const isAuth = await isAuthenticatedAdmin();
  if (!isAuth) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const { filename } = await request.json();
    if (!filename || typeof filename !== "string") {
      return NextResponse.json({ success: false, message: "Filename or URL required" }, { status: 400 });
    }

    // 1. If it's a Vercel Blob URL or Blob is configured
    if (filename.startsWith("http://") || filename.startsWith("https://")) {
      if (process.env.BLOB_READ_WRITE_TOKEN) {
        await del(filename);
        return NextResponse.json({ success: true, message: "File removed from cloud storage" });
      }
    }

    if (process.env.BLOB_READ_WRITE_TOKEN) {
      try {
        const { blobs } = await list();
        const target = blobs.find((b) => b.url === filename || b.pathname === filename || b.pathname === `uploads/${filename}`);
        if (target) {
          await del(target.url);
          return NextResponse.json({ success: true, message: "File removed from cloud storage" });
        }
      } catch (err) {
        console.error("Vercel Blob delete error:", err);
      }
    }

    // 2. Local fallback
    const safeBase = path.basename(filename);
    if (safeBase.startsWith(".") || safeBase.includes("/") || safeBase.includes("\\")) {
      return NextResponse.json({ success: false, message: "Invalid filename" }, { status: 400 });
    }

    const targetPath = path.resolve(UPLOADS_DIR, safeBase);
    if (!targetPath.startsWith(path.resolve(UPLOADS_DIR))) {
      return NextResponse.json({ success: false, message: "Access denied" }, { status: 403 });
    }

    if (fs.existsSync(targetPath)) {
      fs.unlinkSync(targetPath);
      return NextResponse.json({ success: true, message: `File ${safeBase} deleted successfully` });
    }

    return NextResponse.json({ success: false, message: "File not found" }, { status: 404 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error?.message || "Delete failed" }, { status: 500 });
  }
}
