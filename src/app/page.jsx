"use client";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import Navbar from "./Navbar";

export default function Home() {
  const [entries, setEntries] = useState([]);
  const [name, setName] = useState("Partho");
  const [item, setItem] = useState("");
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const fetchEntries = async () => {
    setFetching(true);
    try {
      const res = await fetch("api/data", { cache: "no-store" });
      const result = await res.json();
      console.log("Fetched entries:", result);
      setEntries(result);
    } catch {
      toast.error("Failed to fetch entries");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const addEntry = async () => {
    if (!name || !item || !date || !amount) return toast.error("Fill all fields");
    setLoading(true);
    try {
      const res = await fetch("api/data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, item, date, amount: parseFloat(amount) }),
      });
      const result = await res.json();
      if (res.ok) {
        toast.success("Entry added successfully!");
        new Audio("/success.wav").play().catch(() => { });
        setItem(""); setDate(""); setAmount(""); fetchEntries();
      } else {
        toast.error(result.error || "Failed to add entry");
      }
    } catch {
      toast.error("Error adding entry");
    } finally {
      setLoading(false);
    }
  };

  const totalAmount = Array.isArray(entries)
    ? entries.reduce((sum, e) => sum + (Number(e.amount) || 0), 0)
    : 0;

  const parthoTotal = Array.isArray(entries)
    ? entries
      .filter(e => e.name?.toLowerCase() === "partho")
      .reduce((sum, e) => sum + (Number(e.amount) || 0), 0)
    : 0;

  const maityTotal = Array.isArray(entries)
    ? entries
      .filter(e => e.name?.toLowerCase() === "maity")
      .reduce((sum, e) => sum + (Number(e.amount) || 0), 0)
    : 0;

  const rudroTotal = Array.isArray(entries)
    ? entries
      .filter(e => e.name?.toLowerCase() === "rudro")
      .reduce((sum, e) => sum + (Number(e.amount) || 0), 0)
    : 0;

  const formatDateWithWeekday = (dateString) => {
    if (!dateString) return "";
    const d = new Date(dateString);
    return `${d.toLocaleDateString()} (${d.toLocaleDateString("en-US", { weekday: "long" })})`;
  };

  return (
    <div>
      <Navbar></Navbar>
      <div className="min-h-screen  from-gray-100 via-white to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-black text-gray-900 dark:text-white p-4 md:p-10 flex flex-col items-center gap-8">
        <Toaster position="top-center" />


        {/* Header */}
        <header className="text-center space-y-2">
          <h1 className="text-3xl md:text-5xl font-extrabold text-blue-600 dark:text-blue-400 drop-shadow-lg">
            Daily Total
          </h1>
          <p className="text-sm md:text-lg text-gray-500 dark:text-gray-300 italic">
            Powered by Partho (Founder of{" "}
            <a href="https://www.kinnun.com" target="_blank" rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 underline hover:text-blue-800 dark:hover:text-blue-300">
              কিনুন
            </a>)
          </p>
        </header>

        {/* Entry Form */}
        <section className="w-full max-w-4xl bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-800">
          <div className="flex flex-col md:flex-row flex-wrap gap-4">
            <select value={name} onChange={(e) => setName(e.target.value)}
              className="flex-1 p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none">
              <option value="Partho">Partho</option>
              <option value="Maity">Maity</option>
              <option value="Rudro">Rudro</option>
            </select>
            <input type="text" placeholder="Item Purchased" value={item} onChange={(e) => setItem(e.target.value)}
              className="flex-1 p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none" />
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
              className="flex-1 p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none" />
            <input type="number" placeholder="Amount spent" value={amount} onChange={(e) => setAmount(e.target.value)}
              className="flex-1 p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 outline-none" />
          </div>

          {/* Centered Button */}
          <div className="flex justify-center mt-4">
            <button onClick={addEntry} disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl shadow-md disabled:opacity-50 transition w-full md:w-auto">
              {loading ? "Saving..." : "Add Entry"}
            </button>
          </div>
        </section>

        {/* Table */}
        <section className="w-full max-w-5xl overflow-x-auto bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 p-4">
          {fetching ? (
            <p className="text-center py-10 text-gray-500 animate-pulse">Loading entries...</p>
          ) : entries.length === 0 ? (
            <p className="text-center py-10 text-gray-500">No entries added yet ✨</p>
          ) : (
            <>
              <table className="w-full table-auto border-collapse text-sm md:text-base">
                <thead className="sticky top-0 bg-blue-600 text-white">
                  <tr>
                    <th className="p-3 border rounded-tl-xl">No.</th>
                    <th className="p-3 border">Name</th>
                    <th className="p-3 border">Items</th>
                    <th className="p-3 border">Date</th>
                    <th className="p-3 border rounded-tr-xl">Amount (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(entries) &&
                    entries.map((e, idx) => (
                      <tr
                        key={idx}
                        className={`${idx % 2 === 0
                            ? "bg-gray-50 dark:bg-gray-800"
                            : "bg-gray-100 dark:bg-gray-700"
                          } hover:bg-blue-50 dark:hover:bg-blue-900 transition`}
                      >
                        <td className="p-3 border text-center">
                          {idx + 1}
                        </td>

                        <td className="p-3 border font-semibold">
                          {e?.name || "N/A"}
                        </td>

                        <td className="p-3 border">
                          {e?.item || "N/A"}
                        </td>

                        <td className="p-3 border">
                          {formatDateWithWeekday(e?.date)}
                        </td>

                        <td className="p-3 border font-semibold text-right">
                          ₹{e?.amount || 0}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>

              {/* Totals */}
              <div className="mt-6 flex flex-col md:flex-row justify-end gap-4 text-lg font-bold">
                <p className="text-blue-600 dark:text-blue-400">Partho Total: ₹{parthoTotal}</p>
                <p className="text-blue-400 dark:text-blue-200">Maity Total: ₹{maityTotal}</p>
                <p className="text-fuchsia-500 dark:text-fuchsia-500">RudroTotal: ₹{rudroTotal}</p>
                <p className="text-purple-600 dark:text-purple-400">Grand Total: ₹{totalAmount}</p>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
