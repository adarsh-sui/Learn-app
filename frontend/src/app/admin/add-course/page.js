'use client';
import { useState } from 'react';
import axios from 'axios';

export default function AddCourse() {
  const [courseData, setCourseData] = useState({ name: '', description: '' });
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token'); // Get the Admin's token

    try {
      const res = await axios.post('http://127.0.0.1:8000/api/courses/', courseData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage("Course added successfully!");
      setCourseData({ name: '', description: '' }); // Clear form
    } catch (err) {
      setMessage("Error: Only Admins can add courses.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Add New Course</h2>
      {message && <p className="mb-4 text-blue-600">{message}</p>}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Course Name</label>
          <input 
            type="text" 
            className="w-full border p-2 rounded mt-1"
            value={courseData.name}
            onChange={(e) => setCourseData({...courseData, name: e.target.value})}
            required 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea 
            className="w-full border p-2 rounded mt-1"
            value={courseData.description}
            onChange={(e) => setCourseData({...courseData, description: e.target.value})}
            required
          />
        </div>
        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
          Save Course
        </button>
      </form>
    </div>
  );
}