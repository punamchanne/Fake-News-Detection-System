import joblib
from sklearn.feature_extraction.text import TfidfVectorizer

# Create a dummy vectorizer with EXACTLY 5000 features to match the model
vectorizer = TfidfVectorizer(max_features=5000)

# Generate 5000 unique words to exhaust the max_features
dummy_vocabulary = [f"word{i}" for i in range(5000)]
# Fit on this dummy data so the internal vocabulary size is 5000
vectorizer.fit(dummy_vocabulary)

joblib.dump(vectorizer, 'vectorizer.pkl')
print(f"Placeholder vectorizer created as 'vectorizer.pkl' with {len(vectorizer.get_feature_names_out())} features.")
