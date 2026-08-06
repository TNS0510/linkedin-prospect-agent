# LinkedIn Prospect Research Agent

An AI-powered sales intelligence tool built with Node.js, Express, React, Vite, and Google Gemini API. It accepts a LinkedIn profile URL, analyzes sales positioning, pain points, and hooks, and formats a structured prospect briefing saved locally and rendered live in the browser.

## 🚀 Live Deployments

- **Frontend App (Vercel):** [https://your-vercel-app-name.vercel.app](https://your-vercel-app-name.vercel.app)
- **Backend API (Render):** `https://linkedin-prospect-agent-api.onrender.com`

## 🛠️ Architecture & Tech Stack

- **Frontend:** React (Vite), Lucide Icons, Modern CSS
- **Backend:** Node.js, Express.js, CORS Middleware
- **AI Agent:** `@google/genai` (Gemini 2.5 Flash Model)
- **Persistence:** Local File Storage System (`/exports`)

## ⚡ API Endpoints

### `POST /api/research`
Accepts a JSON payload containing a LinkedIn URL and generates an AI research brief.

**Request Body:**
```json
{
  "url": "[https://www.linkedin.com/in/alex-rivera]"
}