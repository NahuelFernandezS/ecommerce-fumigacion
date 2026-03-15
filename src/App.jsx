import { Routes, Route } from 'react-router-dom'
import './App.css'
import { MainLayout } from './layouts/MainLayout'
import { CatalogView } from './views/CatalogView'
import { ProductDetailView } from './views/ProductDetailView'
import { ContactView } from './views/ContactView'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<CatalogView />} />
        <Route path="catalog" element={<CatalogView />} />
        <Route path="contact" element={<ContactView />} />
        <Route path="product/:productId" element={<ProductDetailView />} />
      </Route>
    </Routes>
  )
}

export default App
