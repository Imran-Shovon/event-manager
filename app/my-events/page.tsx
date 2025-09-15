// app/my-events/page.tsx
"use client";
import { useEvents } from "../context/EventsProvider";

export default function MyEventsPage() {
  const { events, deleteEvent } = useEvents();
  const my = events.filter((e) => e.createdByUser);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Events</h1>
      <ul className="space-y-3">
        {my.length === 0 && <li className="text-gray-500">You have not created any events yet.</li>}
        {my.map((e) => (
          <li key={e.id} className="border rounded p-4 flex justify-between items-start">
            <div>
              <h3 className="font-semibold">{e.title}</h3>
              <p className="text-sm text-gray-600">{new Date(e.date).toLocaleString()}</p>
              <p className="text-sm">{e.location} • {e.category}</p>
            </div>
            <div className="flex flex-col gap-2">
              <button onClick={() => deleteEvent(e.id)} className="px-3 py-1 border rounded">Delete</button>
              {/* Optional: Edit button */}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
