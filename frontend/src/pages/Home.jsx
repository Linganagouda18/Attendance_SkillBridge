import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const roles = [
    { name: "Student", value: "student" },
    { name: "Trainer", value: "trainer" },
    { name: "Institution", value: "institution" },
    { name: "Manager", value: "manager" },
    { name: "Officer", value: "officer" }
  ];

  return (
    <div className="flex h-screen">

      {/* LEFT IMAGE */}
      <div
        className="w-2/3 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://plus.unsplash.com/premium_photo-1681681082335-f87e62a789fe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" // college image
        }}
      ></div>

      {/* RIGHT PANEL */}
      <div className="w-1/3 bg-gray-900 text-white flex flex-col justify-center items-center">

        <h1 className="text-2xl mb-10">
          SkillBridge System
        </h1>

        {/* ROLE BUTTONS */}
        <div className="flex flex-col gap-4 w-3/4">

          {roles.map((role) => (
            <button
              key={role.value}
              className="border border-gray-600 p-4 text-left hover:bg-gray-800"
              onClick={() => navigate(`/login?role=${role.value}`)}
            >
              {role.name} Login
            </button>
          ))}

          {/* REGISTER */}
          <button
            className="border border-green-500 p-4 text-left hover:bg-green-700"
            onClick={() => navigate("/register")}
          >
            Register New User
          </button>
        </div>
      </div>
    </div>
  );
}