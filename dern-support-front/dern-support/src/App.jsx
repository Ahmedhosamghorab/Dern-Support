import { Route, Routes, useLocation, Navigate } from "react-router";
import Aside from "./components/Aside";
import Navbar from "./components/navbar";
import { TogglerProvider } from "./contexts/AsideTogglerContext";
import Charts from "./pages/Dashboard/charts";
import Users from "./pages/Dashboard/Users";
import Adduser from "./pages/Dashboard/AddUser";
import Dashboard_Home from "./pages/Dashboard/DashboardHome";
import RegisterPage from "./pages/auth/register";
import LoginPage from "./pages/auth/login";
import Cookies from "js-cookie";
import { useContext, useEffect, useState } from "react";
import User from "./pages/Dashboard/User";
import Tickets from "./pages/Dashboard/Tickets";
import OpenTicket from "./pages/Dashboard/OpenTicket";
import Chat from "./pages/Dashboard/Chat";
import { fetchuserdata } from "./utils/api/auth";
import Home from "./pages/auth/defualt/Home";
import Loader from "./components/Loader";

function AppComponent() {
  const location = useLocation();
  const register = location.pathname === "/register";
  const login = location.pathname === "/login";
  const isLogin = !!Cookies.get("access_token");
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    if (isLogin) {
      fetchuserdata(setUserData);
    }  }, [isLogin]);

  const isAdmin = isLogin && userData && userData.role === "admin";
  const shouldRenderAside = !login && !register && isLogin;
  const asideComponent = shouldRenderAside ? <Aside isAdmin = {isAdmin} /> : null;

  const ProtectedRoute = ({ element, isAdminRequired = false }) => {
    if (!isLogin) {
      return <Navigate to="/login" />;
    }

    if (isAdminRequired && !isAdmin) {
      return <Navigate to="/home" />;
    }

    return element;
  };
  if(userData == null){
    return <Loader/>
  }
  return (
    <>
      <Navbar  />
      {asideComponent}
      <Routes>
      <Route
          path="/"
          element={
            <ProtectedRoute
              element={isAdmin ? <Dashboard_Home /> : <Home />}
            />
          }
        />
        <Route path="/charts" element={<ProtectedRoute element={<Charts />} isAdminRequired />} />
        <Route path="/users" element={<ProtectedRoute element={<Users />} isAdminRequired />} />
        <Route path="/tickets" element={<ProtectedRoute element={<Tickets />} isAdminRequired />} />
        <Route path="/users/:id" element={<ProtectedRoute element={<User />} isAdminRequired />} />
        <Route path="/adduser" element={<ProtectedRoute element={<Adduser />} isAdminRequired />} />
        <Route path="/open-ticket" element={<ProtectedRoute element={<OpenTicket />} isAdminRequired />} />
        <Route path="/chat" element={<ProtectedRoute element={<Chat />} />} />
        <Route path="/register" element={isLogin ? <Dashboard_Home /> : <RegisterPage />} />
        <Route path="/login" element={isLogin ? <Navigate to="/" /> : <LoginPage />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <TogglerProvider>
      <AppComponent />
    </TogglerProvider>
  );
}

export default App;