import { useState, useEffect } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {
  // Dummy users
  const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" },
  ];

  // Dummy logs (multiple dates for example) with latitude & longitude
  const logs = [
    { userId: 1, type: "Sign In", timestamp: "2026-02-21T08:20:00Z", latitude: 6.5244, longitude: 3.3792 },
    { userId: 2, type: "Sign In", timestamp: "2026-02-21T08:45:00Z", latitude: 6.5250, longitude: 3.3780 },
    { userId: 1, type: "Sign In", timestamp: "2026-02-22T08:30:00Z", latitude: 6.5245, longitude: 3.3790 },
    { userId: 3, type: "Sign In", timestamp: "2026-02-22T09:05:00Z", latitude: 6.5230, longitude: 3.3800 },
  ];

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [report, setReport] = useState({ onTime: [], late: [], absent: [] });

  useEffect(() => {
    const lateHour = 8;
    const lateMinute = 35;

    const dateStr = selectedDate.toISOString().split("T")[0];
    const logsToday = logs.filter(log => log.timestamp.startsWith(dateStr));

    const signedOnTime = [];
    const signedLate = [];

    logsToday.forEach(log => {
      const date = new Date(log.timestamp);
      const user = users.find(u => u.id === log.userId);
      if (!user) return;

      const userWithLocation = { ...user, latitude: log.latitude, longitude: log.longitude };

      if (date.getHours() < lateHour || (date.getHours() === lateHour && date.getMinutes() < lateMinute)) {
        signedOnTime.push(userWithLocation);
      } else {
        signedLate.push(userWithLocation);
      }
    });

    const didNotSignIn = users.filter(u => !logsToday.some(l => l.userId === u.id));

    setReport({ onTime: signedOnTime, late: signedLate, absent: didNotSignIn });
  }, [selectedDate]);

  return (
    <div className="admin-page">
      <div className="admin-card">
        <h2>Admin Dashboard</h2>

        <div className="date-picker">
          <label htmlFor="date">Select Date: </label>
          <input
            type="date"
            id="date"
            value={selectedDate.toISOString().split("T")[0]}
            onChange={e => setSelectedDate(new Date(e.target.value))}
          />
        </div>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>Latitude</th>
              <th>Longitude</th>
            </tr>
          </thead>
          <tbody>
            {report.onTime.map(u => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>On Time</td>
                <td>{u.latitude.toFixed(6)}</td>
                <td>{u.longitude.toFixed(6)}</td>
              </tr>
            ))}
            {report.late.map(u => (
              <tr key={u.id} className="late">
                <td>{u.name}</td>
                <td>Late</td>
                <td>{u.latitude.toFixed(6)}</td>
                <td>{u.longitude.toFixed(6)}</td>
              </tr>
            ))}
            {report.absent.map(u => (
              <tr key={u.id} className="absent">
                <td>{u.name}</td>
                <td>Absent</td>
                <td>-</td>
                <td>-</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="footer">
          <button>Generate Monthly Report</button>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;