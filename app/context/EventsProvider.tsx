// context/EventsProvider.tsx
"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type EventType = {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  category: string;
  createdByUser?: boolean;
  rsvps?: number;
};

type EventsContextType = {
  events: EventType[];
  createEvent: (e: Omit<EventType, "id" | "rsvps" | "createdByUser">) => void;
  deleteEvent: (id: string) => void;
  rsvpEvent: (id: string) => void;
};

const EventsContext = createContext<EventsContextType | undefined>(undefined);

export const useEvents = () => {
  const ctx = useContext(EventsContext);
  if (!ctx) throw new Error("useEvents must be used inside EventsProvider");
  return ctx;
};

export const EventsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<EventType[]>([]);
  const LOCAL_KEY = "my_events_v1";

  useEffect(() => {
    // fetch server events and merge with local user events
    const init = async () => {
      try {
        const res = await fetch("/api/events");
        const apiEvents = await res.json();
        const localData = localStorage.getItem(LOCAL_KEY);
        const localEvents: EventType[] = localData ? JSON.parse(localData) : [];
        // mark createdByUser for local events
        const merged = [
          ...localEvents.map((e) => ({ ...e, createdByUser: true })),
          ...apiEvents.filter((ae: any) => !localEvents.some((le) => le.id === ae.id))
        ];
        setEvents(merged);
      } catch (err) {
        console.error("Failed to load events:", err);
      }
    };
    init();
  }, []);

  useEffect(() => {
    // persist only user-created events
    const userEvents = events.filter((e) => e.createdByUser);
    localStorage.setItem(LOCAL_KEY, JSON.stringify(userEvents));
  }, [events]);

  const createEvent = (payload: Omit<EventType, "id" | "rsvps" | "createdByUser">) => {
    const id = (typeof crypto !== "undefined" && (crypto as any).randomUUID)
      ? (crypto).randomUUID()
      : String(Date.now());
    const newEvent: EventType = {
      ...payload,
      id,
      rsvps: 0,
      createdByUser: true
    };
    setEvents((s) => [newEvent, ...s]);
  };

  const deleteEvent = (id: string) => {
    setEvents((s) => s.filter((e) => e.id !== id));
  };

  const rsvpEvent = (id: string) => {
    setEvents((s) => s.map((e) => (e.id === id ? { ...e, rsvps: (e.rsvps || 0) + 1 } : e)));
  };

  return (
    <EventsContext.Provider value={{ events, createEvent, deleteEvent, rsvpEvent }}>
      {children}
    </EventsContext.Provider>
  );
};
