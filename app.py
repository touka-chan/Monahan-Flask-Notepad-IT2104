from flask import Flask, request  
from blueprints.auth import auth_bp  # import auth blueprint
from blueprints.main import main_bp  # import main blueprint
from datetime import timedelta  
import os

# ===== APP FACTORY =====
def create_app():

    # create Flask app
    app = Flask(__name__, template_folder="templates") 

    # secret key for sessions
    app.secret_key = os.environ.get("SECRET_KEY", "change-this-secret-in-prod")
    
    # ===== SESSION SETTINGS =====
    app.config["SESSION_PERMANENT"] = True  # session lasts permanently (until lifetime)
    app.config["PERMANENT_SESSION_LIFETIME"] = timedelta(hours=24)  # 24 hours
    app.config["SESSION_COOKIE_HTTPONLY"] = True  # JS cannot access cookie
    app.config["SESSION_COOKIE_SECURE"] = False  # use True in HTTPS
    app.config["SESSION_COOKIE_SAMESITE"] = "Lax"  # cross-site cookie rules
    app.config["SESSION_REFRESH_EACH_REQUEST"] = True  # refresh session timer each request
    
    # ===== REGISTER BLUEPRINTS =====
    app.register_blueprint(auth_bp)
    app.register_blueprint(main_bp)  
    
    # ===== NO CACHE HEADERS =====
    @app.after_request
    def after_request(response):  
        response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate"
        response.headers["Pragma"] = "no-cache"
        response.headers["Expires"] = "0"
        return response
    
    # ===== LOG EACH ROUTE REQUEST =====
    @app.after_request
    def log_route(response):
        print(f"Request to: {request.path} | Status: {response.status_code}")
        return response
    
    return app


# create app instance
app = create_app()


# run app if this file is executed directly
if __name__ == "__main__":
    app.run(debug=True)
