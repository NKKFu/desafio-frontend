import './index.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { store } from './store.ts'
import { RegisterPage } from './pages/RegisterPage/index.tsx'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './configs/react-query.ts'
import { LoginPage } from './pages/LoginPage/index.tsx'
import { HomePage } from './pages/HomePage/index.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <BrowserRouter>
          <Routes>
            <Route path='/' Component={RegisterPage} />
            <Route path='/register' Component={RegisterPage} />
            <Route path='/login' Component={LoginPage} />
            <Route path='/home' Component={HomePage} />
          </Routes>
        </BrowserRouter>
      </Provider>
    </QueryClientProvider>
  </StrictMode>,
)
