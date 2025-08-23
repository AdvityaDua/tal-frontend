import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { selectUser, updateVideoLinkInSlice, freezeFinalVideo } from "../../features/authSlice"
import { useUpdateVideoLinkMutation, useFreezeVideoMutation } from "../../app/api/userApiSlice"
import { Video, Upload, Eye, CheckCircle, Lock } from "lucide-react"


function VideoPage() {
  const [updateVideoLink, { isLoading }] = useUpdateVideoLinkMutation()
  const [videoLink, setVideoLink] = useState("")
  const [freezeVideo, {isLoading: isFreezing}] = useFreezeVideoMutation()
  const user = useSelector(selectUser)
  const dispatch = useDispatch()
  const [showFreezeModal, setShowFreezeModal] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (videoLink.trim()) {
      try {
        const response = await updateVideoLink(videoLink)
        console.log(response.data)
        if (response.data) {
          dispatch(updateVideoLinkInSlice({ video_link: videoLink }))
          setVideoLink("")
        }
      } catch (error) {
        console.error("Failed to update video link:", error)
      }
    }
  }
  const handleFreezeSubmission = () => {
    setShowFreezeModal(true)
  }
  const videoLinks = user?.video_link || []
  const reversedLinks = [...videoLinks].reverse() 
  const confirmFreeze = async () => {
    const result = await freezeVideo()
    if (result.data) {
      dispatch(freezeFinalVideo())
      setShowFreezeModal(false)
    }
  }
  return (
    <>
      {/* Form Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 px-6 py-4 border-b border-purple-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-600 rounded-lg">
              <Video className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              Submit Your Video Link
            </h2>
          </div>
        </div>

        <div className="p-6">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="videoLink"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                YouTube Link
              </label>
              <div className="relative">
                <input
                  type="url"
                  id="videoLink"
                  value={videoLink}
                  onChange={(e) => setVideoLink(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 pl-12"
                  required
                  disabled={isLoading || user?.video_freeze}
                />
                <Upload className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
              disabled={isLoading}
            >
              <Upload className="h-5 w-5" />
              <span>{isLoading ? "Saving..." : "Save Link"}</span>
            </button>
          </form>
        </div>
      </div>

      {/* Submissions Section */}
      {reversedLinks.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-6">
          <div className="bg-gradient-to-r from-green-50 to-green-100 px-6 py-4 border-b border-green-200">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-600 rounded-lg">
                <CheckCircle className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900">
                Your Submissions
              </h2>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {reversedLinks.map((item, index) => {
              const isLatest = index === 0
              return (
                <div
                  key={index}
                  className={`flex items-center justify-between p-4 rounded-lg border ${isLatest
                    ? "bg-yellow-50 border-yellow-300"
                    : "bg-gray-50 border-gray-200"
                    }`}
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`p-2 rounded-lg ${isLatest ? "bg-yellow-200" : "bg-blue-100"
                        }`}
                    >
                      <Video
                        className={`h-5 w-5 ${isLatest ? "text-yellow-700" : "text-blue-600"
                          }`}
                      />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{item.url}</p>
                      <p className="text-sm text-gray-600">
                        Uploaded on{" "}
                        {new Date(item.added_at).toLocaleDateString()}
                      </p>
                      {isLatest && (
                        <span className="text-xs font-semibold text-yellow-700 bg-yellow-200 px-2 py-1 rounded-full">
                          Latest Submission
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center space-x-2"
                    >
                      <Eye className="h-4 w-4" />
                      <span>View</span>
                    </a>

                    {isLatest && (
                      <button
                        onClick={handleFreezeSubmission}
                        disabled={user.video_freeze}
                        className={`px-4 py-2 rounded-lg transition-colors flex items-center space-x-2 ${user.video_freeze
                          ? "bg-gray-400 cursor-not-allowed text-white"
                          : "bg-red-600 text-white hover:bg-red-700"
                          }`}
                      >
                        <Lock className="h-4 w-4" />
                        <span>{user.video_freeze ? "Video Frozen" : "Freeze Video"}</span>
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
      {showFreezeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Lock className="h-6 w-6 text-yellow-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Freeze Submission</h3>
                  <p className="text-gray-600">You won’t be able to edit this after freezing.</p>
                </div>
              </div>
              <p className="text-gray-700 mb-6">
                Are you sure you want to freeze your latest submission? <br />
                <strong>{reversedLinks[0].url}</strong>
              </p>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowFreezeModal(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmFreeze}
                  className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
                >
                  Freeze Submission
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default VideoPage
