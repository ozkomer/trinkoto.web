import { NextRequest, NextResponse } from 'next/server'
import carDataPlusService from '@/lib/carDataPlus'

// Araç fiyatlandırması yap
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    console.log('Search API çağrıldı, parametreler:', body)
    
    // Gerekli alanları kontrol et
    const { year, brand, model, bodyType, fuelType, transmission } = body
    
    if (!year || !brand || !model || !bodyType || !fuelType || !transmission) {
      return NextResponse.json(
        { success: false, error: 'year, brand, model, bodyType, fuelType and transmission are required' },
        { status: 400 }
      )
    }
    
    const result = await carDataPlusService.calculatePrice(body)
    
    console.log('Araç fiyatlandırması başarılı')
    
    return NextResponse.json({
      success: true,
      data: result
    })
  } catch (error: any) {
    console.error('Error calculating price:', error)
    console.error('Error stack:', error.stack)
    console.error('Error name:', error.name)
    console.error('Error message:', error.message)
    
    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Internal server error',
        details: {
          name: error.name,
          stack: error.stack
        }
      },
      { status: 500 }
    )
  }
}

// GET metodu için basit bir test endpoint'i
export async function GET(request: NextRequest) {
  return NextResponse.json({
    success: true,
    message: 'Use POST method to calculate car price',
    requiredFields: ['year', 'brand', 'model', 'bodyType', 'fuelType', 'transmission'],
    optionalFields: ['type', 'version', 'equipment', 'km', 'vehicleType']
  })
}
