import pandas as pd
import pickle
import sys
import os
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report

# Add parent folder to path so preprocess can be found
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from preprocess import clean_text

print("🚀 Loading dataset...")

# ── LOAD ──────────────────────────────────────
df = pd.read_csv("enron_spam_data.csv")

# ── PREPARE ───────────────────────────────────
df = df[['Subject', 'Message', 'Spam/Ham']]

# Combine subject + message
df['text'] = df['Subject'].fillna('') + " " + df['Message'].fillna('')

# Labels: spam=1, ham=0
df['label'] = df['Spam/Ham'].str.lower().map({'spam': 1, 'ham': 0})

# Drop any bad rows
df = df.dropna(subset=['label'])

print(f"✅ Dataset loaded: {len(df)} emails")
print(f"   Spam: {df['label'].sum()} | Ham: {(df['label']==0).sum()}")

# ── CLEAN TEXT ────────────────────────────────
print("🧹 Cleaning text...")
df['text'] = df['text'].apply(clean_text)

# ── SPLIT ─────────────────────────────────────
X_train, X_test, y_train, y_test = train_test_split(
    df['text'], df['label'],
    test_size=0.2,
    random_state=42,
    stratify=df['label']
)

# ── VECTORIZE ─────────────────────────────────
print("🔢 Vectorizing...")
vectorizer = TfidfVectorizer(
    max_features=5000,
    ngram_range=(1, 2),
    stop_words='english'
)

X_train_vec = vectorizer.fit_transform(X_train)
X_test_vec = vectorizer.transform(X_test)

# ── TRAIN ─────────────────────────────────────
print("🤖 Training model...")
model = LogisticRegression(
    class_weight='balanced',
    max_iter=300,
    C=1.0
)
model.fit(X_train_vec, y_train)

# ── EVALUATE ──────────────────────────────────
y_pred = model.predict(X_test_vec)
acc = accuracy_score(y_test, y_pred)

print(f"\n✅ Accuracy: {acc:.4f}")
print(classification_report(y_test, y_pred, target_names=['Ham', 'Spam']))

# ── SAVE ──────────────────────────────────────
# Save to backend/ folder directly
os.makedirs("../backend", exist_ok=True)

with open("../backend/model.pkl", "wb") as f:
    pickle.dump(model, f)

with open("../backend/vectorizer.pkl", "wb") as f:
    pickle.dump(vectorizer, f)

print("✅ model.pkl and vectorizer.pkl saved to backend/")