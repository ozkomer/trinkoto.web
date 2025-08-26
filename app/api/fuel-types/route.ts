import { NextRequest, NextResponse } from 'next/server'
import carDataPlusService from '@/lib/carDataPlus'

// Belirli yıl, marka, model ve kasa tipine göre yakıt tiplerini getir
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const year = searchParams.get('year')
    const brand = searchParams.get('brand')
    const model = searchParams.get('model')
    const bodyType = searchParams.get('bodyType')
    
    if (!year || !brand || !model || !bodyType) {
      return NextResponse.json(
        { success: false, error: 'year, brand, model and bodyType parameters are required' },
        { status: 400 }
      )
    }
    
    console.log(`Fuel Types API çağrıldı, yıl: ${year}, marka: ${brand}, model: ${model}, kasa tipi: ${bodyType}`)
    
    const fuelTypes = await carDataPlusService.getFuelTypes(parseInt(year), brand, model, bodyType)
    
    console.log('Yakıt tipleri başarıyla getirildi, yakıt tipi sayısı:', fuelTypes.length)
    
    return NextResponse.json({
      success: true,
      data: fuelTypes,
      count: fuelTypes.length
    })
  } catch (error: any) {
    console.error('Error fetching fuel types:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

