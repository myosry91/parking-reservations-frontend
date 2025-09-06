

const Zones = ({ zones }) => {
  return (
    <section>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {zones.length === 0 && (
          <div className="col-span-full text-sm text-gray-500">
            No zones loaded
          </div>
        )}
        {zones?.map((zone) => (
          <div
            key={zone.id}
            className="bg-white rounded-2xl shadow-md p-4 flex flex-col justify-between hover:shadow-lg transition"
          >
            {/* Zone Header */}
            <div className="mb-3">
              <h2 className="text-lg font-medium text-gray-800">{zone.name}</h2>
              <p className="text-sm text-gray-500">
                Category:{" "}
                <span className="font-medium text-blue-600">
                  {zone.categoryId.replace("cat_", "").toUpperCase()}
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
                <p className="font-semibold text-red-600">{zone.occupied}</p>
              </div>
              <div className="bg-yellow-50 rounded-lg p-2 text-center">
                <p className="text-gray-600">Reserved</p>
                <p className="font-semibold text-yellow-600">{zone.reserved}</p>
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
                Gates: {zone.gateIds.length}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Zones