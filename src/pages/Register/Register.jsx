import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { User, Phone, Building, Mail, Lock, Plus, X, Group } from "lucide-react"
import { useRegisterMutation } from "../../app/api/authApiSlice"



const Register = () => {
  const [teamMembers, setTeamMembers] = useState([{ id: 1, name: "", email: "" }])
  const [message, setMessage] = useState("")
  const [isError, setIsError] = useState(false)
  const [otpModalOpen, setOtpModalOpen] = useState(false)
  const [otp, setOtp] = useState("")

  const [register, { isLoading }] = useRegisterMutation()
  const navigate = useNavigate()

  const [teamLead, setTeamLead] = useState({
    name: "",
    phone_number: "",
    institute_name: "",
    email: "",
    password: "",
    team_name: "",
  })

  const addTeamMember = () => {
    if (teamMembers.length < 4) {
      const newId = Math.max(...teamMembers.map((m) => m.id)) + 1
      setTeamMembers([...teamMembers, { id: newId, name: "", email: "" }])
    }
  }

  const removeTeamMember = (id) => {
    if (teamMembers.length > 1) {
      setTeamMembers(teamMembers.filter((member) => member.id !== id))
    }
  }

  const updateTeamMember = (id, field, value) => {
    setTeamMembers(
      teamMembers.map((member) => (member.id === id ? { ...member, [field]: value } : member))
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage("")
    try {
      const response = await register({
        name: teamLead.name,
        phone_number: teamLead.phone_number,
        institute_name: teamLead.institute_name,
        email: teamLead.email,
        password: teamLead.password,
        team_name: teamLead.team_name,
        team_members: teamMembers,
      }).unwrap()

      setMessage("Registration successful! Redirecting.")
      setIsError(false)
      return navigate("/otp", {state: {from: 'register', email: teamLead.email}})
    } catch (error) {
      console.error("Registration failed:", error)
      setMessage(error?.data?.detail || "Registration failed. Please try again.")
      setIsError(true)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-purple-50 to-blue-50">
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] p-4">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Join the Challenge</h2>
            <p className="text-gray-600">Create your team below</p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-xl p-8 space-y-8"
          >
            {/* Team Lead Section */}
            <div>
              <h3 className="text-xl font-semibold text-blue-600 mb-6 flex items-center gap-2">
                <User className="w-5 h-5" /> Team Lead Details
              </h3>
              <div className="space-y-4">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={teamLead.name}
                    onChange={(e) => setTeamLead({ ...teamLead, name: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 border rounded-lg"
                    required
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={teamLead.phone_number}
                    onChange={(e) => setTeamLead({ ...teamLead, phone_number: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 border rounded-lg"
                    required
                  />
                </div>
                <div className="relative">
                  <Group className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Team Name"
                    value={teamLead.team_name}
                    onChange={(e) => setTeamLead({ ...teamLead, team_name: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 border rounded-lg"
                    required
                  />
                </div>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Institute Name"
                    value={teamLead.institute_name}
                    onChange={(e) => setTeamLead({ ...teamLead, institute_name: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 border rounded-lg"
                    required
                  />
                </div>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={teamLead.email}
                    onChange={(e) => setTeamLead({ ...teamLead, email: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 border rounded-lg"
                    required
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="password"
                    placeholder="Password"
                    value={teamLead.password}
                    onChange={(e) => setTeamLead({ ...teamLead, password: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 border rounded-lg"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Team Members */}
            <div>
              <h3 className="text-xl font-semibold text-blue-600 mb-6">Team Members</h3>
              <div className="space-y-4">
                {teamMembers.map((member, index) => (
                  <div key={member.id} className="flex gap-3 items-center">
                    <div className="relative flex-1">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        placeholder={`Member ${index + 1} Name`}
                        value={member.name}
                        onChange={(e) => updateTeamMember(member.id, "name", e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border rounded-lg"
                        required
                      />
                    </div>
                    <div className="relative flex-1">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="email"
                        placeholder={`Member ${index + 1} Email`}
                        value={member.email}
                        onChange={(e) => updateTeamMember(member.id, "email", e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border rounded-lg"
                        required
                      />
                    </div>
                    {teamMembers.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeTeamMember(member.id)}
                        className="p-3 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}

                {teamMembers.length < 4 && (
                  <button
                    type="button"
                    onClick={addTeamMember}
                    className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-purple-400 hover:text-purple-600 flex items-center justify-center gap-2"
                  >
                    <Plus className="w-5 h-5" /> Add Another Member
                  </button>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700"
              disabled={isLoading}
            >
              {isLoading ? "Registering..." : "Register Team"}
            </button>

            {message && (
              <p className={`text-center mt-2 ${isError ? "text-red-500" : "text-green-600"}`}>
                {message}
              </p>
            )}
          </form>
        </div>
      </div>

      {/* OTP Modal */}
      {otpModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">Enter OTP</h3>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full border rounded-lg p-3 mb-4"
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setOtpModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleVerifyOtp}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                disabled={otpLoading}
              >
                {otpLoading ? "Verifying..." : "Verify OTP"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Register
