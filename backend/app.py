from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from flask_mail import Mail, Message
import json, os
from werkzeug.utils import secure_filename
from datetime import datetime
from dotenv import load_dotenv

# ================= LOAD ENV =================
load_dotenv('.env.local')

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}, r"/uploads/*": {"origins": "*"}})  # Allow uploads too

# ================= EMAIL CONFIG =================
EMAIL_USER = os.getenv("EMAIL_USER")
EMAIL_PASS = os.getenv("EMAIL_PASS")

app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = EMAIL_USER
app.config['MAIL_PASSWORD'] = EMAIL_PASS
app.config['MAIL_DEFAULT_SENDER'] = EMAIL_USER

mail = Mail(app)

# ================= STORAGE =================
DATA_FILE = "data.json"
UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Load existing data or create empty structure
if os.path.exists(DATA_FILE):
    with open(DATA_FILE, "r") as f:
        try:
            data = json.load(f)
        except:
            data = {"projects": [], "blogs": [], "subscribers": []}
else:
    data = {"projects": [], "blogs": [], "subscribers": []}

def save_data():
    try:
        with open(DATA_FILE, "w") as f:
            json.dump(data, f, indent=4, default=str)
    except Exception as e:
        print("Error saving data:", e)

def get_base_url():
    """Returns full base URL for constructing image paths"""
    return request.host_url.rstrip("/")

# ================= FILE SERVING =================
@app.route('/uploads/<filename>')
def uploaded_file(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)

# ================= CONTACT / NEWSLETTER / BLOGS =================
# (Keep your existing routes for contact, newsletter, blogs)

# ================= PROJECTS =================
@app.route("/api/projects", methods=["GET"])
def get_projects():
    base_url = get_base_url()  # e.g., http://127.0.0.1:5000
    projects = data.get("projects", [])
    projects = sorted(projects, key=lambda x: x.get("date",""), reverse=True)

    for project in projects:
        if project.get("image"):
            # Make sure image starts with a slash
            img_path = project['image']
            if not img_path.startswith("/"):
                img_path = "/" + img_path
            project["image"] = f"{base_url}{img_path}"

    return jsonify({"projects": projects})

@app.route("/api/projects", methods=["POST"])
def add_project():
    title = request.form.get("title") or request.json.get("title")
    description = request.form.get("description") or request.json.get("description")
    link = request.form.get("link") or request.json.get("link")

    image_url = ""
    file = request.files.get("image")
    if file:
        filename = f"{datetime.now().timestamp()}_{secure_filename(file.filename)}"
        file.save(os.path.join(UPLOAD_FOLDER, filename))
        image_url = f"/uploads/{filename}"

    project_id = max([p.get("id",0) for p in data.get("projects",[])], default=0) + 1

    project = {
        "id": project_id,
        "title": title,
        "description": description,
        "link": link,
        "image": image_url,
        "date": datetime.now().isoformat()
    }

    data.setdefault("projects", []).append(project)
    save_data()

    # Return project with full URL for immediate frontend use
    project["image"] = f"{get_base_url()}{image_url.lstrip('/')}" if image_url else ""
    return jsonify({"success": True, "project": project})

@app.route("/api/projects/<id>", methods=["PUT"])
def update_project(id):
    try:
        id = int(id)
    except ValueError:
        return jsonify({"success": False, "error": "Invalid project ID"})

    project_data = request.form or request.json
    for project in data.get("projects", []):
        if project.get("id") == id:
            for key in ["title","description","link","image","date"]:
                if key in project_data:
                    project[key] = project_data[key]
            save_data()
            # Prepend base URL if image exists
            if project.get("image"):
                project["image"] = f"{get_base_url()}{project['image'].lstrip('/')}"
            return jsonify({"success": True, "project": project})
    return jsonify({"success": False, "error": "Project not found"})

@app.route("/api/projects/<id>", methods=["DELETE"])
def delete_project(id):
    try:
        id = int(id)
    except ValueError:
        return jsonify({"success": False, "error": "Invalid project ID"})

    original_count = len(data.get("projects", []))
    data["projects"] = [p for p in data.get("projects", []) if p.get("id") != id]
    if len(data["projects"]) == original_count:
        return jsonify({"success": False, "error": "Project not found"})
    save_data()
    return jsonify({"success": True})

# ================= HEALTH =================
@app.route("/api/health")
def health():
    return jsonify({"status": "ok"})

# ================= RUN =================
if __name__ == "__main__":
    app.run(debug=True)