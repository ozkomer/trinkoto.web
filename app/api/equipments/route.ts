import { NextRequest, NextResponse } from 'next/server'
import carDataPlusService from '@/lib/carDataPlus'

// Belirli yıl, marka, model, kasa tipi, yakıt tipi, vites ve araç tipine göre donanımları getir
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const year = searchParams.get('year')
    const brand = searchParams.get('brand')
    const model = searchParams.get('model')
    const bodyType = searchParams.get('bodyType')
    const fuelType = searchParams.get('fuelType')
    const transmission = searchParams.get('transmission')
    const type = searchParams.get('type')
    
    if (!year || !brand || !model || !bodyType || !fuelType || !transmission || !type) {
      return NextResponse.json(
        { success: false, error: 'year, brand, model, bodyType, fuelType, transmission and type parameters are required' },
        { status: 400 }
      )
    }
    
    console.log(`Equipments API çağrıldı, yıl: ${year}, marka: ${brand}, model: ${model}, kasa tipi: ${bodyType}, yakıt tipi: ${fuelType}, vites: ${transmission}, tip: ${type}`)
    
    const equipments = await carDataPlusService.getEquipments(parseInt(year), brand, model, bodyType, fuelType, transmission, type)
    
    console.log('Donanımlar başarıyla getirildi, donanım sayısı:', equipments.length)
    
    return NextResponse.json({
      success: true,
      data: equipments,
      count: equipments.length
    })
  } catch (error: any) {
    console.error('Error fetching equipments:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

