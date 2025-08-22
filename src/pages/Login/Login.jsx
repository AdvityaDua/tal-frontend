import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Lock, Shield, User } from "lucide-react"
import { useAdminLoginMutation, useUserLoginMutation } from '@/app/api/authApiSlice'
import { setCredentials } from "../../features/authSlice"
import { useSelector, useDispatch } from "react-redux"
import { NavLink, replace, useNavigate } from "react-router-dom"

function Login() {
  const token = useSelector((state) => state.auth?.token)
  const user = useSelector((state) => state.auth?.user)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loginType, setLoginType] = useState("user")
  const [error, setError] = useState(null)
  const [userLogin, { isLoading: userLoading, error: userError }] = useUserLoginMutation()
  const [adminLogin, { isLoading: adminLoading, error: adminError }] = useAdminLoginMutation()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    setError(null)
    e.preventDefault()
    try {
      let response
      if (loginType === "user") {
        response = await userLogin({ email, password }).unwrap()
      } else {
        response = await adminLogin({ email, password }).unwrap()
      }
      dispatch(setCredentials({token: response.access_token, user: response.user}))
      return navigate(loginType === "user" ? "/user/dashboard" : "/admin/dashboard", {replace: true})
    } catch (err) {
      setError(err?.data?.error || "Login failed. Please try again.")
      console.error("Login failed:", err)
    }
  }

  useEffect(() => {
  if (token) {
    navigate(user?.is_admin ? "/admin/dashboard" : "/user/dashboard", { replace: true })
  }
}, [token, user, navigate])

  return (
    <div className="flex items-center min-h-screen justify-center">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
          <button
            type="button"
            onClick={() => setLoginType("user")}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md font-medium transition-all ${loginType === "user" ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
              }`}
          >
            <User className="w-4 h-4" />
            User
          </button>
          <button
            type="button"
            onClick={() => setLoginType("admin")}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md font-medium transition-all ${loginType === "admin" ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
              }`}
          >
            <Shield className="w-4 h-4" />
            Admin
          </button>
        </div>

        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
          {loginType === "admin" ? "Admin Login" : "User Login"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-12 h-12 border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-500"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pl-12 h-12 border-gray-200 rounded-lg text-gray-900 placeholder:text-gray-500"
              required
            />
          </div>

          <Button
            type="submit"
            className={`w-full h-12 font-semibold rounded-lg transition-colors ${loginType === "admin"
                ? "bg-red-500 hover:bg-red-600 text-white"
                : "bg-blue-500 hover:bg-blue-600 text-white"
              }`}
              disabled={userLoading || adminLoading}
          >
            {userLoading || adminLoading
              ? "Logging in..."
              : loginType === "admin"
              ? "ADMIN LOGIN"
              : "LOGIN"}
          </Button>
        </form>
        <div className="mt-4 text-center">
          {error && <p className="text-red-500">{error}</p>}
        </div>
        <div className="text-center mt-4">
          <NavLink to="/forgot" className="text-purple-500 hover:text-purple-600 transition-colors font-medium">
            Forgot Password?
          </NavLink>
        </div>
      </div>
    </div>
  )
}


export default Login