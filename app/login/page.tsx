'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Layout from "@/components/layout/Layout"
import Link from "next/link"

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    // Zaten giriş yapılmışsa admin paneline yönlendir
    // Ama sadece geçerli bir session varsa
    const isLoggedIn = localStorage.getItem('adminLoggedIn') === 'true'
    const username = localStorage.getItem('adminUsername')
    
    if (isLoggedIn && username === 'admin') {
      console.log('Zaten giriş yapılmış, admin paneline yönlendiriliyor')
      router.push('/admin/price-calculations')
    } else {
      // Geçersiz session varsa temizle
      if (isLoggedIn || username) {
        console.log('Geçersiz session temizleniyor')
        localStorage.removeItem('adminLoggedIn')
        localStorage.removeItem('adminUsername')
        document.cookie = 'adminLoggedIn=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
        document.cookie = 'adminUsername=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
      }
    }
  }, [router])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Hardcoded kullanıcı adı ve şifre kontrolü
    if (username === 'admin' && password === 'admin') {
      console.log('Giriş başarılı, yönlendiriliyor...')
      
      localStorage.setItem('adminLoggedIn', 'true')
      localStorage.setItem('adminUsername', username)
      
      // Cookie de ayarla (middleware için)
      document.cookie = 'adminLoggedIn=true; path=/; max-age=86400' // 24 saat
      document.cookie = `adminUsername=${username}; path=/; max-age=86400`
      
      // Önce router.push deneyelim, çalışmazsa window.location kullanalım
      try {
        await router.push('/admin/price-calculations')
        console.log('Router.push başarılı')
      } catch (error) {
        console.log('Router.push hatası, window.location kullanılıyor:', error)
        window.location.href = '/admin/price-calculations'
      }
    } else {
      setError('Kullanıcı adı veya şifre hatalı!')
      setLoading(false)
    }
  }

  return (
    <Layout headerStyle={3} footerStyle={1}>
      <div className="container pt-140 pb-170">
        <div className="row">
          <div className="col-lg-5 mx-auto">
            <div className="register-content border rounded-3 px-md-5 px-3 ptb-50">
              <div className="text-center">
                <p className="neutral-1000 px-4 py-2 bg-2 text-sm-bold rounded-12 d-inline-flex align-items-center">Admin Panel</p>
                <h4 className="neutral-1000">Giriş Yapın</h4>
                <p className="text-sm-medium neutral-500 mt-2">Fiyat hesaplama kayıtlarına erişim</p>
              </div>
              
              <div className="form-login mt-30">
                <form onSubmit={handleLogin}>
                  <div className="form-group">
                    <input 
                      className="form-control username" 
                      type="text" 
                      placeholder="Kullanıcı Adı" 
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <input 
                      className="form-control password" 
                      type="password" 
                      placeholder="Şifre" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>

                  {error && (
                    <div className="alert alert-danger mt-3" role="alert">
                      {error}
                    </div>
                  )}

                  <div className="form-group mb-30">
                    <button 
                      type="submit" 
                      className="btn btn-primary w-100" 
                      disabled={loading}
                    >
                      {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
                      <svg width={16} height={16} viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 15L15 8L8 1M15 8L1 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>


                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}