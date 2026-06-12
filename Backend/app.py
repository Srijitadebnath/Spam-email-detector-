from fastapi import FastAPI, Request
from fastapi.responses import RedirectResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.sessions import SessionMiddleware

import pickle
import os
import httpx
import json
import secrets
import hashlib
import base64
import sys

sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from preprocess import clean_text

os.environ["OAUTHLIB_INSECURE_TRANSPORT"] = "1"

app = FastAPI()

app.add_middleware(
    SessionMiddleware,
    secret_key="change_this_to_random_string",
    same_site="lax",
    https_only=False,
    max_age=3600
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

REDIRECT_URI = "http://127.0.0.1:8000/auth/callback"

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
model = pickle.load(open(os.path.join(BASE_DIR, "model.pkl"), "rb"))
vectorizer = pickle.load(open(os.path.join(BASE_DIR, "vectorizer.pkl"), "rb"))

print("✅ Model loaded!")


@app.get("/")
def home():
    return {"message": "Backend running 🚀"}


@app.get("/login")
def login(request: Request):
    code_verifier = secrets.token_urlsafe(64)
    code_challenge = base64.urlsafe_b64encode(
        hashlib.sha256(code_verifier.encode()).digest()
    ).rstrip(b'=').decode()

    request.session["code_verifier"] = code_verifier

    with open(os.path.join(BASE_DIR, "credentials.json")) as f:
        creds_json = json.load(f)

    client_id = creds_json["web"]["client_id"]

    auth_url = (
        "https://accounts.google.com/o/oauth2/v2/auth"
        f"?client_id={client_id}"
        f"&redirect_uri={REDIRECT_URI}"
        "&response_type=code"
        "&scope=openid%20email%20https://www.googleapis.com/auth/gmail.readonly"
        "&access_type=offline"
        "&prompt=consent"
        f"&code_challenge={code_challenge}"
        "&code_challenge_method=S256"
    )

    return RedirectResponse(auth_url)


@app.get("/auth/callback")
def callback(request: Request, code: str, state: str = None, error: str = None):
    if error:
        return JSONResponse({"error": error}, status_code=400)

    with open(os.path.join(BASE_DIR, "credentials.json")) as f:
        creds_json = json.load(f)

    client_id = creds_json["web"]["client_id"]
    client_secret = creds_json["web"]["client_secret"]
    token_uri = creds_json["web"]["token_uri"]

    code_verifier = request.session.get("code_verifier")

    if not code_verifier:
        return JSONResponse({"error": "Session expired. Please login again."}, status_code=400)

    response = httpx.post(token_uri, data={
        "code": code,
        "client_id": client_id,
        "client_secret": client_secret,
        "redirect_uri": REDIRECT_URI,
        "grant_type": "authorization_code",
        "code_verifier": code_verifier,
    })

    token_data = response.json()

    if "error" in token_data:
        return JSONResponse({"error": token_data}, status_code=400)

    request.session["credentials"] = token_data
    request.session["authenticated"] = True

    return RedirectResponse(f"http://localhost:5173/landing?token={token_data['access_token']}&new=1")




@app.get("/logout")
def logout(request: Request):
    request.session.clear()
    return RedirectResponse("http://localhost:5173/login")


@app.get("/user")
def get_user(request: Request):
    # Try header first, then session
    auth_header = request.headers.get("Authorization")
    if auth_header and auth_header.startswith("Bearer "):
        access_token = auth_header.split(" ")[1]
    else:
        token_data = request.session.get("credentials")
        if not token_data:
            return {"status": "not_logged_in", "email": None}
        access_token = token_data.get("access_token")

    try:
        response = httpx.get(
            "https://www.googleapis.com/oauth2/v2/userinfo",
            headers={"Authorization": f"Bearer {access_token}"}
        )
        info = response.json()
        return {
            "status": "logged_in",
            "email": info.get("email"),
            "name": info.get("name"),
            "picture": info.get("picture"),
        }
    except Exception as e:
        return {"status": "error", "detail": str(e)}


@app.get("/emails")
def get_emails(request: Request):
    # Try header first, then session
    auth_header = request.headers.get("Authorization")
    if auth_header and auth_header.startswith("Bearer "):
        access_token = auth_header.split(" ")[1]
    else:
        token_data = request.session.get("credentials")
        if not token_data:
            return JSONResponse({"error": "Not logged in"}, status_code=401)
        access_token = token_data.get("access_token")

    try:
        headers = {"Authorization": f"Bearer {access_token}"}

        r = httpx.get(
            "https://gmail.googleapis.com/gmail/v1/users/me/messages",
            headers=headers,
            params={"maxResults": 20, "labelIds": "INBOX"}
        )
        messages = r.json().get("messages", [])

        emails = []
        for msg in messages:
            data = httpx.get(
                f"https://gmail.googleapis.com/gmail/v1/users/me/messages/{msg['id']}",
                headers=headers,
                params={"format": "full"}
            ).json()

            hdrs = data.get("payload", {}).get("headers", [])
            subject = next((h["value"] for h in hdrs if h["name"] == "Subject"), "(No Subject)")
            sender = next((h["value"] for h in hdrs if h["name"] == "From"), "Unknown")
            snippet = data.get("snippet", "")

            cleaned = clean_text(subject + " " + snippet)
            vec = vectorizer.transform([cleaned])
            prob = model.predict_proba(vec)[0][1]
            label = "spam" if prob > 0.6 else "ham"

            emails.append({
                "id": msg["id"],
                "subject": subject,
                "sender": sender,
                "snippet": snippet,
                "label": label,
                "spam_probability": round(float(prob), 2)
            })

        spam_count = sum(1 for e in emails if e["label"] == "spam")
        ham_count = len(emails) - spam_count

        return {
            "total": len(emails),
            "spam": spam_count,
            "ham": ham_count,
            "emails": emails
        }

    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)