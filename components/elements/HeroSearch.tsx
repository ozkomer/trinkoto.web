'use client'
import Link from 'next/link'
import React, { useState, useEffect } from 'react'
import Dropdown from 'react-bootstrap/Dropdown'


interface Year {
  id: number
  year: number
}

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

export default function HeroSearch() {
  const [years, setYears] = useState<number[]>([])
  const [brands, setBrands] = useState<string[]>([])
  const [models, setModels] = useState<string[]>([])
  
  const [selectedYear, setSelectedYear] = useState<string>('Yıl Seçin')
  const [selectedBrand, setSelectedBrand] = useState<string>('Marka Seçin')
  const [selectedModel, setSelectedModel] = useState<string>('Model Seçin')
  
  const [selectedYearValue, setSelectedYearValue] = useState<number | null>(null)
  
  const [loading, setLoading] = useState(true)
  const [loadingBrands, setLoadingBrands] = useState(false)
  const [loadingModels, setLoadingModels] = useState(false)

  // Yılları yükle
  useEffect(() => {
    const fetchYears = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/years')
        if (response.ok) {
          const data = await response.json()
          if (data.success) {
            setYears(data.data)
            console.log('Yıllar yüklendi:', data.data.length)
          }
        }
      } catch (error) {
        console.error('Yıllar yüklenirken hata:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchYears()
  }, [])

  // Yıl seçildiğinde markaları yükle
  const handleYearSelect = async (year: number) => {
    setSelectedYear(year.toString())
    setSelectedYearValue(year)
    setSelectedBrand('Marka Seçin')
    setSelectedModel('Model Seçin')
    setBrands([])
    setModels([])
    
    try {
      setLoadingBrands(true)
      const response = await fetch(`/api/brands?year=${year}`)
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setBrands(data.data)
          console.log('Markalar yüklendi:', data.data.length)
        }
      }
    } catch (error) {
      console.error('Markalar yüklenirken hata:', error)
    } finally {
      setLoadingBrands(false)
    }
  }

  // Marka seçildiğinde modelleri yükle
  const handleBrandSelect = async (brand: string) => {
    setSelectedBrand(brand)
    setSelectedModel('Model Seçin')
    setModels([])
    
    if (!selectedYearValue) return
    
    try {
      setLoadingModels(true)
      const response = await fetch(`/api/models?year=${selectedYearValue}&brand=${brand}`)
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setModels(data.data)
          console.log('Modeller yüklendi:', data.data.length)
        }
      }
    } catch (error) {
      console.error('Modeller yüklenirken hata:', error)
    } finally {
      setLoadingModels(false)
    }
  }

  // Model seçildiğinde
  const handleModelSelect = (model: string) => {
    setSelectedModel(model)
  }

  return (
    <>
      <div className="box-bottom-search background-card" style={{
        '--bs-border-color': 'transparent'
      } as React.CSSProperties}>
        {/* Yıl Seçimi */}
        <div className="item-search" style={{ 
          marginRight: '0px',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            right: '-16px',
            top: '1px',
            width: '1px',
            height: '58px',
            backgroundColor: '#E5E7EB'
          }}></div>
          <label className="text-sm-bold neutral-500">Yıl</label>
          <Dropdown className="dropdown">
            <Dropdown.Toggle as="div" className="btn btn-secondary dropdown-toggle btn-dropdown-search location-search" aria-expanded="false">
              {loading ? 'Yükleniyor...' : selectedYear}
            </Dropdown.Toggle>
            <Dropdown.Menu as="ul" className="dropdown-menu">
              {loading ? (
                <li><span className="dropdown-item">Yükleniyor...</span></li>
              ) : (
                years.map((year) => (
                  <li key={year}>
                    <Link
                      className="dropdown-item"
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        handleYearSelect(year)
                      }}
                    >
                      {year}
                    </Link>
                  </li>
                ))
              )}
            </Dropdown.Menu>
          </Dropdown>
        </div>

        {/* Marka Seçimi */}
        <div className="item-search" style={{ 
          marginRight: '32px',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            right: '-16px',
            top: '1px',
            width: '1px',
            height: '58px',
            backgroundColor: '#E5E7EB'
          }}></div>
          <label className="text-sm-bold neutral-500">Marka</label>
          <Dropdown className="dropdown">
            <Dropdown.Toggle as="div" className="btn btn-secondary dropdown-toggle btn-dropdown-search location-search" aria-expanded="false">
              {loadingBrands ? 'Yükleniyor...' : selectedBrand}
            </Dropdown.Toggle>
            <Dropdown.Menu as="ul" className="dropdown-menu">
              {loadingBrands ? (
                <li><span className="dropdown-item">Yükleniyor...</span></li>
              ) : brands.length > 0 ? (
                brands.map((brand) => (
                  <li key={brand}>
                    <Link
                      className="dropdown-item"
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        handleBrandSelect(brand)
                      }}
                    >
                      {brand}
                    </Link>
                  </li>
                ))
              ) : (
                <li><span className="dropdown-item">Önce yıl seçin</span></li>
              )}
            </Dropdown.Menu>
          </Dropdown>
        </div>

        {/* Model Seçimi */}
        <div className="item-search" style={{ 
          marginRight: '24px',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            right: '-16px',
            top: '1px',
            width: '1px',
            height: '58px',
            backgroundColor: '#E5E7EB'
          }}></div>
          <label className="text-sm-bold neutral-500">Model</label>
          <Dropdown className="dropdown">
            <Dropdown.Toggle as="div" className="btn btn-secondary dropdown-toggle btn-dropdown-search location-search" aria-expanded="false">
              {loadingModels ? 'Yükleniyor...' : selectedModel}
            </Dropdown.Toggle>
            <Dropdown.Menu as="ul" className="dropdown-menu">
              {loadingModels ? (
                <li><span className="dropdown-item">Yükleniyor...</span></li>
              ) : models.length > 0 ? (
                models.map((model) => (
                  <li key={model}>
                    <Link
                      className="dropdown-item"
                      href="#"
                      onClick={(e) => {
                        e.preventDefault()
                        handleModelSelect(model)
                      }}
                    >
                      {model}
                    </Link>
                  </li>
                ))
              ) : (
                <li><span className="dropdown-item">Önce marka seçin</span></li>
              )}
            </Dropdown.Menu>
          </Dropdown>
        </div>



        {/* Arama Butonu */}
        <div className="item-search bd-none d-flex justify-content-end" style={{ marginLeft: 'auto', paddingLeft: '20px' }}>
          {selectedYear !== 'Yıl Seçin' && selectedBrand !== 'Marka Seçin' && selectedModel !== 'Model Seçin' ? (
            <Link 
              href={`/price-calculator?year=${selectedYear}&brand=${selectedBrand}&model=${selectedModel}`}
              className="btn btn-brand-2 text-nowrap"
              style={{ textDecoration: 'none' }}
            >
              <svg className="me-2" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 19L14.6569 14.6569M14.6569 14.6569C16.1046 13.2091 17 11.2091 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17C11.2091 17 13.2091 16.1046 14.6569 14.6569Z" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
              Trink'le
            </Link>
          ) : (
            <button 
              className="btn btn-secondary text-nowrap" 
              disabled
            >
              <svg className="me-2" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 19L14.6569 14.6569M14.6569 14.6569C16.1046 13.2091 17 11.2091 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17C11.2091 17 13.2091 16.1046 14.6569 14.6569Z" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
              Trink'le
            </button>
          )}
        </div>
      </div>
    </>
  )
}
