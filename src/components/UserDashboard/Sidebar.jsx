import { Home, Users, VideoIcon, LogOut, Ticket } from "lucide-react"
import { useSelector } from "react-redux"
import { NavLink } from "react-router-dom"
import { selectUser } from "../../features/authSlice"
import { useNavigate } from "react-router-dom"
import { useLogoutMutation } from "../../app/api/authApiSlice"
import { useDispatch } from "react-redux"
import { removeCredentials } from "../../features/authSlice"


const sidebarItems = [
  { id: "dashboard", label: "Dashboard", icon: Home, href: "/user/dashboard" },
  { id: "team", label: "Team Details", icon: Users, href: "/user/team" },
  { id: "video", label: "Video Link", icon: VideoIcon, href: "/user/video" },
  { id: "tickets", label: "Support Tickets", icon: Ticket, href: "/user/tickets" }
]


export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const user = useSelector(selectUser)
  const dispatch = useDispatch()
  const [logout, { isLoading }] = useLogoutMutation()
  const navigate = useNavigate()

  const onLogout = async () => {
    try {
      const result = await logout().unwrap()
    } catch (error) {
      console.error("Logout failed:", error)
    } finally {
      dispatch(removeCredentials());
      return navigate("/login");
    }
  }
  return (
    <>
      <div
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:shadow-none lg:border-r lg:h-screen
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex flex-col h-full">

          <div className="p-6 border-b">
            <h1 className="text-xl font-bold text-gray-900">
              <span className="text-yellow-500">TDC</span> Dashboard
            </h1>
          </div>

          <nav className="flex-1 p-4 space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.id}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${isActive
                      ? "bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 border border-purple-200"
                      : "text-gray-700 hover:bg-gray-100"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon className={`h-5 w-5 ${isActive ? "text-purple-600" : "text-gray-500"}`} />
                      <span className={`font-medium ${isActive ? "text-purple-700" : ""}`}>{item.label}</span>
                    </>
                  )}
                </NavLink>
              )
            })}
          </nav>

          <div className="p-4 border-t space-y-4">
            <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors text-gray-700 hover:bg-red-50 hover:text-red-600" disabled={isLoading} onClick={onLogout}>
              <LogOut className="h-5 w-5 text-gray-500 hover:text-red-500" />
              <span className="font-medium">{isLoading ? "Logging out..." : "Logout"}</span>
            </button>

            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-semibold">{user?.name?.charAt(0)}</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-500">User</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </>
  )
}