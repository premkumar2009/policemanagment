import React, { useEffect, useState } from 'react';

interface Alert {
  id: number;
  message: string;
  userId: number;
  createdAt: string;
}

const AlertsList: React.FC = () => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('http://localhost:8080/api/alerts')
      .then(response => {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
      })
      .then(data => {
        setAlerts(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading alerts...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Alerts</h2>
      <ul>
        {alerts.map(alert => (
          <li key={alert.id}>
            <strong>User ID:</strong> {alert.userId} <br />
            <strong>Message:</strong> {alert.message} <br />
            <strong>Created At:</strong> {new Date(alert.createdAt).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AlertsList;
