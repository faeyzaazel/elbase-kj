import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function StudentDetail() {
  const { npm } = useParams();
  const [student, setStudent] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`${API_URL}/api/students/${npm}`)
      .then((res) => {
        if (!res.ok) throw new Error('Data mahasiswa tidak ditemukan.');
        return res.json();
      })
      .then((data) => setStudent(data))
      .catch((err) => setError(err.message));
  }, [npm]);

  return (
    <div className="min-h-screen bg-[#f5e25b] flex flex-col justify-center items-center p-5">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-xl overflow-hidden">
        <div className="bg-[#2438d8] text-white p-7 text-center">
          <h2 className="text-2xl font-black tracking-tight">STUDENT PROFILE</h2>
          <p className="text-xs text-blue-100 mt-1">Departemen Teknik Elektro FTUI</p>
        </div>

        <div className="p-7">
          {error ? (
            <p className="text-center text-red-600 font-semibold">{error}</p>
          ) : !student ? (
            <p className="text-center text-gray-500">Memuat profil...</p>
          ) : (
            <div className="space-y-4 text-sm">
              <div className="border-b pb-2.5">
                <span className="text-gray-400 text-xs block">Full Name</span>
                <span className="font-bold text-gray-900 text-base">{student.name}</span>
              </div>
              <div className="border-b pb-2.5">
                <span className="text-gray-400 text-xs block">Student ID (NPM)</span>
                <span className="font-semibold text-gray-800">{student.npm}</span>
              </div>
              <div className="border-b pb-2.5">
                <span className="text-gray-400 text-xs block">Major</span>
                <span className="font-semibold text-[#2438d8]">{student.major}</span>
              </div>
              <div>
                <span className="text-gray-400 text-xs block">Batch</span>
                <span className="font-semibold text-gray-800">{student.batch}</span>
              </div>
            </div>
          )}

          <div className="mt-7 text-center">
            <Link
              to="/dashboard"
              className="inline-block bg-[#2438d8] text-white font-bold text-xs px-6 py-2.5 rounded-full hover:bg-blue-800 transition"
            >
              ← Return to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}