from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from dotenv import load_dotenv
import os
import datetime

load_dotenv()

app = Flask(__name__)
CORS(app)

def get_db_connection():
    return mysql.connector.connect(
        host=os.getenv('DB_HOST'),
        user=os.getenv('DB_USER'),
        password=os.getenv('DB_PASSWORD'),
        database=os.getenv('DB_NAME')
    )

def init_db():
    conn = mysql.connector.connect(
        host=os.getenv('DB_HOST'),
        user=os.getenv('DB_USER'),
        password=os.getenv('DB_PASSWORD')
    )
    cursor = conn.cursor()
    cursor.execute(f"CREATE DATABASE IF NOT EXISTS {os.getenv('DB_NAME')}")
    cursor.execute(f"USE {os.getenv('DB_NAME')}")
    
    # Courses Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS courses (
            id INT AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            category VARCHAR(100),
            duration VARCHAR(100),
            fees VARCHAR(100),
            mode VARCHAR(50),
            description TEXT,
            image TEXT,
            syllabusUrl VARCHAR(255),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    
    # Faculty Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS faculty (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            position VARCHAR(255),
            qualification VARCHAR(255),
            experience VARCHAR(100),
            email VARCHAR(255),
            mobile VARCHAR(20),
            image TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    
    # Admissions Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS admissions (
            id VARCHAR(50) PRIMARY KEY,
            fullName VARCHAR(255),
            email VARCHAR(255),
            password VARCHAR(255),
            fatherName VARCHAR(255),
            motherName VARCHAR(255),
            phone VARCHAR(50),
            dob DATE,
            state VARCHAR(100),
            city VARCHAR(100),
            course VARCHAR(255),
            qualification VARCHAR(255),
            document MEDIUMTEXT,
            documentName VARCHAR(255),
            documentType VARCHAR(100),
            status VARCHAR(50) DEFAULT 'Pending',
            submittedAt DATETIME,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)
    
    conn.commit()
    cursor.close()
    conn.close()

# Initialize DB on start (be careful in production)
try:
    init_db()
    print("Database initialized successfully.")
except Exception as e:
    print(f"Error initializing database: {e}")

# --- API Endpoints ---

# Courses
@app.route('/api/courses', methods=['GET'])
def get_courses():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM courses")
    courses = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(courses)

@app.route('/api/courses', methods=['POST'])
def add_course():
    data = request.json
    conn = get_db_connection()
    cursor = conn.cursor()
    sql = """INSERT INTO courses (title, category, duration, fees, mode, description, image, syllabusUrl) 
             VALUES (%s, %s, %s, %s, %s, %s, %s, %s)"""
    val = (data['title'], data['category'], data['duration'], data['fees'], data['mode'], 
           data['description'], data.get('image', ''), data.get('syllabusUrl', '#'))
    cursor.execute(sql, val)
    conn.commit()
    new_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return jsonify({'id': new_id, 'message': 'Course added successfully'})

# Faculty
@app.route('/api/faculty', methods=['GET'])
def get_faculty():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM faculty")
    faculty = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(faculty)

@app.route('/api/faculty', methods=['POST'])
def add_faculty():
    data = request.json
    conn = get_db_connection()
    cursor = conn.cursor()
    sql = """INSERT INTO faculty (name, position, qualification, experience, email, mobile, image) 
             VALUES (%s, %s, %s, %s, %s, %s, %s)"""
    val = (data['name'], data['position'], data['qualification'], data['experience'], 
           data.get('email', ''), data.get('mobile', ''), data.get('image', ''))
    cursor.execute(sql, val)
    conn.commit()
    new_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return jsonify({'id': new_id, 'message': 'Faculty added successfully'})

@app.route('/api/faculty/<int:id>', methods=['PUT'])
def update_faculty(id):
    data = request.json
    conn = get_db_connection()
    cursor = conn.cursor()
    sql = """UPDATE faculty SET name=%s, position=%s, qualification=%s, experience=%s, email=%s, mobile=%s 
             WHERE id=%s"""
    val = (data['name'], data['position'], data['qualification'], data['experience'], 
           data.get('email', ''), data.get('mobile', ''), id)
    cursor.execute(sql, val)
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'message': 'Faculty updated successfully'})

@app.route('/api/faculty/<int:id>', methods=['DELETE'])
def delete_faculty(id):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM faculty WHERE id = %s", (id,))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'message': 'Faculty deleted successfully'})

# Admissions
@app.route('/api/admissions', methods=['GET'])
def get_admissions():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM admissions ORDER BY submittedAt DESC")
    admissions = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(admissions)

@app.route('/api/admissions', methods=['POST'])
def add_admission():
    try:
        data = request.json
        conn = get_db_connection()
        cursor = conn.cursor()
        sql = """INSERT INTO admissions (id, fullName, email, password, fatherName, motherName, phone, dob, state, city, course, qualification, document, documentName, documentType, submittedAt, status) 
                 VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)"""
        
        # Use server time for submission timestamp
        submission_time = datetime.datetime.now()
        
        val = (data['id'], data['fullName'], data['email'], data['password'], data['fatherName'], data['motherName'], 
               data['phone'], data['dob'], data['state'], data['city'], data['course'], data['qualification'], 
               data.get('document'), data.get('documentName'), data.get('documentType'), submission_time, 'Pending')
        
        cursor.execute(sql, val)
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({'message': 'Admission application submitted successfully'})
    except Exception as e:
        print(f"Error in add_admission: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/admissions/<string:id>/status', methods=['PUT'])
def update_admission_status(id):
    data = request.json
    status = data.get('status')
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("UPDATE admissions SET status = %s WHERE id = %s", (status, id))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'message': 'Application status updated'})

@app.route('/api/admissions/<string:id>', methods=['PUT'])
def update_admission(id):
    data = request.json
    conn = get_db_connection()
    cursor = conn.cursor()
    # Assuming basic fields update for now like editing mode in dashboard
    sql = """UPDATE admissions SET fullName=%s, course=%s, phone=%s, status=%s WHERE id=%s"""
    val = (data['fullName'], data['course'], data['phone'], data['status'], id)
    cursor.execute(sql, val)
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'message': 'Application updated'})

@app.route('/api/admissions/<string:id>', methods=['DELETE'])
def delete_admission(id):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM admissions WHERE id = %s", (id,))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'message': 'Application deleted'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
