from flask import Flask, redirect, url_for
from dotenv import load_dotenv
from models import db
from features.auth.routes import auth_bp
from features.admin.routes import admin_bp
from features.dashboard.routes import dashboard_bp
from features.meals.routes import meals_bp
import os

from flask_cors import CORS

load_dotenv()

app = Flask(__name__)
CORS(app) # Allow cross-origin requests from Next.js

app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'super-secret-key-for-foodforfun')
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL') or 'sqlite:///database.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

app.register_blueprint(auth_bp)
app.register_blueprint(admin_bp)
app.register_blueprint(dashboard_bp)
app.register_blueprint(meals_bp)

# Redirect root to auth login if not handled
@app.route("/")
def index():
    return redirect(url_for('auth.login'))

if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(debug=True, host="0.0.0.0", port=8080)
