const API_BASE_URL = 'https://api.cardataplus.com/v1'
const API_KEY = 'CDbA-PBzR-fLfzuWg30biD7Yn6gy1vtk-dEXelP3e1HIqtv3VNedW42_Dt_tX9XxkKEGn'

interface Brand {
  id: number
  name: string
  country: string
}

interface Model {
  id: number
  name: string
  brand: string
  year: number
}

interface Year {
  id: number
  year: number
}

interface BodyType {
  id: number
  name: string
  brand: string
  model: string
  year: number
}

interface FuelType {
  id: number
  name: string
  brand: string
  model: string
  bodyType: string
  year: number
}

interface Transmission {
  id: number
  name: string
  brand: string
  model: string
  bodyType: string
  fuelType: string
  year: number
}

interface CarType {
  id: number
  name: string
  brand: string
  model: string
  bodyType: string
  fuelType: string
  transmission: string
  year: number
}

interface Version {
  id: number
  name: string
  brand: string
  model: string
  bodyType: string
  fuelType: string
  transmission: string
  type: string
  year: number
}

interface Equipment {
  id: number
  name: string
  brand: string
  model: string
  bodyType: string
  fuelType: string
  transmission: string
  type: string
  year: number
}

interface CarData {
  brand: string
  model: string
  year: number
  bodyType: string
  fuelType: string
  transmission: string
  type: string
  version: string
  equipment: string
}

class CarDataPlusService {
  private headers = {
    'x-api-key': API_KEY,
    'Content-Type': 'application/json'
  }

  // Yılları getir
  async getYears(vehicleType?: string): Promise<number[]> {
    try {
      const queryParams = new URLSearchParams()
      if (vehicleType) {
        queryParams.append('vehicleType', vehicleType)
      }

      const response = await fetch(`${API_BASE_URL}/years?${queryParams}`, {
        headers: this.headers
      })
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`)
      }
      
      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Error fetching years:', error)
      throw error
    }
  }

  // Belirli yıl ve araç tipine göre markaları getir
  async getBrands(year: number, vehicleType?: string): Promise<string[]> {
    try {
      const queryParams = new URLSearchParams()
      queryParams.append('year', year.toString())
      if (vehicleType) {
        queryParams.append('vehicleType', vehicleType)
      }

      const response = await fetch(`${API_BASE_URL}/brands?${queryParams}`, {
        headers: this.headers
      })
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`)
      }
      
      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Error fetching brands:', error)
      throw error
    }
  }

  // Belirli yıl, marka ve araç tipine göre modelleri getir
  async getModels(year: number, brand: string, vehicleType?: string): Promise<string[]> {
    try {
      const queryParams = new URLSearchParams()
      queryParams.append('year', year.toString())
      queryParams.append('brand', brand)
      if (vehicleType) {
        queryParams.append('vehicleType', vehicleType)
      }

      const response = await fetch(`${API_BASE_URL}/models?${queryParams}`, {
        headers: this.headers
      })
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`)
      }
      
      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Error fetching models:', error)
      throw error
    }
  }

  // Belirli yıl, marka ve modele göre kasa tiplerini getir
  async getBodyTypes(year: number, brand: string, model: string): Promise<string[]> {
    try {
      const queryParams = new URLSearchParams()
      queryParams.append('year', year.toString())
      queryParams.append('brand', brand)
      queryParams.append('model', model)

      const response = await fetch(`${API_BASE_URL}/body-types?${queryParams}`, {
        headers: this.headers
      })
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`)
      }
      
      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Error fetching body types:', error)
      throw error
    }
  }

  // Belirli yıl, marka, model ve kasa tipine göre yakıt tiplerini getir
  async getFuelTypes(year: number, brand: string, model: string, bodyType: string): Promise<string[]> {
    try {
      const queryParams = new URLSearchParams()
      queryParams.append('year', year.toString())
      queryParams.append('brand', brand)
      queryParams.append('model', model)
      queryParams.append('bodyType', bodyType)

      const response = await fetch(`${API_BASE_URL}/fuel-types?${queryParams}`, {
        headers: this.headers
      })
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`)
      }
      
      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Error fetching fuel types:', error)
      throw error
    }
  }

  // Belirli yıl, marka, model, kasa tipi ve yakıt tipine göre vites tiplerini getir
  async getTransmissions(year: number, brand: string, model: string, bodyType: string, fuelType: string): Promise<string[]> {
    try {
      const queryParams = new URLSearchParams()
      queryParams.append('year', year.toString())
      queryParams.append('brand', brand)
      queryParams.append('model', model)
      queryParams.append('bodyType', bodyType)
      queryParams.append('fuelType', fuelType)

      const response = await fetch(`${API_BASE_URL}/transmissions?${queryParams}`, {
        headers: this.headers
      })
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`)
      }
      
      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Error fetching transmissions:', error)
      throw error
    }
  }

  // Belirli yıl, marka, model, kasa tipi, yakıt tipi ve vitese göre araç tiplerini getir
  async getTypes(year: number, brand: string, model: string, bodyType: string, fuelType: string, transmission: string): Promise<string[]> {
    try {
      const queryParams = new URLSearchParams()
      queryParams.append('year', year.toString())
      queryParams.append('brand', brand)
      queryParams.append('model', model)
      queryParams.append('bodyType', bodyType)
      queryParams.append('fuelType', fuelType)
      queryParams.append('transmission', transmission)

      const response = await fetch(`${API_BASE_URL}/types?${queryParams}`, {
        headers: this.headers
      })
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`)
      }
      
      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Error fetching types:', error)
      throw error
    }
  }

  // Belirli yıl, marka, model, kasa tipi, yakıt tipi, vites, araç tipi ve donanıma göre versiyonları getir
  async getVersions(year: number, brand: string, model: string, bodyType: string, fuelType: string, transmission: string, type: string, equipment: string): Promise<string[]> {
    try {
      const queryParams = new URLSearchParams()
      queryParams.append('year', year.toString())
      queryParams.append('brand', brand)
      queryParams.append('model', model)
      queryParams.append('bodyType', bodyType)
      queryParams.append('fuelType', fuelType)
      queryParams.append('transmission', transmission)
      queryParams.append('type', type)
      queryParams.append('equipment', equipment)

      const response = await fetch(`${API_BASE_URL}/versions?${queryParams}`, {
        headers: this.headers
      })
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`)
      }
      
      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Error fetching versions:', error)
      throw error
    }
  }

  // Belirli yıl, marka, model, kasa tipi, yakıt tipi, vites ve araç tipine göre donanımları getir
  async getEquipments(year: number, brand: string, model: string, bodyType: string, fuelType: string, transmission: string, type: string): Promise<string[]> {
    try {
      const queryParams = new URLSearchParams()
      queryParams.append('year', year.toString())
      queryParams.append('brand', brand)
      queryParams.append('model', model)
      queryParams.append('bodyType', bodyType)
      queryParams.append('fuelType', fuelType)
      queryParams.append('transmission', transmission)
      queryParams.append('type', type)

      const response = await fetch(`${API_BASE_URL}/equipments?${queryParams}`, {
        headers: this.headers
      })
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`)
      }
      
      const data = await response.json()
      return data.data || []
    } catch (error) {
      console.error('Error fetching equipments:', error)
      throw error
    }
  }

  // Araç fiyatlandırması yap
  async calculatePrice(params: {
    year: number
    brand: string
    model: string
    bodyType: string
    fuelType: string
    transmission: string
    type?: string
    version?: string
    equipment?: string
    km?: number
    vehicleType?: string
  }): Promise<any> {
    try {
      console.log('CarDataPlus API\'ye gönderilen parametreler:', params)
      console.log('API URL:', `${API_BASE_URL}/calculate`)
      console.log('Headers:', this.headers)
      
      const response = await fetch(`${API_BASE_URL}/calculate`, {
        method: 'POST',
        headers: this.headers,
        body: JSON.stringify(params)
      })
      
      console.log('API Response status:', response.status)
      console.log('API Response headers:', Object.fromEntries(response.headers.entries()))
      
      if (!response.ok) {
        const errorText = await response.text()
        console.error('API Error response body:', errorText)
        throw new Error(`API Error: ${response.status} - ${errorText}`)
      }
      
      const data = await response.json()
      console.log('API Response data:', data)
      return data.data || data
    } catch (error) {
      console.error('Error calculating price:', error)
      throw error
    }
  }
}

export default new CarDataPlusService()
export type { 
  Brand, Model, Year, BodyType, FuelType, Transmission, 
  CarType, Version, Equipment, CarData 
}
