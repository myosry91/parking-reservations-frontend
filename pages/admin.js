import { useEffect, useState } from "react";
import Header from "../components/Header";
import { useRouter } from "next/router";

export default function Admin() {
  const router = useRouter();
  // Auth protection
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login"); // redirect to login
    }
  }, [router]);

  // states
  const [subscriptions, setSubscriptions] = useState(null);
  const [report, setReport] = useState([]);
  const [loadingSubs, setLoadingSubs] = useState(true);
  const [loadingReport, setLoadingReport] = useState(true);

  // Load subscriptions (Admins only)
  useEffect(() => {
    async function loadSubs() {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(
          process.env.NEXT_PUBLIC_API_BASE + "/api/v1/admin/subscriptions",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (res.status === 403) {
          setSubscriptions(null); // Access forbidden
        } else {
          const data = await res.json();
          setSubscriptions(data);
        }
      } catch (e) {
        setSubscriptions(null);
      } finally {
        setLoadingSubs(false);
      }
    }
    loadSubs();
  }, []);

  // Load parking report
  useEffect(() => {
    async function loadReport() {
      try {
        const res = await fetch(
          process.env.NEXT_PUBLIC_API_BASE +
            "/api/v1/admin/reports/parking-state"
        );
        const data = await res.json();
        setReport(data);
      } catch (e) {
        setReport([]);
      } finally {
        setLoadingReport(false);
      }
    }
    loadReport();
  }, []);

  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-6">
        <h2 className="text-xl font-semibold mb-4">Admin Controls</h2>

        {/* Parking Zones */}
        <section className="mb-6">
          <h3 className="font-bold text-[18px] mb-2">Parking Zones</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {report?.map((zone) => (
              <div
                key={zone.zoneId}
                className="bg-white rounded-2xl shadow-md p-4 flex flex-col justify-between hover:shadow-lg transition"
              >
                {/* Zone Header */}
                <div className="mb-3">
                  <h2 className="text-lg font-medium text-gray-800">
                    {zone.name}
                  </h2>
                  <p className="text-sm text-gray-500">
                    Zone ID:{" "}
                    <span className="font-medium text-blue-600">
                      {zone.zoneId}
                    </span>
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className="text-gray-600">Total</p>
                    <p className="font-semibold">{zone.totalSlots}</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-2 text-center">
                    <p className="text-gray-600">Free</p>
                    <p className="font-semibold text-green-600">{zone.free}</p>
                  </div>
                  <div className="bg-red-50 rounded-lg p-2 text-center">
                    <p className="text-gray-600">Occupied</p>
                    <p className="font-semibold text-red-600">
                      {zone.occupied}
                    </p>
                  </div>
                  <div className="bg-yellow-50 rounded-lg p-2 text-center">
                    <p className="text-gray-600">Reserved</p>
                    <p className="font-semibold text-yellow-600">
                      {zone.reserved}
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-4 flex justify-between items-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      zone.open
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {zone.open ? "Open" : "Closed"}
                  </span>
                  <span className="text-sm text-gray-500">
                    Subscribers: {zone.subscriberCount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Subscriptions */}
        <section>
          <h3 className="font-bold text-[18px] mb-2">Subscriptions</h3>
          {subscriptions === null ? (
            <div className="text-red-500 font-semibold">
              Access restricted: Admins only
            </div>
          ) : subscriptions.length === 0 ? (
            <div className="text-sm text-gray-500">No subscriptions found</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {subscriptions?.map((sub) => (
                <div
                  key={sub.id}
                  className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition flex flex-col justify-between"
                >
                  {/* Header */}
                  <div className="mb-3">
                    <h2 className="text-lg font-medium text-gray-800">
                      {sub.userName}
                    </h2>
                    <p className="text-sm text-gray-500">
                      Subscription ID:{" "}
                      <span className="font-medium text-blue-600">
                        {sub.id}
                      </span>
                    </p>
                    <p className="text-sm text-gray-500">
                      Category:{" "}
                      <span className="font-medium">
                        {sub.category.replace("cat_", "").toUpperCase()}
                      </span>
                    </p>
                  </div>

                  {/* Cars Info */}
                  <div className="mb-3">
                    {sub.cars.map((car, idx) => (
                      <div
                        key={idx}
                        className="bg-gray-50 p-2 rounded mb-2 text-sm"
                      >
                        <p>
                          {car.brand} {car.model} ({car.color})
                        </p>
                        <p>Plate: {car.plate}</p>
                      </div>
                    ))}
                  </div>

                  {/* Status */}
                  <div className="flex justify-between items-center mt-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        sub.active
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {sub.active ? "Active" : "Inactive"}
                    </span>
                    <span className="text-sm text-gray-500">
                      Checkins: {sub.currentCheckins.length}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
