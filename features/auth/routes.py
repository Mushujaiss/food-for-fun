from flask import Blueprint, render_template, request, jsonify, session, redirect, url_for
from werkzeug.security import generate_password_hash, check_password_hash
from models import db, User

auth_bp = Blueprint('auth', __name__, template_folder='.')

@auth_bp.route("/")
def login():
    if 'user_id' in session:
        user = User.query.get(session['user_id'])
        if user and user.is_admin:
            return redirect(url_for('admin.admin'))
        return redirect(url_for('dashboard.index'))
    return render_template("login.html")

@auth_bp.route("/register")
def register():
    return render_template("register.html")

@auth_bp.route("/api/register", methods=["POST"])
def api_register():
    data = request.json
    try:
        # Check if user exists
        if User.query.filter_by(contact=data.get('contact', '')).first():
            return jsonify({"status": "error", "message": "Contact already registered"}), 400

        new_user = User(
            first_name=data.get('firstName', ''),
            last_name=data.get('lastName', ''),
            contact=data.get('contact', ''),
            password_hash=generate_password_hash(data.get('password', '')),
            dob=data.get('dob', ''),
            gender=data.get('gender', ''),
            weight=f"{data.get('weight', '')} {data.get('weightUnit', '')}",
            height=f"{data.get('height', '')} {data.get('heightUnit', '')}",
            blood_group=data.get('bloodGroup', ''),
            allergies=','.join(data.get('allergies', [])),
            medical_conditions=','.join(data.get('conditions', [])),
            primary_goal=data.get('goal', ''),
            gym_member=data.get('gym', ''),
            activity_level=data.get('activity', '')
        )
        db.session.add(new_user)
        db.session.commit()
        
        # Log the user in
        session['user_id'] = new_user.id
        
        return jsonify({"status": "success", "is_admin": new_user.is_admin})
    except Exception as e:
        db.session.rollback()
        return jsonify({"status": "error", "message": str(e)}), 500

@auth_bp.route("/api/login", methods=["POST"])
def api_login():
    data = request.json
    contact = data.get("contact")
    password = data.get("password")
    
    user = User.query.filter_by(contact=contact).first()
    
    if user and check_password_hash(user.password_hash, password):
        session['user_id'] = user.id
        return jsonify({"status": "success", "is_admin": user.is_admin})
    else:
        return jsonify({"status": "error", "message": "Invalid credentials"}), 401

@auth_bp.route("/logout")
def logout():
    session.clear()
    return redirect(url_for('auth.login'))
