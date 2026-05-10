from flask import Flask, request, render_template_string, redirect, send_from_directory
import subprocess
import sqlite3
import os

app = Flask(__name__)

# Serve static website files
@app.route('/')
def index():
    return send_from_directory('website', 'index.html')

@app.route('/<path:path>')
def serve_website(path):
    if os.path.exists(f'website/{path}'):
        return send_from_directory('website', path)
    return "File not found", 404

# Vulnerable SQL injection endpoint (DEBUG VERSION)
@app.route('/login')
def login():
    username = request.args.get('username', '')
    password = request.args.get('password', '')
    
    # Vulnerable SQL query (SQL injection)
    conn = sqlite3.connect(':memory:')
    c = conn.cursor()
    c.execute('CREATE TABLE users (username text, password text)')
    c.execute("INSERT INTO users VALUES ('admin', 'admin123')")
    
    query = f"SELECT * FROM users WHERE username = '{username}' AND password = '{password}'"
    
    # Debug output to see what query is being executed
    print(f"SQL Query: {query}")
    
    try:
        c.execute(query)
        result = c.fetchone()
        print(f"Query result: {result}")
        
        if result:
            return f"Login successful! User: {result[0]}"
        else:
            return f"Login failed! Query was: {query}"
    except Exception as e:
        return f"Error: {str(e)}\nQuery was: {query}"

# Vulnerable command injection
@app.route('/ping')
def ping():
    ip = request.args.get('ip', '')
    # Dangerous command injection
    result = subprocess.run(f"ping -c 1 {ip}", shell=True, capture_output=True, text=True)
    return f"<pre>{result.stdout}</pre>"

# Vulnerable XSS endpoint
@app.route('/hello')
def hello():
    name = request.args.get('name', 'World')
    # Reflected XSS vulnerability
    return render_template_string(f"<h1>Hello {name}!</h1>")

# Directory traversal
@app.route('/file')
def read_file():
    filename = request.args.get('file', '')
    # Path traversal vulnerability
    try:
        with open(filename, 'r') as f:
            return f.read()
    except:
        return "File not found"

# Vulnerable file upload
@app.route('/upload', methods=['GET', 'POST'])
def upload_file():
    if request.method == 'POST':
        f = request.files['file']
        f.save(f"/tmp/{f.filename}")
        return f"File uploaded to /tmp/{f.filename}"
    return '''
    <form method="post" enctype="multipart/form-data">
        <input type="file" name="file">
        <input type="submit">
    </form>
    '''

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=80, debug=True)
