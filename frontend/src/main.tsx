import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'
import Header from './components/header.tsx'
import App from './App.tsx'
import Languages from './pages/Languages.tsx'

document.documentElement.dataset.theme = "light";

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Header />

    <Routes>
      <Route path='/' element={<App />} />
      <Route path='/languages' element={<Languages />} />
    </Routes>
  </BrowserRouter>,
)
