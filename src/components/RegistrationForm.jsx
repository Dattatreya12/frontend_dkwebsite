import { useState } from "react";
import axios from "axios";

export default function RegistrationForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", course: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/register", form);
      setMessage("✅ Registered Successfully!");
      setForm({ name: "", email: "", phone: "", course: "" });
    } catch (err) {
      setMessage("❌ Registration Failed!");
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-2xl rounded-2xl mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">Training Registration</h2>
      {message && <p className="text-center mb-3 text-green-600">{message}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="name" placeholder="Full Name"
          value={form.name} onChange={handleChange}
          className="w-full p-3 border rounded-lg" required />
        <input type="email" name="email" placeholder="Email"
          value={form.email} onChange={handleChange}
          className="w-full p-3 border rounded-lg" required />
        <input type="text" name="phone" placeholder="Phone Number"
          value={form.phone} onChange={handleChange}
          className="w-full p-3 border rounded-lg" required />
        <select name="course" value={form.course} onChange={handleChange}
          className="w-full p-3 border rounded-lg" required>
          <option value="">Select Course</option>
          <option value="Web Development">Web Development</option>
          <option value="Data Science">Data Science</option>
          <option value="Cloud Computing">Cloud Computing/Azure/Aws</option>
          <option value="Full Stack Development">Full Stack Development</option>
          <option value="DataBase">DataBase</option>
        </select>
        <button type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-800 transition">
          Register
        </button>
      </form>
    </div>
  );
}