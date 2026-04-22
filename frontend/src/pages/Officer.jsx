import { useEffect, useState } from "react";
import API from "../services/api";

export default function Officer() {
  const [data, setData] = useState(null);

  const getProgrammeSummary = async () => {
    const res = await API.get("/programme/summary");
    setData(res.data);
  };

  useEffect(() => {
    getProgrammeSummary();
  }, []);

  return (
    <div className="p-5">
      <h1 className="text-xl font-bold">
        Monitoring Officer Dashboard (Read Only)
      </h1>

      {data ? (
        <div className="mt-4 border p-3">
          <h2 className="font-semibold">Programme Summary</h2>
          <p>Total Institutions: {data.totalInstitutions}</p>
          <p>Total Students: {data.totalStudents}</p>
          <p>Overall Attendance: {data.attendancePercentage}%</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}