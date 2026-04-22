import { useEffect, useState } from "react";
import API from "../services/api";

export default function Trainer() {
  const [batches, setBatches] = useState([]);
  const [batchName, setBatchName] = useState("");

  const [sessions, setSessions] = useState([]);
  const [selectedSession, setSelectedSession] = useState(null);
  const [attendance, setAttendance] = useState([]);

  const [session, setSession] = useState({
    title: "",
    batch_id: "",
    date: "",
    start_time: "",
    end_time: ""
  });

  // ✅ Fetch batches
  const fetchBatches = async () => {
    try {
      const res = await API.get("/batches");
      setBatches(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Fetch sessions
  const fetchSessions = async () => {
    try {
      const res = await API.get("/sessions");
      setSessions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBatches();
    fetchSessions();
  }, []);

  // ✅ Create Batch
  const createBatch = async () => {
    if (!batchName) return alert("Enter batch name");

    try {
      await API.post("/batches", { name: batchName });
      alert("Batch Created ✅");
      setBatchName("");
      fetchBatches();
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Create Session
  const createSession = async () => {
    if (!session.title || !session.batch_id) {
      return alert("Fill all fields");
    }

    try {
      await API.post("/sessions", session);
      alert("Session Created ✅");

      setSession({
        title: "",
        batch_id: "",
        date: "",
        start_time: "",
        end_time: ""
      });

      fetchSessions(); // 🔥 refresh sessions
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ View Attendance
  const viewAttendance = async (sessionId) => {
    try {
      const res = await API.get(`/attendance/${sessionId}`);
      setAttendance(res.data);
      setSelectedSession(sessionId);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">👨‍🏫 Trainer Dashboard</h1>

      {/* 🔹 Create Batch */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="font-semibold mb-3">Create Batch</h2>

        <input
          className="border p-2 mr-2"
          placeholder="Batch Name"
          value={batchName}
          onChange={(e) => setBatchName(e.target.value)}
        />

        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={createBatch}
        >
          Create
        </button>
      </div>

      {/* 🔹 Create Session */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="font-semibold mb-3">Create Session</h2>

        <div className="flex flex-wrap gap-3">
          <input
            className="border p-2"
            placeholder="Title"
            value={session.title}
            onChange={(e) =>
              setSession({ ...session, title: e.target.value })
            }
          />

          <select
            className="border p-2"
            value={session.batch_id}
            onChange={(e) =>
              setSession({ ...session, batch_id: e.target.value })
            }
          >
            <option value="">Select Batch</option>
            {batches.map((b) => (
              <option key={b._id} value={b._id}>
                {b.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            className="border p-2"
            value={session.date}
            onChange={(e) =>
              setSession({ ...session, date: e.target.value })
            }
          />

          <input
            type="time"
            className="border p-2"
            value={session.start_time}
            onChange={(e) =>
              setSession({ ...session, start_time: e.target.value })
            }
          />

          <input
            type="time"
            className="border p-2"
            value={session.end_time}
            onChange={(e) =>
              setSession({ ...session, end_time: e.target.value })
            }
          />

          <button
            className="bg-green-500 text-white px-4 py-2 rounded"
            onClick={createSession}
          >
            Create Session
          </button>
        </div>
      </div>

      {/* 🔹 Sessions List */}
      <h2 className="text-xl font-bold mb-4">Your Sessions</h2>

      <div className="grid gap-4">
        {sessions.map((s) => (
          <div
            key={s._id}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="text-sm text-gray-500">
                {new Date(s.date).toLocaleDateString()}
              </p>
            </div>

            <button
              onClick={() => viewAttendance(s._id)}
              className="bg-indigo-500 text-white px-3 py-1 rounded"
            >
              View Attendance
            </button>
          </div>
        ))}
      </div>

      {/* 🔥 Attendance Table */}
      {selectedSession && (
        <div className="mt-6 bg-white p-4 rounded shadow">
          <h3 className="font-bold mb-3">Attendance</h3>

          {attendance.length === 0 ? (
            <p>No attendance records</p>
          ) : (
            <table className="w-full border">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-2">Name</th>
                  <th className="p-2">Email</th>
                  <th className="p-2">Status</th>
                </tr>
              </thead>

              <tbody>
                {attendance.map((a, i) => (
                  <tr key={i} className="text-center border-t">
                    <td className="p-2">{a.student_id?.name}</td>
                    <td className="p-2">{a.student_id?.email}</td>
                    <td
                      className={`p-2 font-semibold ${
                        a.status === "present"
                          ? "text-green-600"
                          : a.status === "absent"
                          ? "text-red-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {a.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}