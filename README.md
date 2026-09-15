# Intern Management API

A RESTful API for managing intern onboarding, tracking, and communication — built with Express.js and Docker.

## ✨ Features

- 👤 Intern profile management (CRUD)
- 📧 Automated email notifications (onboarding, updates)
- 🔐 Middleware-based request validation & auth
- 🐳 Dockerized setup for easy deployment

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Architecture:** MVC (Controllers, Models, Routes, Services)
- **Containerization:** Docker & Docker Compose
- **Email:** Template-based notifications

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Docker & Docker Compose

### Installation

\`\`\`bash
git clone https://github.com/firass99/intern-management-api.git
cd intern-management-api
npm install
\`\`\`

### Environment Variables

Copy the example env file and fill in your own values:

\`\`\`bash
cp .env.example .env
\`\`\`

### Running with Docker

\`\`\`bash
docker-compose up --build
\`\`\`

### Running locally

\`\`\`bash
npm start
\`\`\`

## 📁 Project Structure

\`\`\`
intern-management-api/
├── Controllers/       # Request handlers
├── Models/             # Data models/schemas
├── Routes/              # API route definitions
├── Services/            # Business logic
├── Middleware/          # Auth & validation
├── config/               # App configuration
├── templates/emails/     # Email templates
└── app.js               # App entry point
\`\`\`

## 📄 License

MIT

## 👤 Author

**Firas** — [@firass99](https://github.com/firass99)
