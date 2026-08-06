# LinkedIn Prospect Research Agent 🤖

An automated AI-powered sales research agent built with Node.js and Google Gemini (`gemini-2.5-flash`). This application fetches LinkedIn prospect profile data, analyzes key strategic details, generates an executive briefing, and persists the report to disk.

---

## Features
- **Dynamic Command-Line Inputs:** Pass any LinkedIn profile URL directly via CLI arguments.
- **Input Guardrails:** Validates LinkedIn URL structures before making network calls.
- **Google Gemini Integration:** Connects to `gemini-2.5-flash` using `@google/genai` to generate prospect briefings.
- **Report Persistence:** Automatically formats and saves research reports into the `exports/` directory.

---

## Project Structure

```text
linkedin-prospect-agent/
├── .env                  # Secret environment variables (ignored by git)
├── package.json          # Project dependencies & scripts
├── exports/              # Automatically generated output text files
├── src/
│   ├── index.js          # Central pipeline orchestrator
│   ├── config/
│   │   └── env.js        # Environment configuration loader
│   ├── services/
│   │   ├── linkedin.js   # Profile data parser service
│   │   └── ai.js         # Google Gemini AI service integration
│   └── utils/
│       ├── fileSaver.js  # File system persistence utility
│       ├── parser.js     # Text parser and report formatter
│       └── validator.js  # Input URL validation guardrail
└── README.md             # Project documentation