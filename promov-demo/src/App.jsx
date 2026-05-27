import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Programmes from './pages/Programmes'
import ProgrammeDetail from './pages/ProgrammeDetail'
import Alertes from './pages/Alertes'
import Intervenants from './pages/Intervenants'
import Bilans from './pages/Bilans'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="programmes" element={<Programmes />} />
          <Route path="programmes/:id" element={<ProgrammeDetail />} />
          <Route path="alertes" element={<Alertes />} />
          <Route path="intervenants" element={<Intervenants />} />
          <Route path="bilans" element={<Bilans />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
