import { useEffect, useState } from "react";
import API from "../services/api";

export default function Manager() {
  const [summary, setSummary] = useState({
    total: 0,
    present: 0,
    absent: 0,
    late: 0
  });

  // 🔹 Get ID from token
  const getUserId = () => {
    const token = localStorage.getItem("token");
    if (!token) return null;

    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.id;
  };

  // 🔹 Fetch summary
  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const id = getUserId();

        const res = await API.get(`/institutions/${id}/summary`);
        setSummary(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchSummary();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-8">📊 Manager Dashboard</h1>

      {/* 🔥 SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* TOTAL */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition">
          <h2 className="text-gray-500">Total Records</h2>
          <p className="text-3xl font-bold">{summary.total}</p>
        </div>

        {/* PRESENT */}
        <div className="bg-green-100 p-6 rounded-xl shadow-md hover:shadow-xl transition">
          <h2 className="text-green-700">Present</h2>
          <p className="text-3xl font-bold text-green-800">
            {summary.present}
          </p>
        </div>

        {/* ABSENT */}
        <div className="bg-red-100 p-6 rounded-xl shadow-md hover:shadow-xl transition">
          <h2 className="text-red-700">Absent</h2>
          <p className="text-3xl font-bold text-red-800">
            {summary.absent}
          </p>
        </div>

        {/* LATE */}
        <div className="bg-yellow-100 p-6 rounded-xl shadow-md hover:shadow-xl transition">
          <h2 className="text-yellow-700">Late</h2>
          <p className="text-3xl font-bold text-yellow-800">
            {summary.late}
          </p>
        </div>

      </div>

    </div>
  );
}