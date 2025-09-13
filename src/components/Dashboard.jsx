import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/dashboard")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching dashboard:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading)
    return <p className="text-center mt-10 text-gray-500">Loading Dashboard...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  const stats = data?.stats || {};
  const courses = data?.courses || [];
  const languages = data?.programmingLanguages || [];

  // Data for Bar Chart
  const userData = [
    { name: "Users", Total: stats.totalUsers || 0, Active: stats.activeUsers || 0 },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white shadow rounded p-4 text-center hover:bg-blue-50 transition">
          <p className="text-gray-500">Total Users</p>
          <p className="text-2xl font-bold">{stats.totalUsers || 0}</p>
        </div>
        <div className="bg-white shadow rounded p-4 text-center hover:bg-green-50 transition">
          <p className="text-gray-500">Active Users</p>
          <p className="text-2xl font-bold">{stats.activeUsers || 0}</p>
        </div>
        <div className="bg-white shadow rounded p-4 text-center hover:bg-yellow-50 transition">
          <p className="text-gray-500">Total Courses</p>
          <p className="text-2xl font-bold">{stats.totalCourses || 0}</p>
        </div>
      </div>

      {/* Users Chart */}
      <div className="bg-white shadow rounded p-4 mb-8">
        <h2 className="text-xl font-semibold mb-4">Users Chart</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={userData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Total" fill="#3b82f6" />
            <Bar dataKey="Active" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Courses */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {courses.length > 0 ? (
            courses.map((course) => (
              <div
                key={course.id}
                className="bg-white shadow rounded p-4 hover:shadow-lg transition"
              >
                <p className="font-semibold">{course.name}</p>
                <p className="text-gray-500">{course.language}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No courses found</p>
          )}
        </div>
      </div>

      {/* Programming Languages */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Programming Languages</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {languages.length > 0 ? (
            languages.map((lang) => (
              <div
                key={lang.id}
                className="bg-white shadow rounded p-4 hover:shadow-lg transition"
              >
                <p className="font-semibold text-lg">{lang.name}</p>
                <p className="text-gray-500">{lang.description}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No programming languages found</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
