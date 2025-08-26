'use client'

import { useState, useEffect } from 'react'
import Header3 from '@/components/layout/header/Header3'

interface PriceCalculation {
  id: number
  first_name: string
  last_name: string
  phone: string
  email: string | null
  year: number
  brand: string
  model: string
  body_type: string
  fuel_type: string
  transmission: string
  type: string
  equipment: string | null
  version: string | null
  km: number | null
  vehicle_type: string
  avg_price: number | null
  suggested_price: number | null
  instant_sale_price: number | null
  avg_km: number | null
  suggested_price_min: number | null
  suggested_price_max: number | null
  api_response: any
  created_at: string
  updated_at: string
}

export default function AdminPriceCalculations() {
  const [priceCalculations, setPriceCalculations] = useState<PriceCalculation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedRecord, setSelectedRecord] = useState<PriceCalculation | null>(null)

  // Logout fonksiyonu
  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn')
    localStorage.removeItem('adminUsername')
    
    // Cookie'leri de temizle
    document.cookie = 'adminLoggedIn=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
    document.cookie = 'adminUsername=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
    
    window.location.href = '/login'
  }

  // Sayfa yüklendiğinde authentication kontrolü ve verileri getir
  useEffect(() => {
    // Authentication kontrolü
    const isLoggedIn = localStorage.getItem('adminLoggedIn') === 'true'
    if (!isLoggedIn) {
      window.location.href = '/login'
      return
    }
    
    fetchPriceCalculations()
  }, [])

  // Fiyat hesaplama kayıtlarını getir
  const fetchPriceCalculations = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/price-calculations')
      const data = await response.json()
      
      if (data.success) {
        setPriceCalculations(data.data)
      } else {
        setError(data.error || 'Veriler getirilemedi')
      }
    } catch (error) {
      console.error('Veri getirme hatası:', error)
      setError('Veriler getirilirken bir hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  // Tarih formatını düzenle
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString('tr-TR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Fiyat formatını düzenle
  const formatPrice = (price: number | null) => {
    if (price === null) return 'Belirtilmemiş'
    return `${price.toLocaleString('tr-TR')} TL`
  }

  // Kilometre formatını düzenle
  const formatKm = (km: number | null) => {
    if (km === null) return 'Belirtilmemiş'
    return `${km.toLocaleString('tr-TR')} km`
  }

  // Detay modal'ını kapat
  const closeModal = () => {
    setSelectedRecord(null)
  }

  if (loading) {
    return (
      <>
        <Header3 />
        <div className="container mt-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Admin Panel</h2>
            <button 
              onClick={handleLogout}
              className="btn btn-outline-danger"
            >
              <i className="fas fa-sign-out-alt me-2"></i>
              Çıkış Yap
            </button>
          </div>
          <div className="text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Yükleniyor...</span>
            </div>
            <p className="mt-3">Veriler yükleniyor...</p>
          </div>
        </div>
      </>
    )
  }

  if (error) {
    return (
      <>
        <Header3 />
        <div className="container mt-5">
          <div className="alert alert-danger" role="alert">
            <h4 className="alert-heading">Hata!</h4>
            <p>{error}</p>
            <button className="btn btn-primary" onClick={fetchPriceCalculations}>
              Tekrar Dene
            </button>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Header3 />
      <div className="container mt-5">
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header bg-primary text-white">
                <h3 className="mb-0">
                  <i className="fas fa-calculator me-2"></i>
                  Fiyat Hesaplama Kayıtları
                </h3>
              </div>
              <div className="card-body">
                {priceCalculations.length === 0 ? (
                  <div className="text-center py-5">
                    <i className="fas fa-inbox fa-3x text-muted mb-3"></i>
                    <h5 className="text-muted">Henüz kayıt bulunmuyor</h5>
                    <p className="text-muted">Fiyat hesaplama yapan kullanıcılar burada listelenecek.</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-striped table-hover">
                      <thead className="table-dark">
                        <tr>
                          <th>ID</th>
                          <th>Ad Soyad</th>
                          <th>Telefon</th>
                          <th>Araç Bilgileri</th>
                          <th>Fiyat</th>
                          <th>Tarih</th>
                          <th>İşlemler</th>
                        </tr>
                      </thead>
                      <tbody>
                        {priceCalculations.map((record) => (
                          <tr key={record.id}>
                            <td>
                              <span className="badge bg-secondary">#{record.id}</span>
                            </td>
                            <td>
                              <div>
                                <strong>{record.first_name} {record.last_name}</strong>
                                {record.email && (
                                  <div className="text-muted small">
                                    <i className="fas fa-envelope me-1"></i>
                                    {record.email}
                                  </div>
                                )}
                              </div>
                            </td>
                            <td>
                              <span className="badge bg-info">
                                <i className="fas fa-phone me-1"></i>
                                {record.phone}
                              </span>
                            </td>
                            <td>
                              <div className="small">
                                <div><strong>{record.year} {record.brand} {record.model}</strong></div>
                                <div className="text-muted">
                                  {record.body_type} • {record.fuel_type} • {record.transmission}
                                </div>
                                {record.equipment && (
                                  <div className="text-muted">
                                    <i className="fas fa-cog me-1"></i>
                                    {record.equipment}
                                  </div>
                                )}
                                {record.version && (
                                  <div className="text-muted">
                                    <i className="fas fa-tag me-1"></i>
                                    {record.version}
                                  </div>
                                )}
                                {record.km && (
                                  <div className="text-muted">
                                    <i className="fas fa-road me-1"></i>
                                    {formatKm(record.km)}
                                  </div>
                                )}
                              </div>
                            </td>
                            <td>
                              {record.avg_price ? (
                                <div className="small">
                                  <div className="text-success">
                                    <strong>Ortalama:</strong> {formatPrice(record.avg_price)}
                                  </div>
                                  {record.suggested_price && (
                                    <div className="text-primary">
                                      <strong>Önerilen:</strong> {formatPrice(record.suggested_price)}
                                    </div>
                                  )}
                                  {record.instant_sale_price && (
                                    <div className="text-warning">
                                      <strong>Anında Satış:</strong> {formatPrice(record.instant_sale_price)}
                                    </div>
                                  )}
                                </div>
                              ) : (
                                <span className="badge bg-warning text-dark">Fiyat Hesaplanmamış</span>
                              )}
                            </td>
                            <td>
                              <div className="small">
                                <div>{formatDate(record.created_at)}</div>
                                <div className="text-muted">
                                  {record.vehicle_type}
                                </div>
                              </div>
                            </td>
                            <td>
                              <button
                                className="btn btn-sm btn-outline-primary"
                                onClick={() => setSelectedRecord(record)}
                                title="Detayları Görüntüle"
                              >
                                <i className="fas fa-eye"></i>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Detay Modal */}
        {selectedRecord && (
          <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header bg-primary text-white">
                  <h5 className="modal-title">
                    <i className="fas fa-info-circle me-2"></i>
                    Kayıt Detayları - #{selectedRecord.id}
                  </h5>
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    onClick={closeModal}
                  ></button>
                </div>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6">
                      <h6 className="text-primary">Kullanıcı Bilgileri</h6>
                      <table className="table table-sm">
                        <tbody>
                          <tr>
                            <td><strong>Ad:</strong></td>
                            <td>{selectedRecord.first_name}</td>
                          </tr>
                          <tr>
                            <td><strong>Soyad:</strong></td>
                            <td>{selectedRecord.last_name}</td>
                          </tr>
                          <tr>
                            <td><strong>Telefon:</strong></td>
                            <td>{selectedRecord.phone}</td>
                          </tr>
                          <tr>
                            <td><strong>E-posta:</strong></td>
                            <td>{selectedRecord.email || 'Belirtilmemiş'}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="col-md-6">
                      <h6 className="text-primary">Araç Bilgileri</h6>
                      <table className="table table-sm">
                        <tbody>
                          <tr>
                            <td><strong>Yıl:</strong></td>
                            <td>{selectedRecord.year}</td>
                          </tr>
                          <tr>
                            <td><strong>Marka:</strong></td>
                            <td>{selectedRecord.brand}</td>
                          </tr>
                          <tr>
                            <td><strong>Model:</strong></td>
                            <td>{selectedRecord.model}</td>
                          </tr>
                          <tr>
                            <td><strong>Kasa Tipi:</strong></td>
                            <td>{selectedRecord.body_type}</td>
                          </tr>
                          <tr>
                            <td><strong>Yakıt:</strong></td>
                            <td>{selectedRecord.fuel_type}</td>
                          </tr>
                          <tr>
                            <td><strong>Vites:</strong></td>
                            <td>{selectedRecord.transmission}</td>
                          </tr>
                          <tr>
                            <td><strong>Araç Tipi:</strong></td>
                            <td>{selectedRecord.type}</td>
                          </tr>
                          <tr>
                            <td><strong>Donanım:</strong></td>
                            <td>{selectedRecord.equipment || 'Belirtilmemiş'}</td>
                          </tr>
                          <tr>
                            <td><strong>Versiyon:</strong></td>
                            <td>{selectedRecord.version || 'Belirtilmemiş'}</td>
                          </tr>
                          <tr>
                            <td><strong>Kilometre:</strong></td>
                            <td>{formatKm(selectedRecord.km)}</td>
                          </tr>
                          <tr>
                            <td><strong>Araç Türü:</strong></td>
                            <td>{selectedRecord.vehicle_type}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {selectedRecord.avg_price && (
                    <div className="row mt-3">
                      <div className="col-12">
                        <h6 className="text-primary">Fiyat Bilgileri</h6>
                        <div className="row">
                          <div className="col-md-4">
                            <div className="card bg-success text-white">
                              <div className="card-body text-center">
                                <h6>Ortalama Fiyat</h6>
                                <h4>{formatPrice(selectedRecord.avg_price)}</h4>
                              </div>
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div className="card bg-primary text-white">
                              <div className="card-body text-center">
                                <h6>Önerilen Fiyat</h6>
                                <h4>{formatPrice(selectedRecord.suggested_price)}</h4>
                              </div>
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div className="card bg-warning text-dark">
                              <div className="card-body text-center">
                                <h6>Anında Satış</h6>
                                <h4>{formatPrice(selectedRecord.instant_sale_price)}</h4>
                              </div>
                            </div>
                          </div>
                        </div>
                        {selectedRecord.suggested_price_min && selectedRecord.suggested_price_max && (
                          <div className="row mt-3">
                            <div className="col-md-6">
                              <div className="card bg-info text-white">
                                <div className="card-body text-center">
                                  <h6>Fiyat Aralığı</h6>
                                  <h5>
                                    {formatPrice(selectedRecord.suggested_price_min)} - {formatPrice(selectedRecord.suggested_price_max)}
                                  </h5>
                                </div>
                              </div>
                            </div>
                            <div className="col-md-6">
                              <div className="card bg-secondary text-white">
                                <div className="card-body text-center">
                                  <h6>Ortalama KM</h6>
                                  <h5>{formatKm(selectedRecord.avg_km)}</h5>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="row mt-3">
                    <div className="col-12">
                      <h6 className="text-primary">Sistem Bilgileri</h6>
                      <table className="table table-sm">
                        <tbody>
                          <tr>
                            <td><strong>Oluşturulma:</strong></td>
                            <td>{formatDate(selectedRecord.created_at)}</td>
                          </tr>
                          <tr>
                            <td><strong>Güncellenme:</strong></td>
                            <td>{formatDate(selectedRecord.updated_at)}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={closeModal}
                  >
                    Kapat
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
