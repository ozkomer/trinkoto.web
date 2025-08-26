import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  try {
    const priceCalculations = await prisma.price_calculations.findMany({
      orderBy: {
        created_at: 'desc'
      }
    })

    return NextResponse.json({
      success: true,
      data: priceCalculations,
      count: priceCalculations.length
    })

  } catch (error) {
    console.error('Fiyat hesaplamaları getirilemedi:', error)
    return NextResponse.json(
      { success: false, error: 'Fiyat hesaplamaları getirilemedi' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Gerekli alanları kontrol et
    const {
      firstName,
      lastName,
      phone,
      email,
      year,
      brand,
      model,
      bodyType,
      fuelType,
      transmission,
      type,
      equipment,
      version,
      km,
      vehicleType,
      avgPrice,
      suggestedPrice,
      instantSalePrice,
      avgKm,
      suggestedPriceMin,
      suggestedPriceMax,
      apiResponse
    } = body

    if (!firstName || !lastName || !phone || !year || !brand || !model || !bodyType || !fuelType || !transmission || !type || !vehicleType) {
      return NextResponse.json(
        { success: false, error: 'firstName, lastName, phone, year, brand, model, bodyType, fuelType, transmission, type ve vehicleType alanları zorunludur' },
        { status: 400 }
      )
    }

    // Veritabanına kaydet
    const priceCalculation = await prisma.price_calculations.create({
      data: {
        first_name: firstName,
        last_name: lastName,
        phone,
        email: email || null,
        year: parseInt(year),
        brand,
        model,
        body_type: bodyType,
        fuel_type: fuelType,
        transmission,
        type,
        equipment: equipment || null,
        version: version || null,
        km: km ? parseInt(km) : null,
        vehicle_type: vehicleType,
        avg_price: avgPrice ? parseFloat(avgPrice) : null,
        suggested_price: suggestedPrice ? parseFloat(suggestedPrice) : null,
        instant_sale_price: instantSalePrice ? parseFloat(instantSalePrice) : null,
        avg_km: avgKm ? parseInt(avgKm) : null,
        suggested_price_min: suggestedPriceMin ? parseFloat(suggestedPriceMin) : null,
        suggested_price_max: suggestedPriceMax ? parseFloat(suggestedPriceMax) : null,
        api_response: apiResponse || null,
        updated_at: new Date()
      }
    })

    console.log('Fiyat hesaplama kaydedildi:', priceCalculation.id)

    return NextResponse.json({
      success: true,
      data: priceCalculation,
      message: 'Fiyat hesaplama başarıyla kaydedildi'
    })

  } catch (error) {
    console.error('Fiyat hesaplama kaydetme hatası:', error)
    return NextResponse.json(
      { success: false, error: 'Fiyat hesaplama kaydedilemedi' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
