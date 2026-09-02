// ====================================================================
// SKILLSET GO EDUTECH — CONFIGURABLE CANDIDATE ID GENERATOR
// Example Formats: SG26-AI-000123, SG26-FS-000124, SG26-DS-000125
// ====================================================================

export interface CandidateIdConfig {
  prefix: string;        // e.g. "SG26"
  sequenceDigits: number; // e.g. 6 -> "000123"
  separator: string;     // e.g. "-"
  domainCodes: Record<string, string>;
}

export const DEFAULT_CANDIDATE_CONFIG: CandidateIdConfig = {
  prefix: 'SG26',
  sequenceDigits: 6,
  separator: '-',
  domainCodes: {
    'artificial intelligence': 'AI',
    'artificial intelligence & machine learning': 'AI',
    'ai & ml': 'AI',
    'ai/ml': 'AI',
    'machine learning': 'ML',
    'full stack web development': 'FS',
    'full-stack web engineering': 'FS',
    'full stack': 'FS',
    'web development': 'WEB',
    'frontend development': 'FE',
    'backend development': 'BE',
    'data science': 'DS',
    'data science & analytics': 'DS',
    'data analytics': 'DA',
    'cybersecurity': 'CS',
    'cyber security': 'CS',
    'cybersecurity & ethical hacking': 'CS',
    'cloud computing': 'CL',
    'cloud & devops': 'CL',
    'devops': 'DEV',
    'mobile app development': 'MO',
    'android development': 'AND',
    'flutter development': 'FL',
    'ui/ux design': 'UX',
    'product design': 'UX',
    'python software development': 'PY',
    'python programming': 'PY',
    'java enterprise development': 'JV',
    'java development': 'JV',
    'blockchain engineering': 'BC',
    'software engineering': 'SE'
  }
};

const STORAGE_CANDIDATE_CONFIG_KEY = 'ssg_candidate_id_config';
const STORAGE_CANDIDATE_SEQUENCE_KEY = 'ssg_candidate_id_sequence';

export function getCandidateIdConfig(): CandidateIdConfig {
  try {
    const raw = localStorage.getItem(STORAGE_CANDIDATE_CONFIG_KEY);
    if (raw) return { ...DEFAULT_CANDIDATE_CONFIG, ...JSON.parse(raw) };
  } catch {}
  return DEFAULT_CANDIDATE_CONFIG;
}

export function saveCandidateIdConfig(cfg: Partial<CandidateIdConfig>): void {
  const current = getCandidateIdConfig();
  const updated = { ...current, ...cfg };
  try {
    localStorage.setItem(STORAGE_CANDIDATE_CONFIG_KEY, JSON.stringify(updated));
  } catch {}
}

/**
 * Extracts a dynamic domain code (e.g., "AI", "FS", "DS") from any domain string.
 * Never hardcodes a single domain — supports arbitrary and newly added domains.
 */
export function getDomainCode(domainName?: string): string {
  if (!domainName || typeof domainName !== 'string') return 'GEN';

  const normalized = domainName.trim().toLowerCase();
  const config = getCandidateIdConfig();

  // 1. Direct match in dictionary
  if (config.domainCodes[normalized]) {
    return config.domainCodes[normalized];
  }

  // 2. Partial match in dictionary
  for (const [key, code] of Object.entries(config.domainCodes)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return code;
    }
  }

  // 3. Dynamic acronym generation (e.g. "Quantum Computing" -> "QC", "Robotics" -> "RO")
  const words = normalized
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => !['and', '&', 'the', 'of', 'in', 'for', 'a', 'an'].includes(w));

  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  } else if (words.length === 1 && words[0].length >= 2) {
    return words[0].substring(0, 2).toUpperCase();
  }

  return 'GEN';
}

/**
 * Generates a unique Candidate ID adhering to the configured format.
 * e.g., SG26-AI-000123
 */
export function generateCandidateId(domainName?: string, customSequence?: number): string {
  const config = getCandidateIdConfig();
  const domainCode = getDomainCode(domainName);

  let seq = customSequence;
  if (seq === undefined || seq === null) {
    try {
      const currentSeq = parseInt(localStorage.getItem(STORAGE_CANDIDATE_SEQUENCE_KEY) || '120', 10);
      seq = currentSeq + 1;
      localStorage.setItem(STORAGE_CANDIDATE_SEQUENCE_KEY, seq.toString());
    } catch {
      seq = Math.floor(100 + Math.random() * 900);
    }
  }

  const paddedSeq = seq.toString().padStart(config.sequenceDigits, '0');
  return `${config.prefix}${config.separator}${domainCode}${config.separator}${paddedSeq}`;
}
