const API_BASE_URL = 'http://localhost:5000';

export async function testApi() {
  const response = await fetch(`${API_BASE_URL}/api`);

  if (!response.ok) {
    throw new Error('Failed to reach backend');
  }

  return response.json();
}

export async function getPositions() {
  const response = await fetch(`${API_BASE_URL}/api/positions`);

  if (!response.ok) {
    throw new Error('Failed to fetch positions');
  }

  return response.json();
}