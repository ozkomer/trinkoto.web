import { NextRequest, NextResponse } from 'next/server'
import carDataPlusService from '@/lib/carDataPlus'

// Belirli yıl, marka, model, kasa tipi, yakıt tipi ve vitese göre araç tiplerini getir
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const year = searchParams.get('year')
    const brand = searchParams.get('brand')
    const model = searchParams.get('model')
    const bodyType = searchParams.get('bodyType')
    const fuelType = searchParams.get('fuelType')
    const transmission = searchParams.get('transmission')
    
    if (!year || !brand || !model || !bodyType || !fuelType || !transmission) {
      return NextResponse.json(
        { success: false, error: 'year, brand, model, bodyType, fuelType and transmission parameters are required' },
        { status: 400 }
      )
    }
    
    console.log(`Types API çağrıldı, yıl: ${year}, marka: ${brand}, model: ${model}, kasa tipi: ${bodyType}, yakıt tipi: ${fuelType}, vites: ${transmission}`)
    
    const types = await carDataPlusService.getTypes(parseInt(year), brand, model, bodyType, fuelType, transmission)
    
    console.log('Araç tipleri başarıyla getirildi, araç tipi sayısı:', types.length)
    
    return NextResponse.json({
      success: true,
      data: types,
      count: types.length
    })
  } catch (error: any) {
    console.error('Error fetching types:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

