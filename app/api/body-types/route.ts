import { NextRequest, NextResponse } from 'next/server'
import carDataPlusService from '@/lib/carDataPlus'

// Belirli yıl, marka ve modele göre kasa tiplerini getir
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const year = searchParams.get('year')
    const brand = searchParams.get('brand')
    const model = searchParams.get('model')
    
    if (!year || !brand || !model) {
      return NextResponse.json(
        { success: false, error: 'year, brand and model parameters are required' },
        { status: 400 }
      )
    }
    
    console.log(`Body Types API çağrıldı, yıl: ${year}, marka: ${brand}, model: ${model}`)
    
    const bodyTypes = await carDataPlusService.getBodyTypes(parseInt(year), brand, model)
    
    console.log('Kasa tipleri başarıyla getirildi, kasa tipi sayısı:', bodyTypes.length)
    
    return NextResponse.json({
      success: true,
      data: bodyTypes,
      count: bodyTypes.length
    })
  } catch (error: any) {
    console.error('Error fetching body types:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

