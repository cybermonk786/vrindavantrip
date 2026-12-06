"use client";

import { useState } from "react";

interface PackageBookingFormProps {
  packageTitle: string;
  duration: string;
  price: string;
}

export default function PackageBookingForm({
  packageTitle,
  duration,
  price,
}: PackageBookingFormProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [website, setWebsite] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageTitle,
          duration,
          price,
          fullName: fullName.trim(),
          phone,
          travelDate,
          website,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send booking request.");
      }

      setFeedback({
        type: "success",
        text: "Booking request submitted successfully! Our team will call you shortly.",
      });
      setFullName("");
      setPhone("");
      setTravelDate("");
    } catch (err) {
      setFeedback({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-neutral-200/80 p-6 space-y-5">
      <h2 className="text-lg font-bold text-neutral-900 tracking-tight">
        Book This Package
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Honeypot anti-spam field matching /api/bookings */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="booking-website">Website</label>
          <input
            id="booking-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="booking-full-name"
            className="block text-xs font-bold text-neutral-700 uppercase tracking-wider"
          >
            Your Full Name
          </label>
          <input
            id="booking-full-name"
            type="text"
            placeholder="Enter name"
            required
            minLength={4}
            maxLength={15}
            pattern="[A-Za-z ]{4,15}"
            title="Only alphabets are allowed (4 to 15 characters)."
            value={fullName}
            onChange={(e) =>
              setFullName(e.target.value.replace(/[^A-Za-z ]/g, ""))
            }
            className="w-full min-h-11 bg-white border border-neutral-300 rounded-xl px-4 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="booking-phone"
            className="block text-xs font-bold text-neutral-700 uppercase tracking-wider"
          >
            Phone Number
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-neutral-500 select-none">
              +91
            </span>
            <input
              id="booking-phone"
              type="tel"
              placeholder="9876543210"
              required
              minLength={10}
              maxLength={10}
              pattern="[6-9][0-9]{9}"
              title="Please enter a valid 10-digit mobile number."
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value.replace(/[^0-9]/g, ""))
              }
              className="w-full min-h-11 bg-white border border-neutral-300 rounded-xl pl-12 pr-4 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="booking-travel-date"
            className="block text-xs font-bold text-neutral-700 uppercase tracking-wider"
          >
            Travel Date
          </label>
          <input
            id="booking-travel-date"
            type="date"
            required
            min={new Date().toLocaleDateString("en-CA")}
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            onKeyDown={(e) => e.preventDefault()}
            onClick={(e) => e.currentTarget.showPicker?.()}
            className="w-full min-h-11 bg-white border border-neutral-300 rounded-xl px-4 py-2.5 text-sm text-neutral-900 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full min-h-12 bg-amber-400 hover:bg-amber-500 disabled:opacity-60 active:scale-[0.99] text-neutral-900 font-bold py-3 px-4 rounded-xl shadow-sm transition-all text-sm tracking-wide mt-2 cursor-pointer"
        >
          {isSubmitting ? "Sending Request..." : "Confirm Booking Request"}
        </button>

        {feedback && (
          <div
            role="status"
            className={`text-xs rounded-xl px-3.5 py-2.5 font-medium border ${
              feedback.type === "success"
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : "bg-red-50 text-red-800 border-red-200"
            }`}
          >
            {feedback.text}
          </div>
        )}
      </form>
    </div>
  );
}
