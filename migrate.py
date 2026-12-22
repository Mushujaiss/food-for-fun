import os
from dotenv import load_dotenv
from db import meals_collection
from features.meals.meals_data import INDIAN_MEALS

load_dotenv()

def run_migration():
    if meals_collection is None:
        print("❌ Cannot run migration: meals_collection is None. Make sure MONGO_URI is set in .env")
        return

    print("🚀 Starting data migration to MongoDB...")
    
    # Optional: Clear existing meals so we don't duplicate on multiple runs
    print("Clearing existing meals...")
    meals_collection.delete_many({})
    
    # Insert new meals
    print(f"Inserting {len(INDIAN_MEALS)} meals...")
    
    # In MongoDB, we don't strictly need the integer 'id', Mongo adds '_id', 
    # but we can keep it for backwards compatibility with our Next.js frontend.
    result = meals_collection.insert_many(INDIAN_MEALS)
    
    print(f"✅ Migration successful! Inserted {len(result.inserted_ids)} documents.")

if __name__ == "__main__":
    run_migration()
