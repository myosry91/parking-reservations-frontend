const Admin = ({ adminUpdates, wsStatus }) => {
  return (
    <div>
      <h3 className="font-bold text-lg flex items-center gap-2">
        Admin Updates (Realtime)
        {wsStatus === "connecting" && (
          <span className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        )}
        {wsStatus === "connected" && (
          <span className="w-3 h-3 rounded-full bg-green-500" />
        )}
        {(wsStatus === "disconnected" || wsStatus === "error") && (
          <span className="w-3 h-3 rounded-full bg-red-500" />
        )}
      </h3>
      {adminUpdates?.length === 0 ? (
        <p className="text-gray-500">No admin updates yet.</p>
      ) : (
        <ul className="space-y-3">
          {adminUpdates?.map((u, i) => (
            <li key={i} className="border rounded-lg p-3 bg-gray-50 shadow-sm">
              <div className="flex justify-between items-center mb-1">
                <p className="font-semibold text-blue-600">{u.action}</p>
                <span className="text-xs text-gray-400">{u.timestamp}</span>
              </div>
              <p className="text-sm text-gray-600">
                <span className="font-medium">Target:</span> {u.targetType} (
                {u.targetId})
              </p>
              {u.details && (
                <pre className="mt-2 text-xs bg-gray-100 p-2 rounded">
                  {JSON.stringify(u.details, null, 2)}
                </pre>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Admin;
