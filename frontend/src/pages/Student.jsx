import { useEffect, useState } from "react";
import API from "../services/api";

export default function Student() {
  const [sessions, setSessions] = useState([]);

  // 🔹 Fetch sessions
  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const res = await API.get("/sessions"); // make sure backend supports this
        setSessions(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchSessions();
  }, []);

  // 🔹 Mark attendance
  const markAttendance = async (sessionId) => {
    try {
      await API.post("/attendance/mark", {
        session_id: sessionId,
        status: "present"
      });

      alert("Attendance marked ✅");
    } catch (err) {
      console.error(err);
      alert("Error ❌");
    }
  };
return (
  <div className="p-6 bg-gray-100 min-h-screen">
    
    {/* HEADER */}
    <h1 className="text-3xl font-bold mb-8 text-gray-800">
      🎓 Student Dashboard
    </h1>

    {sessions.length === 0 ? (
      <p className="text-gray-500">No sessions available</p>
    ) : (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

        {sessions.map((session) => (
          <div
            key={session._id}
           className="bg-white rounded-xl p-5 shadow-md hover:shadow-2xl transition duration-300 border border-gray-200"
          >
            {/* TITLE */}
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              {session.title}
            </h2>

            {/* DATE */}
            <p className="text-sm text-gray-600 mb-4">
              {new Date(session.date).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric"
              })}
              {" | "}
              {new Date(`1970-01-01T${session.start_time}`)
                .toLocaleTimeString("en-IN", {
                  hour: "numeric",
                  minute: "2-digit"
                })}
              {" - "}
              {new Date(`1970-01-01T${session.end_time}`)
                .toLocaleTimeString("en-IN", {
                  hour: "numeric",
                  minute: "2-digit"
                })}
            </p>

            {/* BUTTON */}
           <button
  onClick={() => markAttendance(session._id)}
  className="w-full bg-green-500 text-white py-2 rounded-lg font-medium 
             shadow-md hover:bg-green-600 hover:shadow-lg 
             active:scale-95 transition duration-200"
>
  ✅ Mark Attendance
</button>
          </div>
        ))}

      </div>
    )}
  </div>
);    
}