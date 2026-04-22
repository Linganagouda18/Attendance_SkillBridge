import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import bgImage from "../assets/hero.png"; // ✅ make sure this file exists

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });

  const handleSubmit = async () => {
    try {
      await API.post("/auth/register", form);
      alert("Registered successfully ✅");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Error ❌");
    }
  };

  return (
    <div
  className="h-screen w-full flex items-center justify-center bg-cover bg-center relative"
  style={{
    backgroundImage: `url(${bgImage})`
  }}

    >
      {/* 🔥 DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* 🔥 GLASS CARD */}
      <div className="relative z-10 w-[400px] p-8 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl">

        {/* TITLE */}
        <h1 className="text-3xl text-white font-bold text-center mb-2">
          Create Account
        </h1>

        <p className="text-gray-300 text-center mb-6 text-sm">
          Join SkillBridge Attendance System
        </p>

        {/* FORM */}
        <div className="flex flex-col gap-4">

          {/* NAME */}
          <input
            className="p-3 rounded-lg bg-transparent border border-gray-400 text-white placeholder-gray-300 focus:outline-none focus:border-blue-400"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          {/* EMAIL */}
          <input
            className="p-3 rounded-lg bg-transparent border border-gray-400 text-white placeholder-gray-300 focus:outline-none focus:border-blue-400"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          {/* PASSWORD */}
          <input
            type="password"
            className="p-3 rounded-lg bg-transparent border border-gray-400 text-white placeholder-gray-300 focus:outline-none focus:border-blue-400"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          {/* ROLE */}
          <select
            className="p-3 rounded-lg bg-transparent border border-gray-400 text-white focus:outline-none focus:border-blue-400"
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value })
            }
          >
            <option value="student" className="text-black">Student</option>
            <option value="trainer" className="text-black">Trainer</option>
            <option value="institution" className="text-black">Institution</option>
            <option value="manager" className="text-black">Manager</option>
            <option value="officer" className="text-black">Officer</option>
          </select>

          {/* BUTTON */}
          <button
            onClick={handleSubmit}
            className="mt-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white p-3 rounded-lg hover:opacity-90 transition duration-300"
          >
            Register
          </button>
        </div>

        {/* LOGIN LINK */}
        <p className="text-center text-gray-300 mt-6 text-sm">
          Already have an account?{" "}
          <span
            className="text-blue-400 cursor-pointer hover:underline"
            onClick={() => navigate("/")}
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  );
}