import { Menu, X } from "lucide-react"
import { useLocation } from "react-router-dom"

const sidebarItems = [
  { id: "dashboard", label: "Dashboard", path: "/user/dashboard" },
  { id: "team", label: "Team Details", path: "/user/team" },
  { id: "video", label: "Video Link", path: "/user/video" },
  { id: "tickets", label: "Support Tickets", path: "/user/tickets" },
]


export default function Navbar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation()

  const currentItem = sidebarItems.find((item) => item.path === location.pathname)
  const pageTitle = currentItem?.label || "Dashboard"

  return (
    <div className= "px-4 py-3 lg:px-6 lg:py-4">
      {/* Mobile Header with Breadcrumb */}
      <div className="lg:hidden bg-white shadow-sm border-b px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-md transition-colors"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <div className="flex items-center space-x-2 text-sm">
              <span className="text-gray-500">Dashboard</span>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900 font-medium">{currentItem?.label}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Header */}
      <div className="hidden lg:block mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{pageTitle}</h1>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <span>Dashboard</span>
          <span>/</span>
          <span className="text-purple-600 font-medium">{currentItem?.label}</span>
        </div>
      </div>

      {/* Mobile Title */}
      <div className="lg:hidden mb-6 mt-3 px-2">
        <h1 className="text-2xl font-bold text-gray-900">{pageTitle}</h1>
      </div>
    </div>
  )
}
