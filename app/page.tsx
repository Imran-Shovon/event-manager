// app/page.tsx
"use client";
import { useMemo, useState } from "react";
import { useEvents } from "./context/EventsProvider";
import Link from "next/link";

export default function HomePage() {
  const { events } = useEvents();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<string>("All");

  const categories = useMemo(() => ["All", ...Array.from(new Set(events.map((e) => e.category || "Misc")))], [events]);

  const filtered = events.filter((e) =>
    (category === "All" || e.category === category) &&
    e.title.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Upcoming Events</h1>

      <div className="flex gap-3 mb-4">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by title..."
          className="flex-1 border rounded px-3 py-2"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border rounded px-3 py-2">
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <ul className="space-y-3">
        {filtered.map((ev) => (
          <li key={ev.id} className="border rounded p-4">
            <h2 className="text-lg font-bold">
              <Link href={`/events/${ev.id}`}>{ev.title}</Link>
            </h2>
            <p className="text-sm text-gray-600">{new Date(ev.date).toLocaleString()}</p>
            <p className="text-sm">{ev.location} • {ev.category}</p>
          </li>
        ))}
        {filtered.length === 0 && <li className="text-gray-500">No events found.</li>}
      </ul>
    </div>
  );
}
