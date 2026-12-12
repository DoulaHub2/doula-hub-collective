
"use client";

import { useState } from "react";
import Link from "next/link";

export default function Register() {
  const [role, setRole] = useState<"family" | "doula" | null>(null);
  const [message, setMessage] = useState("");

  const categories = [
    "Birth & Labor",
    "Postpartum & Newborn",
    "Bereavement Support",
    "Lactation & Sleep Training",
    "Full-Spectrum Doulas",
  ];

  const insuranceOptions = [
    "Kaiser",
    "Blue Shield",
    "Carrot Fertility",
    "Other",
  ];

  const inputStyle =
    "mt-2 w-full rounded-lg border border-[#d8b5a3] bg-[#eed9cc] text-[#784b38] px-4 py-3 text-sm";

  return (
    <main className="min-h-screen bg-[#faf6f0] text-[#202720]">
      <header className="flex flex-wrap items-center justify-between gap-4 px-[5%] py-4">
        <Link href="/">
          <img
            src="/homepage-assets/logo.png"
            alt="The Doula Hub Collective"
            className="w-52"
          />
        </Link>

        <Link href="/" className="text-sm">
          ← Back to Home
        </Link>
      </header>

      <section className="bg-[#f1e4da] px-5 py-12 text-center">
        <h1 className="font-serif text-4xl md:text-5xl">
          Join Our Community
        </h1>

        <p className="mt-4 text-lg">
          Find support. Make connections. Grow together.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-10">
        <h2 className="mb-6 text-center font-serif text-2xl">
          How would you like to join?
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              setRole("family");
              setMessage("");
            }}
            className={`rounded-2xl border p-8 text-center transition ${
              role === "family"
                ? "border-[#945c46] bg-[#e6c6b5]"
                : "border-[#405b43] bg-[#405b43] text-white"
            }`}
          >
            <div className="text-5xl">♡</div>

            <h3 className="mt-3 text-4xl italic" style={{ fontFamily: "Georgia, serif" }}>
              I'm a Family
            </h3>

            <p className="mt-3 text-sm leading-relaxed">
              Discover experienced doulas and find
              the right support for your family.
            </p>

            <p className="mt-5 rounded-full bg-[#945c46] px-5 py-3 font-semibold text-white">
              Always Free
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              setRole("doula");
              setMessage("");
            }}
            className={`rounded-2xl border p-8 text-center transition ${
              role === "doula"
                ? "border-[#945c46] bg-[#e6c6b5] text-[#784b38]"
                : "border-[#d8b5a3] bg-[#e6c6b5] text-[#784b38]"
            }`}
          >
            <div className="text-5xl">♧</div>

            <h3 className="mt-3 text-4xl italic" style={{ fontFamily: "Georgia, serif" }}>
              I'm a Doula
            </h3>

            <p className="mt-3 text-sm leading-relaxed">
              Create your professional profile and
              connect with families and fellow doulas.
            </p>

            <p className="mt-5 rounded-full bg-[#faf6f0] px-5 py-3 font-semibold text-[#405b43]">
              Free or Elite Membership
            </p>
          </button>
        </div>

        {role && (
          <form
            key={role}
            onSubmit={(event) => {
              event.preventDefault();
              setMessage(
                "Registration preview completed. Secure account creation will be connected in the next development phase."
              );
            }}
            className="mt-8 rounded-2xl border border-[#d8d0c5] bg-white p-6 md:p-8"
          >
            <h2 className="font-serif text-3xl">
              {role === "family"
                ? "Create Your Family Account"
                : "Create Your Doula Account"}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Registration preview — please use sample information only.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <label className="text-sm font-medium">
                First Name
                <input
                  required
                  type="text"
                  className={inputStyle}
                  placeholder="First name"
                />
              </label>

              <label className="text-sm font-medium">
                Last Name
                <input
                  required
                  type="text"
                  className={inputStyle}
                  placeholder="Last name"
                />
              </label>

              <label className="text-sm font-medium md:col-span-2">
                Email Address
                <input
                  required
                  type="email"
                  className={inputStyle}
                  placeholder="name@example.com"
                />
              </label>

              <label className="text-sm font-medium">
                City
                <input
                  required
                  type="text"
                  className={inputStyle}
                  placeholder="City"
                />
              </label>

              <label className="text-sm font-medium">
                State
                <input
                  required
                  type="text"
                  className={inputStyle}
                  placeholder="State"
                />
              </label>

              <label className="text-sm font-medium">
                ZIP Code
                <input
                  required
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]{5}"
                  maxLength={5}
                  className={inputStyle}
                  placeholder="ZIP code"
                />
              </label>

              {role === "doula" && (
                <label className="text-sm font-medium">
                  Years of Experience
                  <input
                    required
                    type="number"
                    min="0"
                    max="80"
                    className={inputStyle}
                    placeholder="Years"
                  />
                </label>
              )}
            </div>

            <fieldset className="mt-8 border-t border-[#e5ded5] pt-6">
              <legend className="font-serif text-xl">
                {role === "family"
                  ? "What Support Are You Looking For?"
                  : "Services & Specialties"}
              </legend>

              <p className="mt-2 text-sm text-gray-500">
                Select all that apply.
              </p>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {categories.map((category) => (
                  <label
                    key={category}
                    className="flex items-center gap-3 rounded-lg border border-[#d8d0c5] p-3 text-sm"
                  >
                    <input
                      type="checkbox"
                      name="services"
                      value={category}
                      className="accent-[#506749]"
                    />
                    {category}
                  </label>
                ))}
              </div>

              {role === "doula" && (
                <label className="mt-4 block text-sm font-medium">
                  Additional Specialties
                  <input
                    type="text"
                    className={inputStyle}
                    placeholder="Add your own specialties"
                  />
                </label>
              )}
            </fieldset>

            <fieldset className="mt-8 border-t border-[#e5ded5] pt-6">
              <legend className="font-serif text-xl">
                {role === "family"
                  ? "Insurance Coverage"
                  : "Insurance Accepted"}
              </legend>

              <p className="mt-2 text-sm text-gray-500">
                {role === "family"
                  ? "Select your insurance or maternity benefit provider, if applicable."
                  : "Select the insurance or benefit programs you are enrolled in and accept."}
              </p>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {insuranceOptions.map((insurance) => (
                  <label
                    key={insurance}
                    className="flex items-center gap-3 rounded-lg border border-[#d8d0c5] p-3 text-sm"
                  >
                    <input
                      type="checkbox"
                      name="insurance"
                      value={insurance}
                      className="accent-[#506749]"
                    />
                    {insurance}
                  </label>
                ))}
              </div>

              <label className="mt-4 block text-sm">
                Other Insurance or Benefit Provider
                <input
                  type="text"
                  className={inputStyle}
                  placeholder="Optional"
                />
              </label>

              <p className="mt-3 text-xs text-gray-500">
                Insurance coverage and eligibility must be
                confirmed with the provider.
              </p>
            </fieldset>

            {role === "doula" && (
              <div className="mt-8 border-t border-[#e5ded5] pt-6">
                <h3 className="font-serif text-xl">
                  Professional Biography
                </h3>

                <textarea
                  rows={5}
                  className={inputStyle}
                  placeholder="Tell families about yourself, your experience and your approach to doula care."
                />

                <h3 className="mt-6 font-serif text-xl">
                  Qualifications & Certifications
                </h3>

                <textarea
                  rows={3}
                  className={inputStyle}
                  placeholder="List your professional training and certifications."
                />

                <div className="mt-6 rounded-xl bg-[#e5ecdf] p-5">
                  <h3 className="font-serif text-xl">
                    Your Doula Membership
                  </h3>

                  <p className="mt-2 text-sm">
                    Start with a free professional account.
                    You can upgrade to Elite membership
                    when the membership system becomes available.
                  </p>

                  <p className="mt-3 text-sm">
                    Your permanent Doula ID will be
                    automatically assigned when your real
                    account is created.
                  </p>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="mt-8 w-full rounded-full bg-[#506749] px-6 py-4 font-semibold text-white transition hover:bg-[#40563a]"
            >
              Preview Registration
            </button>

            {message && (
              <div
                role="status"
                className="mt-5 rounded-xl bg-[#e5ecdf] p-4 text-sm text-[#40563a]"
              >
                {message}
              </div>
            )}
          </form>
        )}

        <p className="mt-8 text-center text-sm text-gray-500">
          Supporting families. Empowering doulas.
        </p>
      </section>
    </main>
  );
}
