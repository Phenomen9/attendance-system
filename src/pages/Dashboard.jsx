import { useState, useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import "./Dashboard.css";

function Dashboard({ username, onLogout }) {
  const [logs, setLogs] = useState([]);
  const [scanResult, setScanResult] = useState("");
  const [showScanner, setShowScanner] = useState(false);

  // Detect user location
  const detectLocation = () => {
    return new Promise((resolve, reject) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            resolve({ latitude, longitude });
          },
          (err) => reject(err.message)
        );
      } else {
        reject("Geolocation not supported");
      }
    });
  };

  // Handle Sign In
  const handleSignIn = async () => {
    try {
      const now = new Date();
      const lateHour = 8;
      const lateMinute = 35;

      if (
        now.getHours() > lateHour ||
        (now.getHours() === lateHour && now.getMinutes() >= lateMinute)
      ) {
        alert("You are late! ⏰");
      }

      const coords = await detectLocation();
      const time = now.toLocaleString();

      setLogs((prev) => [
        ...prev,
        { type: "Sign In", time, ...coords },
      ]);
    } catch (err) {
      alert("Could not get location: " + err);
    }
  };

  // Handle Sign Out
  const handleSignOut = async () => {
    try {
      const coords = await detectLocation();
      const time = new Date().toLocaleString();

      setLogs((prev) => [
        ...prev,
        { type: "Sign Out", time, ...coords },
      ]);
    } catch (err) {
      alert("Could not get location: " + err);
    }
  };

  // QR Scanner Logic
  useEffect(() => {
    if (showScanner) {
      const scanner = new Html5QrcodeScanner(
        "reader",
        {
          fps: 10,
          qrbox: 250,
        },
        false
      );

      scanner.render(
        (decodedText) => {
          setScanResult(decodedText);
          setShowScanner(false);
          handleSignIn();
          scanner.clear();
        },
        (error) => {
          console.warn(error);
        }
      );
    }
  }, [showScanner]);

  return (
    <div className="dashboard-page">
      {/* HEADER */}
      <div className="portal-header">
        <h1>Geoinfotech Attendance Portal</h1>
      </div>

      <div className="dashboard-card">
        <h2>Welcome, {username}!</h2>

        {/* SIGN BUTTONS */}
        <div className="sign-buttons-container">
          <button onClick={handleSignIn}>Sign In</button>
          <button onClick={handleSignOut}>Sign Out</button>
        </div>

        {/* QR SECTION */}
        <div className="qr-section">
          <button onClick={() => setShowScanner(!showScanner)}>
            {showScanner ? "Close Scanner" : "Scan QR Code"}
          </button>

          {showScanner && (
            <div
              id="reader"
              style={{ width: "100%", marginTop: "20px" }}
            ></div>
          )}

          {scanResult && (
            <p className="scan-result">
              Last Scan: {scanResult}
            </p>
          )}
        </div>

        {/* PAST RECORDS */}
        <div className="past-records">
          <h3>Past Records</h3>

          {logs.length === 0 ? (
            <p>No sign-in/sign-out records yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Time</th>
                  <th>Latitude</th>
                  <th>Longitude</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log, index) => (
                  <tr key={index}>
                    <td>{log.type}</td>
                    <td>{log.time}</td>
                    <td>{log.latitude.toFixed(6)}</td>
                    <td>{log.longitude.toFixed(6)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;