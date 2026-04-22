import { useState, useContext } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const [params] = useSearchParams();
  const role = params.get("role");

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

 const handleSubmit = async () => {
  try {
    const res = await API.post("/auth/login", form);

    const token = res.data.token;

    // 🔥 Save token
    login(token);

    // 🔥 Decode token
    const payload = JSON.parse(atob(token.split(".")[1]));

    // 🔥 Role-based redirect
    if (payload.role === "manager") {
      navigate("/manager");
    } else if (payload.role === "trainer") {
      navigate("/dashboard"); // trainer dashboard
    } else if (payload.role === "student") {
      navigate("/dashboard"); // student dashboard
    } else {
      navigate("/");
    }

  } catch (err) {
    alert("Login failed ❌");
  }
};
  return (
    <div className="flex h-screen">

      {/* LEFT IMAGE */}
      <div
        className="w-2/3 bg-cover bg-center"
        style={{
          backgroundImage:
           "url('https://images.unsplash.com/photo-1513258496099-48168024aec0')"
        }}
      ></div>

      {/* RIGHT FORM */}
      <div className="w-1/3 bg-gray-900 text-white flex flex-col justify-center items-center">

        <h2 className="text-xl mb-6 capitalize">{role} Login</h2>

        <input
          className="border p-2 mb-3 w-64 text-black"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          className="border p-2 mb-3 w-64 text-black"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          className="bg-blue-500 px-4 py-2"
          onClick={handleSubmit}
        >
          Login
        </button>
      </div>
    </div>
  );
}