import UserNav from "@/components/UserNav";

export default function UserLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <UserNav />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">{children}</main>
    </>
  );
}
