"use client";

import { FormEvent, useState } from "react";
import Button from "@/components/Button";
import { getManagerForRegion } from "@/lib/managers";
import { generateId, saveRequest } from "@/lib/storage";
import { REGIONS, type LicenseRequest, type Region } from "@/lib/types";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function RequestPage() {
  const [email, setEmail] = useState("");
  const [region, setRegion] = useState<Region>("United Kingdom");
  const [emailError, setEmailError] = useState("");
  const [submitted, setSubmitted] = useState<LicenseRequest | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!isValidEmail(trimmed)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");

    const manager = getManagerForRegion(region);
    const request: LicenseRequest = {
      id: generateId(),
      email: trimmed,
      region,
      manager,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    saveRequest(request);
    setSubmitted(request);
  }

  function handleNewRequest() {
    setSubmitted(null);
    setEmail("");
    setRegion("United Kingdom");
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg">
        <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-50">
            <svg
              className="h-6 w-6 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 12.75l6 6 9-13.5"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900">
            Request submitted
          </h2>
          <p className="mt-3 leading-relaxed text-gray-600">
            Your request has been submitted and routed to{" "}
            <span className="font-medium text-gray-900">
              {submitted.manager}
            </span>
            , your {submitted.region} Territory Manager.
          </p>
          <div className="mt-8">
            <Button
              variant="secondary"
              className="w-full sm:w-auto"
              onClick={handleNewRequest}
            >
              Submit another request
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">
          Request a Miro License
        </h1>
        <p className="mt-2 text-gray-600">
          Submit your request and it will be routed to your regional approver.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Email address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError("");
            }}
            placeholder="you@company.com"
            className={`w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition-colors focus:ring-2 focus:ring-blue-500/20 ${
              emailError
                ? "border-red-300 focus:border-red-500"
                : "border-gray-300 focus:border-[var(--color-accent)]"
            }`}
            autoComplete="email"
          />
          {emailError && (
            <p className="mt-1.5 text-sm text-red-600">{emailError}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="region"
            className="mb-1.5 block text-sm font-medium text-gray-700"
          >
            Region
          </label>
          <select
            id="region"
            value={region}
            onChange={(e) => setRegion(e.target.value as Region)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition-colors focus:border-[var(--color-accent)] focus:ring-2 focus:ring-blue-500/20"
          >
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <Button type="submit" className="w-full">
          Submit Request
        </Button>
      </form>
    </div>
  );
}
