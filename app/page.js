'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchReadings();
  }, []);

  const fetchReadings = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/sensor-readings');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setReadings(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    fetchReadings();
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.loading}>Loading sensor readings...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <div style={styles.error}>Error: {error}</div>
        <button onClick={handleRefresh} style={styles.refreshButton}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Water Treatment Sensor Readings</h1>
        <button onClick={handleRefresh} style={styles.refreshButton}>
          Refresh Data
        </button>
      </div>
      
      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.headerRow}>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Timestamp</th>
              <th style={styles.th}>Reading Type</th>
              <th style={styles.th}>Value</th>
              <th style={styles.th}>Device ID</th>
              <th style={styles.th}>Building ID</th>
              <th style={styles.th}>Unit</th>
              <th style={styles.th}>Register Address</th>
              <th style={styles.th}>PLC Address</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Success</th>
              <th style={styles.th}>Error Message</th>
            </tr>
          </thead>
          <tbody>
            {readings.map((reading) => (
              <tr key={reading.id} style={styles.row}>
                <td style={styles.td}>{reading.id}</td>
                <td style={styles.td}>{formatTimestamp(reading.timestamp)}</td>
                <td style={styles.td}>{reading.reading_type}</td>
                <td style={styles.td}>{reading.reading_value}</td>
                <td style={styles.td}>{reading.device_id}</td>
                <td style={styles.td}>{reading.building_id}</td>
                <td style={styles.td}>{reading.unit}</td>
                <td style={styles.td}>{reading.register_address}</td>
                <td style={styles.td}>{reading.plc_address}</td>
                <td style={styles.td}>{reading.category}</td>
                <td style={styles.td}>
                  <span style={{
                    ...styles.statusBadge,
                    backgroundColor: reading.success ? '#4a5568' : '#2d3748'
                  }}>
                    {reading.success ? 'Success' : 'Failed'}
                  </span>
                </td>
                <td style={styles.td}>{reading.error_message || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div style={styles.footer}>
        <p style={styles.footerText}>
          Total readings: {readings.length} | Last updated: {new Date().toLocaleString()}
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f7fafc',
    color: '#2d3748',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '2rem',
    borderBottom: '1px solid #e2e8f0',
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#2d3748',
    margin: 0,
  },
  refreshButton: {
    backgroundColor: '#4a5568',
    color: '#ffffff',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'background-color 0.2s',
  },
  tableContainer: {
    padding: '2rem',
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: '#ffffff',
    borderRadius: '0.5rem',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
  },
  headerRow: {
    backgroundColor: '#edf2f7',
  },
  th: {
    padding: '1rem',
    textAlign: 'left',
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#4a5568',
    borderBottom: '1px solid #e2e8f0',
    whiteSpace: 'nowrap',
  },
  row: {
    borderBottom: '1px solid #e2e8f0',
    transition: 'background-color 0.2s',
  },
  td: {
    padding: '1rem',
    fontSize: '0.875rem',
    color: '#2d3748',
    whiteSpace: 'nowrap',
  },
  statusBadge: {
    padding: '0.25rem 0.75rem',
    borderRadius: '9999px',
    fontSize: '0.75rem',
    fontWeight: '500',
    color: '#ffffff',
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '50vh',
    fontSize: '1.25rem',
    color: '#4a5568',
  },
  error: {
    color: '#e53e3e',
    fontSize: '1.125rem',
    textAlign: 'center',
    marginBottom: '1rem',
  },
  footer: {
    padding: '1rem 2rem',
    borderTop: '1px solid #e2e8f0',
    backgroundColor: '#ffffff',
  },
  footerText: {
    fontSize: '0.875rem',
    color: '#718096',
    margin: 0,
    textAlign: 'center',
  },
};
