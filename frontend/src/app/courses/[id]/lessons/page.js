'use client';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link'; // Added this to fix 'Link is not defined'

export default function LessonsPage() {
  const params = useParams();
  
  // This line defines the variable that was missing
  const courseId = params?.id; 

  const [lessons, setLessons] = useState([]);
  const [courseName, setCourseName] = useState("");

  useEffect(() => {
    // Safety check: if there's no ID in the URL, don't try to fetch
    if (!courseId) return;

    const fetchLessons = async () => {
      try {
        const res = await axios.get(`http://127.0.0.1:8000/api/courses/${courseId}/lessons/`);
        setLessons(res.data.lessons);
        setCourseName(res.data.course_name);
      } catch (err) {
        // Mock data logic to show titles based on the ID
        const mockTitles = {
          "1": "Python for Beginners",
          "2": "Next.js 14 Pro",
        };
        
        setCourseName(mockTitles[courseId] || "Advanced Web Development");
        
        setLessons([
          { id: 1, title: "Getting Started", duration: "5:00" },
          { id: 2, title: "Basic Syntax", duration: "12:30" },
          { id: 3, title: "Advanced Concepts", duration: "15:45" },
        ]);
      }
    };

    fetchLessons();
  }, [courseId]);

  if (!courseId) return <div className="p-10 text-center">Loading Course ID...</div>;

  return (
    <div className="p-10 max-w-4xl mx-auto">
      {/* Back button added for better navigation */}
      <Link href="/courses" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Back to Catalog
      </Link>
      
      <h1 className="text-3xl font-bold mb-4">Lessons for {courseName}</h1>
      
      <div className="space-y-3">
        {lessons.map((lesson) => (
          <div key={lesson.id} className="p-4 border rounded shadow-sm bg-white flex justify-between hover:bg-gray-50 cursor-pointer">
            <span className="font-medium">{lesson.title}</span>
            <span className="text-gray-400">{lesson.duration}</span>
          </div>
        ))}
      </div>
    </div>
  );
}