import { Navigate, Route, Routes } from "react-router-dom";

import { VetCareProvider } from "./context/VetCareContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

import Login from "./pages/Login";
import Register from "./pages/Register";
import WorkspaceSettings from "./pages/WorkspaceSettings";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Medicines from "./pages/Medicines";
import AnimalFeed from "./pages/AnimalFeed";
import Inventory from "./pages/Inventory";
import StockBatches from "./pages/StockBatches";
import StockHistory from "./pages/StockHistory";
import Suppliers from "./pages/Suppliers";
import Sales from "./pages/Sales";
import Reports from "./pages/Reports";
import NotFound from "./pages/NotFound";
import Welcome from "./pages/Welcome/Welcome";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/welcome" element={<Welcome />} />

      <Route
        element={
          <ProtectedRoute>
            <VetCareProvider>
              <Layout />
            </VetCareProvider>
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
        <Route path="/medicines" element={<Medicines />} />
        <Route path="/animal-feed" element={<AnimalFeed />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/stock-batches" element={<StockBatches />} />
        <Route path="/stock-history" element={<StockHistory />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="/sales" element={<Sales />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<WorkspaceSettings />} />
      </Route>

      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}
