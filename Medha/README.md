# Medha – AI Chatbot

Medha is an AI-powered chatbot built using React and Google's Gemini API. It provides an interactive interface where users can ask questions and receive AI-generated responses in real time.

## ✨ Features

- **AI-Powered Responses:** Generates answers using Google's Gemini API.
- **Interactive Chat Interface:** Simple and user-friendly chat experience.
- **Persistent Chat History:** Stores conversation history in browser Local Storage, allowing users to access previous chats even after refreshing the page.
- **Mobile Responsive Design:** Adapts to different screen sizes for a smooth experience across desktop, tablet, and mobile devices.
- **Loading Indicator:** Displays a loading state while the AI generates a response.
- **Keyboard Support:** Allows users to submit questions using the Enter key.
- **Custom UI:** Dark-themed interface with gradient-inspired styling.

## 🛠️ Tech Stack

- **Frontend:** React.js
- **Styling:** Tailwind CSS
- **AI Integration:** Google Gemini
- **Storage:** Browser Local Storage
- **Build Tool:** Vite
- **Language:** JavaScript

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/aishwaryamishra2005/Medha.git
```

### 2. Navigate to the Project Directory

```bash
cd Medha
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure the Gemini API Key

Create a `.env` file in the root directory:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key
```

Get your API key from [Google AI Studio](https://aistudio.google.com/apikey).

**Important:** Never upload your `.env` file to GitHub. Add it to `.gitignore`.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 📁 Project Structure

```text
Medha/
├── public/
├── src/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## 🔑 API Integration

Medha uses the `@google/genai` SDK to communicate with Google's Gemini API and generate AI-powered responses.

Install the SDK using:

```bash
npm install @google/genai
```

## 👩‍💻 Author

**Aishwarya Mishra**

B.Tech Computer Science and Engineering

---

*Medha – Your AI-powered conversational assistant.*