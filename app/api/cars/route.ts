import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/database'

// Tüm araçları getir
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const carType = searchParams.get('carType')
    const fuelType = searchParams.get('fuelType')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const location = searchParams.get('location')

    const skip = (page - 1) * limit

    // Filtreleme koşulları
    const where: any = {}
    
    if (carType) where.carType = carType
    if (fuelType) where.fuelType = fuelType
    if (location) where.location = { contains: location, mode: 'insensitive' }
    if (minPrice || maxPrice) {
      where.price = {}
      if (minPrice) where.price.gte = parseFloat(minPrice)
      if (maxPrice) where.price.lte = parseFloat(maxPrice)
    }

    const [cars, total] = await Promise.all([
      prisma.cars.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      prisma.cars.count({ where })
    ])

    return NextResponse.json({
      success: true,
      data: cars,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching cars:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Yeni araç ekle
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const car = await prisma.cars.create({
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
        updatedAt: new Date()
      }
    })

    return NextResponse.json({
      success: true,
      data: car
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating car:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
