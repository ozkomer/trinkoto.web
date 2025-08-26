import { NextRequest, NextResponse } from 'next/server'
import carDataPlusService from '@/lib/carDataPlus'

// Belirli yıl, marka, model, kasa tipi, yakıt tipi, vites ve araç tipine göre versiyonları getir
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
    const equipment = searchParams.get('equipment')
    
    if (!year || !brand || !model || !bodyType || !fuelType || !transmission || !type || !equipment) {
      return NextResponse.json(
        { success: false, error: 'year, brand, model, bodyType, fuelType, transmission, type and equipment parameters are required' },
        { status: 400 }
      )
    }
    
    console.log(`Versions API çağrıldı, yıl: ${year}, marka: ${brand}, model: ${model}, kasa tipi: ${bodyType}, yakıt tipi: ${fuelType}, vites: ${transmission}, tip: ${type}, donanım: ${equipment}`)
    
    const versions = await carDataPlusService.getVersions(parseInt(year), brand, model, bodyType, fuelType, transmission, type, equipment)
    
    console.log('Versiyonlar başarıyla getirildi, versiyon sayısı:', versions.length)
    
    return NextResponse.json({
      success: true,
      data: versions,
      count: versions.length
    })
  } catch (error: any) {
    console.error('Error fetching versions:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

