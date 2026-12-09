
"use client";

import { useState } from "react";

const doulas = [
  {
    id: "DEMO-001",
    name: "Sample Doula A",
    location: "San Jose, CA",
    zip: "95112",
    services: ["Birth & Labor", "Postpartum & Newborn"],
    insurance: ["Kaiser", "Carrot Fertility"],
    available: true,
    elite: true,
    experience: "5 years",
  },
  {
    id: "DEMO-002",
    name: "Sample Doula B",
    location: "Santa Clara, CA",
    zip: "95050",
    services: ["Postpartum & Newborn"],
    insurance: ["Blue Shield"],
    available: true,
    elite: false,
    experience: "3 years",
  },
  {
    id: "DEMO-003",
    name: "Sample Doula C",
    location: "Sunnyvale, CA",
    zip: "94086",
    services: ["Birth & Labor", "Bereavement Support"],
    insurance: [],
    available: false,
    elite: false,
    experience: "7 years",
  },
];

export default function Directory() {
  const [location, setLocation] = useState("");
  const [service, setService] = useState("");
  const [insurance, setInsurance] = useState("");
  const [availability, setAvailability] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = doulas
    .filter((doula) => {
      const matchesLocation =
        `${doula.location} ${doula.zip}`
          .toLowerCase()
          .includes(location.trim().toLowerCase());

      return (
        matchesLocation &&
        (!service || doula.services.includes(service)) &&
        (!insurance || doula.insurance.includes(insurance)) &&
        (!availability ||
          doula.available === (availability === "available"))
      );
    })
    .sort((a, b) => Number(b.elite) - Number(a.elite));

  const inputStyle =
    "w-full rounded-lg border border-[#d8d0c5] bg-white px-4 py-3 text-sm";

  return (
    <main className="min-h-screen bg-[#faf6f0] text-[#202720]">
      <header className="flex items-center justify-between px-[4%] py-4">
        <a href="/">
          <img
            src="/homepage-assets/logo.png"
            alt="The Doula Hub Collective"
            className="w-52"
          />
        </a>

        <a href="/" className="text-sm">
          ← Back to Home
        </a>
      </header>

      <section className="bg-[#f1e4da] px-[5%] py-12 text-center">
        <h1 className="font-serif text-4xl md:text-5xl">
          Explore Our Doula Community
        </h1>

        <p className="mt-4 text-lg">
          Find the right support for pregnancy, birth, and beyond.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-serif text-3xl">
            Browse Doulas
          </h2>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="rounded-full border border-[#506749] px-6 py-2 text-sm"
          >
            {showFilters ? "Hide Filters" : "Filters"}
          </button>
        </div>

        <div className="mt-5">
          <label className="mb-2 block text-sm font-medium">
            Location
          </label>

          <input
            className={inputStyle}
            placeholder="Enter city or ZIP code"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        {showFilters && (
          <div className="mt-4 rounded-xl border border-[#d8d0c5] p-5">
            <div className="grid gap-4 md:grid-cols-3">
              <label className="text-sm">
                Service category

                <select
                  className={`${inputStyle} mt-2`}
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  <option value="">All services</option>
                  <option>Birth & Labor</option>
                  <option>Postpartum & Newborn</option>
                  <option>Bereavement Support</option>
                </select>
              </label>

              <label className="text-sm">
                Insurance Accepted

                <select
                  className={`${inputStyle} mt-2`}
                  value={insurance}
                  onChange={(e) => setInsurance(e.target.value)}
                >
                  <option value="">All insurance options</option>
                  <option>Kaiser</option>
                  <option>Blue Shield</option>
                  <option>Carrot Fertility</option>
                </select>
              </label>

              <label className="text-sm">
                Availability

                <select
                  className={`${inputStyle} mt-2`}
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                >
                  <option value="">Any availability</option>
                  <option value="available">Available</option>
                  <option value="booked">Booked</option>
                </select>
              </label>
            </div>

            <button
              onClick={() => {
                setLocation("");
                setService("");
                setInsurance("");
                setAvailability("");
              }}
              className="mt-5 text-sm text-[#506749] underline"
            >
              Clear all filters
            </button>
          </div>
        )}

        <p className="my-6 text-sm text-[#667064]">
          {filtered.length} matching demo profiles
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((doula) => (
            <article
              key={doula.id}
              className="rounded-2xl border border-[#d8d0c5] bg-white p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#e5ecdf] font-serif text-2xl text-[#506749]">
                  {doula.name.slice(-1)}
                </div>

                <div>
                  {doula.elite && (
                    <span className="text-xs font-semibold text-[#92733c]">
                      ELITE MEMBER
                    </span>
                  )}

                  <h3 className="font-serif text-2xl">
                    {doula.name}
                  </h3>

                  <p className="mt-1 text-sm">
                    {doula.location}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Doula ID: {doula.id}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {doula.services.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[#f1e4da] px-3 py-1 text-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-5 space-y-2 text-sm">
                <p>
                  <strong>Experience:</strong> {doula.experience}
                </p>

                <p>
                  <strong>Insurance Accepted:</strong>{" "}
                  {doula.insurance.length
                    ? doula.insurance.join(", ")
                    : "Contact for details"}
                </p>

                <p
                  className={
                    doula.available
                      ? "text-green-700"
                      : "text-red-700"
                  }
                >
                  ● {doula.available ? "Available" : "Booked"}
                </p>
              </div>

              <div className="mt-6 border-t border-[#e5ded5] pt-4">
                <button
                  disabled
                  className="w-full rounded-full bg-[#506749] px-5 py-3 text-sm text-white opacity-70"
                >
                  View Profile — Coming Next
                </button>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-12 text-center text-[#667064]">
            No matching doulas. Try adjusting your filters.
          </p>
        )}

        <p className="mt-8 text-center text-xs text-gray-500">
          Demonstration listings only. These are not real doula profiles.
        </p>
      </section>
    </main>
  );
}
