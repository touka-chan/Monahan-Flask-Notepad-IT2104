from flask import Blueprint, render_template, request, session, redirect, url_for, flash, make_response, jsonify
from functools import wraps
from datetime import datetime, timedelta
from werkzeug.security import generate_password_hash
import random
import os
import json

from models import list_notes_for_user, generate_note_id, save_note, find_user, add_or_update_user, read_json, write_json, NOTES_FILE
from blueprints.auth import calculate_age

# Create main blueprint
main_bp = Blueprint("main", __name__)

# OTP storage for profile updates
PROFILE_OTP_STORAGE_FILE = "profile_otp_sessions.json"

# OTP storage functions
def load_profile_otp_sessions():
    if not os.path.exists(PROFILE_OTP_STORAGE_FILE):
        return {}
    
    try:
        with open(PROFILE_OTP_STORAGE_FILE, 'r') as f:
            return json.load(f)
    except (json.JSONDecodeError, FileNotFoundError):
        return {}

def save_profile_otp_sessions(sessions):
    try:
        with open(PROFILE_OTP_STORAGE_FILE, 'w') as f:
            json.dump(sessions, f, indent=2)
        return True
    except Exception as e:
        print(f"Error saving profile OTP sessions: {e}")
        return False

def get_profile_otp_session(username):
    sessions = load_profile_otp_sessions()
    return sessions.get(username)

def save_profile_otp_session(username, otp_data):
    sessions = load_profile_otp_sessions()
    sessions[username] = otp_data
    return save_profile_otp_sessions(sessions)

def delete_profile_otp_session(username):
    sessions = load_profile_otp_sessions()
    if username in sessions:
        del sessions[username]
        return save_profile_otp_sessions(sessions)
    return True

def cleanup_expired_profile_otp_sessions():
    sessions = load_profile_otp_sessions()
    current_time = datetime.utcnow().isoformat()
    
    expired_usernames = []
    for username, session_data in sessions.items():
        expires_at = session_data.get("expires_at")
        if expires_at and expires_at < current_time:
            expired_usernames.append(username)
    
    for username in expired_usernames:
        del sessions[username]
    
    if expired_usernames:
        save_profile_otp_sessions(sessions)
    
    return len(expired_usernames)

# Login required decorator
def login_required(f):
    @wraps(f)
    def wrapped(*args, **kwargs):
        if "username" not in session:
            flash("Please log in to access this page.", "danger")
            return redirect(url_for("auth.login"))
        return f(*args, **kwargs)
    return wrapped

# Redirect root to login
@main_bp.route("/")
def index():
    return redirect(url_for("auth.login"))

# Home page route
@main_bp.route("/home")
@login_required
def home():
    username = session["username"]
    notes = [n for n in list_notes_for_user(username) if n.get("status","active")=="active"]
    
    response = make_response(render_template("home.html", notes=notes))
    response.headers['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response

# Add new note route
@main_bp.route("/note/add", methods=["POST"])
@login_required
def add_note():
    title = request.form.get("title","").strip()
    content = request.form.get("content","")
    if not title:
        flash("Title is required.", "danger")
        return redirect(url_for("main.home"))
    
    note = {
        "id": generate_note_id(),
        "username": session["username"],
        "title": title,
        "content": content,
        "status": "active",
        "created_at": datetime.utcnow().isoformat(),
        "updated_at": datetime.utcnow().isoformat()
    }
    save_note(note)
    flash("Note added.", "success")
    return redirect(url_for("main.home"))

# Edit note route
@main_bp.route("/note/edit/<note_id>", methods=["GET","POST"])
@login_required
def edit_note(note_id):
    username = session["username"]
    all_notes = read_json(NOTES_FILE).get("notes", [])
    note = next((n for n in all_notes if n["id"] == note_id and n["username"] == username), None)
    if not note:
        flash("Note not found.", "danger")
        return redirect(url_for("main.home"))
    
    if request.method == "POST":
        title = request.form.get("title", "").strip()
        content = request.form.get("content", "")
        if not title:
            flash("Title required.", "danger")
            return redirect(url_for("main.edit_note", note_id=note_id))
        
        note["title"] = title
        note["content"] = content
        note["updated_at"] = datetime.utcnow().isoformat()
        
        all_notes = [n for n in all_notes if not (n["id"] == note_id and n["username"] == username)]
        all_notes.append(note)
        notes_data = {"notes": all_notes}
        write_json(NOTES_FILE, notes_data)
        
        flash("Note updated successfully!", "success")
        return redirect(url_for("main.home"))
    
    response = make_response(render_template("edit_note.html", note=note))
    response.headers['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response

# Delete note (archive) route
@main_bp.route("/note/delete/<note_id>", methods=["POST"])
@login_required
def delete_note(note_id):
    username = session["username"]
    all_notes = read_json(NOTES_FILE).get("notes", [])
    note = next((n for n in all_notes if n["id"]==note_id and n["username"]==username), None)
    if not note:
        flash("Note not found.", "danger")
        return redirect(url_for("main.home"))
    
    note["status"] = "archived"
    note["updated_at"] = datetime.utcnow().isoformat()
    save_note(note)
    flash("Note archived.", "info")
    return redirect(url_for("main.home"))

# Archive page route
@main_bp.route("/archive")
@login_required
def archive():
    username = session["username"]
    notes = [n for n in list_notes_for_user(username) if n.get("status")=="archived"]
    
    response = make_response(render_template("archive.html", notes=notes))
    response.headers['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response

# Restore note from archive route
@main_bp.route("/archive/restore/<note_id>", methods=["POST"])
@login_required
def restore_note(note_id):
    username = session["username"]
    all_notes = read_json(NOTES_FILE).get("notes", [])
    note = next((n for n in all_notes if n["id"]==note_id and n["username"]==username), None)
    if not note:
        flash("Note not found.", "danger")
        return redirect(url_for("main.archive"))
    
    note["status"] = "active"
    note["updated_at"] = datetime.utcnow().isoformat()
    save_note(note)
    flash("Note restored.", "success")
    return redirect(url_for("main.archive"))

# Permanent delete route
@main_bp.route("/archive/delete-permanent/<note_id>", methods=["POST"])
@login_required
def delete_permanent(note_id):
    from models import delete_note_by_id
    delete_note_by_id(note_id)
    flash("Note permanently deleted.", "warning")
    return redirect(url_for("main.archive"))

# Clear all notes route
@main_bp.route("/clear_all_notes", methods=["POST"])
@login_required
def clear_all_notes():
    try:
        username = session["username"]
        all_notes = read_json(NOTES_FILE).get("notes", [])
        user_notes = [n for n in all_notes if n.get("username") == username and n.get("status") == "active"]
        note_count = len(user_notes)
        
        if note_count == 0:
            flash('You have no notes to clear!', 'warning')
            return redirect(url_for('main.home'))
        
        updated_notes = [n for n in all_notes if not (n.get("username") == username and n.get("status") == "active")]
        
        data = read_json(NOTES_FILE)
        data["notes"] = updated_notes
        write_json(NOTES_FILE, data)
        
        flash(f'Successfully cleared all {note_count} notes!', 'success')
        
    except Exception as e:
        flash('Error clearing notes. Please try again.', 'error')
        print(f"Error clearing notes: {e}")
    
    return redirect(url_for('main.home'))

@main_bp.route("/profile", methods=["GET", "POST"])
@login_required
def profile():
    username = session["username"]
    user = find_user(username)
    
    if not user:
        flash("User not found.", "danger")
        return redirect(url_for("main.home"))
    
    # DEBUG: Print user data to see what's happening
    print(f"DEBUG: User data for {username}: {user}")
    
    # Ensure all registration fields are present in the user object
    # Fill in any missing fields with empty values
    user.setdefault("middle_name", "")
    
    # Ensure address exists and has all required fields
    if "address" not in user:
        user["address"] = {}
    
    # Ensure all address fields exist
    address_fields = ["province", "city", "barangay", "zip_code"]
    for field in address_fields:
        user["address"].setdefault(field, "")
    
    # Format created_at date for display
    if user.get('created_at'):
        if isinstance(user['created_at'], str):
            try:
                # Handle different date formats
                created_dt = datetime.fromisoformat(user['created_at'].replace('Z', '+00:00'))
                user['created_at_formatted'] = created_dt.strftime('%b %d, %Y')
            except (ValueError, AttributeError):
                user['created_at_formatted'] = 'Recently'
        else:
            user['created_at_formatted'] = user['created_at'].strftime('%b %d, %Y')
    else:
        user['created_at_formatted'] = 'Recently'
    
    # Calculate current age if not present
    if not user.get('age') and user.get('dob'):
        user['age'] = calculate_age(user['dob'])
    
    # DEBUG: Print processed user data
    print(f"DEBUG: Processed user data: {user}")
    print(f"DEBUG: Address data: {user.get('address', {})}")
    
    if request.method == "POST":
        cleanup_expired_profile_otp_sessions()
        
        existing_session = get_profile_otp_session(username)
        otp = None
        
        if existing_session:
            expires_at = existing_session["expires_at"]
            current_time = datetime.utcnow().isoformat()
            
            if expires_at > current_time:
                otp = existing_session["otp"]
                expires_dt = datetime.fromisoformat(expires_at)
                current_dt = datetime.utcnow()
                remaining_seconds = int((expires_dt - current_dt).total_seconds())
                minutes = remaining_seconds // 60
                seconds = remaining_seconds % 60
                print(f"Using existing profile OTP for {username}: {otp} ({minutes}:{seconds:02d} remaining)")
                flash(f"Using existing OTP. Expires in {minutes}:{seconds:02d}", "info")
            else:
                otp = "{:06d}".format(random.randint(0, 999999))
                new_session = {
                    "username": username,
                    "otp": otp,
                    "expires_at": (datetime.utcnow() + timedelta(minutes=3)).isoformat(),
                    "sent_at": datetime.utcnow().isoformat(),
                    "time_consumed": "0:00"
                }
                save_profile_otp_session(username, new_session)
                print(f"Profile OTP expired, generated new OTP for {username}: {otp}")
                flash(f"New OTP sent to your account: {otp} (Expires in 3 minutes)", "info")
        else:
            otp = "{:06d}".format(random.randint(0, 999999))
            new_session = {
                "username": username,
                "otp": otp,
                "expires_at": (datetime.utcnow() + timedelta(minutes=3)).isoformat(),
                "sent_at": datetime.utcnow().isoformat(),
                "time_consumed": "0:00"
            }
            save_profile_otp_session(username, new_session)
            print(f"Generated new profile OTP for {username}: {otp}")
            flash(f"OTP sent to your account: {otp} (Expires in 3 minutes)", "info")
        
        # Store ALL profile data in session for OTP verification
        session["profile_update"] = {
            "pending": {
                "first_name": request.form.get("first_name","").strip(),
                "middle_name": request.form.get("middle_name","").strip(),
                "last_name": request.form.get("last_name","").strip(),
                "dob": request.form.get("dob","").strip(),
                "contact": request.form.get("contact","").strip(),
                "address": {
                    "province": request.form.get("province","").strip(),
                    "city": request.form.get("city","").strip(),
                    "barangay": request.form.get("barangay","").strip(),
                    "zip_code": request.form.get("zip_code","").strip(),
                },
                "email": request.form.get("email","").strip().lower()
            }
        }
        
        session['show_otp_toast'] = True
        session['otp_toast_message'] = f"Your Profile OTP code is: {otp}"
        
        return redirect(url_for("main.verify_profile_otp"))
    
    response = make_response(render_template("profile.html", user=user))
    response.headers['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response

@main_bp.route("/profile/verify-otp", methods=["GET", "POST"])
@login_required
def verify_profile_otp():
    cleanup_expired_profile_otp_sessions()
    
    username = session["username"]
    data = session.get("profile_update")
    
    if not data:
        flash("No profile update pending.", "danger")
        return redirect(url_for("main.profile"))
    
    existing_session = get_profile_otp_session(username)
    
    if not existing_session:
        flash("No OTP session found. Please request a new OTP.", "danger")
        return redirect(url_for("main.profile"))
    
    expires_at = existing_session["expires_at"]
    current_time = datetime.utcnow().isoformat()
    
    if expires_at <= current_time:
        delete_profile_otp_session(username)
        session.pop("profile_update", None)
        session.pop('show_otp_toast', None)
        flash("OTP expired. Please try again.", "danger")
        return redirect(url_for("main.profile"))
    
    expires_dt = datetime.fromisoformat(expires_at)
    current_dt = datetime.utcnow()
    remaining_seconds = int((expires_dt - current_dt).total_seconds())
    
    total_seconds_used = 180 - remaining_seconds
    minutes_used = total_seconds_used // 60
    seconds_used = total_seconds_used % 60
    time_consumed = f"{minutes_used}:{seconds_used:02d}"
    
    existing_session["time_consumed"] = time_consumed
    save_profile_otp_session(username, existing_session)
    
    otp_display = existing_session["otp"]
    minutes = remaining_seconds // 60
    seconds = remaining_seconds % 60
    time_remaining = f"{minutes}:{seconds:02d}"
    
    print(f"Displaying profile OTP for {username}: {otp_display}, Time remaining: {time_remaining}, Time consumed: {time_consumed}")
    
    show_toast = session.get('show_otp_toast', False)
    otp_toast_message = session.get('otp_toast_message', '')
    
    if request.method == "POST":
        entered_otp = request.form.get("otp", "").strip()
        
        session.pop('show_otp_toast', None)
        session.pop('otp_toast_message', None)
        
        current_time_check = datetime.utcnow().isoformat()
        if expires_at <= current_time_check:
            delete_profile_otp_session(username)
            session.pop("profile_update", None)
            flash("OTP expired. Please request a new one.", "danger")
            return redirect(url_for("main.profile"))
        
        if not entered_otp:
            flash("OTP is required.", "danger")
            return render_template("verify_profile_otp.html", 
                                 otp_display=otp_display,
                                 time_remaining=time_remaining,
                                 time_consumed=time_consumed,
                                 current_username=username,
                                 remaining_seconds=remaining_seconds,
                                 show_otp_toast=show_toast,
                                 otp_toast_message=otp_toast_message)
        
        if entered_otp != existing_session["otp"]:
            flash("Incorrect OTP. Please try again.", "danger")
            return render_template("verify_profile_otp.html", 
                                 otp_display=otp_display,
                                 time_remaining=time_remaining,
                                 time_consumed=time_consumed,
                                 current_username=username,
                                 remaining_seconds=remaining_seconds,
                                 show_otp_toast=True,
                                 otp_toast_message=f"Profile OTP: {existing_session['otp']}")
        
        pending_data = data["pending"]
        user = find_user(username)
        
        user.update({
            "first_name": pending_data["first_name"],
            "middle_name": pending_data["middle_name"],
            "last_name": pending_data["last_name"],
            "dob": pending_data["dob"],
            "contact": pending_data["contact"],
            "address": pending_data["address"],
            "email": pending_data["email"]
        })
        
        if pending_data["dob"]:
            user["age"] = calculate_age(pending_data["dob"])
        
        add_or_update_user(user)
        
        session.pop("profile_update", None)
        delete_profile_otp_session(username)
        
        flash("Profile updated successfully!", "success")
        return redirect(url_for("main.profile"))
    
    return render_template("verify_profile_otp.html", 
                         otp_display=otp_display,
                         time_remaining=time_remaining,
                         time_consumed=time_consumed,
                         current_username=username,
                         remaining_seconds=remaining_seconds,
                         show_otp_toast=show_toast,
                         otp_toast_message=otp_toast_message)

@main_bp.route("/profile/clear-otp-toast", methods=["POST"])
@login_required
def clear_profile_otp_toast():
    session.pop('show_otp_toast', None)
    session.pop('otp_toast_message', None)
    return jsonify({"success": True})