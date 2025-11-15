"use client";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function Home() {
  const [entries, setEntries] = useState([]);
  const [name, setName] = useState("");
  const [item, setItem] = useState("");
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false); // For addEntry
  const [fetching, setFetching] = useState(true); // For data fetch

  // Fetch existing entries
  const fetchEntries = async () => {
    setFetching(true);
    try {
      const res = await fetch("api/data", { cache: "no-store" });
      const result = await res.json();
      setEntries(result);
    } catch (err) {
      toast.error("Failed to fetch entries");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  // Add entry
  const addEntry = async () => {
    if (!name || !item || !date || !amount)
      return toast.error("Please fill in all fields");

    setLoading(true);
    try {
      const res = await fetch("api/data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          item,
          date,
          amount: parseFloat(amount),
        }),
      });

      const result = await res.json();

      if (res.ok) {
        toast.success("Entry added successfully!");
        setName("");
        setItem("");
        setDate("");
        setAmount("");
        fetchEntries();
      } else {
        toast.error(result.error || "Failed to add entry");
      }
    } catch (err) {
      toast.error("Error adding entry");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-gray-100 via-white to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-black text-gray-900 dark:text-white p-6 md:p-10 gap-10">
      <Toaster position="top-center" />

      {/* Title */}
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-600 dark:text-blue-400 drop-shadow-lg tracking-wide">
          Daily Total
        </h1>
        <p className="mt-2 text-lg md:text-xl font-medium text-gray-500 dark:text-gray-300 italic">
          Powered by Partho (Founder of{" "}
          <a
            href="https://www.kinnun.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 dark:text-blue-400 underline hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
          >
            কিনুন
          </a>
          )
        </p>
      </div>

      {/* Input Form */}
      <div className="w-full max-w-4xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-8 flex flex-wrap gap-5 justify-center border border-gray-200 dark:border-gray-800">
        {[{ placeholder: "Name", value: name, setter: setName, type: "text" },
        { placeholder: "Item Purchased", value: item, setter: setItem, type: "text" },
        { placeholder: "Date", value: date, setter: setDate, type: "date" },
        { placeholder: "Amount spent", value: amount, setter: setAmount, type: "number" }
        ].map((field, i) => (
          <input
            key={i}
            type={field.type}
            placeholder={field.placeholder}
            value={field.value}
            onChange={(e) => field.setter(e.target.value)}
            className="w-full md:flex-1 min-w-[160px] border border-gray-300 dark:border-gray-700 p-3 rounded-xl shadow-sm 
            bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none"
          />
        ))}
        <button
          onClick={addEntry}
          disabled={loading}
          className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold 
          px-10 py-3 rounded-xl shadow-md transition-all duration-200 disabled:opacity-50 mb-5"
        >
          {loading ? "Saving..." : "Add Entry"}
        </button>
      </div>

      {/* Table Section */}
      <div className="w-full max-w-5xl overflow-x-auto bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-800">
        {fetching ? (
          <p className="text-center py-10 text-gray-500 dark:text-gray-400 text-lg animate-pulse">
            Loading entries...
          </p>
        ) : entries.length === 0 ? (
          <p className="text-center py-10 text-gray-500 dark:text-gray-400 text-lg">
            No entries added yet ✨
          </p>
        ) : (
          <table className="w-full table-auto border-collapse text-sm md:text-base">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="border p-3 rounded-tl-xl">Name</th>
                <th className="border p-3">Items</th>
                <th className="border p-3">Date</th>
                <th className="border p-3 rounded-tr-xl">Amount (₹)</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, idx) => (
                <tr
                  key={idx}
                  className={`${idx % 2 === 0
                    ? "bg-gray-50 dark:bg-gray-800"
                    : "bg-gray-100 dark:bg-gray-700"
                    } hover:bg-blue-50 dark:hover:bg-blue-900 transition`}
                >
                  <td className="border p-3">{entry.name}</td>
                  <td className="border p-3">{entry.item}</td>
                  <td className="border p-3">{entry.date}</td>
                  <td className="border p-3 font-semibold">₹{entry.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
