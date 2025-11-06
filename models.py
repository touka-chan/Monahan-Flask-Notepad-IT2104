import json
import os
from datetime import datetime, date
from threading import Lock
import uuid

DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
USERS_FILE = os.path.join(DATA_DIR, "users.json")
NOTES_FILE = os.path.join(DATA_DIR, "notes.json")

# lock for thread-safe file access
_lock = Lock()

def get_all_users():
    # read all users, return empty list if file not found
    try:
        with open(USERS_FILE, 'r') as f:
            return json.load(f)
    except FileNotFoundError:
        return {"users": []}

def find_user(username):
    # find user by username
    data = read_json(USERS_FILE)
    for u in data.get("users", []):
        if u["username"].lower() == username.lower():
            return u
    return None

def add_or_update_user(user_obj):
    # add new user or update existing user
    data = read_json(USERS_FILE)
    users = data.get("users", [])
    for i, u in enumerate(users):
        if u["username"].lower() == user_obj["username"].lower():
            users[i] = user_obj
            data["users"] = users
            write_json(USERS_FILE, data)
            return
    users.append(user_obj)
    data["users"] = users
    write_json(USERS_FILE, data)

def find_user_by_email(email):
    # find user by email
    data = read_json(USERS_FILE)
    for user in data.get("users", []):
        if user.get('email', '').lower() == email.lower():
            return user
    return None

def find_user_by_contact(contact):
    # find user by contact
    data = read_json(USERS_FILE)
    for user in data.get("users", []):
        if user.get('contact') == contact:
            return user
    return None

def user_exists(email, contact, username):
    # check if email, contact, or username already exists
    data = read_json(USERS_FILE)
    for user in data.get("users", []):
        if (user.get('email', '').lower() == email.lower() or 
            user.get('contact') == contact or 
            user.get('username', '').lower() == username.lower()):
            return True
    return False

def check_duplicate_user(email, contact, username):
    # return list of duplicate errors
    errors = []
    if find_user_by_email(email):
        errors.append("Email address is already registered.")
    if find_user_by_contact(contact):
        errors.append("Contact number is already registered.")
    if find_user(username):
        errors.append("Username is already taken.")
    return errors

def list_notes_for_user(username):
    # get all notes for a specific user
    data = read_json(NOTES_FILE)
    return [n for n in data.get("notes", []) if n["username"].lower() == username.lower()]

def save_note(note_obj):
    # add new note or update existing note
    data = read_json(NOTES_FILE)
    notes = data.get("notes", [])
    for i, n in enumerate(notes):
        if n["id"] == note_obj["id"]:
            notes[i] = note_obj
            data["notes"] = notes
            write_json(NOTES_FILE, data)
            return
    notes.append(note_obj)
    data["notes"] = notes
    write_json(NOTES_FILE, data)

def delete_note_by_id(note_id):
    # delete note by its ID
    data = read_json(NOTES_FILE)
    notes = [n for n in data.get("notes", []) if n["id"] != note_id]
    data["notes"] = notes
    write_json(NOTES_FILE, data)

def generate_note_id():
    # generate unique note ID
    return str(uuid.uuid4())

def ensure_data_files():
    # create data folder and files if not exist
    os.makedirs(DATA_DIR, exist_ok=True)
    for path, default in [(USERS_FILE, {"users": []}), (NOTES_FILE, {"notes": []})]:
        if not os.path.exists(path):
            with open(path, "w", encoding="utf-8") as f:
                json.dump(default, f, indent=2)

def read_json(path):
    # read JSON file safely
    with _lock:
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)

def write_json(path, data):
    # write JSON file safely
    with _lock:
        with open(path, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2, ensure_ascii=False)

def calculate_age(dob_str):
    # calculate age from DOB string
    dob_str = dob_str.replace(".", "-")
    try:
        y, m, d = map(int, dob_str.split("-"))
    except ValueError:
        raise ValueError("DOB must be in YYYY-MM-DD or YYYY.MM.DD format")
    born = date(y, m, d)
    today = date.today()
    return today.year - born.year - ((today.month, today.day) < (born.month, born.day))

# ensure data files exist when module loads
ensure_data_files()
