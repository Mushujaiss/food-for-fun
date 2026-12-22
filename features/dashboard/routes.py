from flask import Blueprint, render_template, jsonify, request, session, redirect, url_for
from datetime import datetime
import pytz
from models import db, User
from data import MEALS, NUTRITIONISTS, DAILY_SCHEDULE, HEALTH_GOALS, CATEGORIES

dashboard_bp = Blueprint('dashboard', __name__, template_folder='.')

@dashboard_bp.route("/dashboard")
def index():
    if 'user_id' not in session:
        return redirect(url_for('auth.login'))
        
    user = User.query.get(session['user_id'])
    ist = pytz.timezone("Asia/Kolkata")
    now = datetime.now(ist)
    return render_template(
        "dashboard.html",
        meals=MEALS,
        nutritionists=NUTRITIONISTS,
        schedule=DAILY_SCHEDULE,
        now=now,
        health_goals=HEALTH_GOALS,
        categories=CATEGORIES,
        user=user
    )

@dashboard_bp.route("/dashboard/profile", methods=["GET", "POST"])
def profile():
    if 'user_id' not in session:
        return redirect(url_for('auth.login'))
        
    user = User.query.get(session['user_id'])
    
    if request.method == "POST":
        # Handle profile update
        user.first_name = request.form.get("first_name", user.first_name)
        user.last_name = request.form.get("last_name", user.last_name)
        user.weight = request.form.get("weight", user.weight)
        user.height = request.form.get("height", user.height)
        user.primary_goal = request.form.get("primary_goal", user.primary_goal)
        
        db.session.commit()
        return redirect(url_for('dashboard.profile'))
        
    return render_template("profile.html", user=user, health_goals=HEALTH_GOALS)

@dashboard_bp.route("/dashboard/timetable")
def timetable():
    if 'user_id' not in session:
        return redirect(url_for('auth.login'))
        
    user = User.query.get(session['user_id'])
    return render_template("timetable.html", schedule=DAILY_SCHEDULE, user=user)

@dashboard_bp.route("/api/meals")
def api_meals():
    query = request.args.get("q", "").lower()
    category = request.args.get("category", "")
    goal = request.args.get("goal", "")

    results = MEALS
    if category:
        results = [m for m in results if m["category"] == category]
    if goal:
        results = [m for m in results if goal in m["health_goals"]]
    if query:
        results = [
            m for m in results 
            if query in m["title"].lower() 
            or query in m["description"].lower() 
            or any(query in tag.lower() for tag in m["tags"])
        ]

    return jsonify({"meals": results, "count": len(results)})

@dashboard_bp.route("/api/nutritionists")
def api_nutritionists():
    return jsonify({"nutritionists": NUTRITIONISTS})
