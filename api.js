// File: Frontend/api.js

// Function to get all courses
function getAllCourses() {
    return fetch('http://localhost:3000/api/courses')
        .then(response => response.json())
        .catch(error => {
            console.error('Error getting courses:', error);
            return [];
        });
}

// Function to get user profile
function getUserProfile(userId) {
    return fetch(`http://localhost:3000/api/users/${userId}`)
        .then(response => response.json())
        .catch(error => {
            console.error('Error getting user:', error);
            return null;
        });
}
const API_BASE_URL = 'http://localhost:5000/api'; // Change 3000 to your port