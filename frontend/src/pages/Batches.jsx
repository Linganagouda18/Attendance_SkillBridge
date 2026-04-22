import { useEffect, useState } from "react";
import API from "../services/api";

export default function Batches() {
  const [batches, setBatches] = useState([]);

  useEffect(() => {
    const fetchBatches = async () => {
      try {
        const res = await API.get("/batches");
        setBatches(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchBatches();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">All Batches</h1>

      {batches.length === 0 ? (
        <p>No batches found</p>
      ) : (
        <div className="grid gap-4">
          {batches.map((b) => (
            <div
              key={b._id}
              className="bg-white p-4 rounded shadow"
            >
              <h2 className="font-semibold">{b.name}</h2>
              <p className="text-sm text-gray-500">
                ID: {b._id}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}