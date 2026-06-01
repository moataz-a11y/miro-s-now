import Link from "next/link";

export default function UserNav() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-4xl items-center px-4 py-4 sm:px-6">
        <Link href="/request" className="text-lg font-semibold text-gray-900">
          Miro License Portal
        </Link>
      </div>
    </header>
  );
}
