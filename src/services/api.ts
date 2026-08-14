import { MajorTournamentExhibit, MajorEra } from '../types';
import { MAJOR_EXHIBITS as FALLBACK_MAJORS, MAJOR_ERAS as FALLBACK_ERAS } from '../data/majors';

const API_BASE_URL = 'http://localhost:4000/api';

export async function fetchMajors(): Promise<MajorTournamentExhibit[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/majors`, { signal: AbortSignal.timeout(1500) });
    if (!res.ok) throw new Error('API request failed');
    const data = await res.json();
    return data.majors;
  } catch {
    return FALLBACK_MAJORS;
  }
}

export async function fetchEras(): Promise<MajorEra[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/eras`, { signal: AbortSignal.timeout(1500) });
    if (!res.ok) throw new Error('API request failed');
    const data = await res.json();
    return data.eras;
  } catch {
    return FALLBACK_ERAS;
  }
}
