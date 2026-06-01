"use client";

import { useEffect, useState } from "react";
import StatusBadge from "@/components/StatusBadge";
import { getRequests, REQUESTS_CHANGED_EVENT } from "@/lib/storage";
import type { LicenseRequest } from "@/lib/types";

function formatTimestamp(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function StatusPage() {
  const [requests, setRequests] = useState<LicenseRequest[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setRequests(getRequests());
    setLoaded(true);

    const refresh = () => setRequests(getRequests());
    window.addEventListener(REQUESTS_CHANGED_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(REQUESTS_CHANGED_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Request Status</h1>
        <p className="mt-2 text-gray-600">
          View all license requests and their current status.
        </p>
      </div>

      {!loaded ? (
        <p className="text-sm text-gray-500">Loading…</p>
      ) : requests.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
          <p className="text-gray-600">No requests yet.</p>
        </div>
      ) : (
        <ul className="space-y-4">
          {requests.map((req) => (
            <li
              key={req.id}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-gray-900">{req.email}</p>
                  <p className="mt-1 text-sm text-gray-600">{req.region}</p>
                </div>
                <StatusBadge status={req.status} />
              </div>
              <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-gray-500">Territory Manager</dt>
                  <dd className="font-medium text-gray-900">{req.manager}</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Submitted</dt>
                  <dd className="text-gray-900">
                    {formatTimestamp(req.createdAt)}
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
