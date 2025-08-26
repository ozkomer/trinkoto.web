import { NextRequest, NextResponse } from 'next/server'
import carDataPlusService from '@/lib/carDataPlus'

// Belirli yıl, marka ve araç tipine göre modelleri getir
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const year = searchParams.get('year')
    const brand = searchParams.get('brand')
    const vehicleType = searchParams.get('vehicleType')
    
    if (!year || !brand) {
      return NextResponse.json(
        { success: false, error: 'year and brand parameters are required' },
        { status: 400 }
      )
    }
    
    console.log(`Models API çağrıldı, yıl: ${year}, marka: ${brand}, vehicleType: ${vehicleType}`)
    
    const models = await carDataPlusService.getModels(parseInt(year), brand, vehicleType || undefined)
    
    console.log('Modeller başarıyla getirildi, model sayısı:', models.length)
    
    return NextResponse.json({
      success: true,
      data: models,
      count: models.length
    })
  } catch (error: any) {
    console.error('Error fetching models:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

