import joblib
import traceback
from sklearn.feature_extraction.text import TfidfVectorizer

MODEL_PATH = "fake_news_model.pkl"
VECTORIZER_PATH = "vectorizer.pkl"

try:
    print("Loading model...")
    model = joblib.load(MODEL_PATH)
    print("Model loaded.")
    if hasattr(model, "n_features_in_"):
        print(f"Model expects n_features_in_: {model.n_features_in_}")
    if hasattr(model, "coef_"):
        print(f"Model coef_ shape: {model.coef_.shape}")

    print("Loading vectorizer...")
    vectorizer = joblib.load(VECTORIZER_PATH)
    print("Vectorizer loaded.")

    texts = ["Vishal is dead", "NASA announces successful launch of new space telescope."]
    print(f"Transforming texts: {texts}")
    text_vectorized = vectorizer.transform(texts)
    
    print("Predicting...")
    predictions = model.predict(text_vectorized)
    
    with open("results.txt", "w") as f:
        f.write(f"Predictions: {predictions}\n")
        f.write(f"Type: {type(predictions[0])}\n")

    print(f"Predictions written to results.txt")

except Exception:
    with open("results.txt", "w") as f:
        f.write(traceback.format_exc())
    traceback.print_exc()
