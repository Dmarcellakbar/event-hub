'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Home() {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5003/api';
    axios.get(`${apiUrl}/health`)
      .then(res => setMessage(res.data.message))
      .catch(err => {
        console.error('API Error:', err);
        setError('Backend not connected. Make sure it\'s running on port 5003');
      });
  }, []);

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">EventHub 🎫</h1>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-2">System Status</h2>
          {error ? (
            <p className="text-red-500">{error}</p>
          ) : (
            <p className="text-green-600">✅ {message || 'Connecting...'}</p>
          )}
          <div className="mt-4 text-sm text-gray-500">
            <p>Frontend: Port 3003</p>
            <p>Backend: Port 5003</p>
            <p>Database: PostgreSQL on port 5432</p>
          </div>
        </div>
      </div>
    </main>
  );
}