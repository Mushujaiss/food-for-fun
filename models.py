from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    first_name = db.Column(db.String(100), nullable=False)
    last_name = db.Column(db.String(100))
    contact = db.Column(db.String(100), nullable=False, unique=True)
    password_hash = db.Column(db.String(255))
    is_admin = db.Column(db.Boolean, default=False)
    dob = db.Column(db.String(50))
    gender = db.Column(db.String(50))
    weight = db.Column(db.String(50))
    height = db.Column(db.String(50))
    blood_group = db.Column(db.String(50))
    allergies = db.Column(db.String(255))
    medical_conditions = db.Column(db.String(255))
    primary_goal = db.Column(db.String(100))
    gym_member = db.Column(db.String(50))
    activity_level = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
