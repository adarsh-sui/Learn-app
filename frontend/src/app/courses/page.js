'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';

export default function CourseList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getAllCourses = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/courses/');
        setCourses(response.data);
      } catch (err) {
        console.log("Backend not connected yet, using mock data...");
        setError("Backend Connection Failed - Preview Mode");
        
        setCourses([
          { id: 1, name: "Python for Beginners", description: "Master Python basics." },
          { id: 2, name: "Next.js 14 Pro", description: "Build modern full-stack apps." }
        ]);
      } finally {
        setLoading(false);
      }
    };

    getAllCourses();
  }, []);

  if (loading) return <div className="p-10 text-center text-xl font-bold">Loading Courses...</div>;

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-10 border-b pb-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">Course Catalog</h1>
          {error && <p className="text-orange-500 text-sm mt-1">⚠️ {error}</p>}
        </div>
        
        {/* Helper Link to get to your Admin page quickly */}
        <Link href="/admin/add-course" className="bg-blue-50 text-blue-600 px-4 py-2 rounded-md hover:bg-blue-100 font-medium">
          + Admin: Add Course
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {courses.map((course) => (
          <div key={course.id} className="p-6 border rounded-2xl shadow-sm bg-white hover:border-blue-400 transition-all">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{course.name}</h2>
            <p className="text-gray-600 mb-6 line-clamp-2">{course.description}</p>
            
            {/* UPDATED LINK: This now points to /[id]/lessons */}
            <Link 
              href={`/courses/${course.id}/lessons`} 
              className="inline-block bg-gray-900 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-700 transition"
            >
              Start Lessons
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}