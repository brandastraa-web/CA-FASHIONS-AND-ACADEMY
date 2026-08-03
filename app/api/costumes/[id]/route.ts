import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

// =====================
// GET ONE COSTUME
// =====================
export async function GET(
  req: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    const costume = await prisma.costume.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!costume) {
      return NextResponse.json(
        {
          success: false,
          message: "Costume not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(costume);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      { status: 500 }
    );
  }
}

// =====================
// UPDATE COSTUME
// =====================
export async function PUT(
  req: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    const body = await req.json();

    const costume = await prisma.costume.update({
      where: {
        id: Number(id),
      },
      data: {
        name: body.name,
        category: body.category,
        price: Number(body.price),
        image: body.image,
        description: body.description,
        available: body.available,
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
        message: "Update failed",
      },
      { status: 500 }
    );
  }
}

// =====================
// DELETE COSTUME
// =====================
export async function DELETE(
  req: NextRequest,
  { params }: Params
) {
  try {
    const { id } = await params;

    await prisma.costume.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Costume deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Delete failed",
      },
      { status: 500 }
    );
  }
}