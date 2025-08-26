import { NextRequest, NextResponse } from 'next/server'
import carDataPlusService from '@/lib/carDataPlus'

// Belirli yıl, marka, model, kasa tipi ve yakıt tipine göre vites tiplerini getir
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const year = searchParams.get('year')
    const brand = searchParams.get('brand')
    const model = searchParams.get('model')
    const bodyType = searchParams.get('bodyType')
    const fuelType = searchParams.get('fuelType')
    
    if (!year || !brand || !model || !bodyType || !fuelType) {
      return NextResponse.json(
        { success: false, error: 'year, brand, model, bodyType and fuelType parameters are required' },
        { status: 400 }
      )
    }
    
    console.log(`Transmissions API çağrıldı, yıl: ${year}, marka: ${brand}, model: ${model}, kasa tipi: ${bodyType}, yakıt tipi: ${fuelType}`)
    
    const transmissions = await carDataPlusService.getTransmissions(parseInt(year), brand, model, bodyType, fuelType)
    
    console.log('Vites tipleri başarıyla getirildi, vites tipi sayısı:', transmissions.length)
    
    return NextResponse.json({
      success: true,
      data: transmissions,
      count: transmissions.length
    })
  } catch (error: any) {
    console.error('Error fetching transmissions:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

