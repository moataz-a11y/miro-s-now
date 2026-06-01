import type { RequestStatus } from "@/lib/types";

const styles: Record<RequestStatus, string> = {
  Pending: "bg-amber-50 text-amber-800 ring-amber-200",
  Approved: "bg-green-50 text-green-800 ring-green-200",
  Rejected: "bg-red-50 text-red-800 ring-red-200",
};

export default function StatusBadge({ status }: { status: RequestStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[status]}`}
    >
      {status}
    </span>
  );
}
