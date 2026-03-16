# ⬡ TestForge — AI-Powered QA Test Case Generator

Generate comprehensive software QA functional test cases from natural language descriptions or Python code using OpenAI GPT-4o and a Flask backend.

---

## 🗂 Project Structure

```
testcase-generator/
├── backend/
│   ├── app.py              # Flask API server
│   ├── requirements.txt    # Python dependencies
│   └── .env.example        # Environment variables template
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js
    │   ├── App.css
    │   └── components/
    │       ├── Header.js
    │       ├── InputPanel.js
    │       └── TestCaseResults.js
    └── package.json
```

---

## ⚙️ Setup & Running

### 1. Backend (Flask + OpenAI)

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up your OpenAI API key
cp .env.example .env
# Edit .env and add your key:
# OPENAI_API_KEY=sk-...

# Run the server
python app.py
# Runs on http://localhost:5000
```

### 2. Frontend (React)

```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm start
# Runs on http://localhost:3000
```

> The React app proxies `/api/*` requests to `http://localhost:5000` automatically.

---

## 🔌 API Endpoints

### `POST /api/generate/description`
Generate test cases from a natural language description.

**Request:**
```json
{
  "description": "A login form that accepts email and password..."
}
```

### `POST /api/generate/code`
Generate test cases from a Python function or module.

**Request:**
```json
{
  "code": "def calculate_discount(price, pct): ...",
  "context": "Used in e-commerce checkout (optional)"
}
```

### `GET /api/health`
Health check endpoint.

---

## ✨ Features

- **Dual input modes**: Natural language or Python code
- **Comprehensive coverage**: Positive, Negative, Edge Case, Boundary test cases
- **Rich UI**: Filter by category, search, expand/collapse cards
- **Export**: Download as JSON or copy to clipboard
- **GPT-4o powered**: Uses OpenAI's latest model with structured JSON output

---

## 🔑 Getting an OpenAI API Key

1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign up / log in
3. Navigate to **API Keys** → **Create new secret key**
4. Copy and paste into your `.env` file
