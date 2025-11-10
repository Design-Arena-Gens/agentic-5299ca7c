'use client'

import { useState } from 'react'
import VideoCreator from './components/VideoCreator'
import VideoUploader from './components/VideoUploader'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'create' | 'upload'>('create')
  const [createdVideo, setCreatedVideo] = useState<Blob | null>(null)

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-white mb-4 text-center">
          Automated Video Creator & Uploader
        </h1>
        <p className="text-gray-300 text-center mb-8">
          Create stunning videos and upload them to YouTube automatically
        </p>

        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('create')}
              className={`flex-1 py-4 px-6 text-lg font-semibold transition-colors ${
                activeTab === 'create'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Create Video
            </button>
            <button
              onClick={() => setActiveTab('upload')}
              className={`flex-1 py-4 px-6 text-lg font-semibold transition-colors ${
                activeTab === 'upload'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Upload to YouTube
            </button>
          </div>

          <div className="p-8">
            {activeTab === 'create' && (
              <VideoCreator
                onVideoCreated={(video) => {
                  setCreatedVideo(video)
                  setActiveTab('upload')
                }}
              />
            )}
            {activeTab === 'upload' && (
              <VideoUploader initialVideo={createdVideo} />
            )}
          </div>
        </div>

        <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
          <h2 className="text-2xl font-bold mb-4">Features</h2>
          <ul className="space-y-2">
            <li className="flex items-start">
              <span className="text-purple-400 mr-2">✓</span>
              <span>Create custom videos with text overlays, backgrounds, and animations</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-400 mr-2">✓</span>
              <span>Multiple video templates and styles</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-400 mr-2">✓</span>
              <span>Direct upload to YouTube with OAuth authentication</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-400 mr-2">✓</span>
              <span>Automated workflow from creation to publishing</span>
            </li>
          </ul>
        </div>
      </div>
    </main>
  )
}
