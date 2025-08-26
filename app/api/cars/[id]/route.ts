import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/database'

// Tekil araç getir
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    
    const car = await prisma.cars.findUnique({
      where: { id },
      include: {
        reviews: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true
              }
            }
          }
        }
      }
    })

    if (!car) {
      return NextResponse.json(
        { success: false, error: 'Car not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      data: car
    })
  } catch (error) {
    console.error('Error fetching car:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Araç güncelle
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    const body = await request.json()
    
    const car = await prisma.cars.update({
      where: { id },
      data: {
        name: body.name,
        price: parseFloat(body.price),
        duration: body.duration,
        carType: body.carType,
        amenities: body.amenities,
        rating: body.rating,
        fuelType: body.fuelType,
        location: body.location,
        image: body.image,
        description: body.description,
        year: body.year ? parseInt(body.year) : null,
        mileage: body.mileage ? parseInt(body.mileage) : null,
        transmission: body.transmission,
        seats: body.seats ? parseInt(body.seats) : null,
        doors: body.doors ? parseInt(body.doors) : null,
        isAvailable: body.isAvailable
      }
    })

    return NextResponse.json({
      success: true,
      data: car
    })
  } catch (error) {
    console.error('Error updating car:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Araç sil
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    
    await prisma.cars.delete({
      where: { id }
    })

    return NextResponse.json({
      success: true,
      message: 'Car deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting car:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
