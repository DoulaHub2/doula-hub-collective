
"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

const profiles = [
  {
    id: "DEMO-001",
    name: "Sample Doula A",
    location: "San Jose, CA",
    experience: "5 years",
    services: ["Birth & Labor", "Postpartum & Newborn"],
    insurance: ["Kaiser", "Carrot Fertility"],
    elite: true,
  },
  {
    id: "DEMO-002",
    name: "Sample Doula B",
    location: "Santa Clara, CA",
    experience: "3 years",
    services: ["Postpartum & Newborn"],
    insurance: ["Blue Shield"],
    elite: false,
  },
  {
    id: "DEMO-003",
    name: "Sample Doula C",
    location: "Sunnyvale, CA",
    experience: "7 years",
    services: ["Birth & Labor", "Bereavement Support"],
    insurance: [],
    elite: false,
  },
];

export default function DoulaProfile() {
  const params = useParams();
  const profile = profiles.find((item) => item.id === params.id);

  const [month, setMonth] = useState(
    new Date().getMonth()
  );

  const [year, setYear] = useState(
    new Date().getFullYear()
  );

  const [editing, setEditing] = useState(false);
  const [status, setStatus] = useState("available");

  const [availability, setAvailability] = useState<
    Record<string, string>
  >({});

  const [copied, setCopied] = useState(false);

  const firstDay = new Date(year, month, 1).getDay();

  const daysInMonth = new Date(
    year,
    month + 1,
    0
  ).getDate();

  const monthName = new Date(
    year,
    month,
    1
  ).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  function changeMonth(direction: number) {
    const next = new Date(
      year,
      month + direction,
      1
    );

    setMonth(next.getMonth());
    setYear(next.getFullYear());
  }

  function updateDate(day: number) {
    if (!editing || !profile) return;

    const key = `${profile.id}-${year}-${month + 1}-${day}`;

    setAvailability((previous) => ({
      ...previous,
      [key]: status,
    }));
  }

  async function copyProfile() {
    try {
      await navigator.clipboard.writeText(
        window.location.href
      );
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  if (!profile) {
    return (
      <main className="min-h-screen bg-[#faf6f0] p-10 text-center">
        <h1 className="font-serif text-3xl">
          Profile not found
        </h1>

        <a
          href="/directory"
          className="mt-5 inline-block text-[#506749] underline"
        >
          Return to directory
        </a>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#faf6f0] text-[#202720]">
      <header className="flex flex-wrap items-center justify-between gap-4 px-[4%] py-4">
        <a href="/">
          <img
            src="/homepage-assets/logo.png"
            alt="The Doula Hub Collective"
            className="w-52"
          />
        </a>

        <a
          href="/directory"
          className="text-sm text-[#506749]"
        >
          ← Back to Directory
        </a>
      </header>

      <section className="bg-[#f1e4da] px-[5%] py-8 text-center">
        <h1 className="font-serif text-4xl">
          Meet Your Doula
        </h1>

        <p className="mt-2">
          Personalized support for your journey.
        </p>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-8">
        <section className="rounded-2xl border border-[#d8d0c5] bg-white p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-[#e5ecdf] font-serif text-4xl text-[#506749]">
              {profile.name.slice(-1)}
            </div>

            <div className="flex-1">
              {profile.elite && (
                <p className="mb-2 text-xs font-semibold text-[#92733c]">
                  ELITE MEMBER
                </p>
              )}

              <h2 className="font-serif text-4xl">
                {profile.name}
              </h2>

              <p className="mt-2">
                {profile.location}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Doula ID: {profile.id}
              </p>

              <button
                onClick={copyProfile}
                className="mt-3 text-sm text-[#506749] underline"
              >
                {copied
                  ? "Profile link copied"
                  : "Copy Profile Link"}
              </button>
            </div>

            <button
              disabled
              className="rounded-full bg-[#506749] px-6 py-3 text-white opacity-70"
            >
              Contact Doula — Coming Next
            </button>
          </div>
        </section>

        <div className="mt-6 grid items-start gap-6 md:grid-cols-[1.5fr_1fr]">
          <div className="space-y-6">
            <section className="rounded-2xl border border-[#d8d0c5] bg-white p-6">
              <h2 className="font-serif text-2xl">
                About Me
              </h2>

              <p className="mt-4 leading-relaxed text-[#667064]">
                Professional biography will appear here
                when the doula completes their profile.
              </p>

              <p className="mt-4 text-sm">
                <strong>Experience:</strong>{" "}
                {profile.experience}
              </p>
            </section>

            <section className="rounded-2xl border border-[#d8d0c5] bg-white p-6">
              <h2 className="font-serif text-2xl">
                Services & Specialties
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                {profile.services.map((service) => (
                  <span
                    key={service}
                    className="rounded-full bg-[#f1e4da] px-4 py-2 text-sm"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-[#d8d0c5] bg-white p-6">
              <h2 className="font-serif text-2xl">
                Qualifications & Certifications
              </h2>

              <p className="mt-4 text-sm text-[#667064]">
                Professional qualifications and
                certifications will appear here.
              </p>
            </section>

            <section className="rounded-2xl border border-[#d8d0c5] bg-white p-6">
              <h2 className="font-serif text-2xl">
                Client Reviews
              </h2>

              <p className="mt-4 text-sm text-[#667064]">
                No client reviews yet.
              </p>
            </section>
          </div>

          <div className="space-y-6">
            <section className="rounded-2xl border border-[#d8d0c5] bg-white p-6">
              <h2 className="font-serif text-2xl">
                Insurance Accepted
              </h2>

              <div className="mt-4 space-y-3">
                {profile.insurance.length > 0 ? (
                  profile.insurance.map((item) => (
                    <p
                      key={item}
                      className="text-sm text-[#506749]"
                    >
                      ✓ {item}
                    </p>
                  ))
                ) : (
                  <p className="text-sm">
                    Contact for details
                  </p>
                )}
              </div>

              <p className="mt-4 text-xs text-gray-500">
                Confirm coverage and eligibility with
                your doula and insurance provider.
              </p>
            </section>

            <section className="rounded-2xl border border-[#d8d0c5] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-2xl">
                  Availability
                </h2>

                <button
                  onClick={() => setEditing(!editing)}
                  className="rounded-full border border-[#506749] px-3 py-1 text-xs"
                >
                  {editing ? "Done" : "Demo Edit"}
                </button>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <button
                  onClick={() => changeMonth(-1)}
                  aria-label="Previous month"
                  className="rounded-full border px-3 py-1"
                >
                  ‹
                </button>

                <p className="text-sm font-semibold">
                  {monthName}
                </p>

                <button
                  onClick={() => changeMonth(1)}
                  aria-label="Next month"
                  className="rounded-full border px-3 py-1"
                >
                  ›
                </button>
              </div>

              <div className="mt-4 grid grid-cols-7 gap-1 text-center">
                {[
                  "Sun",
                  "Mon",
                  "Tue",
                  "Wed",
                  "Thu",
                  "Fri",
                  "Sat",
                ].map((day) => (
                  <div
                    key={day}
                    className="py-2 text-xs text-gray-500"
                  >
                    {day}
                  </div>
                ))}

                {Array.from({
                  length: firstDay,
                }).map((_, index) => (
                  <div key={`empty-${index}`} />
                ))}

                {Array.from({
                  length: daysInMonth,
                }).map((_, index) => {
                  const day = index + 1;

                  const key = `${profile.id}-${year}-${month + 1}-${day}`;

                  const current =
                    availability[key] || "neutral";

                  const color =
                    current === "available"
                      ? "bg-[#dcebd7] text-green-800"
                      : current === "booked"
                        ? "bg-[#f4d7d5] text-red-800"
                        : "bg-[#f5f1eb] text-gray-600";

                  return (
                    <button
                      key={day}
                      disabled={!editing}
                      onClick={() => updateDate(day)}
                      aria-label={`${monthName} ${day}: ${current}`}
                      className={`h-9 rounded-md text-xs ${color}`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap gap-3 text-xs">
                <span className="text-green-700">
                  ● Available
                </span>

                <span className="text-red-700">
                  ● Booked
                </span>

                <span className="text-gray-500">
                  ● Not specified
                </span>
              </div>

              {editing && (
                <div className="mt-5 border-t pt-4">
                  <p className="mb-3 text-xs">
                    Select a status and click a date.
                  </p>

                  <select
                    value={status}
                    onChange={(event) =>
                      setStatus(event.target.value)
                    }
                    className="w-full rounded-lg border p-2 text-sm"
                  >
                    <option value="available">
                      Mark Available
                    </option>

                    <option value="booked">
                      Mark Booked / Unavailable
                    </option>

                    <option value="neutral">
                      Clear Availability
                    </option>
                  </select>
                </div>
              )}

              <p className="mt-4 text-xs text-gray-500">
                Demo calendar. Changes are temporary.
              </p>
            </section>

            <section className="rounded-2xl border border-[#d8d0c5] bg-white p-6">
              <h2 className="font-serif text-2xl">
                Service Pricing
              </h2>

              <p className="mt-4 text-sm">
                Contact doula for pricing and packages.
              </p>
            </section>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-gray-500">
          Demonstration profile only. Not a registered doula.
        </p>
      </div>
    </main>
  );
}
