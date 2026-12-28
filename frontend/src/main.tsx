import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'
import Header from './components/header.tsx'
import App from './App.tsx'
import Languages from './pages/Languages.tsx'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <div className='flex flex-col items-center w-full h-dvh overflow-hidden'>

      <div className='w-full shrink-0'>
        <Header />
      </div>

      <main className='flex flex-col items-center flex-1 min-h-0 w-full overflow-hidden'>
        <Routes>
          <Route path='/' element={<App />} />
          <Route path='/languages' element={<Languages />} />
        </Routes>
      </main>

    </div>
  </BrowserRouter>
)
