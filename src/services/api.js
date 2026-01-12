const API_BASE_URL = 'http://localhost:5000/api';

export const api = {
    // Courses
    getCourses: async () => {
        const response = await fetch(`${API_BASE_URL}/courses`);
        return response.json();
    },
    addCourse: async (courseData) => {
        const response = await fetch(`${API_BASE_URL}/courses`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(courseData),
        });
        return response.json();
    },

    // Faculty
    getFaculty: async () => {
        const response = await fetch(`${API_BASE_URL}/faculty`);
        return response.json();
    },
    addFaculty: async (facultyData) => {
        const response = await fetch(`${API_BASE_URL}/faculty`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(facultyData),
        });
        return response.json();
    },
    updateFaculty: async (id, facultyData) => {
        const response = await fetch(`${API_BASE_URL}/faculty/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(facultyData),
        });
        return response.json();
    },
    deleteFaculty: async (id) => {
        const response = await fetch(`${API_BASE_URL}/faculty/${id}`, {
            method: 'DELETE',
        });
        return response.json();
    },

    // Admissions
    getAdmissions: async () => {
        const response = await fetch(`${API_BASE_URL}/admissions`);
        return response.json();
    },
    submitAdmission: async (admissionData) => {
        const response = await fetch(`${API_BASE_URL}/admissions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(admissionData),
        });
        return response.json();
    },
    updateAdmissionStatus: async (id, status) => {
        const response = await fetch(`${API_BASE_URL}/admissions/${id}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status }),
        });
        return response.json();
    },
    updateAdmission: async (id, data) => {
        const response = await fetch(`${API_BASE_URL}/admissions/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        return response.json();
    },
    deleteAdmission: async (id) => {
        const response = await fetch(`${API_BASE_URL}/admissions/${id}`, {
            method: 'DELETE',
        });
        return response.json();
    }
};
