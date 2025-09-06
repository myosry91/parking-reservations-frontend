import Link from "next/link";
import Header from "../components/Header";

export default function Home() {
  return (
    <div>
      <Header />
      <main className="max-w-5xl mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-4">
          WeLink Parking - Frontend Starter
        </h1>
        <p className="mb-4">
          This frontend connects to the provided backend mock. Use it as a base
          to implement the assignment.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/login"
            className="p-4 bg-white rounded shadow hover:shadow-md text-center"
          >
            Login
          </Link>
          <Link
            href="/dashboard"
            className="p-4 bg-white rounded shadow hover:shadow-md text-center"
          >
            Dashboard
          </Link>
          <Link
            href="/tickets"
            className="p-4 bg-white rounded shadow hover:shadow-md text-center"
          >
            Tickets
          </Link>
          <Link
            href="/reports"
            className="p-4 bg-white rounded shadow hover:shadow-md text-center"
          >
            Reports
          </Link>
        </div>
      </main>
    </div>
  );
}
