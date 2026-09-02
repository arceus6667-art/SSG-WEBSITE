// ====================================================================
// SKILLSET GO EDUTECH — AUDIT LOGGING SERVICE
// Immutable administrative change tracking with old/new state capture
// ====================================================================

import { supabase, isSupabaseConfigured } from './supabase';
import { AuditLog } from '../types';

const AUDIT_STORAGE_KEY = 'ssg_audit_logs';

export interface AuditLogEntry extends AuditLog {
  actor_name?: string;
  entity_name?: string;
  reason?: string;
}

const DEFAULT_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'audit-init-1',
    actor_id: 'admin@skillsetgo.com',
    actor_name: 'Lead Admin (Ops)',
    action: 'SELECT_STUDENT',
    entity_type: 'student_profile',
    entity_id: 'mock-student-uuid-123',
    entity_name: 'Rahul Sharma',
    old_data: { selection_status: 'applied', candidate_id: null, domain: null },
    new_data: { selection_status: 'accepted', candidate_id: 'SG26-FS-000120', domain: 'Full-Stack Web Engineering', batch: 'Batch 2026-A1' },
    reason: 'Application accepted after technical profile evaluation and GitHub review.',
    created_at: '2026-08-01T10:00:00Z'
  },
  {
    id: 'audit-init-2',
    actor_id: 'admin@skillsetgo.com',
    actor_name: 'Lead Admin (Finance)',
    action: 'APPROVE_PAYMENT',
    entity_type: 'payment',
    entity_id: 'pay-1',
    entity_name: 'Rahul Sharma (UPI/2026/0801/998124)',
    old_data: { payment_status: 'pending', amount: 1999 },
    new_data: { payment_status: 'verified', amount: 1999 },
    reason: 'Bank reconciliation confirmed via HDFC UPI settlement.',
    created_at: '2026-08-01T11:30:00Z'
  },
  {
    id: 'audit-init-3',
    actor_id: 'mentor.evaluator@skillsetgo.com',
    actor_name: 'Dr. Aris Thorne (Senior Evaluator)',
    action: 'GRADE_TASK_SUBMISSION',
    entity_type: 'task_submission',
    entity_id: 'sub-task-1',
    entity_name: 'Rahul Sharma - Task 1 REST API',
    old_data: { status: 'submitted', score: null },
    new_data: { status: 'approved', score: 98 },
    reason: 'Verified JWT authentication middleware and PostgreSQL connection pools.',
    created_at: '2026-08-10T15:00:00Z'
  },
  {
    id: 'audit-init-4',
    actor_id: 'admin@skillsetgo.com',
    actor_name: 'Lead Admin (Ops)',
    action: 'ISSUE_CREDENTIAL',
    entity_type: 'credential',
    entity_id: 'cred-1',
    entity_name: 'Rahul Sharma - SSG-FS-2026-000120',
    old_data: null,
    new_data: { credential_id: 'SSG-FS-2026-000120', grade: 'Grade A+ (Distinction)', final_score: 95 },
    reason: 'Student completed 100% milestone tasks and capstone project requirements.',
    created_at: '2026-08-28T16:00:00Z'
  }
];

export function getStoredAuditLogs(): AuditLogEntry[] {
  const stored = localStorage.getItem(AUDIT_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(DEFAULT_AUDIT_LOGS));
    return DEFAULT_AUDIT_LOGS;
  }
  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : DEFAULT_AUDIT_LOGS;
  } catch {
    return DEFAULT_AUDIT_LOGS;
  }
}

export function saveStoredAuditLogs(logs: AuditLogEntry[]): void {
  localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(logs));
}

export interface RecordAuditParams {
  actorId?: string;
  actorName?: string;
  action: string;
  entityType: string;
  entityId: string;
  entityName?: string;
  oldData?: any;
  newData?: any;
  reason?: string;
}

export async function recordAuditLog(params: RecordAuditParams): Promise<AuditLogEntry> {
  const newEntry: AuditLogEntry = {
    id: 'audit-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
    actor_id: params.actorId || 'admin@skillsetgo.com',
    actor_name: params.actorName || 'Admin User',
    action: params.action,
    entity_type: params.entityType,
    entity_id: params.entityId,
    entity_name: params.entityName || params.entityId,
    old_data: params.oldData ?? null,
    new_data: params.newData ?? null,
    reason: params.reason || 'Administrative action performed.',
    created_at: new Date().toISOString()
  };

  const logs = getStoredAuditLogs();
  logs.unshift(newEntry);
  saveStoredAuditLogs(logs);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('audit_logs').insert([{
        id: newEntry.id,
        actor_id: newEntry.actor_id,
        action: newEntry.action,
        entity_type: newEntry.entity_type,
        entity_id: newEntry.entity_id,
        old_data: newEntry.old_data,
        new_data: newEntry.new_data,
        created_at: newEntry.created_at
      }]);
    } catch {
      // Supabase table fallback
    }
  }

  return newEntry;
}

export function getAuditLogsForStudent(studentId: string, candidateId?: string): AuditLogEntry[] {
  const allLogs = getStoredAuditLogs();
  return allLogs.filter(log => 
    log.entity_id === studentId ||
    (candidateId && log.entity_id === candidateId) ||
    (log.entity_name && log.entity_name.toLowerCase().includes(studentId.toLowerCase())) ||
    (candidateId && log.entity_name && log.entity_name.toLowerCase().includes(candidateId.toLowerCase())) ||
    (log.old_data && JSON.stringify(log.old_data).includes(studentId)) ||
    (log.new_data && JSON.stringify(log.new_data).includes(studentId))
  );
}
