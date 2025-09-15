// app/api/events/route.ts
import { NextResponse } from "next/server";

const events = [
  {
    id: "1",
    title: "React & Next Workshop",
    description: "Deep dive into React + Next.js best practices.",
    date: "2025-10-01T10:00:00.000Z",
    location: "Dhaka",
    category: "Workshop",
    rsvps: 12
  },
  {
    id: "2",
    title: "Frontend Meetup: Tailwind Tips",
    description: "Grow your Tailwind skills with live demos.",
    date: "2025-10-15T18:30:00.000Z",
    location: "Online",
    category: "Meetup",
    rsvps: 34
  },
  {
    id: "3",
    title: "Annual Dev Conference",
    description: "Keynotes from industry leaders.",
    date: "2025-11-20T09:00:00.000Z",
    location: "Dhaka Expo Center",
    category: "Conference",
    rsvps: 220
  }
];

export async function GET() {
  return NextResponse.json(events);
}
