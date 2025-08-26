import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/database'

// Tüm rezervasyonları getir
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const userId = searchParams.get('userId')
    const status = searchParams.get('status')

    const skip = (page - 1) * limit

    const where: any = {}
    if (userId) where.userId = parseInt(userId)
    if (status) where.status = status

    const [bookings, total] = await Promise.all([
      prisma.bookings.findMany({
        where,
        skip,
        take: limit,
        include: {
          user: {
            select: {
              firstName: true,
              lastName: true,
              email: true
            }
          },
          car: {
            select: {
              name: true,
              image: true,
              price: true
            }
          }
        },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.bookings.count({ where })
    ])

    return NextResponse.json({
      success: true,
      data: bookings,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching bookings:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Yeni rezervasyon oluştur
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Araç müsaitlik kontrolü
    const existingBooking = await prisma.bookings.findFirst({
      where: {
        carId: body.carId,
        status: {
          in: ['PENDING', 'CONFIRMED']
        },
        OR: [
          {
            startDate: { lte: new Date(body.endDate) },
            endDate: { gte: new Date(body.startDate) }
          }
        ]
      }
    })

    if (existingBooking) {
      return NextResponse.json(
        { success: false, error: 'Car is not available for selected dates' },
        { status: 400 }
      )
    }

    const booking = await prisma.bookings.create({
      data: {
        userId: body.userId,
        carId: body.carId,
        startDate: new Date(body.startDate),
        endDate: new Date(body.endDate),
        totalPrice: parseFloat(body.totalPrice)
      },
              include: {
          user: {
            select: {
              firstName: true,
              lastName: true,
              email: true
            }
          },
          car: {
            select: {
              name: true,
              image: true,
              price: true
            }
          }
        }
    })

    return NextResponse.json({
      success: true,
      data: booking
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating booking:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
