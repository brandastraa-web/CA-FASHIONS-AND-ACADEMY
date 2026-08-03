import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

// =========================
// LOCAL STORAGE FALLBACK
// =========================
async function saveToLocal(file: File): Promise<string> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const ext = path.extname(file.name || "").toLowerCase() || ".jpg";
  const safeExt = [".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(ext)
    ? ext
    : ".jpg";

  const filename = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}${safeExt}`;
  const dir = path.join(process.cwd(), "public", "costumes");
  const filepath = path.join(dir, filename);

  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(filepath, buffer);

  return `/costumes/${filename}`;
}

// =========================
// POST UPLOAD IMAGE
// =========================
export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        {
          success: false,
          message: "No file uploaded.",
        },
        {
          status: 400,
        }
      );
    }

    // Limit to images
    if (file.type && !file.type.startsWith("image/")) {
      return NextResponse.json(
        {
          success: false,
          message: "Please upload an image file.",
        },
        {
          status: 400,
        }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // ---- Primary: Cloudinary ----
    try {
      const result = await new Promise<{ secure_url: string }>(
        (resolve, reject) => {
          const uploadStream = cloudinary.uploader.upload_stream(
            {
              folder: "brand-astra-costumes",
            },
            (error, uploadResult) => {
              if (error) {
                reject(error);
              } else if (uploadResult) {
                resolve(uploadResult);
              } else {
                reject(new Error("Cloudinary returned no result."));
              }
            }
          );

          uploadStream.end(buffer);
        }
      );

      return NextResponse.json({
        success: true,
        imageUrl: result.secure_url,
      });
    } catch (cloudinaryError) {
      console.warn(
        "Cloudinary upload failed, falling back to local storage:",
        cloudinaryError
      );
    }

    // ---- Fallback: Local storage ----
    const localUrl = await saveToLocal(file);

    return NextResponse.json({
      success: true,
      imageUrl: localUrl,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Upload failed.",
      },
      {
        status: 500,
      }
    );
  }
}

