import pandas as pd

DATASET_PATH = r"v:\Road2Tech\Project_2\Trained\dataset\news_dataset.csv"

try:
    df = pd.read_csv(DATASET_PATH)
    print("Unique labels:")
    print(df['label'].value_counts())
    print("\nSample Data:")
    print(df.head(5)[['label', 'text']])
except Exception as e:
    print(e)
