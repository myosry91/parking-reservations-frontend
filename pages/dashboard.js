import { useEffect, useState } from "react";
import Header from "../components/Header";
import useWebsocket from "../utils/useWebsocket";
import Zones from "../components/Zones";
import Admin from "../components/Admin";
import Subscriptions from "../components/Subscriptions";
import { useRouter } from "next/router";

export default function Dashboard() {
  const router = useRouter();
  // Auth protection
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login"); // redirect to login
    }
  }, [router]);

  // states
  const [zones, setZones] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [activeTab, setActiveTab] = useState("zones");
  const [adminUpdates, setAdminUpdates] = useState([]);
  const [wsStatus, setWsStatus] = useState("connecting");
  const [adminUpdateCount, setAdminUpdateCount] = useState(0);

  const ws = useWebsocket();

  // Load zones
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(
          process.env.NEXT_PUBLIC_API_BASE + "/api/v1/master/zones"
        );
        const data = await res.json();
        setZones(data);
      } catch (e) {}
    }
    load();
  }, []);

  // Load subscriptions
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
        const data = await res.json();

        if (data.status === "error" && data.message === "Forbidden") {
          setSubscriptions(null);
          return;
        }

        setSubscriptions(data);
      } catch (e) {
        console.error(e);
        setSubscriptions(null);
      }
    }
    loadSubs();
  }, []);

  // WebSocket listener
  useEffect(() => {
    if (!ws) return;
    console.log("ws", ws);

    ws.onopen = () => setWsStatus("connected");
    ws.onclose = () => setWsStatus("disconnected");
    ws.onerror = () => setWsStatus("error");

    ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data);

        if (msg.type === "zone-update") {
          setZones((prev) => {
            const exists = prev.find((z) => z.id === msg.payload.id);
            if (exists) {
              return prev.map((z) =>
                z.id === msg.payload.id ? msg.payload : z
              );
            } else {
              return [...prev, msg.payload];
            }
          });
        }

        // 🆕 handle admin updates
        if (msg.type === "admin-update") {
          setAdminUpdates((prev) => [msg.payload, ...prev]);
        }
      } catch (e) {
        console.error("WebSocket message error:", e);
      }
    };
  }, [ws]);

  // functions
  const handleTabClick = (tab) => {
    setActiveTab(tab);
    if (tab === "admin") {
      setAdminUpdateCount(0);
    }
  };

  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-6">
        <h2 className="text-xl font-semibold mb-6">Dashboard</h2>

        {/* Tabs */}
        <div className="flex space-x-2 sm:space-x-4 border-b mb-6">
          {["zones", "subscriptions", "admin"].map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabClick(tab)}
              className={`relative pb-2 px-3 font-medium text-sm ${
                activeTab === tab
                  ? "border-b-2 border-blue-500 text-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}

              {/* Badge for notification */}
              {tab === "admin" && (
                <span className="absolute -top-0 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                  {adminUpdateCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Zones */}
        {activeTab === "zones" && <Zones zones={zones} />}

        {/* Subscriptions */}
        {activeTab === "subscriptions" && (
          <Subscriptions subscriptions={subscriptions} />
        )}

        {/* Admin */}
        {activeTab === "admin" && (
          <Admin adminUpdates={adminUpdates} wsStatus={wsStatus} />
        )}
      </main>
    </div>
  );
}
