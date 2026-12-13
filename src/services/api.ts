const apiBase = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

export async function getApiHealth(signal?: AbortSignal): Promise<{ status: string; service: string }> {
  const response = await fetch(`${apiBase}/api/v1/health/`, { signal });
  if (!response.ok) throw new Error(`API health request failed: ${response.status}`);
  return response.json();
}
