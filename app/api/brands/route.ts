import { NextRequest, NextResponse } from 'next/server'
import carDataPlusService from '@/lib/carDataPlus'

// Belirli yıl ve araç tipine göre markaları getir
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const year = searchParams.get('year')
    const vehicleType = searchParams.get('vehicleType')
    
    if (!year) {
      return NextResponse.json(
        { success: false, error: 'year parameter is required' },
        { status: 400 }
      )
    }
    
    console.log(`Brands API çağrıldı, yıl: ${year}, vehicleType: ${vehicleType}`)
    
    const brands = await carDataPlusService.getBrands(parseInt(year), vehicleType || undefined)
    
    console.log('Markalar başarıyla getirildi, marka sayısı:', brands.length)
    
    return NextResponse.json({
      success: true,
      data: brands,
      count: brands.length
    })
  } catch (error: any) {
    console.error('Error fetching brands:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

