import { ExhibitMoment, EraDefinition } from '../types';
import { EXHIBITS as FALLBACK_EXHIBITS } from '../data/exhibits';
import { ERAS as FALLBACK_ERAS } from '../data/timeline';

const API_BASE_URL = 'http://localhost:4000/api';

export async function fetchExhibits(): Promise<ExhibitMoment[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/exhibits`, { signal: AbortSignal.timeout(1500) });
    if (!res.ok) throw new Error('API request failed');
    const data = await res.json();
    return data.exhibits;
  } catch {
    // Return embedded offline dataset if API is unreachable
    return FALLBACK_EXHIBITS;
  }
}

export async function fetchEras(): Promise<EraDefinition[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/eras`, { signal: AbortSignal.timeout(1500) });
    if (!res.ok) throw new Error('API request failed');
    const data = await res.json();
    return data.eras;
  } catch {
    return FALLBACK_ERAS;
  }
}
