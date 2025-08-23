import { useState, useEffect } from 'react'
import { useGetUserQuery } from '../../app/api/userApiSlice'
import { Users, Mail, Phone, School, Video, CheckCircle, XCircle, Crown } from "lucide-react"
import { useDispatch } from 'react-redux'
import { setUser } from '../../features/authSlice'
import { useUpdateUserMutation } from '../../app/api/userApiSlice'
import { X, Trash2, Save, Edit } from "lucide-react"



function Team() {
  const { data: user, isLoading, isFetching } = useGetUserQuery(null, {
    pollingInterval: 15000,
    refetchOnFocus: true,
    refetchOnReconnect: true
  })
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation()

  const dispatch = useDispatch()
  const [userEditingTeam, setUserEditingTeam] = useState(null)
  const [showUserEditModal, setShowUserEditModal] = useState(false)

  useEffect(() => {

    if (user) {
      dispatch(setUser({ user: user }))
    }
  }, [user, dispatch])

  const handleEdit = () => {
    setUserEditingTeam({ ...user, team_members: [...user.team_members] })
    setShowUserEditModal(true)
  }

  const handleUserSaveEdit = async () => {
    try {
      const response = await updateUser(userEditingTeam).unwrap()
      if (response) {
        dispatch(setUser({ user: userEditingTeam }))
        setShowUserEditModal(false)
      }
    } catch (error) {
      console.error("Failed to update user:", error)
    }
  }
  return (
    <>
      {
        isLoading ? (
          <div className='flex items-center justify-center h-full'>
            <p>Loading...</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Team Overview</h2>
                <p className="text-gray-600">Manage your team information and submissions</p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-blue-600 
             bg-blue-50 border border-blue-200 rounded-lg shadow-sm
             hover:bg-blue-100 hover:text-blue-700 hover:border-blue-300
             transition-all"
                  onClick={handleEdit}
                >
                  <Edit className="h-4 w-4" />
                  Edit Team Details
                </button>

                <span
                  className={`flex items-center space-x-1 px-3 py-1 rounded-full text-sm font-medium ${user.is_active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                    }`}
                >
                  {user.is_active ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                  <span>{user.is_active ? "Active" : "Inactive"}</span>
                </span>
              </div>
            </div>

            {/* Team Leader Info */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-lg font-bold">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{user.name}</h3>
                  <p className="text-gray-600">Team Leader</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Email</p>
                      <p className="text-gray-900">{user.email}</p>
                    </div>
                    {user.email_verified && <CheckCircle className="h-4 w-4 text-green-500" />}
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Phone</p>
                      <p className="text-gray-900">{user.phone_number}</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <School className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Institute</p>
                      <p className="text-gray-900">{user.institute_name}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-500">Team Size</p>
                      <p className="text-gray-900">
                        {user.team_members.length + 1} member{user.team_members.length !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Team Members */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>Team Members</span>
              </h3>
              <div className="space-y-3">
                {user.team_members.map((member, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-semibold">
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{member.name}</p>
                        <p className="text-sm text-gray-600">{member.email}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Video Submission */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <Video className="h-5 w-5" />
                <span>Video Submission</span>
              </h3>
              {user?.video_link.length !== 0 ? (
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-4 border border-purple-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Current Submission</p>
                      <p className="text-gray-900 font-medium truncate max-w-md">{user.video_link[user.video_link.length - 1].url}</p>

                    </div>
                    <div className='flex items-center'>
                      <p className="text-sm text-gray-600 p-2">Uploaded on {new Date(user.video_link[user.video_link.length - 1].added_at).toLocaleDateString()}</p>
                      <a
                        href={user.video_link[user.video_link.length - 1].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
                      >
                        <Video className="h-4 w-4" />
                        <span>View Video</span>
                      </a>
                    </div>

                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Video className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                  <p>No video submission yet</p>
                  <p className="text-sm">Upload your team's video to get started</p>
                </div>
              )}
            </div>

            {/* Status Indicators */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex items-center space-x-3">
                  {user.email_verified ? (
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  ) : (
                    <XCircle className="h-8 w-8 text-red-500" />
                  )}
                  <div>
                    <p className="text-sm text-gray-500">Email Status</p>
                    <p className="font-semibold text-gray-900">{user.email_verified ? "Verified" : "Not Verified"}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex items-center space-x-3">
                  {user.video_link.length !== 0 ? (
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  ) : (
                    <XCircle className="h-8 w-8 text-red-500" />
                  )}
                  <div>
                    <p className="text-sm text-gray-500">Submission</p>
                    <p className="font-semibold text-gray-900">{user.video_link.length !== 0 ? "Submitted" : "Pending"}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex items-center space-x-3">
                  {user.video_freeze ? (
                    <CheckCircle className="h-8 w-8 text-green-500" />
                  ) : (
                    <XCircle className="h-8 w-8 text-red-500" />
                  )}
                  <div>
                    <p className="text-sm text-gray-500">Final Submission</p>
                    <p className="font-semibold text-gray-900">{user.video_freeze ? "Submitted" : "Pending"}</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )
      }
      {showUserEditModal && userEditingTeam && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">

            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Edit Profile</h3>
              <button
                onClick={() => setShowUserEditModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={userEditingTeam.name}
                    onChange={(e) =>
                      setUserEditingTeam({ ...userEditingTeam, name: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={userEditingTeam.phone_number}
                    onChange={(e) =>
                      setUserEditingTeam({ ...userEditingTeam, phone_number: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Institute */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Institute Name</label>
                  <input
                    type="text"
                    value={userEditingTeam.institute_name}
                    onChange={(e) =>
                      setUserEditingTeam({ ...userEditingTeam, institute_name: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Team Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Team Name</label>
                  <input
                    type="text"
                    value={userEditingTeam.team_name}
                    onChange={(e) =>
                      setUserEditingTeam({ ...userEditingTeam, team_name: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Team Members */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-2">Team Members</h4>
                <div className="space-y-3">
                  {userEditingTeam.team_members.map((member, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <input
                        type="text"
                        placeholder="Name"
                        value={member.name}
                        onChange={(e) => {
                          const updatedMembers = [...userEditingTeam.team_members];
                          updatedMembers[index].name = e.target.value;
                          setUserEditingTeam({ ...userEditingTeam, team_members: updatedMembers });
                        }}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                      <input
                        type="email"
                        placeholder="Email"
                        value={member.email}
                        onChange={(e) => {
                          const updatedMembers = [...userEditingTeam.team_members];
                          updatedMembers[index].email = e.target.value;
                          setUserEditingTeam({ ...userEditingTeam, team_members: updatedMembers });
                        }}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                      <button
                        onClick={() => {
                          const updatedMembers = userEditingTeam.team_members.filter((_, i) => i !== index);
                          setUserEditingTeam({ ...userEditingTeam, team_members: updatedMembers });
                        }}
                        className="text-red-600 hover:text-red-900 p-2 rounded hover:bg-red-50 transition-colors"
                        disabled={userEditingTeam.team_members.length <= 1}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => {
                    const updatedMembers = [...userEditingTeam.team_members, { name: "", email: "" }];
                    setUserEditingTeam({ ...userEditingTeam, team_members: updatedMembers });
                  }}
                  className="mt-3 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                  disabled={userEditingTeam.team_members.length >= 4}
                >
                  + Add Member
                </button>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  onClick={() => setShowUserEditModal(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUserSaveEdit}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
                  disabled={isUpdating}
                >
                  <Save className="h-4 w-4" />
                  <span>{isUpdating ? "Saving..." : "Save Changes"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Team