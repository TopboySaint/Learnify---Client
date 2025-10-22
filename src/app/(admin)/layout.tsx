export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin Sidebar will go here */}
      <div className="flex">
        <aside className="w-64 bg-gray-900 text-white min-h-screen">
          <div className="p-4">
            <h2 className="text-xl font-bold">Admin Panel</h2>
          </div>
          {/* Admin navigation will go here */}
        </aside>
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}
