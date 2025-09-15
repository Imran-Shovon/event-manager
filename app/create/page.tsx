// app/create/page.tsx
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useEvents } from "../context/EventsProvider";
import { useRouter } from "next/navigation";

const schema = z.object({
  title: z.string().min(3, "Title too short"),
  description: z.string().min(5, "Description too short"),
  date: z.string().min(1, "Date required"),
  location: z.string().min(1, "Location required"),
  category: z.string().min(1, "Category required")
});

type FormValues = z.infer<typeof schema>;

export default function CreateEventPage() {
  const { createEvent } = useEvents();
  const router = useRouter();

  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema)
  });

  const onSubmit = (data: FormValues) => {
    createEvent({
      title: data.title,
      description: data.description,
      date: new Date(data.date).toISOString(),
      location: data.location,
      category: data.category
    });
    router.push("/my-events");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Create Event</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 max-w-lg">
        <div>
          <label className="block text-sm">Title</label>
          <input {...register("title")} className="w-full border rounded px-3 py-2" />
          {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
        </div>
        <div>
          <label className="block text-sm">Description</label>
          <textarea {...register("description")} className="w-full border rounded px-3 py-2" />
          {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
        </div>
        <div>
          <label className="block text-sm">Date & time</label>
          <input type="datetime-local" {...register("date")} className="w-full border rounded px-3 py-2" />
          {errors.date && <p className="text-red-500 text-sm">{errors.date.message}</p>}
        </div>
        <div>
          <label className="block text-sm">Location</label>
          <input {...register("location")} className="w-full border rounded px-3 py-2" />
          {errors.location && <p className="text-red-500 text-sm">{errors.location.message}</p>}
        </div>
        <div>
          <label className="block text-sm">Category</label>
          <select {...register("category")} className="w-full border rounded px-3 py-2">
            <option value="Conference">Conference</option>
            <option value="Workshop">Workshop</option>
            <option value="Meetup">Meetup</option>
            <option value="Other">Other</option>
          </select>
          {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}
        </div>

        <button type="submit" className="px-4 py-2 bg-slate-800 text-white rounded">Create</button>
      </form>
    </div>
  );
}
