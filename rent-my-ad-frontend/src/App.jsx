import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdSpaces from "./pages/AdSpaces";
import CreateAdSpace from "./pages/CreateAdSpace";
import ProtectedRoute from "./components/common/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          {/* ✅ ADD THIS */}
          <Route path="/login" element={<Login />} />

          <Route path="/login-owner" element={<Login />} />
          <Route path="/login-advertiser" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/adspaces"
            element={
              <ProtectedRoute>
                <AdSpaces />
              </ProtectedRoute>
            }
          />

          <Route
            path="/create"
            element={
              <ProtectedRoute>
                <CreateAdSpace />
              </ProtectedRoute>
            }
          />
        </Routes>

        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
