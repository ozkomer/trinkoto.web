import { NextRequest, NextResponse } from 'next/server'
import carDataPlusService from '@/lib/carDataPlus'

// Yılları getir
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const vehicleType = searchParams.get('vehicleType')
    
    console.log('Years API çağrıldı, vehicleType:', vehicleType)
    
    const years = await carDataPlusService.getYears(vehicleType || undefined)
    
    console.log('Yıllar başarıyla getirildi, yıl sayısı:', years.length)
    
    return NextResponse.json({
      success: true,
      data: years,
      count: years.length
    })
  } catch (error: any) {
    console.error('Error fetching years:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

