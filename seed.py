from app import app
from models import db, User
from werkzeug.security import generate_password_hash

with app.app_context():
    # Drop and recreate all tables
    db.drop_all()
    db.create_all()

    # Create admin user
    admin_user = User(
        first_name="Admin",
        last_name="Account",
        contact="admin@admin.com",
        password_hash=generate_password_hash("admin123"),
        is_admin=True
    )
    
    db.session.add(admin_user)
    db.session.commit()
    print("Database recreated and admin user seeded.")
