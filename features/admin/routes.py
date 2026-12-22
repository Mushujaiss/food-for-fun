from flask import Blueprint, render_template, session, redirect, url_for
from models import User

admin_bp = Blueprint('admin', __name__, template_folder='.', static_folder='.', static_url_path='/admin_static')

@admin_bp.route("/admin")
def admin():
    if 'user_id' not in session:
        return redirect(url_for('auth.login'))
        
    current_user = User.query.get(session['user_id'])
    if not current_user or not current_user.is_admin:
        return redirect(url_for('dashboard.index'))
        
    users = User.query.order_by(User.created_at.desc()).all()
    return render_template("admin.html", users=users)
