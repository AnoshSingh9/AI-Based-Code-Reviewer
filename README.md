# AI Code Reviewer

AI Code Reviewer is a full-stack web application that allows users to submit code and receive **AI-powered, level-based code reviews**.  
The system evaluates code quality, suggests improvements, and shows how the same code would look if written by a more experienced developer.

This project focuses on **real AI integration**, secure authentication, and clean backend practices.

---

## Features

- User authentication with encrypted passwords
- JWT-based authorization using HTTP-only cookies
- Protected routes for authenticated users
- AI-powered code review based on user skill level
- Percentage-based code quality scoring
- Clear improvement suggestions
- Edited recommendations for better practices
- Optimized version of the code written at a higher standard
- Markdown-safe JSON parsing to handle AI responses
- Clean, modern UI built with Tailwind CSS
- Server-side rendering using EJS templates

---

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Tokens)
- Bcrypt

### AI
- Groq API (OpenAI-compatible LLM)

### Frontend
- EJS
- Tailwind CSS

---

## Project Structure

```
ai-code-reviewer/
├── views/
│   ├── index.ejs
│   ├── login.ejs
│   ├── signup.ejs
│   ├── main.ejs
│   └── result.ejs
├── ai.js
├── db.js
├── index.js
├── .env.example
├── .gitignore
├── package.json
└── package-lock.json
```


---

## How It Works

1. User signs up and selects their experience level
2. User logs in and receives a JWT stored in an HTTP-only cookie
3. User submits code from the main page
4. Backend sends the code and user level to the AI model
5. AI returns structured JSON containing:
   - Code quality percentage
   - Improvement suggestions
   - Edited recommendations
   - Optimized version of the code
6. Response is sanitized and parsed safely
7. Result is rendered on the result page

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ai-code-reviewer.git
cd ai-code-reviewer
```
2. Install dependencies
```npm install```
3. Setup environment variables
Create a .env file in the root directory:

GROQ_API_KEY=your_api_key_here
You can refer to .env.example.

4. Run the application
```node index.js```
App will run at:
```http://localhost:3000```

## Security Notes
1. Passwords are hashed using bcrypt
2. JWT tokens are stored in HTTP-only cookies
3. Environment variables are not committed to GitHub
4. AI responses are sanitized before JSON parsing

## Why This Project
### This project goes beyond basic CRUD apps and demonstrates:

1. Real-world AI integration
2. Secure authentication flow
3. Defensive programming against unreliable AI output
4. Clean backend and UI separation

## Future Improvements
1. Save code review history per user
2. Add syntax highlighting for reviewed code
3. Multiple AI model fallback support
4. Rate limiting and usage tracking
5. Deployment to cloud platforms

## License
This project is open-source and intended for learning and demonstration purposes.
