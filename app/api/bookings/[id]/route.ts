import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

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
        {
          status: 404,
        }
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
      {
        status: 500,
      }
    );
  }
}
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
        image: body.image || "",
        description: body.description,
        available: body.available,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Costume updated successfully.",
      costume,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update costume.",
      },
      {
        status: 500,
      }
    );
  }
}export async function DELETE(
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
          message: "Costume not found.",
        },
        {
          status: 404,
        }
      );
    }

    await prisma.costume.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Costume deleted successfully.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete costume.",
      },
      {
        status: 500,
      }
    );
  }
}