import React, { useEffect, useState } from "react";
import axios from "axios";

const RegistrationList = () => {
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/registrations"); // your backend endpoint
      setRegistrations(res.data);
    } catch (error) {
      console.error("Error fetching registrations:", error);
    }
  };

  return (
    <div className="container mx-auto mt-6">
      <h2 className="text-2xl font-bold mb-4">Registered Users</h2>
      <table className="min-w-full bg-white border border-gray-300">
        <thead className="bg-black text-white border-dark">
          <tr>
            <th className="py-2 px-4 border-b">ID</th>
            <th className="py-2 px-4 border-b">Name</th>
            <th className="py-2 px-4 border-b">Email</th>
            <th className="py-2 px-4 border-b">Phone</th>
            <th className="py-2 px-4 border-b">Course</th>
            <th className="py-2 px-4 border-b">Registered At</th>
          </tr>
        </thead>
        <tbody>
          {registrations.map((reg) => (
            <tr key={reg.Id}>
              <td className="py-2 px-4 border-b">{reg.Id}</td>
              <td className="py-2 px-4 border-b">{reg.Name}</td>
              <td className="py-2 px-4 border-b">{reg.Email}</td>
              <td className="py-2 px-4 border-b">{reg.Phone}</td>
              <td className="py-2 px-4 border-b">{reg.Course}</td>
              <td className="py-2 px-4 border-b">{reg.RegisteredAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RegistrationList;
