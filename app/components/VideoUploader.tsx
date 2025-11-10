'use client'

import { useState, useEffect } from 'react'

interface VideoUploaderProps {
  initialVideo: Blob | null
}

export default function VideoUploader({ initialVideo }: VideoUploaderProps) {
  const [video, setVideo] = useState<Blob | null>(initialVideo)
  const [videoUrl, setVideoUrl] = useState<string>('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [privacy, setPrivacy] = useState<'public' | 'private' | 'unlisted'>('public')
  const [isUploading, setIsUploading] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<string>('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    if (initialVideo) {
      setVideo(initialVideo)
      const url = URL.createObjectURL(initialVideo)
      setVideoUrl(url)
      return () => URL.revokeObjectURL(url)
    }
  }, [initialVideo])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setVideo(file)
      if (videoUrl) URL.revokeObjectURL(videoUrl)
      const url = URL.createObjectURL(file)
      setVideoUrl(url)
    }
  }

  const handleAuth = async () => {
    try {
      const response = await fetch('/api/youtube/auth')
      const data = await response.json()
      if (data.authUrl) {
        window.location.href = data.authUrl
      }
    } catch (error) {
      setUploadStatus('Authentication failed. Please check your API credentials.')
    }
  }

  const checkAuthStatus = async () => {
    try {
      const response = await fetch('/api/youtube/auth-status')
      const data = await response.json()
      setIsAuthenticated(data.authenticated)
    } catch (error) {
      console.error('Auth check failed:', error)
    }
  }

  useEffect(() => {
    checkAuthStatus()
  }, [])

  const handleUpload = async () => {
    if (!video || !title) {
      setUploadStatus('Please provide a video and title')
      return
    }

    setIsUploading(true)
    setUploadStatus('Preparing upload...')

    const formData = new FormData()
    formData.append('video', video)
    formData.append('title', title)
    formData.append('description', description)
    formData.append('privacy', privacy)

    try {
      const response = await fetch('/api/youtube/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (response.ok) {
        setUploadStatus(`Success! Video uploaded: ${data.videoUrl}`)
      } else {
        setUploadStatus(`Upload failed: ${data.error}`)
      }
    } catch (error) {
      setUploadStatus('Upload failed. Please try again.')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="space-y-6">
      {!isAuthenticated && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
          <p className="text-yellow-800 mb-3">
            You need to authenticate with YouTube to upload videos.
          </p>
          <button
            onClick={handleAuth}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            Connect to YouTube
          </button>
          <p className="text-sm text-yellow-700 mt-3">
            Note: YouTube API credentials must be configured in environment variables.
          </p>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Video File
        </label>
        {videoUrl ? (
          <div className="space-y-2">
            <video
              src={videoUrl}
              controls
              className="w-full rounded-lg border border-gray-300 shadow-lg"
            />
            <button
              onClick={() => {
                setVideo(null)
                setVideoUrl('')
              }}
              className="text-sm text-red-600 hover:text-red-800"
            >
              Remove video
            </button>
          </div>
        ) : (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <input
              type="file"
              accept="video/*"
              onChange={handleFileSelect}
              className="hidden"
              id="video-upload"
            />
            <label
              htmlFor="video-upload"
              className="cursor-pointer text-purple-600 hover:text-purple-800 font-semibold"
            >
              Click to upload video
            </label>
            <p className="text-gray-500 text-sm mt-2">
              or use the video created in the previous step
            </p>
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Video Title *
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          placeholder="Enter video title..."
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          placeholder="Enter video description..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Privacy Setting
        </label>
        <select
          value={privacy}
          onChange={(e) => setPrivacy(e.target.value as any)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        >
          <option value="public">Public</option>
          <option value="unlisted">Unlisted</option>
          <option value="private">Private</option>
        </select>
      </div>

      <button
        onClick={handleUpload}
        disabled={isUploading || !video || !title || !isAuthenticated}
        className={`w-full py-4 px-6 rounded-lg text-white font-semibold text-lg transition-all ${
          isUploading || !video || !title || !isAuthenticated
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-red-600 hover:bg-red-700 active:scale-95'
        }`}
      >
        {isUploading ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Uploading to YouTube...
          </span>
        ) : (
          'Upload to YouTube'
        )}
      </button>

      {uploadStatus && (
        <div
          className={`p-4 rounded-lg ${
            uploadStatus.includes('Success')
              ? 'bg-green-50 text-green-800 border border-green-200'
              : uploadStatus.includes('failed')
              ? 'bg-red-50 text-red-800 border border-red-200'
              : 'bg-blue-50 text-blue-800 border border-blue-200'
          }`}
        >
          {uploadStatus}
        </div>
      )}
    </div>
  )
}
