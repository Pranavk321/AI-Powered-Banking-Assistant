# AI-Powered Banking Assistant

A beginner-friendly AI project with a React + Vite frontend and Django REST backend.
It uses **TF-IDF + cosine similarity** to retrieve the most relevant answer from a small banking FAQ knowledge base. No paid API key is required.

## Features
- Banking FAQ chatbot with retrieval-based AI responses
- Similarity score and matched FAQ source shown for transparency
- Transaction summary endpoint with demo data
- Modern responsive React UI
- Django REST API with CORS configured for local development

> This is an educational demo, not a real banking system. Do not enter real account details or credentials.

## Tech stack
- Frontend: React, Vite, Axios, Lucide React
- Backend: Python, Django, Django REST Framework, scikit-learn
- AI method: TF-IDF vectorization + cosine similarity (retrieval-based NLP)

## Run the backend (Windows)
1. Install Python 3.10+.
2. Open terminal in `backend`.
3. Create and activate a virtual environment:
   ```bash
   py -m venv venv
   venv\Scripts\activate
   ```
4. Install packages:
   ```bash
   pip install -r requirements.txt
   ```
5. Start server:
   ```bash
   py manage.py runserver
   ```
   API runs at `http://127.0.0.1:8000/`.

## Run the frontend
1. Install Node.js LTS.
2. Open another terminal in `frontend`.
3. Install and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the Vite URL shown in terminal, usually `http://localhost:5173/`.

## API endpoints
- `GET /api/health/` — backend status
- `POST /api/chat/` — AI FAQ retrieval; JSON body: `{ "message": "How do I transfer money?" }`
- `GET /api/transactions/summary/` — sample transaction summary

## How the AI works
1. Each FAQ question and answer is part of the knowledge base.
2. The user's question is combined with FAQ questions and converted into TF-IDF vectors.
3. Cosine similarity ranks FAQ entries by similarity to the user's question.
4. The best match is returned if it passes a confidence threshold; otherwise the bot asks the user to rephrase.
5. This is retrieval-based NLP, not a generative LLM. Explain that distinction honestly in a project review.

## Suggested review explanation
“I developed an AI-powered banking assistant using React and Django REST Framework. The AI component uses TF-IDF to represent text and cosine similarity to retrieve the most relevant banking FAQ for a user's natural-language query. The application also provides a demo transaction summary. It is an educational prototype and does not connect to real bank accounts.”

## GitHub
Create a new repository named `AI-Powered-Banking-Assistant`, extract this ZIP, then push the project files. Do not upload virtual environments, `node_modules`, passwords, or real user data.
