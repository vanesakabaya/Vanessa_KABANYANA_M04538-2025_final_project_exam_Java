export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-700 mb-4">Welcome to Your Dashboard</h1>
      <p className="text-gray-600">
        You are now logged in! Use the sidebar to navigate between pages like
        <strong> Products</strong>, <strong>Users</strong>, and <strong>Settings</strong>.
      </p>
    </div>
  );
}