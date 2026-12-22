import Login from "./components/login"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Register from "./components/criar_conta";
import HomePage from "./components/homepage";
import { DashboardLayout } from './components/dashboard/index'
import { PrivateRoute } from "./components/private_route/PrivateRoute";
import { RoleRoute } from "./components/private_route/RoleRoute";
import MyExercisesPage from "./components/meus_exercicios";
import NutritionistPage from "./components/ia_nutricionista";
import BuscarAluno from "./components/buscar_aluno";
import CriarExercicio from "./components/criar_exercicio";



export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<PrivateRoute />}>
            <Route element={<DashboardLayout />}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route element={<RoleRoute personal />}>
                <Route path="/dashboard" element={<HomePage />} />
                <Route path="/alunos" element={<BuscarAluno />} />
                <Route path="/exercicios/criar" element={<CriarExercicio />} />
              </Route>
              <Route element={<RoleRoute personal={false} />}>
                <Route path="/meus-exercicios" element={<MyExercisesPage />} />
                <Route path="/nutricionista" element={<NutritionistPage />} />
              </Route>
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}