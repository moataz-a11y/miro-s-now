"use client";

import { useCallback, useEffect, useState } from "react";
import Button from "@/components/Button";
import StatusBadge from "@/components/StatusBadge";
import {
  getRequests,
  REQUESTS_CHANGED_EVENT,
  updateRequestStatus,
} from "@/lib/storage";
import type { LicenseRequest } from "@/lib/types";

function formatTimestamp(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function AdminPage() {
  const [requests, setRequests] = useState<LicenseRequest[]>([]);
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(() => {
    setRequests(getRequests());
  }, []);

  useEffect(() => {
    refresh();
    setLoaded(true);
    window.addEventListener(REQUESTS_CHANGED_EVENT, refresh);
    return () => window.removeEventListener(REQUESTS_CHANGED_EVENT, refresh);
  }, [refresh]);

  function handleAction(id: string, status: "Approved" | "Rejected") {
    updateRequestStatus(id, status);
    refresh();
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">
          Territory Manager — License Approvals
        </h1>
        <p className="mt-2 text-gray-600">
          Review and action pending license requests.
        </p>
      </div>

      {!loaded ? (
        <p className="text-sm text-gray-500">Loading…</p>
      ) : requests.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
          <p className="text-gray-600">No requests in the queue.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-gray-600 sm:px-6">
                    Email
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-gray-600 sm:px-6">
                    Region
                  </th>
                  <th className="hidden px-4 py-3 text-left font-medium text-gray-600 md:table-cell sm:px-6">
                    Manager
                  </th>
                  <th className="px-4 py-3 text-left font-medium text-gray-600 sm:px-6">
                    Status
                  </th>
                  <th className="hidden px-4 py-3 text-left font-medium text-gray-600 lg:table-cell sm:px-6">
                    Submitted
                  </th>
                  <th className="px-4 py-3 text-right font-medium text-gray-600 sm:px-6">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {requests.map((req) => (
                  <tr key={req.id} className="hover:bg-gray-50/50">
                    <td className="whitespace-nowrap px-4 py-4 font-medium text-gray-900 sm:px-6">
                      {req.email}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-gray-600 sm:px-6">
                      {req.region}
                    </td>
                    <td className="hidden whitespace-nowrap px-4 py-4 text-gray-600 md:table-cell sm:px-6">
                      {req.manager}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 sm:px-6">
                      <StatusBadge status={req.status} />
                    </td>
                    <td className="hidden whitespace-nowrap px-4 py-4 text-gray-600 lg:table-cell sm:px-6">
                      {formatTimestamp(req.createdAt)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-right sm:px-6">
                      {req.status === "Pending" ? (
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="primary"
                            className="!px-3 !py-1.5 text-xs"
                            onClick={() => handleAction(req.id, "Approved")}
                          >
                            Approve
                          </Button>
                          <Button
                            variant="danger"
                            className="!px-3 !py-1.5 text-xs"
                            onClick={() => handleAction(req.id, "Rejected")}
                          >
                            Reject
                          </Button>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
