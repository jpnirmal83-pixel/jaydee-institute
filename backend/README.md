# Backend Setup Instructions

1.  **Prerequisites**:
    *   Python 3.x installed.
    *   MySQL Server installed and running.

2.  **Database Config**:
    *   Open `backend/.env` file.
    *   Update `DB_USER` and `DB_PASSWORD` with your MySQL credentials.
    *   Ensure MySQL server is running.

3.  **Install Dependencies**:
    *   Open a terminal in the `backend` folder.
    *   Run: `pip install -r requirements.txt`

4.  **Run the Server**:
    *   Run: `python app.py`
    *   The server will start at `http://localhost:5000`.
    *   It will automatically create the database `jaydee_db` and necessary tables on the first run.

5.  **Frontend**:
    *   Run `npm run dev` in the root folder as usual.
