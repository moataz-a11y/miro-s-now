import AdminNav from "@/components/AdminNav";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <AdminNav />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">{children}</main>
    </>
  );
}
