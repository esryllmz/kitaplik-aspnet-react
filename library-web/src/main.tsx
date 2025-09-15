import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Home from './pages/Home'
import AddBook from './pages/AddBook'
import BookDetail from './pages/BookDetail'
import './styles.css'
import { createRoot } from 'react-dom/client'
import React from 'react'

const qc = new QueryClient()

function AppShell({ children }: { children: React.ReactNode }){
  return (
    <div className="app-shell">
      <div className="navbar">
        <div className="brand">
          <div className="logo" />
          <h1>Kitaplık</h1>
        </div>
        <a className="badge" href="http://localhost:5199/swagger" target="_blank" rel="noreferrer">Swagger</a>
      </div>
      {children}
      <div className="footer-note">Built with ASP.NET Core + React</div>
    </div>
  )
}

const router = createBrowserRouter([
  { path: '/', element: <Home/> },
  { path: '/add', element: <AddBook/> },
  { path: '/books/:id', element: <BookDetail/> }
])

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={qc}>
      <AppShell>
        <RouterProvider router={router} />
      </AppShell>
    </QueryClientProvider>
  </React.StrictMode>
)
