import joblib
import os

model_path = "fake_news_model.pkl"
if os.path.exists(model_path):
    try:
        model = joblib.load(model_path)
        print(f"Model loaded successfully. Type: {type(model)}")
        if hasattr(model, 'classes_'):
            print(f"Classes: {model.classes_}")
        
        # Check if it's a pipeline
        from sklearn.pipeline import Pipeline
        if isinstance(model, Pipeline):
            print("It's a scikit-learn Pipeline (includes vectorizer).")
        else:
            print("It's a standalone classifier (needs external vectorizer).")
            
    except Exception as e:
        print(f"Error loading model: {e}")
else:
    print(f"Model not found at {model_path}")
