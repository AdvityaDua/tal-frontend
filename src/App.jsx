import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { RequireAuthAsUser, RequireAuthAsAdmin } from './components/RequireAuth'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import OTPVerification from './pages/Register/Otp'
import { UserDashboard, Team, VideoPage, UserTickets } from './pages/User'
import {AdminDashboard, Teams, Notifications, AdminTicket} from './pages/Admin'
import Home from './pages/Home/Home'
import UserDashboardLayout from './components/UserDashboard'
import AdminDashboardLayout from './components/AdminDashboard'
import NotFound from './pages/NotFound'
import ForgotPassword from './pages/Login/ForgotPassword'
import HomeLayout from './components/Home'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeLayout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>
        <Route path="/otp" element={<OTPVerification />} />
        <Route path="/forgot" element={<ForgotPassword />} />
        <Route path='/user' element={<RequireAuthAsUser />}>
          <Route element={<UserDashboardLayout />}>
            <Route path="dashboard" element={<UserDashboard />} />
            <Route path="team" element={<Team />} />
            <Route path="video" element={<VideoPage />} />
            <Route path="tickets" element={<UserTickets />} />
          </Route>
        </Route>
        <Route path='/admin' element={<RequireAuthAsAdmin />}>
          <Route element={<AdminDashboardLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="teams" element={<Teams />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="tickets" element={<AdminTicket />} />
          </Route>
        </Route>
        <Route path='/404' element={<NotFound />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App