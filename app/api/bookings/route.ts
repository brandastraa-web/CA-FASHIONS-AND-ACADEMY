import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// =======================
// GET ALL BOOKINGS
// =======================
export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      include: {
        costume: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(bookings);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch bookings",
      },
      {
        status: 500,
      }
    );
  }
}

// =======================
// CREATE BOOKING
// =======================
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const costume = await prisma.costume.findUnique({
      where: {
        id: Number(body.costumeId),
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

    const booking = await prisma.booking.create({
      data: {
        costumeId: Number(body.costumeId),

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
        message: "Booking failed",
      },
      {
        status: 500,
      }
    );
  }
}