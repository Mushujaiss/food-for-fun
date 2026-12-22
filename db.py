import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

# We look for a MongoDB URI. If not found, we use a placeholder that will fail if we try to use it,
# or we can use it to conditionally use the local data file.
MONGO_URI = os.getenv("MONGO_URI", "")

# Initialize MongoDB client
mongo_client = None
meals_collection = None

if MONGO_URI:
    try:
        mongo_client = MongoClient(MONGO_URI)
        # Use a database named 'foodforfun'
        mongo_db = mongo_client.get_database("foodforfun")
        # Use a collection named 'meals'
        meals_collection = mongo_db.get_collection("meals")
        print("✅ Successfully connected to MongoDB!")
    except Exception as e:
        print(f"❌ Failed to connect to MongoDB: {e}")
else:
    print("⚠️ No MONGO_URI found in .env. Falling back to local data file.")
