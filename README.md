# Automated Video Creator & Uploader

A web-based application for creating and uploading videos automatically to YouTube and other platforms.

## Features

- **Video Creation**: Create custom videos with:
  - Text overlays with customizable fonts and colors
  - Custom background colors
  - Multiple animation effects (fade, slide, zoom)
  - Adjustable duration (3-30 seconds)
  - Real-time preview

- **YouTube Upload**:
  - Direct upload to YouTube via OAuth
  - Set video privacy (public, unlisted, private)
  - Add titles and descriptions
  - Automated workflow

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure YouTube API credentials:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one
   - Enable the YouTube Data API v3
   - Create OAuth 2.0 credentials (Web application)
   - Add authorized redirect URI: `http://localhost:3000/api/youtube/callback`
   - Copy `.env.example` to `.env` and add your credentials

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Create a Video**:
   - Enter your text content
   - Customize font size and colors
   - Choose background color
   - Set video duration
   - Select animation type
   - Click "Generate Video"

2. **Upload to YouTube**:
   - Connect to YouTube (first time only)
   - Add video title and description
   - Choose privacy setting
   - Click "Upload to YouTube"

## Deployment to Vercel

1. Deploy to Vercel:
```bash
vercel deploy --prod
```

2. Add environment variables in Vercel dashboard:
   - `YOUTUBE_CLIENT_ID`
   - `YOUTUBE_CLIENT_SECRET`
   - `YOUTUBE_REDIRECT_URI` (use your production URL)

3. Update your Google OAuth redirect URI to include your production URL

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **UI**: React, Tailwind CSS
- **Video Creation**: HTML5 Canvas API, MediaRecorder API
- **Upload**: Google APIs (YouTube Data API v3)
- **Authentication**: OAuth 2.0

## License

MIT
