import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import { ServiceDetail, Services } from './pages/Services'
import Contact from './pages/Contact'
import About from './pages/About'
import PackageDetail from './pages/Package'
import Packages from './pages/Packages'
import HowItWorks from './pages/HowItWorks'
import { Article, NotFound, Resources } from './pages/Resources'

const Admin = lazy(() => import('./pages/Admin'))

// Care plans used to live at /packages: keep old links and bookmarks working
function OldPackages() {
  const { pathname, search } = useLocation()
  return <Navigate to={pathname.replace('/packages', '/care-plans') + search} replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:slug" element={<ServiceDetail />} />
          <Route path="how-it-works" element={<HowItWorks />} />
          <Route path="care-plans" element={<Packages />} />
          <Route path="care-plans/:slug" element={<PackageDetail />} />
          <Route path="packages/*" element={<OldPackages />} />
          <Route path="resources" element={<Resources />} />
          <Route path="resources/:slug" element={<Article />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route
          path="admin"
          element={
            <Suspense fallback={null}>
              <Admin />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
