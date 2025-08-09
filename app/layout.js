export const metadata = {
  title: 'Water Treatment Sensor Readings',
  description: 'Real-time sensor data from water treatment facilities',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        padding: 0,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        backgroundColor: '#f7fafc'
      }}>
        {children}
      </body>
    </html>
  )
}
