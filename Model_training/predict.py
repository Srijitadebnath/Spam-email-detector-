import pickle
import sys
import os

sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from preprocess import clean_text

# Load from backend/
model = pickle.load(open("../backend/model.pkl", "rb"))
vectorizer = pickle.load(open("../backend/vectorizer.pkl", "rb"))

print("🚀 Spam Detection Ready! Type 'exit' to quit.\n")

while True:
    email = input("Enter email text: ")

    if email.lower() == 'exit':
        break

    cleaned = clean_text(email)
    vec = vectorizer.transform([cleaned])
    prob = model.predict_proba(vec)[0]
    spam_prob = prob[1]

    print(f"   Spam probability: {spam_prob:.2%}")

    if spam_prob > 0.6:
        print("   🚫 SPAM\n")
    else:
        print("   ✅ HAM (Not Spam)\n")