export function Activitylog() {
  const logs = [
    { id: 1, action: "Login", date: "2025-08-28 10:15 AM", ip: "192.168.1.5" },
    { id: 2, action: "Profile Updated", date: "2025-08-27 02:45 PM", ip: "192.168.1.5" },
    { id: 3, action: "Password Changed", date: "2025-08-26 06:30 PM", ip: "192.168.1.10" }
  ];

  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Activity Log</h2>
      <table className="min-w-full border border-gray-200 text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 border-b">Action</th>
            <th className="px-4 py-2 border-b">Date & Time</th>
            <th className="px-4 py-2 border-b">IP Address</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <tr key={log.id} className="hover:bg-gray-50">
              <td className="px-4 py-2 border-b">{log.action}</td>
              <td className="px-4 py-2 border-b">{log.date}</td>
              <td className="px-4 py-2 border-b">{log.ip}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
