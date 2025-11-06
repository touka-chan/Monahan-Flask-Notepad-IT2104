from flask import Blueprint, render_template, request, redirect, url_for, session, flash, make_response
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime, timedelta
import random
import re
import json
import os

from models import find_user, add_or_update_user, get_all_users, find_user_by_email, find_user_by_contact, user_exists
from functools import wraps

# Create authentication blueprint
auth_bp = Blueprint("auth", __name__)

# OTP storage file
OTP_STORAGE_FILE = "otp_sessions.json"

# Load OTP sessions from file
def load_otp_sessions():
    if not os.path.exists(OTP_STORAGE_FILE):
        return {}
    
    try:
        with open(OTP_STORAGE_FILE, 'r') as f:
            return json.load(f)
    except (json.JSONDecodeError, FileNotFoundError):
        return {}

# Save OTP sessions to file
def save_otp_sessions(sessions):
    try:
        with open(OTP_STORAGE_FILE, 'w') as f:
            json.dump(sessions, f, indent=2)
        return True
    except Exception as e:
        print(f"Error saving OTP sessions: {e}")
        return False

# Get OTP session for username
def get_otp_session(username):
    sessions = load_otp_sessions()
    return sessions.get(username)

# Save OTP session for username
def save_otp_session(username, otp_data):
    sessions = load_otp_sessions()
    sessions[username] = otp_data
    return save_otp_sessions(sessions)

# Delete OTP session for username
def delete_otp_session(username):
    sessions = load_otp_sessions()
    if username in sessions:
        del sessions[username]
        return save_otp_sessions(sessions)
    return True

# Clean up expired OTP sessions
def cleanup_expired_otp_sessions():
    sessions = load_otp_sessions()
    current_time = datetime.utcnow().isoformat()
    
    expired_usernames = []
    for username, session_data in sessions.items():
        expires_at = session_data.get("expires_at")
        if expires_at and expires_at < current_time:
            expired_usernames.append(username)
    
    for username in expired_usernames:
        del sessions[username]
    
    if expired_usernames:
        save_otp_sessions(sessions)
    
    return len(expired_usernames)

# Clear OTP toast notification
@auth_bp.route("/clear-otp-toast", methods=["POST"])
def clear_otp_toast():
    session.pop('show_otp_toast', None)
    session.pop('otp_toast_message', None)
    return '{"success": true}'

# Login required decorator
def login_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'username' not in session:
            flash('Please log in to access this page.', 'danger')
            return redirect(url_for('auth.login'))
        return f(*args, **kwargs)
    return decorated_function

# Generate random OTP
def generate_otp():
    return "{:06d}".format(random.randint(0, 999999))

# Validate email format
def is_valid_email(email):
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

# Check password strength
def is_strong_password(password):
    if len(password) < 8:
        return False, "Password must be at least 8 characters long."
    
    if not any(c.isupper() for c in password):
        return False, "Password must contain at least one uppercase letter."
    
    if not any(c.islower() for c in password):
        return False, "Password must contain at least one lowercase letter."
    
    if not any(c.isdigit() for c in password):
        return False, "Password must contain at least one number."
    
    if not any(c in '!@#$%^&*()_+-=[]{}|;:,.<>?`~' for c in password):
        return False, "Password must contain at least one special character."
    
    return True, "Password is strong."

# Check for duplicate user data
def check_duplicate_user(email, contact, username):
    errors = []
    
    if find_user_by_email(email):
        errors.append("Email address is already registered.")
    
    if find_user_by_contact(contact):
        errors.append("Contact number is already registered.")
    
    if find_user(username):
        errors.append("Username is already taken.")
    
    return errors

# Calculate age from date of birth
def calculate_age(dob_string):
    if not dob_string:
        return None
    try:
        date_formats = ['%Y-%m-%d', '%m/%d/%Y', '%d/%m/%Y', '%Y/%m/%d']
        dob = None
        for fmt in date_formats:
            try:
                dob = datetime.strptime(dob_string, fmt)
                break
            except ValueError:
                continue
        if not dob:
            raise ValueError(f"Invalid date format: {dob_string}")
        today = datetime.now()
        if dob > today:
            raise ValueError("Birth date cannot be in the future")
        age = today.year - dob.year
        if today.month < dob.month or (today.month == dob.month and today.day < dob.day):
            age -= 1
        return age
    except Exception as e:
        print(f"Error calculating age for {dob_string}: {e}")
        return None

# User registration route
@auth_bp.route("/register", methods=["GET", "POST"])
def register():
    form_data = {}
    if request.method == "POST":
        data = request.form
        form_data = data.to_dict()
        
        # Check required fields
        required_fields = ["first_name", "last_name", "dob", "contact", "username", "email", "password", "confirm_password", "province", "city", "barangay"]
        for field in required_fields:
            if not data.get(field) or not data.get(field).strip():
                flash(f"{field.replace('_', ' ').title()} is required.", "danger")
                return render_template("register.html", form_data=form_data)

        # Get form data
        username = data["username"].strip()
        email = data["email"].strip().lower()
        contact = data["contact"].strip()
        contact_clean = contact.replace(" ", "").replace("-", "")
        dob = data["dob"].strip()
        password = data["password"]
        confirm_password = data["confirm_password"]

        # Check for duplicates
        duplicate_errors = check_duplicate_user(email, contact_clean, username)
        if duplicate_errors:
            for error in duplicate_errors:
                flash(error, "danger")
            return render_template("register.html", form_data=form_data)

        # Validate name fields with stricter rules
        name_fields = {
            "first_name": "First name",
            "last_name": "Last name", 
            "middle_name": "Middle name"
        }
        
        for field, display_name in name_fields.items():
            value = data.get(field, "").strip()
            if value:
                if not value:
                    if field in ["first_name", "last_name"]:
                        flash(f"{display_name} is required.", "danger")
                        return render_template("register.html", form_data=form_data)
                    continue
                
                # Check for repeated characters (max 2 consecutive same characters)
                if re.search(r'(.)\1{2,}', value.replace(" ", "")):
                    flash(f"{display_name} cannot contain more than 2 consecutive repeated characters.", "danger")
                    return render_template("register.html", form_data=form_data)
                
                # Check for alphabetical characters only
                if not value.replace(" ", "").replace(".", "").replace("-", "").replace("'", "").isalpha():
                    flash(f"{display_name} must contain only letters, spaces, periods, hyphens, and apostrophes.", "danger")
                    return render_template("register.html", form_data=form_data)
                
                # Check length
                if len(value) > 50:
                    flash(f"{display_name} too long (max 50 characters)", "danger")
                    return render_template("register.html", form_data=form_data)
                
                # Required fields minimum length
                if field in ["first_name", "last_name"] and len(value) < 2:
                    flash(f"{display_name} must be at least 2 characters long.", "danger")
                    return render_template("register.html", form_data=form_data)
                
                # Check for single character names
                if len(value.replace(" ", "")) == 1:
                    flash(f"{display_name} must be more than one character.", "danger")
                    return render_template("register.html", form_data=form_data)
                
                # Check for sufficient character diversity
                unique_chars = len(set(value.replace(" ", "").lower()))
                if unique_chars < 2:
                    flash(f"{display_name} must contain at least 2 different letters.", "danger")
                    return render_template("register.html", form_data=form_data)
                
                # Check for consecutive spaces
                if "  " in value:
                    flash(f"{display_name} cannot contain consecutive spaces.", "danger")
                    return render_template("register.html", form_data=form_data)
                
                # Check for leading/trailing spaces
                if value != value.strip():
                    flash(f"{display_name} cannot have leading or trailing spaces.", "danger")
                    return render_template("register.html", form_data=form_data)
                
                # Check for invalid patterns (like "aaa", "abcabc", etc.)
                cleaned_value = value.replace(" ", "").lower()
                if len(cleaned_value) >= 3:
                    # Check for repeated sequences
                    for i in range(len(cleaned_value) - 2):
                        if cleaned_value[i] == cleaned_value[i+1] == cleaned_value[i+2]:
                            flash(f"{display_name} contains invalid character patterns.", "danger")
                            return render_template("register.html", form_data=form_data)

        # Validate date of birth
        try:
            datetime.strptime(dob, '%Y-%m-%d')
            age = calculate_age(dob)
            if age is None:
                flash("Invalid date of birth.", "danger")
                return render_template("register.html", form_data=form_data)
            
            if age < 18:
                flash("You must be at least 18 years old to register.", "danger")
                return render_template("register.html", form_data=form_data)
            if age > 100:
                flash("Maximum age limit is 100 years.", "danger")
                return render_template("register.html", form_data=form_data)
                
            if datetime.strptime(dob, '%Y-%m-%d') > datetime.now():
                flash("Date of birth cannot be in the future.", "danger")
                return render_template("register.html", form_data=form_data)
                
        except ValueError as e:
            flash("Invalid date format. Please use YYYY-MM-DD format.", "danger")
            return render_template("register.html", form_data=form_data)

        # Validate contact number
        if not contact_clean.isdigit():
            flash("Contact number must contain only digits.", "danger")
            return render_template("register.html", form_data=form_data)
        if len(contact_clean) != 10:
            flash("Contact number must be exactly 10 digits.", "danger")
            return render_template("register.html", form_data=form_data)
        if not contact_clean.startswith('9'):
            flash("Contact number must start with 9.", "danger")
            return render_template("register.html", form_data=form_data)
        
        if re.search(r'(\d)\1{9}', contact_clean):
            flash("Contact number cannot be all the same digit.", "danger")
            return render_template("register.html", form_data=form_data)
        
        if contact_clean in ['1234567890', '0987654321', '1111111111', '0000000000']:
            flash("Please enter a valid contact number.", "danger")
            return render_template("register.html", form_data=form_data)

        # Validate username with stricter rules
        if len(username) < 5:
            flash("Username must be at least 5 characters long.", "danger")
            return render_template("register.html", form_data=form_data)
        if len(username) > 30:
            flash("Username too long (max 30 characters)", "danger")
            return render_template("register.html", form_data=form_data)
        if not re.match(r'^[a-zA-Z0-9_]+$', username):
            flash("Username can only contain letters, numbers, and underscores.", "danger")
            return render_template("register.html", form_data=form_data)
        
        # Stricter repeated character check for username
        if re.search(r'(.)\1{2,}', username):
            flash("Username cannot contain more than 2 consecutive repeated characters.", "danger")
            return render_template("register.html", form_data=form_data)
        
        # Check for sequential patterns
        if len(username) >= 3:
            # Sequential letters check
            if any(
                ord(username[i].lower()) + 1 == ord(username[i+1].lower()) and 
                ord(username[i+1].lower()) + 1 == ord(username[i+2].lower())
                for i in range(len(username) - 2)
                if username[i].isalpha() and username[i+1].isalpha() and username[i+2].isalpha()
            ):
                flash("Username cannot contain sequential letters.", "danger")
                return render_template("register.html", form_data=form_data)
            
            # Sequential numbers check
            if any(
                username[i].isdigit() and username[i+1].isdigit() and username[i+2].isdigit() and
                int(username[i]) + 1 == int(username[i+1]) and 
                int(username[i+1]) + 1 == int(username[i+2])
                for i in range(len(username) - 2)
            ):
                flash("Username cannot contain sequential numbers.", "danger")
                return render_template("register.html", form_data=form_data)
        
        # Check for repeated patterns in username
        if len(username) >= 4:
            for i in range(len(username) - 3):
                pattern = username[i:i+2]
                if pattern == username[i+2:i+4]:
                    flash("Username cannot contain repeated patterns.", "danger")
                    return render_template("register.html", form_data=form_data)
        
        generic_usernames = ["user", "admin", "test", "demo", "guest", "username", "account", 
                           "root", "system", "manager", "operator", "support", "help", "info"]
        if username.lower() in generic_usernames:
            flash("Please choose a more unique username.", "danger")
            return render_template("register.html", form_data=form_data)
        
        if username.startswith('_') or username.endswith('_'):
            flash("Username cannot start or end with an underscore.", "danger")
            return render_template("register.html", form_data=form_data)

        # Enhanced email validation
        if not is_valid_email(email):
            flash("Please enter a valid email address.", "danger")
            return render_template("register.html", form_data=form_data)
        
        email_parts = email.split('@')
        if len(email_parts) != 2:
            flash("Invalid email format.", "danger")
            return render_template("register.html", form_data=form_data)
        
        local_part, domain = email_parts
        
        # Validate local part
        if not local_part or len(local_part) > 64:
            flash("Invalid email local part.", "danger")
            return render_template("register.html", form_data=form_data)
        
        # Enhanced domain validation
        if not domain or '.' not in domain or domain.startswith('.') or domain.endswith('.'):
            flash("Invalid email domain.", "danger")
            return render_template("register.html", form_data=form_data)
        
        domain_parts = domain.split('.')
        if len(domain_parts) < 2:
            flash("Invalid email domain extension.", "danger")
            return render_template("register.html", form_data=form_data)
        
        # Check for invalid single-character domains like "cm", "om", "c", "m"
        invalid_single_char_domains = ['c', 'm', 'o', 'cm', 'om', 'c m', 'o m']
        if any(part.lower() in invalid_single_char_domains for part in domain_parts):
            flash("Please use a valid email domain.", "danger")
            return render_template("register.html", form_data=form_data)
        
        # Check for domains with spaces or invalid formats
        if any(' ' in part for part in domain_parts):
            flash("Email domain cannot contain spaces.", "danger")
            return render_template("register.html", form_data=form_data)
        
        # Validate TLD (Top Level Domain)
        tld = domain_parts[-1]
        if len(tld) < 2:
            flash("Invalid email domain extension.", "danger")
            return render_template("register.html", form_data=form_data)
        
        # Common valid TLDs and educational/corporate domains
        common_valid_tlds = ['com', 'org', 'net', 'edu', 'gov', 'ph', 'info', 'biz', 'co']
        common_educational = ['edu', 'ac', 'school', 'university', 'college']
        common_corporate = ['com', 'org', 'net', 'biz', 'co', 'inc', 'corp']
        
        # Check if domain appears to be valid
        is_valid_domain = (
            len(tld) >= 2 and
            any(valid_tld in domain.lower() for valid_tld in common_valid_tlds) or
            any(edu in domain.lower() for edu in common_educational) or
            any(corp in domain.lower() for corp in common_corporate)
        )
        
        if not is_valid_domain:
            flash("Please use a valid email domain from recognized providers.", "danger")
            return render_template("register.html", form_data=form_data)

        if len(email) > 100:
            flash("Email address too long (max 100 characters)", "danger")
            return render_template("register.html", form_data=form_data)
        
        # Enhanced disposable domains list
        disposable_domains = [
            "tempmail.com", "throwaway.com", "fake.com", "example.com", "mailinator.com", 
            "guerrillamail.com", "10minutemail.com", "trashmail.com", "yopmail.com",
            "temp-mail.org", "fakeinbox.com", "sharklasers.com", "getairmail.com",
            "disposableemail.com", "throwawaymail.com", "tempemail.com"
        ]
        email_domain = email.split('@')[1] if '@' in email else ''
        if email_domain in disposable_domains:
            flash("Please use a permanent email address.", "danger")
            return render_template("register.html", form_data=form_data)

        # Validate password
        if password != confirm_password:
            flash("Passwords do not match.", "danger")
            return render_template("register.html", form_data=form_data)
        
        is_strong, msg = is_strong_password(password)
        if not is_strong:
            flash(msg, "danger")
            return render_template("register.html", form_data=form_data)
        
        if len(password) > 128:
            flash("Password too long (max 128 characters)", "danger")
            return render_template("register.html", form_data=form_data)
        
        common_passwords = ["password", "12345678", "qwerty", "admin", "welcome", "password123"]
        if password.lower() in common_passwords:
            flash("Password is too common. Please choose a stronger password.", "danger")
            return render_template("register.html", form_data=form_data)
        
        if username.lower() in password.lower():
            flash("Password should not contain your username.", "danger")
            return render_template("register.html", form_data=form_data)
        
        if email.split('@')[0].lower() in password.lower():
            flash("Password should not contain your email address.", "danger")
            return render_template("register.html", form_data=form_data)
        
        if re.search(r'(.)\1{2,}', password):
            flash("Password should not contain repeated characters.", "danger")
            return render_template("register.html", form_data=form_data)

        # Validate address fields
        address_fields = {
            "province": "Province",
            "city": "City/Municipality", 
            "barangay": "Barangay"
        }
        
        for field, display_name in address_fields.items():
            value = data.get(field, "").strip()
            if not value:
                flash(f"{display_name} is required.", "danger")
                return render_template("register.html", form_data=form_data)
            
            if re.search(r'[^a-zA-Z0-9\s\-\.\(\)]', value):
                flash(f"{display_name} contains invalid characters.", "danger")
                return render_template("register.html", form_data=form_data)
            
            if len(value) > 100:
                flash(f"{display_name} too long (max 100 characters)", "danger")
                return render_template("register.html", form_data=form_data)
            
            if re.search(r'(.)\1{5,}', value.replace(" ", "")):
                flash(f"{display_name} contains invalid pattern.", "danger")
                return render_template("register.html", form_data=form_data)

        # Validate zip code
        zip_code = data.get("zip_code", "").strip()
        if zip_code:
            if not zip_code.isdigit():
                flash("ZIP code must contain only numbers.", "danger")
                return render_template("register.html", form_data=form_data)
            if len(zip_code) != 4:
                flash("ZIP code must be exactly 4 digits.", "danger")
                return render_template("register.html", form_data=form_data)

        # Create user object
        user = {
            "username": username,
            "password_hash": generate_password_hash(password),
            "first_name": data["first_name"].strip(),
            "middle_name": data.get("middle_name", "").strip(),
            "last_name": data["last_name"].strip(),
            "dob": dob,
            "age": age,
            "contact": contact_clean,
            "address": {
                "province": data.get("province", "").strip(),
                "city": data.get("city", "").strip(),
                "barangay": data.get("barangay", "").strip(),
                "zip_code": zip_code
            },
            "email": email,
            "created_at": datetime.utcnow().isoformat(),
            "last_login": None,
            "is_active": True,
            "login_attempts": 0
        }
        
        # Final duplicate check
        final_check = check_duplicate_user(email, contact_clean, username)
        if final_check:
            for error in final_check:
                flash(error, "danger")
            return render_template("register.html", form_data=form_data)
        
        # Save user to database
        try:
            add_or_update_user(user)
            flash("Registration successful! Please login.", "success")
            return redirect(url_for("auth.login"))
        except Exception as e:
            print(f"Registration error: {e}")
            flash("Registration failed. Please try again.", "danger")
            return render_template("register.html", form_data=form_data)

    return render_template("register.html", form_data=form_data)

# User login route
@auth_bp.route("/login", methods=["GET", "POST"])
def login():
    if 'username' in session:
        return redirect(url_for('main.home'))
    
    if request.method == "POST":
        username = request.form.get("username","").strip()
        password = request.form.get("password","")
        if not username or not password:
            flash("Username and password are required.", "danger")
            return render_template("login.html", username=username)
        user = find_user(username)
        if not user or not check_password_hash(user["password_hash"], password):
            flash("Invalid username or password.", "danger")
            return render_template("login.html", username=username)
        
        session.clear()
        session["username"] = user["username"]
        session.permanent = True
        
        flash(f"Welcome back, {user['first_name']}!", "success")
        return redirect(url_for("main.home"))
    
    response = make_response(render_template("login.html"))
    response.headers['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response

# User logout route
@auth_bp.route("/logout")
def logout():
    session.clear()
    
    response = redirect(url_for('auth.login'))
    response.headers['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    
    flash("You have been logged out successfully.", "info")
    return response

# Forgot password route
@auth_bp.route("/forgot", methods=["GET", "POST"])
def forgot():
    cleanup_expired_otp_sessions()
    
    if request.method == "POST":
        username = request.form.get("username","").strip()
        if not username:
            flash("Username is required.", "danger")
            return redirect(url_for("auth.forgot"))
        
        user = find_user(username)
        if not user:
            flash("Username not found.", "danger")
            return redirect(url_for("auth.forgot"))
        
        existing_session = get_otp_session(username)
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
                print(f"Using existing OTP for {username}: {otp} ({minutes}:{seconds:02d} remaining)")
                flash(f"Using existing OTP. Expires in {minutes}:{seconds:02d}", "info")
            else:
                otp = generate_otp()
                new_session = {
                    "username": username,
                    "otp": otp,
                    "expires_at": (datetime.utcnow() + timedelta(minutes=3)).isoformat(),
                    "sent_at": datetime.utcnow().isoformat(),
                    "time_consumed": "0:00"
                }
                save_otp_session(username, new_session)
                print(f"OTP expired, generated new OTP for {username}: {otp}")
                flash(f"New OTP sent to your account: {otp} (Expires in 3 minutes)", "info")
        else:
            otp = generate_otp()
            new_session = {
                "username": username,
                "otp": otp,
                "expires_at": (datetime.utcnow() + timedelta(minutes=3)).isoformat(),
                "sent_at": datetime.utcnow().isoformat(),
                "time_consumed": "0:00"
            }
            save_otp_session(username, new_session)
            print(f"Generated new OTP for {username}: {otp}")
            flash(f"OTP sent to your account: {otp} (Expires in 3 minutes)", "info")
        
        session['show_otp_toast'] = True
        session['otp_toast_message'] = f"Your OTP code is: {otp}"
        
        return redirect(url_for("auth.verify_otp", username=username))
    
    return render_template("forgot.html")

# Verify OTP route
@auth_bp.route("/verify-otp", methods=["GET", "POST"])
def verify_otp():
    cleanup_expired_otp_sessions()
    
    current_username = None
    
    if request.method == "POST":
        current_username = request.form.get("current_username", "").strip()
        if not current_username:
            current_username = request.form.get("username", "").strip()
    else:
        current_username = request.args.get("username", "").strip()
    
    if not current_username:
        sessions = load_otp_sessions()
        if sessions:
            latest_username = None
            latest_time = None
            for username, session_data in sessions.items():
                sent_time = session_data.get("sent_at", "")
                if sent_time and (not latest_time or sent_time > latest_time):
                    latest_time = sent_time
                    latest_username = username
            current_username = latest_username
    
    if not current_username:
        flash("No OTP session found. Please request a new OTP.", "danger")
        return redirect(url_for("auth.forgot"))
    
    existing_session = get_otp_session(current_username)
    
    if not existing_session:
        flash("No OTP session found. Please request a new OTP.", "danger")
        return redirect(url_for("auth.forgot"))
    
    expires_at = existing_session["expires_at"]
    current_time = datetime.utcnow().isoformat()
    
    if expires_at <= current_time:
        delete_otp_session(current_username)
        flash("OTP expired. Please request a new one.", "danger")
        return redirect(url_for("auth.forgot"))
    
    expires_dt = datetime.fromisoformat(expires_at)
    current_dt = datetime.utcnow()
    remaining_seconds = int((expires_dt - current_dt).total_seconds())
    
    total_seconds_used = 180 - remaining_seconds
    minutes_used = total_seconds_used // 60
    seconds_used = total_seconds_used % 60
    time_consumed = f"{minutes_used}:{seconds_used:02d}"
    
    existing_session["time_consumed"] = time_consumed
    save_otp_session(current_username, existing_session)
    
    otp_display = existing_session["otp"]
    minutes = remaining_seconds // 60
    seconds = remaining_seconds % 60
    time_remaining = f"{minutes}:{seconds:02d}"
    
    print(f"Displaying OTP for {current_username}: {otp_display}, Time remaining: {time_remaining}, Time consumed: {time_consumed}")
    
    if request.method == "POST":
        entered_otp = request.form.get("otp", "").strip()
        form_username = request.form.get("current_username", "").strip()
        
        if form_username and form_username != current_username:
            new_session = get_otp_session(form_username)
            if new_session:
                return redirect(url_for("auth.verify_otp", username=form_username))
            else:
                flash(f"No OTP session found for {form_username}.", "danger")
                return redirect(url_for("auth.forgot"))
        
        current_time_check = datetime.utcnow().isoformat()
        if expires_at <= current_time_check:
            delete_otp_session(current_username)
            session.pop('show_otp_toast', None)
            session.pop('otp_toast_message', None)
            flash("OTP expired. Please request a new one.", "danger")
            return redirect(url_for("auth.forgot"))
        
        if not entered_otp:
            flash("OTP is required.", "danger")
            return render_template("otp.html", 
                                 otp_display=otp_display,
                                 time_remaining=time_remaining,
                                 time_consumed=time_consumed,
                                 current_username=current_username,
                                 remaining_seconds=remaining_seconds)
        
        if entered_otp != existing_session["otp"]:
            flash("Incorrect OTP. Please try again.", "danger")
            return render_template("otp.html", 
                                 otp_display=otp_display,
                                 time_remaining=time_remaining,
                                 time_consumed=time_consumed,
                                 current_username=current_username,
                                 remaining_seconds=remaining_seconds)
        
        session.pop('show_otp_toast', None)
        session.pop('otp_toast_message', None)
        session["reset_verified"] = current_username
        
        delete_otp_session(current_username)
        
        flash("OTP verified successfully! You can now reset your password.", "success")
        return redirect(url_for("auth.reset_password"))
    
    all_sessions = load_otp_sessions()
    return render_template("otp.html", 
                         otp_display=otp_display,
                         time_remaining=time_remaining,
                         time_consumed=time_consumed,
                         current_username=current_username,
                         all_sessions=all_sessions,
                         remaining_seconds=remaining_seconds)

# Reset password route
@auth_bp.route("/reset-password", methods=["GET", "POST"])
def reset_password():
    username = session.get("reset_verified")
    if not username:
        flash("Not authorized to reset password.", "danger")
        return redirect(url_for("auth.login"))
    if request.method == "POST":
        pw = request.form.get("password")
        pw2 = request.form.get("confirm_password")
        if not pw:
            flash("Password is required.", "danger")
            return redirect(url_for("auth.reset_password"))
        is_strong, msg = is_strong_password(pw)
        if not is_strong:
            flash(msg, "danger")
            return redirect(url_for("auth.reset_password"))
        if pw != pw2:
            flash("Passwords do not match.", "danger")
            return redirect(url_for("auth.reset_password"))
        user = find_user(username)
        if not user:
            flash("User not found.", "danger")
            return redirect(url_for("auth.register"))
        user["password_hash"] = generate_password_hash(pw)
        add_or_update_user(user)
        session.pop("reset_verified", None)
        flash("Password updated successfully! Please login with your new password.", "success")
        return redirect(url_for("auth.login"))
    return render_template("reset_password.html")