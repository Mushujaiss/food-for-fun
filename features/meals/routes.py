from flask import Blueprint, render_template, request, jsonify, session, redirect, url_for
from models import User
from features.meals.meals_data import INDIAN_MEALS, MEAL_REGIONS

meals_bp = Blueprint('meals', __name__, template_folder='.', static_folder='.', static_url_path='/meals_static')

@meals_bp.route("/meals")
def meals():
    if 'user_id' not in session:
        return redirect(url_for('auth.login'))
    user = User.query.get(session['user_id'])
    q = request.args.get('q', '').strip()
    return render_template("meals.html", meals=INDIAN_MEALS, regions=MEAL_REGIONS, user=user, q=q)

@meals_bp.route("/api/indian-meals")
def api_meals():
    meal_type = request.args.get("type", "")      # veg | non-veg
    region = request.args.get("region", "")
    query = request.args.get("q", "").lower()

    # If MongoDB is connected, query it. Otherwise, fallback to local data.
    from db import meals_collection
    if meals_collection is not None:
        mongo_query = {}
        if meal_type:
            mongo_query["type"] = meal_type
        if region:
            mongo_query["region"] = region

        # MongoDB text search (requires index) or regex. For simplicity without index:
        if query:
            mongo_query["$or"] = [
                {"title": {"$regex": query, "$options": "i"}},
                {"description": {"$regex": query, "$options": "i"}}
            ]

        cursor = meals_collection.find(mongo_query, {"_id": 0})
        results = list(cursor)
    else:
        # Fallback to local data (INDIAN_MEALS array)
        results = INDIAN_MEALS
        if meal_type:
            results = [m for m in results if m["type"] == meal_type]
        if region:
            results = [m for m in results if m["region"] == region]
        if query:
            results = [m for m in results if query in m["title"].lower() or query in m["description"].lower()]

    return jsonify({"meals": results, "count": len(results)})
