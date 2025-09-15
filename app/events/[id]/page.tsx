// app/events/[id]/page.tsx
"use client";
import { useParams, useRouter } from "next/navigation";
import { useEvents } from "../../context/EventsProvider";

export default function EventDetailsPage() {
  const { id } = useParams() as { id: string };
  const { events, rsvpEvent } = useEvents();
  const router = useRouter();

  const ev = events.find((e) => e.id === id);

  if (!ev) {
    return (
      <div>
        <h2 className="text-xl font-semibold">Event not found</h2>
        <button className="mt-4" onClick={() => router.push("/")}>Back to Events</button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">{ev.title}</h1>
      <p className="text-sm text-gray-600 mb-4">{new Date(ev.date).toLocaleString()} • {ev.location}</p>
      <p className="mb-4">{ev.description}</p>
      <p className="mb-4"><strong>Category:</strong> {ev.category}</p>
      <div className="flex gap-2">
        <button onClick={() => rsvpEvent(ev.id)} className="px-4 py-2 border rounded">RSVP ({ev.rsvps || 0})</button>
        <button onClick={() => router.back()} className="px-4 py-2 border rounded">Back</button>
      </div>
    </div>
  );
}
