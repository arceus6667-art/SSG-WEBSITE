// ====================================================================
// SKILLSET GO EDUTECH — CONFIGURABLE INTERNSHIP ROADMAP ENGINE
// Dynamic Database & Local Storage Configuration Engine
// ====================================================================

import {
  RoadmapDomainConfig,
  RoadmapWeekConfig,
  RoadmapTaskConfig,
  RoadmapProjectConfig,
  RoadmapCertificationConfig,
  RoadmapUnlockCondition
} from '../types';
import { DEFAULT_DOMAIN_ROADMAPS } from './defaultRoadmaps';
import { supabase } from './supabaseClient';

const STORAGE_KEY = 'ssg_configurable_roadmaps_v3';

// In-memory cache for instant reactive rendering
let roadmapsMemoryCache: RoadmapDomainConfig[] | null = null;

/**
 * Initialize and load all domain roadmaps
 * Reads from LocalStorage or Supabase, falling back to rich defaults.
 */
export function getAllDomainRoadmaps(): RoadmapDomainConfig[] {
  if (roadmapsMemoryCache && roadmapsMemoryCache.length > 0) {
    return roadmapsMemoryCache;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        roadmapsMemoryCache = parsed;
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Failed to parse local roadmap storage, using defaults', err);
  }

  // Fallback and seed defaults
  roadmapsMemoryCache = JSON.parse(JSON.stringify(DEFAULT_DOMAIN_ROADMAPS));
  saveAllDomainRoadmaps(roadmapsMemoryCache!);
  return roadmapsMemoryCache!;
}

/**
 * Save all domain roadmaps to LocalStorage and trigger Supabase sync in background
 */
export function saveAllDomainRoadmaps(roadmaps: RoadmapDomainConfig[]): void {
  roadmapsMemoryCache = roadmaps;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(roadmaps));
  } catch (err) {
    console.error('Error saving roadmaps to localStorage', err);
  }

  // Background async sync to Supabase if table is configured
  syncRoadmapsToSupabase(roadmaps).catch((e) => {
    // Non-blocking catch to ensure offline/sandboxed resilience
    console.warn('Supabase async sync note:', e?.message || e);
  });
}

/**
 * Fetch a single domain roadmap by ID or Slug or Domain Code
 */
export function getDomainRoadmap(identifier: string): RoadmapDomainConfig | null {
  const all = getAllDomainRoadmaps();
  const lower = identifier.toLowerCase().trim();

  const found = all.find(
    (d) =>
      d.id.toLowerCase() === lower ||
      d.slug.toLowerCase() === lower ||
      d.domain_code.toLowerCase() === lower ||
      d.domain_name.toLowerCase() === lower
  );

  return found || null;
}

/**
 * Automatically resolve and return the exact roadmap for a student's domain name or slug.
 * Supports exact match, normalized slug match, keyword/substring match, and fallback.
 */
export function resolveDomainRoadmapForStudent(domainInput?: string | null): RoadmapDomainConfig {
  const all = getAllDomainRoadmaps();
  if (!all || all.length === 0) {
    return DEFAULT_DOMAIN_ROADMAPS[0];
  }

  if (!domainInput) {
    return all[0];
  }

  const clean = domainInput.toLowerCase().trim();
  const slugified = clean.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  // 1. Exact ID / Slug / Code / Name match
  let matched = all.find(
    (d) =>
      d.id.toLowerCase() === clean ||
      d.slug.toLowerCase() === slugified ||
      d.domain_code.toLowerCase() === clean ||
      d.domain_name.toLowerCase() === clean
  );
  if (matched) return matched;

  // 2. Intelligent Keyword Heuristic Match
  if (clean.includes('ai') || clean.includes('artificial') || clean.includes('machine learning') || clean.includes('deep learning')) {
    matched = all.find((d) => d.slug.includes('ai') || d.slug.includes('machine-learning'));
    if (matched) return matched;
  }

  if (clean.includes('data science') || clean.includes('analytics') || clean.includes('bi')) {
    matched = all.find((d) => d.slug.includes('data-science'));
    if (matched) return matched;
  }

  if (clean.includes('python')) {
    matched = all.find((d) => d.slug.includes('python'));
    if (matched) return matched;
  }

  if (clean.includes('web') || clean.includes('full stack') || clean.includes('fullstack') || clean.includes('frontend') || clean.includes('backend')) {
    matched = all.find((d) => d.slug.includes('web-development'));
    if (matched) return matched;
  }

  if (clean.includes('app') || clean.includes('mobile') || clean.includes('android') || clean.includes('ios') || clean.includes('flutter') || clean.includes('react native')) {
    matched = all.find((d) => d.slug.includes('app-development'));
    if (matched) return matched;
  }

  if (clean.includes('cyber') || clean.includes('security') || clean.includes('ethical hacking') || clean.includes('pentest')) {
    matched = all.find((d) => d.slug.includes('cybersecurity'));
    if (matched) return matched;
  }

  if (clean.includes('cloud') || clean.includes('devops') || clean.includes('aws') || clean.includes('kubernetes') || clean.includes('docker')) {
    matched = all.find((d) => d.slug.includes('cloud-devops'));
    if (matched) return matched;
  }

  if (clean.includes('ui') || clean.includes('ux') || clean.includes('design') || clean.includes('figma')) {
    matched = all.find((d) => d.slug.includes('ui-ux-design'));
    if (matched) return matched;
  }

  if (clean.includes('blockchain') || clean.includes('web3') || clean.includes('crypto') || clean.includes('solidity') || clean.includes('smart contract')) {
    matched = all.find((d) => d.slug.includes('blockchain-web3'));
    if (matched) return matched;
  }

  if (clean.includes('marketing') || clean.includes('seo') || clean.includes('growth') || clean.includes('digital marketing')) {
    matched = all.find((d) => d.slug.includes('digital-marketing'));
    if (matched) return matched;
  }

  if (clean.includes('finance') || clean.includes('financial') || clean.includes('quant') || clean.includes('trading') || clean.includes('algorithmic')) {
    matched = all.find((d) => d.slug.includes('financial-engineering'));
    if (matched) return matched;
  }

  // 3. Fallback to first available active domain or first default
  return all.find((d) => d.is_active) || all[0] || DEFAULT_DOMAIN_ROADMAPS[0];
}

/**
 * Save or update a single domain roadmap configuration (Admin action)
 */
export function saveDomainRoadmap(config: RoadmapDomainConfig): RoadmapDomainConfig {
  const all = getAllDomainRoadmaps();
  const existingIndex = all.findIndex((d) => d.id === config.id);

  const updatedConfig: RoadmapDomainConfig = {
    ...config,
    updated_at: new Date().toISOString()
  };

  let updatedList: RoadmapDomainConfig[];
  if (existingIndex >= 0) {
    updatedList = [...all];
    updatedList[existingIndex] = updatedConfig;
  } else {
    updatedList = [...all, { ...updatedConfig, created_at: new Date().toISOString() }];
  }

  saveAllDomainRoadmaps(updatedList);
  return updatedConfig;
}

/**
 * Delete a domain roadmap by ID
 */
export function deleteDomainRoadmap(domainId: string): boolean {
  const all = getAllDomainRoadmaps();
  const filtered = all.filter((d) => d.id !== domainId);
  if (filtered.length === all.length) return false;

  saveAllDomainRoadmaps(filtered);
  return true;
}

/**
 * Reset all roadmap configurations back to default industry templates
 */
export function resetRoadmapsToDefault(): RoadmapDomainConfig[] {
  const defaults = JSON.parse(JSON.stringify(DEFAULT_DOMAIN_ROADMAPS));
  saveAllDomainRoadmaps(defaults);
  return defaults;
}

/**
 * Export roadmaps configuration to formatted JSON string
 */
export function exportRoadmapsJson(): string {
  const all = getAllDomainRoadmaps();
  return JSON.stringify(all, null, 2);
}

/**
 * Import roadmaps configuration from JSON string
 */
export function importRoadmapsJson(jsonString: string): { success: boolean; message: string; count?: number } {
  try {
    const parsed = JSON.parse(jsonString);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return { success: false, message: 'Invalid JSON format: Must be an array of domain configurations.' };
    }

    // Validate structure of first item
    const first = parsed[0];
    if (!first.id || !first.domain_name || !Array.isArray(first.weeks)) {
      return { success: false, message: 'Invalid schema: Missing required domain fields or weeks array.' };
    }

    saveAllDomainRoadmaps(parsed);
    return { success: true, message: `Successfully imported ${parsed.length} domain roadmaps.`, count: parsed.length };
  } catch (err: any) {
    return { success: false, message: `JSON Parse Error: ${err.message || 'Invalid syntax'}` };
  }
}

// ====================================================================
// PROGRESS CALCULATION & UNLOCK CONDITION ENGINE
// ====================================================================

export interface StudentActivityContext {
  completedTaskIds: string[];
  approvedTaskIds: string[];
  verifiedHours: number;
  totalHours: number;
  approvedProjectIds: string[];
  averageProjectScore: number;
  hasPostedLinkedIn?: boolean;
  hasSubmittedFinalReport?: boolean;
}

export interface CalculatedWeekProgress {
  week_number: number;
  week_title: string;
  is_unlocked: boolean;
  lock_reason?: string;
  status: 'completed' | 'in_progress' | 'upcoming' | 'locked';
  progress_percentage: number;
  completed_tasks_count: number;
  total_tasks_count: number;
  completed_projects_count: number;
  total_projects_count: number;
}

export interface CalculatedRoadmapProgress {
  domain: RoadmapDomainConfig;
  weeks: CalculatedWeekProgress[];
  current_active_week: number;
  overall_progress_percentage: number;
  tasks_summary: { completed: number; total: number; percentage: number };
  projects_summary: { completed: number; total: number };
  hours_summary: { verified: number; required: number; percentage: number };
  certification_readiness: {
    is_eligible: boolean;
    missing_criteria: string[];
    task_rate_met: boolean;
    score_met: boolean;
    hours_met: boolean;
    linkedin_met: boolean;
    report_met: boolean;
  };
}

/**
 * Calculates complete student progress across all weeks, tasks, projects,
 * hours, and certification requirements dynamically according to the domain configuration.
 */
export function calculateStudentRoadmapProgress(
  roadmap: RoadmapDomainConfig,
  activity: StudentActivityContext
): CalculatedRoadmapProgress {
  const weeksProgress: CalculatedWeekProgress[] = [];
  let totalTasks = 0;
  let completedTasks = 0;
  let totalProjects = 0;
  let completedProjects = 0;

  // Evaluate each week sequentially
  roadmap.weeks.forEach((week, index) => {
    const weekTaskIds = week.tasks.map((t) => t.id);
    const weekProjIds = week.projects.map((p) => p.id);

    const weekCompletedTasks = weekTaskIds.filter((id) =>
      activity.completedTaskIds.includes(id) || activity.approvedTaskIds.includes(id)
    ).length;

    const weekCompletedProjs = weekProjIds.filter((id) =>
      activity.approvedProjectIds.includes(id)
    ).length;

    totalTasks += weekTaskIds.length;
    completedTasks += weekCompletedTasks;
    totalProjects += weekProjIds.length;
    completedProjects += weekCompletedProjs;

    // Evaluate Unlock Condition
    let isUnlocked = true;
    let lockReason = '';

    if (week.unlock_condition) {
      const cond = week.unlock_condition;
      switch (cond.type) {
        case 'immediate':
          isUnlocked = true;
          break;
        case 'previous_week_completed':
          if (index > 0) {
            const prevWeek = weeksProgress[index - 1];
            if (!prevWeek || prevWeek.status !== 'completed') {
              // Check if previous week tasks are at least partially done or hours met
              const prevWeekTasks = roadmap.weeks[index - 1].tasks;
              const prevDone = prevWeekTasks.every(
                (t) => activity.completedTaskIds.includes(t.id) || activity.approvedTaskIds.includes(t.id)
              );
              if (!prevDone && activity.verifiedHours < (index * 25)) {
                isUnlocked = false;
                lockReason = `Complete all Week ${index} deliverables or log ${(index * 25)} verified hours to unlock.`;
              }
            }
          }
          break;
        case 'min_hours_logged':
          const reqHours = cond.threshold_value || 30;
          if (activity.verifiedHours < reqHours) {
            isUnlocked = false;
            lockReason = `Requires ${reqHours} verified hours (currently ${activity.verifiedHours}h logged).`;
          }
          break;
        case 'min_score_achieved':
          const reqScore = cond.threshold_value || 70;
          if (activity.averageProjectScore < reqScore && activity.averageProjectScore > 0) {
            isUnlocked = false;
            lockReason = `Requires average score of ${reqScore}% across evaluations.`;
          }
          break;
        default:
          isUnlocked = true;
      }
    }

    // Determine week status
    const weekTotalItems = weekTaskIds.length + weekProjIds.length;
    const weekDoneItems = weekCompletedTasks + weekCompletedProjs;
    const progressPct = weekTotalItems > 0 ? Math.round((weekDoneItems / weekTotalItems) * 100) : 0;

    let status: 'completed' | 'in_progress' | 'upcoming' | 'locked';
    if (!isUnlocked) {
      status = 'locked';
    } else if (progressPct === 100 && weekTotalItems > 0) {
      status = 'completed';
    } else if (progressPct > 0 || index === 0) {
      status = 'in_progress';
    } else {
      // If previous week is completed, this is in_progress, else upcoming
      const prevWeekDone = index === 0 || (weeksProgress[index - 1]?.status === 'completed');
      status = prevWeekDone ? 'in_progress' : 'upcoming';
    }

    weeksProgress.push({
      week_number: week.week_number,
      week_title: week.week_title,
      is_unlocked: isUnlocked,
      lock_reason: lockReason,
      status,
      progress_percentage: progressPct,
      completed_tasks_count: weekCompletedTasks,
      total_tasks_count: weekTaskIds.length,
      completed_projects_count: weekCompletedProjs,
      total_projects_count: weekProjIds.length
    });
  });

  // Calculate current active week
  const activeWeekIdx = weeksProgress.findIndex((w) => w.status === 'in_progress');
  const currentActiveWeek = activeWeekIdx >= 0 ? activeWeekIdx + 1 : (weeksProgress.every(w => w.status === 'completed') ? roadmap.weeks.length : 1);

  // Overall roadmap progress percentage
  const totalItems = totalTasks + totalProjects;
  const doneItems = completedTasks + completedProjects;
  const overallProgressPct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

  // Task summary
  const taskPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Hours summary
  const requiredHours = roadmap.certification_requirements.min_hours_required || 120;
  const hoursPct = Math.min(100, Math.round((activity.verifiedHours / requiredHours) * 100));

  // Certification Readiness Evaluation
  const missingCriteria: string[] = [];
  const certReqs = roadmap.certification_requirements;

  const taskRateMet = taskPct >= certReqs.min_task_completion_rate;
  if (!taskRateMet) {
    missingCriteria.push(`Task completion rate is ${taskPct}% (minimum ${certReqs.min_task_completion_rate}% required)`);
  }

  const scoreMet = activity.averageProjectScore >= certReqs.min_project_score || activity.averageProjectScore === 0;
  if (!scoreMet && activity.averageProjectScore > 0) {
    missingCriteria.push(`Average evaluation score is ${activity.averageProjectScore}% (minimum ${certReqs.min_project_score}% required)`);
  }

  const hoursMet = activity.verifiedHours >= certReqs.min_hours_required;
  if (!hoursMet) {
    missingCriteria.push(`Logged ${activity.verifiedHours} verified hours (${certReqs.min_hours_required} required)`);
  }

  const linkedinMet = !certReqs.mandatory_linkedin_post || Boolean(activity.hasPostedLinkedIn);
  if (!linkedinMet) {
    missingCriteria.push('Mandatory LinkedIn project showcase post pending submission');
  }

  const reportMet = !certReqs.mandatory_final_report || Boolean(activity.hasSubmittedFinalReport);
  if (!reportMet) {
    missingCriteria.push('Mandatory final technical internship report pending submission');
  }

  const isEligible = missingCriteria.length === 0 && completedTasks > 0;

  return {
    domain: roadmap,
    weeks: weeksProgress,
    current_active_week: currentActiveWeek,
    overall_progress_percentage: overallProgressPct,
    tasks_summary: {
      completed: completedTasks,
      total: totalTasks,
      percentage: taskPct
    },
    projects_summary: {
      completed: completedProjects,
      total: totalProjects
    },
    hours_summary: {
      verified: activity.verifiedHours,
      required: requiredHours,
      percentage: hoursPct
    },
    certification_readiness: {
      is_eligible: isEligible,
      missing_criteria: missingCriteria,
      task_rate_met: taskRateMet,
      score_met: scoreMet,
      hours_met: hoursMet,
      linkedin_met: linkedinMet,
      report_met: reportMet
    }
  };
}

/**
 * Async sync helper to push updated roadmaps to Supabase (when connected)
 */
async function syncRoadmapsToSupabase(roadmaps: RoadmapDomainConfig[]): Promise<void> {
  try {
    for (const r of roadmaps) {
      // Upsert into domains table
      await supabase.from('domains').upsert(
        {
          id: r.id.startsWith('domain-') ? undefined : r.id,
          name: r.domain_name,
          slug: r.slug,
          category: r.category,
          description: r.description,
          icon_name: r.icon_name,
          is_active: r.is_active,
          updated_at: new Date().toISOString()
        },
        { onConflict: 'slug' }
      );
    }
  } catch (err) {
    // Non-fatal, local storage ensures 100% functionality
  }
}
