# Spam Detection Web App

A full-stack spam detection project that combines machine learning model training, a FastAPI backend, and a React + Vite frontend. The application authenticates users with Google OAuth, fetches Gmail inbox messages, analyzes them using a trained spam classifier, and displays results in a modern dashboard UI.

## Project Overview

This repository is composed of three main parts:

- `Model_training/`: trains a spam detection model using the Enron dataset and saves the trained model and TF-IDF vectorizer.
- `Backend/`: a FastAPI service that loads the saved model, handles Google OAuth login, fetches Gmail emails, classifies messages as spam or ham, and returns analysis data.
- `frontend/`: a React application built with Vite and Tailwind-style classes that provides login, landing, and dashboard views.

## Key Features

- Machine learning spam classifier using logistic regression and TF-IDF text features.
- Text preprocessing pipeline for cleaning email subjects and body content.
- Google OAuth authentication to securely access Gmail inbox data.
- Real-time email fetching and classification from the Gmail API.
- Dashboard with spam/ham distribution, recent email analysis, sender breakdown, and search.
- Local model persistence via pickle files for fast backend inference.

## Repository Structure

- `Backend/`
  - `app.py`: FastAPI backend and Gmail integration.
  - `preprocess.py`: text cleaning utilities used by both model training and backend inference.
  - `credentials.json`: Google OAuth client credentials (not included in repo).
  - `model.pkl`: trained classifier saved by `Model_training/training.py`.
  - `vectorizer.pkl`: trained TF-IDF vectorizer saved by `Model_training/training.py`.

- `frontend/`
  - `package.json`: frontend dependencies and scripts.
  - `src/App.jsx`: React router setup and page routes.
  - `src/pages/Login.jsx`: login page with Google sign-in.
  - `src/pages/Landing.jsx`: landing page that stores OAuth token.
  - `src/pages/Dashboard.jsx`: analysis dashboard and email table.

- `Model_training/`
  - `enron_spam_data.csv`: dataset used for training.
  - `training.py`: training script for the spam detection model.
  - `predict.py`: simple CLI tool to test model predictions.
  - `preprocess.py`: text cleaning logic used during training.

## Technologies

- Python
- FastAPI
- scikit-learn
- pandas
- pickle
- React
- Vite
- React Router
- Recharts
- Tailwind-style CSS classes
- Google OAuth 2.0

## Setup and Installation

### 1. Create virtual environment and install backend dependencies

```bash
cd Backend
python -m venv venv
venv\Scripts\activate
pip install fastapi uvicorn httpx python-multipart
pip install scikit-learn pandas
```

### 2. Prepare Google OAuth credentials

1. Create a Google Cloud project.
2. Enable the Gmail API.
3. Create OAuth 2.0 credentials for a Web application.
4. Add `http://127.0.0.1:8000/auth/callback` as an authorized redirect URI.
5. Download the credentials JSON and save it as `Backend/credentials.json`.

### 3. Train the model (optional, if `model.pkl` is not yet created)

```bash
cd Model_training
python training.py
```

This script trains a logistic regression classifier and saves `model.pkl` and `vectorizer.pkl` into `Backend/`.

### 4. Start the backend service

```bash
cd Backend
uvicorn app:app --reload --host 127.0.0.1 --port 8000
```

### 5. Install and run the frontend

```bash
cd frontend
npm install
npm run dev
```

Open the app at `http://localhost:5173`.

## How It Works

### Model Training

- `Model_training/training.py` loads `enron_spam_data.csv`.
- It combines email subject and message into a single text field.
- `preprocess.clean_text()` lowers text, strips URLs, emails, digits, punctuation, and extra whitespace.
- A TF-IDF vectorizer is fit on the training text.
- A logistic regression model is trained and evaluated.
- The trained model and vectorizer are saved to `Backend/`.

### Backend Workflow

- `Backend/app.py` loads `model.pkl` and `vectorizer.pkl` on startup.
- User visits `/login`, which builds a Google OAuth authorization URL and redirects to Google.
- Google returns an authorization code to `/auth/callback`.
- The backend exchanges the code for tokens, stores them in session, and redirects to the frontend.
- `/emails` fetches inbox messages from the Gmail API, preprocesses each email, vectorizes it, and predicts spam probability.
- Results include `spam`, `ham`, `total`, and detailed email records.

### Frontend Workflow

- User lands on `/login` and can sign in with Google.
- After OAuth redirect, `/landing` stores the Google access token locally.
- The dashboard requests `/user` and `/emails` from the backend with the access token.
- The dashboard displays counts, charts, and a searchable email list.

## Notes and Important Considerations

- `Backend/credentials.json` is required for Google OAuth but should not be committed to source control.
- If the app is used locally, update `allow_origins` and redirect URIs if you change ports.
- Gmail API access requires consent and proper OAuth scopes (`openid email gmail.readonly`).
- The spam threshold in `app.py` is currently set to `0.6`; adjust if you want a more or less aggressive classification.

## Troubleshooting

- If the frontend cannot access the backend, ensure CORS is enabled and both servers are running.
- If Google OAuth fails, verify the credentials file and redirect URI configuration.
- If the model files are missing, re-run `Model_training/training.py`.

## Future Improvements

- Add token refresh handling to keep the Gmail session active.
- Save classified emails to a database for history and user-specific analytics.
- Improve the classifier with more data, feature engineering, or deep learning.
- Add user authentication beyond Google OAuth, with role-based access.

---

Enjoy building and testing the spam detection platform! If you want, I can also add a short `CONTRIBUTING.md` or API reference guide. 