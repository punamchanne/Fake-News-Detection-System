import joblib
import os

MODEL_PATH = "fake_news_model.pkl"
VECTORIZER_PATH = "vectorizer.pkl"

if os.path.exists(MODEL_PATH) and os.path.exists(VECTORIZER_PATH):
    model = joblib.load(MODEL_PATH)
    vectorizer = joblib.load(VECTORIZER_PATH)
    
    text = "NASA announces successful launch of new space telescope."
    vec = vectorizer.transform([text])
    pred = model.predict(vec)[0]
    
    print(f"Prediction Value: {pred}")
    print(f"Prediction Type: {type(pred)}")
    print(f"Classes: {model.classes_}")
else:
    print("Files not found.")
