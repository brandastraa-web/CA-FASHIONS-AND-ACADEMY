import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// =========================
// GET ALL COSTUMES
// =========================
export async function GET() {
  try {
    const costumes = await prisma.costume.findMany({
      orderBy: {
        id: "desc",
      },
    });

    return NextResponse.json(costumes);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch costumes.",
      },
      {
        status: 500,
      }
    );
  }
}

// =========================
// CREATE COSTUME
// =========================
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const costume = await prisma.costume.create({
      data: {
        name: body.name,
        category: body.category,
        price: Number(body.price),
        image: body.image || "",
        description: body.description,
        available:
          body.available === undefined
            ? true
            : body.available,
      },
    });

    return NextResponse.json({
      success: true,
      costume,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create costume.",
      },
      {
        status: 500,
      }
    );
  }
}