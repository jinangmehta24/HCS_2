import { Navigate, Route, BrowserRouter, Routes } from "react-router-dom";
import "./App.css";

import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import WardenDashBoard from "./pages/WardenDashBoard";
import ProtectedRoute from "./components/ProtectedRoute";
import { getUser, isAuthenticated } from "./utils/auth";

function RootRedirect() {
  if (!isAuthenticated()) return <Navigate to="/login" replace />;
  const user = getUser();
  return <Navigate to={user?.role === "warden" ? "/warden" : "/student"} replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/student"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/warden"
          element={
            <ProtectedRoute role="warden">
              <WardenDashBoard />
            </ProtectedRoute>
          }
        />

        <Route path="/" element={<RootRedirect />} />
        <Route path="*" element={<RootRedirect />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
