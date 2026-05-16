# Project Analysis: Image Converter

## Architecture Overview
- **Backend**: Express.js REST API
  - Handles image upload via Multer.
  - Converts images using Sharp.
  - Stores files locally in temporary session folders.
  - Periodic cleanup task runs every 1 minute to delete 5-minute-old sessions.
  - Zips files using Archiver.
- **Frontend**: React + Vite
  - Uses Tailwind CSS v3 for a sleek dark mode UI.
  - Modular components: Uploader, FileList, Settings, Layout.
  - State management uses React hooks.
  - Uses Blob URLs if needed, but defaults to direct backend downloading to save browser memory for batch conversions.
- **Storage Strategy**: Local filesystem `/tmp/image-converter-sessions/` or similar. No database is used (MongoDB removed per user request).

## Technical Debt & Next Steps
- Implement backend scaffolding.
- Implement frontend scaffolding and dark mode configuration.
- Connect file upload dropzone.
- Establish websocket or polling for real-time progress updates.

## Recent Changes
- Project initialized.
- MongoDB removed from architecture.
- Tailwind CSS v3 confirmed for styling.
