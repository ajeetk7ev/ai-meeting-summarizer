# AI Meeting Summarizer

A web app to generate AI-powered meeting summaries from transcripts, with the ability to edit, preview, and share summaries via email.

---

## 📸 Screenshots

![Screenshot 1](public/screenshots/screenshot1.png)  
![Screenshot 2](public/screenshots/screenshot2.png)  

---

## 🚀 Features

- Upload or paste meeting transcripts (PDF or text).  
- Generate AI-based summaries using custom prompts.  
- Real-time editing and Markdown preview in a dialog, similar to GitHub README editor.  
- Send the summary via email using Nodemailer.  
- Dark mode supported.  
- Clean and modern UI using ShadCN/UI and TailwindCSS.

---

## 🛠 Tech Stack

- **Frontend:** React, Next.js 15, TailwindCSS, ShadCN/UI  
- **Backend:** Next.js API routes, Nodemailer  
- **AI Integration:** GEMINI API (for summarization)  
- **File Handling:** PDF and text uploads  
- **Pdf Parsing:** pdf2json  

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ 
- **npm/pnpm** package manager
- **Git** version control

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/smartscribe.git
cd smartscribe
```

2. **Install dependencies**
```bash
pnpm install
# or
npm install
```

3. **Environment Setup**
```bash
cp .env.example 
```

4. **Configure environment variables** (see Environment Variables section)


5. **Run development server**
```bash
pnpm dev
# or
npm run dev
```

7. **Open your browser**
```
http://localhost:3000
```

## 🔧 Environment Variables

Create a `.env` file in your project root:

```env
# Gemini
GEMINI_API_KEY="your-api-key"
# Nodemailer
MAIL_USER="your-mail-user"
MAIL_PASS="your-mail-pass"

