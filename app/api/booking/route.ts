import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const costumeId = Number(body.costumeId);

    if (!Number.isInteger(costumeId) || costumeId <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid costume.",
        },
        { status: 400 }
      );
    }

    const costume = await prisma.costume.findUnique({
      where: { id: costumeId },
    });

    if (!costume) {
      return NextResponse.json(
        {
          success: false,
          message: "Costume not found.",
        },
        { status: 404 }
      );
    }

    const booking = await prisma.booking.create({
      data: {
        costumeId,
        name: body.name,
        mobile: body.mobile,
        email: body.email,
        rentalDate: new Date(body.rentalDate),
        returnDate: new Date(body.returnDate),
        message: body.message || "",
        paymentId: body.paymentId || null,
        orderId: body.orderId || null,
        status: "Pending",
      },
      include: {
        costume: true,
      },
    });

    return NextResponse.json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Booking failed.",
      },
      { status: 500 }
    );
  }
}
