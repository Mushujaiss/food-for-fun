from flask import Blueprint, render_template, jsonify, request, session, redirect, url_for
from datetime import datetime
import pytz
from models import db, User
from data import MEALS, NUTRITIONISTS, DAILY_SCHEDULE, HEALTH_GOALS, CATEGORIES

dashboard_bp = Blueprint('dashboard', __name__, template_folder='.')

def _parse_number(value):
    if not value:
        return None
    try:
        cleaned = ''.join(ch for ch in str(value) if ch.isdigit() or ch == '.')
        return float(cleaned) if cleaned else None
    except (TypeError, ValueError):
        return None

def _bmi(weight, height):
    w = _parse_number(weight)
    h = _parse_number(height)
    if not w or not h:
        return None
    if h > 3:
        h = h / 100
    if h <= 0:
        return None
    return round(w / (h * h), 1)

@dashboard_bp.route("/dashboard")
def index():
    if 'user_id' not in session:
        return redirect(url_for('auth.login'))

    user = User.query.get(session['user_id'])
    ist = pytz.timezone("Asia/Kolkata")
    now = datetime.now(ist)

    hour = now.hour
    if hour < 12:
        greeting = "Good morning"
    elif hour < 17:
        greeting = "Good afternoon"
    else:
        greeting = "Good evening"

    meal_slots = [item for item in DAILY_SCHEDULE if item.get("type") in ("meal", "snack")]
    meal_plan = []
    for i, slot in enumerate(meal_slots):
        meal = MEALS[i % len(MEALS)] if MEALS else None
        if not meal:
            continue
        slot_minutes = int(slot["time"].split(":")[0]) * 60 + int(slot["time"].split(":")[1])
        now_minutes = now.hour * 60 + now.minute
        if now_minutes > slot_minutes + 90:
            status = "logged"
        elif now_minutes >= slot_minutes - 30:
            status = "planned"
        else:
            status = "upcoming"
        meal_plan.append({"slot": slot, "meal": meal, "status": status})

    totals = {"calories": 0, "protein": 0, "carbs": 0, "fat": 0, "fiber": 0}
    for item in meal_plan:
        if item["status"] == "logged":
            macros = item["meal"]["macros"]
            for k in totals:
                totals[k] += macros.get(k, 0)

    targets = {"calories": 2200, "protein": 140, "carbs": 225, "fat": 65, "fiber": 30}
    remaining = max(targets["calories"] - totals["calories"], 0)
    calorie_pct = min(round((totals["calories"] / targets["calories"]) * 100), 100) if targets["calories"] else 0
    macro_pct = {
        k: min(round((totals[k] / targets[k]) * 100), 100) if targets[k] else 0
        for k in ("protein", "carbs", "fat", "fiber")
    }

    bmi = _bmi(user.weight, user.height)
    bmi_label = None
    if bmi:
        if bmi < 18.5:
            bmi_label = "Underweight"
        elif bmi < 25:
            bmi_label = "Optimal Range"
        elif bmi < 30:
            bmi_label = "Overweight"
        else:
            bmi_label = "Obese"

    return render_template(
        "dashboard.html",
        meals=MEALS,
        nutritionists=NUTRITIONISTS,
        schedule=DAILY_SCHEDULE,
        meal_plan=meal_plan,
        totals=totals,
        targets=targets,
        remaining=remaining,
        calorie_pct=calorie_pct,
        macro_pct=macro_pct,
        bmi=bmi,
        bmi_label=bmi_label,
        greeting=greeting,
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
        user.first_name = request.form.get("first_name", user.first_name)
        user.last_name = request.form.get("last_name", user.last_name)
        user.weight = request.form.get("weight", user.weight)
        user.height = request.form.get("height", user.height)
        user.primary_goal = request.form.get("primary_goal", user.primary_goal)
        user.blood_group = request.form.get("blood_group", user.blood_group)
        user.allergies = request.form.get("allergies", user.allergies)
        user.medical_conditions = request.form.get("medical_conditions", user.medical_conditions)
        user.dob = request.form.get("dob", user.dob)
        user.gender = request.form.get("gender", user.gender)
        user.gym_member = request.form.get("gym_member", user.gym_member)
        user.activity_level = request.form.get("activity_level", user.activity_level)

        db.session.commit()
        return redirect(url_for('dashboard.profile'))

    bmi = _bmi(user.weight, user.height)
    bmi_label = None
    if bmi:
        if bmi < 18.5:
            bmi_label = "Underweight"
        elif bmi < 25:
            bmi_label = "Optimal / Normal"
        elif bmi < 30:
            bmi_label = "Overweight"
        else:
            bmi_label = "Obese"

    return render_template("profile.html", user=user, health_goals=HEALTH_GOALS, bmi=bmi, bmi_label=bmi_label)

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
