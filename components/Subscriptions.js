const Subscriptions = ({ subscriptions }) => {
  return (
    <section>
      <h3 className="font-medium mb-2">Subscriptions</h3>
      {subscriptions === null ? (
        <div className="text-red-500 font-semibold">
          Access restricted: Admins only
        </div>
      ) : subscriptions.length === 0 ? (
        <div className="text-sm text-gray-500">No subscriptions found</div>
      ) : (
        <div className="grid gap-4">
          {subscriptions?.map((s) => (
            <div
              key={s.id}
              className="p-4 bg-white rounded-lg shadow border border-gray-200"
            >
              <div className="flex justify-between items-center mb-2">
                <p className="font-semibold text-gray-800">
                  {s.userName} <span className="text-gray-400">({s.id})</span>
                </p>
                <span
                  className={`px-2 py-1 text-xs rounded ${
                    s.active
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {s.active ? "Active" : "Inactive"}
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-1">
                Category:{" "}
                <span className="font-medium">
                  {s.category.replace("cat_", "")}
                </span>
              </p>

              <p className="text-sm text-gray-600 mb-3">
                {new Date(s.startsAt).toLocaleDateString()} →{" "}
                {new Date(s.expiresAt).toLocaleDateString()}
              </p>

              {/* Cars */}
              {s.cars?.length > 0 && (
                <div className="mb-2">
                  <p className="text-sm font-medium text-gray-700 mb-1">
                    Cars:
                  </p>
                  <ul className="pl-4 list-disc text-sm text-gray-600">
                    {s.cars.map((c, i) => (
                      <li key={i}>
                        {c.brand} {c.model} ({c.color}) - Plate: {c.plate}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Checkins */}
              {s.currentCheckins?.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">
                    Current Check-ins:
                  </p>
                  <ul className="pl-4 list-disc text-sm text-gray-600">
                    {s.currentCheckins.map((c, i) => (
                      <li key={i}>
                        Ticket: {c.ticketId}, Zone: {c.zoneId},{" "}
                        {new Date(c.checkinAt).toLocaleString()}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Subscriptions;
