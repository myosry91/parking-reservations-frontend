import { useEffect, useState } from "react";
import Header from "../components/Header";
import { useRouter } from "next/router";

export default function Tickets() {
  const router = useRouter();
  
  // Auth protection
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login"); // redirect to login
    }
  }, [router]);

  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [openCard, setOpenCard] = useState(false);

  // Load all tickets (IDs) from backend
  useEffect(() => {
    async function loadTickets() {
      try {
        const ticketIds = ["t_010", "t_015", "t_020", "t_025", "t_030"];
        setTickets(ticketIds);
      } catch (e) {
        console.error(e);
      }
    }
    loadTickets();
  }, []);

  // Load selected ticket when clicked
  const fetchTicket = async (id) => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE}/api/v1/tickets/${id}`
      );
      if (!res.ok) throw new Error("Ticket not found");
      const data = await res.json();
      setSelectedTicket(data);
      setExpandedId(id);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div>
      <Header />
      <main className="max-w-6xl mx-auto p-6">
        <h2 className="text-xl font-semibold mb-4">Tickets</h2>

        <div className="space-y-3">
          {tickets?.length === 0 && (
            <div className="text-sm text-gray-500">No tickets</div>
          )}

          {tickets?.map((t) => (
            <div
              key={t}
              className="border rounded-2xl shadow-md hover:shadow-xl transition transform hover:scale-[1.01] cursor-pointer bg-gradient-to-br from-white to-gray-50"
              onClick={() => {
                // setOpenCard((pre) => !pre);
                fetchTicket(t);
              }}
            >
              {/* Header */}
              <div className="p-4 flex justify-between items-center border-b">
                <p className="font-bold text-gray-800 text-lg">🎟 Ticket #{t}</p>
                <span className="text-gray-500 text-sm">
                  {expandedId === t ? "▲" : "▼"}
                </span>
              </div>

              {/* Expanded Content */}
              {expandedId === t && selectedTicket && (
                <div className="px-5 py-4 space-y-2 text-gray-700 text-sm">
                  <p>
                    <span className="font-semibold text-gray-900">Type:</span>{" "}
                    {selectedTicket.type}
                  </p>
                  <p>
                    <span className="font-semibold text-gray-900">Zone:</span>{" "}
                    {selectedTicket.zoneId}
                  </p>
                  <p>
                    <span className="font-semibold text-gray-900">Gate:</span>{" "}
                    {selectedTicket.gateId}
                  </p>
                  <p>
                    <span className="font-semibold text-gray-900">
                      Check-in:
                    </span>{" "}
                    {selectedTicket.checkinAt}
                  </p>
                  <p>
                    <span className="font-semibold text-gray-900">
                      Check-out:
                    </span>{" "}
                    {selectedTicket.checkoutAt || (
                      <span className="italic text-red-500">
                        Not checked out
                      </span>
                    )}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
