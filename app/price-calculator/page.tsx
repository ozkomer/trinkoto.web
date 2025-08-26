'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Dropdown } from 'react-bootstrap'
import Link from 'next/link'
import Header3 from '@/components/layout/header/Header3'

interface PriceCalculatorProps {
  searchParams?: {
    year?: string
    brand?: string
    model?: string
  }
}

export default function PriceCalculator({ searchParams }: PriceCalculatorProps) {
  const [loading, setLoading] = useState(false)
  const [priceResult, setPriceResult] = useState<any>(null)
  const [showContactForm, setShowContactForm] = useState(false)
  const [savingContact, setSavingContact] = useState(false)
  
  // Kullanıcı bilgileri
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  
  // HeroSearch'tan gelen parametreler
  const [selectedYear, setSelectedYear] = useState(searchParams?.year || 'Yıl Seçin')
  const [selectedBrand, setSelectedBrand] = useState(searchParams?.brand || 'Marka Seçin')
  const [selectedModel, setSelectedModel] = useState(searchParams?.model || 'Model Seçin')
  
  // Ek gerekli veriler
  const [selectedBodyType, setSelectedBodyType] = useState('Kasa Tipi Seçin')
  const [selectedFuelType, setSelectedFuelType] = useState('Yakıt Tipi Seçin')
  const [selectedTransmission, setSelectedTransmission] = useState('Vites Tipi Seçin')
  const [selectedCarType, setSelectedCarType] = useState('Araç Tipi Seçin')
  const [selectedEquipment, setSelectedEquipment] = useState('Donanım Seçin')
  const [selectedVersion, setSelectedVersion] = useState('Versiyon Seçin')
  const [kilometers, setKilometers] = useState('')
  const [vehicleType, setVehicleType] = useState('Used')
  
  // Dropdown verileri
  const [bodyTypes, setBodyTypes] = useState<string[]>([])
  const [fuelTypes, setFuelTypes] = useState<string[]>([])
  const [transmissions, setTransmissions] = useState<string[]>([])
  const [carTypes, setCarTypes] = useState<string[]>([])
  const [equipments, setEquipments] = useState<string[]>([])
  const [versions, setVersions] = useState<string[]>([])
  
  // Loading states
  const [loadingBodyTypes, setLoadingBodyTypes] = useState(false)
  const [loadingFuelTypes, setLoadingFuelTypes] = useState(false)
  const [loadingTransmissions, setLoadingTransmissions] = useState(false)
  const [loadingCarTypes, setLoadingCarTypes] = useState(false)
  const [loadingEquipments, setLoadingEquipments] = useState(false)
  const [loadingVersions, setLoadingVersions] = useState(false)

  // Sayfa yüklendiğinde gerekli verileri getir
  useEffect(() => {
    if (selectedYear && selectedBrand && selectedModel) {
      fetchBodyTypes()
    }
  }, [selectedYear, selectedBrand, selectedModel])

  // Body Types getir
  const fetchBodyTypes = async () => {
    if (!selectedYear || !selectedBrand || !selectedModel) return
    
    setLoadingBodyTypes(true)
    try {
      const response = await fetch(`/api/body-types?year=${selectedYear}&brand=${selectedBrand}&model=${selectedModel}`)
      const data = await response.json()
      if (data.success) {
        setBodyTypes(data.data)
      }
    } catch (error) {
      console.error('Body types getirilemedi:', error)
    } finally {
      setLoadingBodyTypes(false)
    }
  }

  // Fuel Types getir
  const fetchFuelTypes = async () => {
    if (!selectedYear || !selectedBrand || !selectedModel || !selectedBodyType || selectedBodyType === 'Kasa Tipi Seçin') return
    
    setLoadingFuelTypes(true)
    try {
      const response = await fetch(`/api/fuel-types?year=${selectedYear}&brand=${selectedBrand}&model=${selectedModel}&bodyType=${selectedBodyType}`)
      const data = await response.json()
      if (data.success) {
        setFuelTypes(data.data)
      }
    } catch (error) {
      console.error('Fuel types getirilemedi:', error)
    } finally {
      setLoadingFuelTypes(false)
    }
  }

  // Transmissions getir
  const fetchTransmissions = async () => {
    if (!selectedYear || !selectedBrand || !selectedModel || !selectedBodyType || !selectedFuelType || selectedFuelType === 'Yakıt Tipi Seçin') return
    
    setLoadingTransmissions(true)
    try {
      const response = await fetch(`/api/transmissions?year=${selectedYear}&brand=${selectedBrand}&model=${selectedModel}&bodyType=${selectedBodyType}&fuelType=${selectedFuelType}`)
      const data = await response.json()
      if (data.success) {
        setTransmissions(data.data)
      }
    } catch (error) {
      console.error('Transmissions getirilemedi:', error)
    } finally {
      setLoadingTransmissions(false)
    }
  }

  // Car Types getir
  const fetchCarTypes = async () => {
    if (!selectedYear || !selectedBrand || !selectedModel || !selectedBodyType || !selectedFuelType || !selectedTransmission || selectedTransmission === 'Vites Tipi Seçin') return
    
    setLoadingCarTypes(true)
    try {
      const response = await fetch(`/api/types?year=${selectedYear}&brand=${selectedBrand}&model=${selectedModel}&bodyType=${selectedBodyType}&fuelType=${selectedFuelType}&transmission=${selectedTransmission}`)
      const data = await response.json()
      if (data.success) {
        setCarTypes(data.data)
      }
    } catch (error) {
      console.error('Car types getirilemedi:', error)
    } finally {
      setLoadingCarTypes(false)
    }
  }

  // Equipments getir
  const fetchEquipments = async () => {
    if (!selectedYear || !selectedBrand || !selectedModel || !selectedBodyType || !selectedFuelType || !selectedTransmission || !selectedCarType || selectedCarType === 'Araç Tipi Seçin') return
    
    setLoadingEquipments(true)
    try {
      const response = await fetch(`/api/equipments?year=${selectedYear}&brand=${selectedBrand}&model=${selectedModel}&bodyType=${selectedBodyType}&fuelType=${selectedFuelType}&transmission=${selectedTransmission}&type=${selectedCarType}`)
      const data = await response.json()
      if (data.success) {
        setEquipments(data.data)
      }
    } catch (error) {
      console.error('Equipments getirilemedi:', error)
    } finally {
      setLoadingEquipments(false)
    }
  }

  // Versions getir
  const fetchVersions = async () => {
    if (!selectedYear || !selectedBrand || !selectedModel || !selectedBodyType || !selectedFuelType || !selectedTransmission || !selectedCarType || selectedCarType === 'Araç Tipi Seçin' || !selectedEquipment || selectedEquipment === 'Donanım Seçin') return
    
    setLoadingVersions(true)
    try {
      const response = await fetch(`/api/versions?year=${selectedYear}&brand=${selectedBrand}&model=${selectedModel}&bodyType=${selectedBodyType}&fuelType=${selectedFuelType}&transmission=${selectedTransmission}&type=${selectedCarType}&equipment=${selectedEquipment}`)
      const data = await response.json()
      if (data.success) {
        setVersions(data.data)
      } else {
        // API hatası durumunda versiyonları gizle
        setVersions([])
        setSelectedVersion('Versiyon Seçin')
      }
    } catch (error) {
      console.error('Versions getirilemedi:', error)
      // Hata durumunda versiyonları gizle
      setVersions([])
      setSelectedVersion('Versiyon Seçin')
    } finally {
      setLoadingVersions(false)
    }
  }



  // Tamamlanma durumunu hesapla
  const getCompletionStatus = () => {
    const requiredFields = [
      selectedYear !== 'Yıl Seçin',
      selectedBrand !== 'Marka Seçin', 
      selectedModel !== 'Model Seçin',
      selectedBodyType !== 'Kasa Tipi Seçin',
      selectedFuelType !== 'Yakıt Tipi Seçin',
      selectedTransmission !== 'Vites Tipi Seçin'
    ]
    
    const completedRequired = requiredFields.filter(Boolean).length
    const totalRequired = requiredFields.length
    const percentage = Math.round((completedRequired / totalRequired) * 100)
    
    if (percentage === 100) {
      return { text: 'Tamamlandı', color: 'bg-success', percentage }
    } else if (percentage >= 75) {
      return { text: 'Neredeyse Tamam', color: 'bg-warning', percentage }
    } else if (percentage >= 50) {
      return { text: 'Yarıda', color: 'bg-info', percentage }
    } else {
      return { text: 'Başlangıç', color: 'bg-secondary', percentage }
    }
  }

  // Fiyat hesapla
  const calculatePrice = async () => {
    if (!selectedYear || !selectedBrand || !selectedModel || !selectedBodyType || !selectedFuelType || !selectedTransmission) {
      alert('Lütfen tüm gerekli alanları doldurun')
      return
    }

    setLoading(true)
    try {
      const requestBody: any = {
        year: parseInt(selectedYear), // String'i number'a çevir
        brand: selectedBrand,
        model: selectedModel,
        bodyType: selectedBodyType,
        fuelType: selectedFuelType,
        transmission: selectedTransmission
      }

      // Opsiyonel alanları sadece seçildiğinde ekle
      if (selectedCarType !== 'Araç Tipi Seçin') {
        requestBody.type = selectedCarType
      }
      if (selectedEquipment !== 'Donanım Seçin') {
        requestBody.equipment = selectedEquipment
      }
      if (selectedVersion !== 'Versiyon Seçin' && versions.length > 0) {
        requestBody.version = selectedVersion
      }
      if (kilometers) {
        requestBody.km = parseInt(kilometers)
      }

      console.log('Fiyat hesaplama için gönderilen veriler:', requestBody)

      const response = await fetch('/api/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      })

      const data = await response.json()
      if (data.success) {
        setPriceResult(data.data)
        setShowContactForm(true) // Fiyat hesaplandıktan sonra iletişim formunu göster
      } else {
        alert('Fiyat hesaplanamadı: ' + data.error)
      }
    } catch (error) {
      console.error('Fiyat hesaplama hatası:', error)
      alert('Fiyat hesaplanırken bir hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  // Kullanıcı bilgilerini kaydet
  const saveContactInfo = async () => {
    if (!firstName || !lastName || !phone) {
      alert('Lütfen ad, soyad ve telefon bilgilerini doldurun')
      return
    }

    setSavingContact(true)
    try {
      const contactData = {
        firstName,
        lastName,
        phone,
        email,
        year: parseInt(selectedYear),
        brand: selectedBrand,
        model: selectedModel,
        bodyType: selectedBodyType,
        fuelType: selectedFuelType,
        transmission: selectedTransmission,
        type: selectedCarType !== 'Araç Tipi Seçin' ? selectedCarType : '',
        equipment: selectedEquipment !== 'Donanım Seçin' ? selectedEquipment : '',
        version: selectedVersion !== 'Versiyon Seçin' ? selectedVersion : '',
        km: kilometers ? parseInt(kilometers) : null,
        vehicleType: vehicleType,
        avgPrice: priceResult?.avgPrice,
        suggestedPrice: priceResult?.suggestedPrice,
        instantSalePrice: priceResult?.instantSalePrice,
        avgKm: priceResult?.avgKm,
        suggestedPriceMin: priceResult?.suggestedPriceMin,
        suggestedPriceMax: priceResult?.suggestedPriceMax,
        apiResponse: priceResult
      }

      const response = await fetch('/api/price-calculations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData)
      })

      const data = await response.json()
      if (data.success) {
        alert('Bilgileriniz başarıyla kaydedildi! En kısa sürede size ulaşacağız.')
        // Formu sıfırla
        setFirstName('')
        setLastName('')
        setPhone('')
        setEmail('')
        setShowContactForm(false)
      } else {
        alert('Bilgiler kaydedilemedi: ' + data.error)
      }
    } catch (error) {
      console.error('İletişim bilgileri kaydetme hatası:', error)
      alert('Bilgiler kaydedilirken bir hata oluştu')
    } finally {
      setSavingContact(false)
    }
  }

  // Kademeli cascading - her alan seçildikten sonra bir sonraki dropdown'ı getir
  useEffect(() => {
    // Kasa tipi seçildikten sonra yakıt tiplerini getir
    if (selectedBodyType !== 'Kasa Tipi Seçin') {
      fetchFuelTypes()
      // Sonraki alanları sıfırla
      setSelectedFuelType('Yakıt Tipi Seçin')
      setFuelTypes([])
      setSelectedTransmission('Vites Tipi Seçin')
      setTransmissions([])
      setSelectedCarType('Araç Tipi Seçin')
      setCarTypes([])
      setSelectedEquipment('Donanım Seçin')
      setEquipments([])
      setSelectedVersion('Versiyon Seçin')
      setVersions([])
    }
  }, [selectedBodyType])

  useEffect(() => {
    // Yakıt tipi seçildikten sonra vites tiplerini getir
    if (selectedFuelType !== 'Yakıt Tipi Seçin') {
      fetchTransmissions()
      // Sonraki alanları sıfırla
      setSelectedTransmission('Vites Tipi Seçin')
      setTransmissions([])
      setSelectedCarType('Araç Tipi Seçin')
      setCarTypes([])
      setSelectedEquipment('Donanım Seçin')
      setEquipments([])
      setSelectedVersion('Versiyon Seçin')
      setVersions([])
    }
  }, [selectedFuelType])

  useEffect(() => {
    // Vites tipi seçildikten sonra araç tiplerini getir
    if (selectedTransmission !== 'Vites Tipi Seçin') {
      fetchCarTypes()
      // Sonraki alanları sıfırla
      setSelectedCarType('Araç Tipi Seçin')
      setCarTypes([])
      setSelectedEquipment('Donanım Seçin')
      setEquipments([])
      setSelectedVersion('Versiyon Seçin')
      setVersions([])
    }
  }, [selectedTransmission])

  useEffect(() => {
    // Araç tipi seçildikten sonra equipment'ları getir
    if (selectedCarType !== 'Araç Tipi Seçin') {
      fetchEquipments()
      // Sonraki alanları sıfırla
      setSelectedEquipment('Donanım Seçin')
      setEquipments([])
      setSelectedVersion('Versiyon Seçin')
      setVersions([])
    }
  }, [selectedCarType])

  useEffect(() => {
    // Equipment seçildikten sonra versiyon'ları getir
    if (selectedEquipment !== 'Donanım Seçin') {
      fetchVersions()
      // Sonraki alanları sıfırla
      setSelectedVersion('Versiyon Seçin')
      setVersions([])
    }
  }, [selectedEquipment])

  return (
    <>
      <Header3 />
      <div className="container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' }}>
        <div className="row">
          <div className="col-12">
            <div className="text-center mb-5">
              <h1 className="h2 mb-3">Araç Fiyat Hesaplama</h1>
              <p className="text-muted">Seçtiğiniz araç için detaylı fiyat hesaplaması yapın</p>
            </div>

            {/* Mevcut Seçimler */}
            <div className="card mb-4" style={{ backgroundColor: '#f8f9fa' }}>
              <div className="card-body">
                <h5 className="card-title mb-3">Mevcut Seçimleriniz</h5>
                
                {/* Zorunlu Alanlar - Her zaman görünür */}
                <div className="row">
                  <div className="col-md-3">
                    <strong>Yıl:</strong> {selectedYear}
                  </div>
                  <div className="col-md-3">
                    <strong>Marka:</strong> {selectedBrand}
                  </div>
                  <div className="col-md-3">
                    <strong>Model:</strong> {selectedModel}
                  </div>
                  <div className="col-md-3">
                    <strong>Kasa Tipi:</strong> {selectedBodyType !== 'Kasa Tipi Seçin' ? selectedBodyType : '-'}
                  </div>
                </div>

                {/* Kasa Tipi seçildikten sonra Yakıt Tipi görünür */}
                {selectedBodyType !== 'Kasa Tipi Seçin' && (
                  <div className="row mt-2">
                    <div className="col-md-3">
                      <strong>Yakıt Tipi:</strong> {selectedFuelType !== 'Yakıt Tipi Seçin' ? selectedFuelType : '-'}
                    </div>
                  </div>
                )}

                {/* Yakıt Tipi seçildikten sonra Vites Tipi görünür */}
                {selectedFuelType !== 'Yakıt Tipi Seçin' && (
                  <div className="row mt-2">
                    <div className="col-md-3">
                      <strong>Vites Tipi:</strong> {selectedTransmission !== 'Vites Tipi Seçin' ? selectedTransmission : '-'}
                    </div>
                  </div>
                )}

                {/* Vites Tipi seçildikten sonra Araç Tipi görünür */}
                {selectedTransmission !== 'Vites Tipi Seçin' && (
                  <div className="row mt-2">
                    <div className="col-md-3">
                      <strong>Araç Tipi:</strong> {selectedCarType !== 'Araç Tipi Seçin' ? selectedCarType : '-'}
                    </div>
                  </div>
                )}

                {/* Araç Tipi seçildikten sonra Equipment görünür */}
                {selectedCarType !== 'Araç Tipi Seçin' && (
                  <div className="row mt-2">
                    <div className="col-md-3">
                      <strong>Donanım:</strong> {selectedEquipment !== 'Donanım Seçin' ? selectedEquipment : '-'}
                    </div>
                  </div>
                )}

                {/* Equipment seçildikten sonra Versiyon görünür */}
                {selectedEquipment !== 'Donanım Seçin' && versions.length > 0 && (
                  <div className="row mt-2">
                    <div className="col-md-3">
                      <strong>Versiyon:</strong> {selectedVersion !== 'Versiyon Seçin' ? selectedVersion : '-'}
                    </div>
                  </div>
                )}



                {/* Kilometre sadece gerekli alanlar tamamlandığında görünür */}
                {getCompletionStatus().percentage === 100 && (
                  <div className="row mt-2">
                    <div className="col-md-3">
                      <strong>Kilometre:</strong> {kilometers || '-'}
                    </div>
                  </div>
                )}

                {/* Durum her zaman görünür */}
                <div className="row mt-2">
                  <div className="col-md-3">
                    <strong>Araç Türü:</strong> İkinci El
                  </div>
                  <div className="col-md-3">
                    <strong>Durum:</strong> 
                    <span className={`badge ${getCompletionStatus().color} ms-2`}>
                      {getCompletionStatus().text}
                    </span>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="mt-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <small className="text-muted">Form Tamamlanma Oranı</small>
                    <small className="text-muted">{Math.round((getCompletionStatus().percentage || 0))}%</small>
                  </div>
                  <div className="progress" style={{ height: '8px' }}>
                    <div 
                      className="progress-bar" 
                      style={{ 
                        width: `${getCompletionStatus().percentage || 0}%`,
                        backgroundColor: getCompletionStatus().color === 'bg-success' ? '#28a745' : 
                                     getCompletionStatus().color === 'bg-warning' ? '#ffc107' : 
                                     getCompletionStatus().color === 'bg-info' ? '#17a2b8' : '#6c757d'
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Fiyat Hesaplama Formu */}
            <div className="card">
              <div className="card-body">
                <h5 className="card-title mb-4">
                  Eksik Bilgileri Sırayla Tamamlayın
                </h5>
                <p className="text-muted mb-4">
                  <i className="fas fa-info-circle me-2"></i>
                  Lütfen aşağıdaki alanları sırasıyla doldurun. Her alan seçildikten sonra bir sonraki alan görünecektir.
                </p>
                
                <div className="row">
                  {/* Sıralı Dropdown'lar - Sadece sıradaki görünür */}
                  
                  {/* 1. Kasa Tipi - Her zaman görünür */}
                  <div className="col-md-6 mb-3">
                    <label className="form-label">
                      <span className="badge bg-primary me-2">1</span>
                      Kasa Tipi *
                    </label>
                    <Dropdown className="w-100">
                      <Dropdown.Toggle as="div" className="btn btn-outline-secondary w-100 text-start" aria-expanded="false">
                        {loadingBodyTypes ? 'Yükleniyor...' : selectedBodyType}
                      </Dropdown.Toggle>
                      <Dropdown.Menu as="ul" className="dropdown-menu w-100">
                        {loadingBodyTypes ? (
                          <li><span className="dropdown-item">Yükleniyor...</span></li>
                        ) : bodyTypes.length > 0 ? (
                          bodyTypes.map((bodyType) => (
                            <li key={bodyType}>
                              <Link
                                className="dropdown-item"
                                href="#"
                                onClick={(e) => {
                                  e.preventDefault()
                                  setSelectedBodyType(bodyType)
                                }}
                              >
                                {bodyType}
                              </Link>
                            </li>
                          ))
                        ) : (
                          <li><span className="dropdown-item">Kasa tipi bulunamadı</span></li>
                        )}
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>

                  {/* 2. Yakıt Tipi - Sadece kasa tipi seçildiğinde görünür */}
                  {selectedBodyType !== 'Kasa Tipi Seçin' && (
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        <span className="badge bg-success me-2">2</span>
                        Yakıt Tipi *
                      </label>
                      <Dropdown className="w-100">
                        <Dropdown.Toggle as="div" className="btn btn-outline-secondary w-100 text-start" aria-expanded="false">
                          {loadingFuelTypes ? 'Yükleniyor...' : selectedFuelType}
                        </Dropdown.Toggle>
                        <Dropdown.Menu as="ul" className="dropdown-menu w-100">
                          {loadingFuelTypes ? (
                            <li><span className="dropdown-item">Yükleniyor...</span></li>
                          ) : fuelTypes.length > 0 ? (
                            fuelTypes.map((fuelType) => (
                              <li key={fuelType}>
                                <Link
                                  className="dropdown-item"
                                  href="#"
                                  onClick={(e) => {
                                    e.preventDefault()
                                    setSelectedFuelType(fuelType)
                                  }}
                                >
                                  {fuelType}
                                </Link>
                              </li>
                            ))
                          ) : (
                            <li><span className="dropdown-item">Yakıt tipi bulunamadı</span></li>
                          )}
                        </Dropdown.Menu>
                      </Dropdown>
                    </div>
                  )}

                  {/* 3. Vites Tipi - Sadece yakıt tipi seçildiğinde görünür */}
                  {selectedFuelType !== 'Yakıt Tipi Seçin' && (
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        <span className="badge bg-info me-2">3</span>
                        Vites Tipi *
                      </label>
                      <Dropdown className="w-100">
                        <Dropdown.Toggle as="div" className="btn btn-outline-secondary w-100 text-start" aria-expanded="false">
                          {loadingTransmissions ? 'Yükleniyor...' : selectedTransmission}
                        </Dropdown.Toggle>
                        <Dropdown.Menu as="ul" className="dropdown-menu w-100">
                          {loadingTransmissions ? (
                            <li><span className="dropdown-item">Yükleniyor...</span></li>
                          ) : transmissions.length > 0 ? (
                            transmissions.map((transmission) => (
                              <li key={transmission}>
                                <Link
                                  className="dropdown-item"
                                  href="#"
                                  onClick={(e) => {
                                    e.preventDefault()
                                    setSelectedTransmission(transmission)
                                  }}
                                >
                                  {transmission}
                                </Link>
                              </li>
                            ))
                          ) : (
                            <li><span className="dropdown-item">Vites tipi bulunamadı</span></li>
                          )}
                        </Dropdown.Menu>
                      </Dropdown>
                    </div>
                  )}

                  {/* 4. Araç Tipi - Sadece vites tipi seçildiğinde görünür */}
                  {selectedTransmission !== 'Vites Tipi Seçin' && (
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        <span className="badge bg-warning me-2">4</span>
                        Araç Tipi
                      </label>
                      <Dropdown className="w-100">
                        <Dropdown.Toggle as="div" className="btn btn-outline-secondary w-100 text-start" aria-expanded="false">
                          {loadingCarTypes ? 'Yükleniyor...' : selectedCarType}
                        </Dropdown.Toggle>
                        <Dropdown.Menu as="ul" className="dropdown-menu w-100">
                          {loadingCarTypes ? (
                            <li><span className="dropdown-item">Yükleniyor...</span></li>
                          ) : carTypes.length > 0 ? (
                            carTypes.map((carType) => (
                              <li key={carType}>
                                <Link
                                  className="dropdown-item"
                                  href="#"
                                  onClick={(e) => {
                                    e.preventDefault()
                                    setSelectedCarType(carType)
                                  }}
                                >
                                  {carType}
                                </Link>
                              </li>
                            ))
                          ) : (
                            <li><span className="dropdown-item">Araç tipi bulunamadı</span></li>
                          )}
                        </Dropdown.Menu>
                      </Dropdown>
                    </div>
                  )}





                  {/* 5. Equipment - Sadece araç tipi seçildiğinde görünür */}
                  {selectedCarType !== 'Araç Tipi Seçin' && (
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        <span className="badge bg-dark me-2">5</span>
                        Donanım
                      </label>
                      <Dropdown className="w-100">
                        <Dropdown.Toggle as="div" className="btn btn-outline-secondary w-100 text-start" aria-expanded="false">
                          {loadingEquipments ? 'Yükleniyor...' : selectedEquipment}
                        </Dropdown.Toggle>
                        <Dropdown.Menu as="ul" className="dropdown-menu w-100">
                          {loadingEquipments ? (
                            <li><span className="dropdown-item">Yükleniyor...</span></li>
                          ) : equipments.length > 0 ? (
                            equipments.map((equipment) => (
                              <li key={equipment}>
                                <Link
                                  className="dropdown-item"
                                  href="#"
                                  onClick={(e) => {
                                    e.preventDefault()
                                    setSelectedEquipment(equipment)
                                  }}
                                >
                                  {equipment}
                                </Link>
                              </li>
                            ))
                          ) : (
                            <li><span className="dropdown-item">Donanım bulunamadı</span></li>
                          )}
                        </Dropdown.Menu>
                      </Dropdown>
                    </div>
                  )}

                  {/* 6. Versiyon - Sadece equipment seçildiğinde görünür (koşullu) */}
                  {selectedEquipment !== 'Donanım Seçin' && (
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        <span className="badge bg-danger me-2">6</span>
                        Versiyon
                      </label>
                      {versions.length > 0 ? (
                        <Dropdown className="w-100">
                          <Dropdown.Toggle as="div" className="btn btn-outline-secondary w-100 text-start" aria-expanded="false">
                            {loadingVersions ? 'Yükleniyor...' : selectedVersion}
                          </Dropdown.Toggle>
                          <Dropdown.Menu as="ul" className="dropdown-menu w-100">
                            {loadingVersions ? (
                              <li><span className="dropdown-item">Yükleniyor...</span></li>
                            ) : versions.length > 0 ? (
                              versions.map((version) => (
                                <li key={version}>
                                  <Link
                                    className="dropdown-item"
                                    href="#"
                                    onClick={(e) => {
                                      e.preventDefault()
                                      setSelectedVersion(version)
                                    }}
                                  >
                                    {version}
                                  </Link>
                                </li>
                              ))
                            ) : (
                              <li><span className="dropdown-item">Versiyon bulunamadı</span></li>
                            )}
                          </Dropdown.Menu>
                        </Dropdown>
                      ) : (
                        <div className="form-control bg-light">
                          <span className="text-muted">Versiyon bilgisi mevcut değil</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 7. Kilometre - Sadece gerekli alanlar tamamlandığında görünür */}
                  {getCompletionStatus().percentage === 100 && (
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        <span className="badge bg-secondary me-2">7</span>
                        Kilometre
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        placeholder="Örn: 50000"
                        value={kilometers}
                        onChange={(e) => setKilometers(e.target.value)}
                      />
                    </div>
                  )}
                </div>

                {/* Fiyat Hesapla Butonu */}
                <div className="text-center mt-4">
                  {getCompletionStatus().percentage === 100 ? (
                    <button 
                      className="btn btn-success btn-lg px-5"
                      onClick={calculatePrice}
                      disabled={loading}
                    >
                      {loading ? 'Hesaplanıyor...' : 'Fiyat Hesapla'}
                    </button>
                  ) : (
                    <button 
                      className="btn btn-secondary btn-lg px-5" 
                      disabled
                      title={`${getCompletionStatus().percentage}% tamamlandı. Fiyat hesaplamak için tüm gerekli alanları doldurun.`}
                    >
                      Fiyat Hesapla
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Sonuç */}
            {priceResult && (
              <div className="card mt-4" style={{ backgroundColor: '#d4edda', borderColor: '#c3e6cb' }}>
                <div className="card-body text-center">
                  <h4 className="text-success mb-3">Fiyat Hesaplandı!</h4>
                  <div className="row">
                    <div className="col-md-6">
                      <strong>Marka:</strong> {selectedBrand}
                    </div>
                    <div className="col-md-6">
                      <strong>Model:</strong> {selectedModel}
                    </div>
                  </div>
                  <div className="row mt-2">
                    <div className="col-md-6">
                      <strong>Yıl:</strong> {selectedYear}
                    </div>
                    <div className="col-md-6">
                      <strong>Kasa Tipi:</strong> {selectedBodyType}
                    </div>
                  </div>
                  <div className="mt-3">
                    <h5 className="text-primary mb-3">Fiyat Bilgileri</h5>
                    <div className="row">
                      <div className="col-md-6">
                        <strong>Ortalama Fiyat:</strong> {priceResult.avgPrice ? `${priceResult.avgPrice.toLocaleString('tr-TR')} TL` : 'Belirtilmemiş'}
                      </div>
                      <div className="col-md-6">
                        <strong>Önerilen Fiyat:</strong> {priceResult.suggestedPrice ? `${priceResult.suggestedPrice.toLocaleString('tr-TR')} TL` : 'Belirtilmemiş'}
                      </div>
                    </div>
                    <div className="row mt-2">
                      <div className="col-md-6">
                        <strong>Anında Satış:</strong> {priceResult.instantSalePrice ? `${priceResult.instantSalePrice.toLocaleString('tr-TR')} TL` : 'Belirtilmemiş'}
                      </div>
                      <div className="col-md-6">
                        <strong>Ortalama KM:</strong> {priceResult.avgKm ? `${priceResult.avgKm.toLocaleString('tr-TR')} km` : 'Belirtilmemiş'}
                      </div>
                    </div>
                    {priceResult.suggestedPriceMin && priceResult.suggestedPriceMax && (
                      <div className="row mt-2">
                        <div className="col-md-6">
                          <strong>Fiyat Aralığı:</strong> {priceResult.suggestedPriceMin.toLocaleString('tr-TR')} - {priceResult.suggestedPriceMax.toLocaleString('tr-TR')} TL
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* İletişim Bilgileri Formu */}
            {showContactForm && (
              <div className="card mt-4" style={{ backgroundColor: '#f8f9fa', borderColor: '#dee2e6' }}>
                <div className="card-body">
                  <h4 className="text-primary mb-4 text-center">İletişim Bilgilerinizi Girin</h4>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        <span className="badge bg-primary me-2">*</span>
                        Ad
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Adınız"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        <span className="badge bg-primary me-2">*</span>
                        Soyad
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Soyadınız"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        <span className="badge bg-primary me-2">*</span>
                        Telefon
                      </label>
                      <input
                        type="tel"
                        className="form-control"
                        placeholder="05XX XXX XX XX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        <span className="badge bg-warning me-2">?</span>
                        E-posta (Opsiyonel)
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="ornek@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="text-center mt-4">
                    <button 
                      className="btn btn-primary btn-lg px-5"
                      onClick={saveContactInfo}
                      disabled={savingContact || !firstName || !lastName || !phone}
                    >
                      {savingContact ? 'Kaydediliyor...' : 'Bilgileri Kaydet'}
                    </button>
                  </div>
                  <div className="text-center mt-2">
                    <small className="text-muted">
                      <span className="badge bg-primary me-1">*</span> Zorunlu alanlar
                    </small>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
