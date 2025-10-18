// src/App.tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoginPage } from './pages/LoginPage'; 
import { DashboardLayout } from './layout/DashboardLayout';
import { ClientePage } from   './pages/ClientePage';
import { ProductoPage } from './pages/ProductoPage';
import { PagoPage } from './pages/PagoPage';
import { TableroPage } from './pages/TableroPage';

function App() {
  return (
    // --- CORRECCIÓN ---
    // BrowserRouter DEBE envolver a AuthProvider para que useNavigate() funcione
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          {/* Rutas Protegidas */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<DashboardLayout />}>
              <Route index element={<TableroPage />} />
              <Route path="dashboard" element={<TableroPage />} /> 
              <Route path="clientes" element={<ClientePage />} />
              <Route path="productos" element={<ProductoPage />} />
              <Route path="pagos" element={<PagoPage />} />
            </Route>
          </Route>
          
        </Routes>
      </AuthProvider>
    </BrowserRouter>
    // --- FIN DE LA CORRECCIÓN ---
  );
}

export default App;