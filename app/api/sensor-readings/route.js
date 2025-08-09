const { getSensorReadings } = require('../../../lib/database');

export async function GET() {
  try {
    const readings = await getSensorReadings();
    return Response.json(readings);
  } catch (error) {
    console.error('API error:', error);
    return Response.json(
      { error: 'Failed to fetch sensor readings' },
      { status: 500 }
    );
  }
}
