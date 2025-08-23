import {
  Video,
  Eye,
  CheckCircle,
  ExternalLink,
  Bell,
  User,
  Mail,
  Phone,
  School,
} from "lucide-react"
import { useSelector } from "react-redux"
import { selectUser } from '../../features/authSlice'
import { useGetNotificationsQuery } from '../../app/api/userApiSlice'

export default function UserDashboard() {

  const userData = useSelector(selectUser)
  const recentSubmission = userData.video_link
  const { data: notifications, isLoading, isFetching } = useGetNotificationsQuery(null, {
    pollingInterval: 15000,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  })

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-800 rounded-xl p-6 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {userData.name.split(" ")[0]}!</h1>
        <p className="text-purple-100">Track your progress in the Thapar Drone Challenge 2025</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Team Members</p>
              <p className="text-2xl font-bold text-gray-900">{userData.team_members.length + 1}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <User className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Submission Status</p>
              <p className="text-2xl font-bold text-green-600">{userData.video_link ? "Submitted" : "Not Submitted"}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Notifications</p>
              <p className="text-2xl font-bold text-yellow-600">{isLoading ? "Loading..." : notifications.filter(n => n).length}</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Bell className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 px-6 py-4 border-b border-indigo-200">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-indigo-600 rounded-lg">
                  <User className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900">User Details</h2>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center space-x-3">
                <User className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Full Name</p>
                  <p className="font-medium text-gray-900">{userData.name}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium text-gray-900">{userData.email}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <School className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Institute</p>
                  <p className="font-medium text-gray-900">{userData.institute_name}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-medium text-gray-900">{userData.phone_number}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {recentSubmission && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-green-50 to-green-100 px-6 py-4 border-b border-green-200">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-600 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900">Recent Submission</h2>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Video className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Latest Video Submission</p>
                    </div>
                  </div>

                  <a
                    href={recentSubmission}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Video</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
              <div className="p-1 bg-yellow-100 rounded">
                <Bell className="h-5 w-5 text-yellow-600" />
              </div>
              <span>Notifications</span>
            </h2>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {
            isLoading || isFetching ? <div className="flex items-center justify-center h-64">
              <div className="p-6 text-gray-500">Loading notifications...</div>
            </div>
              :
              <>
                {notifications.length === 0 && (
                  <div className="p-6 text-gray-500 text-center">No notifications found.</div>
                )}
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-6 hover:bg-gray-50 transition-colors`}
                  >
                    <div className="flex items-start space-x-4">
                      <div
                        className={`p-2 rounded-lg bg-blue-100"`}
                      >
                        <Bell className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className={`text-sm font-medium text-gray-700`}>
                            {notification.title}
                          </p>
                          <p className="text-xs text-gray-500">{new Date(notification.created_at).toLocaleString()}</p>
                        </div>

                        <div className="flex items-center justify-between">
                          <p className="mt-1 text-sm text-gray-600">{notification.message}</p>
                          <p className="text-xs text-gray-500">To: {notification.user === "all" ? "Everyone" : "Me"}</p>
                        </div>

                      </div>
                    </div>
                  </div>
                ))}
              </>
          }
        </div>
      </div>
    </div>
  )
}
