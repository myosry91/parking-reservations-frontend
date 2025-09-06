import { useEffect, useState } from "react";
import Header from "../components/Header";
import { useRouter } from "next/router";

export default function Reports() {
  const router = useRouter();
  // Auth protection
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login"); // redirect to login
    }
  }, [router]);

  // states
  const [report, setReport] = useState(null);

  useEffect(() => {
    async function loadReport() {
      try {
        const res = await fetch(
          process.env.NEXT_PUBLIC_API_BASE +
            "/api/v1/admin/reports/parking-state"
        );
        const data = await res.json();
        setReport(data);
      } catch (e) {}
    }
    loadReport();
  }, []);

  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-6">
        <h2 className="text-xl font-semibold mb-4">Reports</h2>
        <pre className="overflow-auto">
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {!report || report?.length === 0 ? (
              <div className="col-span-full text-sm text-gray-500">
                No report data
              </div>
            ) : (
              report?.map((r) => (
                <div
                  key={r.zoneId}
                  className="bg-white rounded-2xl shadow-md p-4 flex flex-col justify-between hover:shadow-lg transition"
                >
                  <div className="mb-3">
                    <h2 className="text-lg font-medium text-gray-800">
                      {r.name}
                    </h2>
                    <p className="text-sm text-gray-500">
                      Zone ID: <span className="font-medium">{r.zoneId}</span>
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                    <div className="bg-gray-50 rounded-lg p-2 text-center">
                      <p className="text-gray-600">Total Slots</p>
                      <p className="font-semibold">{r.totalSlots}</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-2 text-center">
                      <p className="text-gray-600">Free</p>
                      <p className="font-semibold text-green-600">{r.free}</p>
                    </div>
                    <div className="bg-red-50 rounded-lg p-2 text-center">
                      <p className="text-gray-600">Occupied</p>
                      <p className="font-semibold text-red-600">{r.occupied}</p>
                    </div>
                    <div className="bg-yellow-50 rounded-lg p-2 text-center">
                      <p className="text-gray-600">Reserved</p>
                      <p className="font-semibold text-yellow-600">
                        {r.reserved}
                      </p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-2 text-center col-span-2">
                      <p className="text-gray-600">Subscribers</p>
                      <p className="font-semibold text-blue-600">
                        {r.subscriberCount}
                      </p>
                    </div>
                  </div>

                  {/* Status */}
                  <div className="flex justify-between items-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        r.open
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {r.open ? "Open" : "Closed"}
                    </span>
                  </div>
                </div>
              ))
            )}
          </section>
        </pre>
      </main>
    </div>
  );
}
