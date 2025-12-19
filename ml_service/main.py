from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import os
import pandas as pd

app = FastAPI()

# Load model and vectorizer
MODEL_PATH = "fake_news_model.pkl"
VECTORIZER_PATH = "vectorizer.pkl"

model = None
vectorizer = None

if os.path.exists(MODEL_PATH):
    try:
        model = joblib.load(MODEL_PATH)
    except Exception as e:
        print(f"Failed to load model: {e}")

if os.path.exists(VECTORIZER_PATH):
    try:
        vectorizer = joblib.load(VECTORIZER_PATH)
    except Exception as e:
        print(f"Failed to load vectorizer: {e}")

class PredictionRequest(BaseModel):
    text: str

@app.get("/")
def read_root():
    return {"status": "ML Service is running"}

@app.post("/predict")
def predict(request: PredictionRequest):
    if model is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    if vectorizer is None:
        raise HTTPException(status_code=500, detail="Vectorizer not loaded")
    
    try:
        # Preprocess
        text_vectorized = vectorizer.transform([request.text])
        
        # Predict
        prediction_code = model.predict(text_vectorized)[0]
        
        # Handle both integer (0/1) and string ("FAKE"/"REAL") outputs
        if isinstance(prediction_code, str):
            prediction = prediction_code 
        else:
            # Fallback for integer labels
            prediction = "REAL" if prediction_code == 1 else "FAKE"
        
        # Get probability if available
        confidence = 0.95
        # Get probability if available
        confidence = 0.95
        if hasattr(model, "predict_proba"):
            try:
                probs = model.predict_proba(text_vectorized)[0]
                confidence = float(max(probs))
            except Exception as e:
                print(f"Warning: predict_proba failed ({e}). Using default confidence.")
            
        return {
            "prediction": prediction,
            "confidence": confidence
        }
    except Exception as e:
        import traceback
        traceback.print_exc()
        print(f"Error during prediction: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
