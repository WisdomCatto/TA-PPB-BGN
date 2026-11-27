import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { useOnline } from './hooks/useAsync.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import BottomNav from './components/BottomNav.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Home from './pages/Home.jsx'
import Reviews from './pages/Reviews.jsx'
import ReviewDetail from './pages/ReviewDetail.jsx'
import Genres from './pages/Genres.jsx'
import GenreDetail from './pages/GenreDetail.jsx'
import Admin from './pages/Admin.jsx'
import ReviewForm from './pages/ReviewForm.jsx'
import About from './pages/About.jsx'
import NotFound from './pages/NotFound.jsx'
import './App.css'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

function App() {
  const online = useOnline()
  return (
    <AuthProvider>
      <div className="shell">
        <ScrollToTop />
        <Header />
        {!online && (
          <div className="offline" role="status">
            Anda sedang offline — menampilkan data tersimpan terakhir.
          </div>
        )}
        <main className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/reviews/:id" element={<ReviewDetail />} />
            <Route path="/genres" element={<Genres />} />
            <Route path="/genres/:name" element={<GenreDetail />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/new" element={<ProtectedRoute><ReviewForm /></ProtectedRoute>} />
            <Route path="/admin/edit/:id" element={<ProtectedRoute><ReviewForm /></ProtectedRoute>} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <BottomNav />
      </div>
    </AuthProvider>
  )
}

export default App
