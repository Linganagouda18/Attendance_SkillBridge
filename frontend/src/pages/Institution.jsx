import { useEffect, useState } from "react";
import API from "../services/api";

export default function Institution() {
  const [batchId, setBatchId] = useState("");
  const [summary, setSummary] = useState(null);

  const getSummary = async () => {
    const res = await API.get(`/batches/${batchId}/summary`);
    setSummary(res.data);
  };

  return (
    <div className="p-5">
      <h1 className="text-xl font-bold">Institution Dashboard</h1>

      <input
        className="border p-2"
        placeholder="Enter Batch ID"
        onChange={(e) => setBatchId(e.target.value)}
      />

      <button
        className="bg-blue-500 text-white px-4 py-2 ml-2"
        onClick={getSummary}
      >
        Get Summary
      </button>

      {summary && (
        <div className="mt-4 border p-3">
          <h2 className="font-semibold">Batch Summary</h2>
          <p>Total Students: {summary.totalStudents}</p>
          <p>Present: {summary.present}</p>
          <p>Absent: {summary.absent}</p>
          <p>Late: {summary.late}</p>
        </div>
      )}
    </div>
  );
}