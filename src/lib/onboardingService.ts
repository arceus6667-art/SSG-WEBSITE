// ====================================================================
// SKILLSET GO EDUTECH — STUDENT SELECTION & ONBOARDING SYSTEM
// 8-Step Lifecycle:
// 1. Generate Unique Candidate ID (e.g. SG26-AI-000123)
// 2. Create / Complete Student Profile
// 3. Assign Batch
// 4. Assign Domain
// 5. Assign Appropriate Roadmap & Weekly Tasks
// 6. Create Student Dashboard State
// 7. Send Onboarding Notification / Email
// 8. Prevent Access to Internship Materials until Enrollment Requirements are satisfied
// ====================================================================

import { StudentProfile, Enrollment, InternshipTask, AppNotification } from '../types';
import { generateCandidateId, getDomainCode } from './candidateId';
import { getRoadmapForDomain } from './domainRoadmap';
import { sendEmail } from './emailService';
import { supabase, isSupabaseConfigured } from './supabase';

export interface OnboardStudentParams {
  studentId?: string;
  fullName: string;
  email: string;
  phone?: string;
  college?: string;
  degree?: string;
  branch?: string;
  academicYear?: string;
  domain: string;
  internshipId?: string;
  internshipTitle?: string;
  track?: 'Free' | 'Verified';
  batchId?: string;
  batchName?: string;
  termsAccepted?: boolean;
  paymentVerified?: boolean;
}

export interface OnboardResult {
  success: boolean;
  candidateId: string;
  profile: StudentProfile;
  enrollment: Enrollment;
  tasks: InternshipTask[];
  requirementsSatisfied: boolean;
  message: string;
  error?: string;
}

/**
 * Executes the complete 8-step onboarding pipeline for a selected student.
 */
export async function onboardSelectedStudent(params: OnboardStudentParams): Promise<OnboardResult> {
  try {
    const studentId = params.studentId || `st-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    const domainName = params.domain || 'Full-Stack Web Development';
    const domainCode = getDomainCode(domainName);
    const internshipId = params.internshipId || '1';
    const internshipTitle = params.internshipTitle || `${domainName} Internship`;
    const track = params.track || 'Verified';
    const batchId = params.batchId || 'coh-2026-01';
    const batchName = params.batchName || 'Batch 2026-A1';
    const termsAccepted = !!params.termsAccepted;
    const paymentVerified = track === 'Free' ? true : !!params.paymentVerified;

    // STEP 1: Generate unique Candidate ID (e.g., SG26-AI-000123)
    const candidateId = generateCandidateId(domainName);

    // STEP 2: Create / complete the student profile
    const profile: StudentProfile = {
      id: studentId,
      full_name: params.fullName,
      email: params.email,
      phone: params.phone || '',
      college: params.college || 'Engineering College',
      degree: params.degree || 'B.Tech',
      branch: params.branch || 'Computer Science',
      academic_year: params.academicYear || '3rd Year',
      role: 'student',
      candidate_id: candidateId,
      email_verified: true,
      email_verified_at: new Date().toISOString(),
      onboarding_status: paymentVerified && termsAccepted ? 'active' : 'enrollment_pending',
      selected_domain: domainName,
      batch_id: batchId,
      batch_name: batchName,
      terms_consent_at: termsAccepted ? new Date().toISOString() : undefined,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    // STEP 3 & 4: Assign Batch & Domain (embedded in profile & enrollment)

    // STEP 5: Assign the appropriate roadmap (weekly tasks) matching domain
    const roadmapTasks = getRoadmapForDomain(domainCode, internshipId);

    // STEP 6: Create the student's dashboard state & enrollment
    const enrollmentStatus: Enrollment['status'] = 
      !termsAccepted ? 'Pending Terms' : 
      (!paymentVerified && track === 'Verified') ? 'Pending Payment' : 'Active';

    const enrollment: Enrollment = {
      id: `enr-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      student_id: studentId,
      candidate_id: candidateId,
      batch_id: batchId,
      batch_name: batchName,
      internship_id: internshipId,
      internship_title: internshipTitle,
      domain: domainName,
      track: track,
      status: enrollmentStatus,
      start_date: new Date().toISOString().split('T')[0],
      progress: 0,
      duration: '30 Days',
      terms_accepted: termsAccepted
    };

    // Persist to Supabase if configured, otherwise localStorage
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('users').upsert({
          id: studentId,
          email: params.email,
          role: 'student',
          full_name: params.fullName,
          candidate_id: candidateId,
          onboarding_status: profile.onboarding_status
        });

        await supabase.from('student_profiles').upsert({
          id: studentId,
          user_id: studentId,
          full_name: params.fullName,
          email: params.email,
          phone: params.phone,
          college: params.college,
          degree: params.degree,
          branch: params.branch,
          academic_year: params.academicYear,
          candidate_id: candidateId,
          selected_domain: domainName,
          batch_id: batchId
        });

        await supabase.from('enrollments').upsert({
          id: enrollment.id,
          student_id: studentId,
          internship_id: internshipId,
          track: track,
          status: enrollmentStatus,
          start_date: enrollment.start_date,
          progress: 0
        });
      } catch (dbErr) {
        console.warn('[OnboardingService] Supabase sync warning (fallback to local state):', dbErr);
      }
    }

    // Persist to local state cache
    try {
      const existingStudents = JSON.parse(localStorage.getItem('ssg_students') || '[]');
      const filtered = existingStudents.filter((s: any) => s.id !== studentId && s.email !== params.email);
      filtered.unshift(profile);
      localStorage.setItem('ssg_students', JSON.stringify(filtered));

      const existingEnrollments = JSON.parse(localStorage.getItem('ssg_enrollments') || '[]');
      const filteredEnr = existingEnrollments.filter((e: any) => e.student_id !== studentId);
      filteredEnr.unshift(enrollment);
      localStorage.setItem('ssg_enrollments', JSON.stringify(filteredEnr));

      // Save domain tasks for this student
      localStorage.setItem(`ssg_tasks_${studentId}`, JSON.stringify(roadmapTasks));

      // Save active session if current user
      const currentUser = JSON.parse(localStorage.getItem('ssg_user') || 'null');
      if (currentUser && (currentUser.id === studentId || currentUser.email === params.email)) {
        localStorage.setItem('ssg_user', JSON.stringify({
          ...currentUser,
          candidate_id: candidateId,
          role: 'student',
          full_name: params.fullName,
          selected_domain: domainName,
          batch_name: batchName
        }));
      }
    } catch {}

    // STEP 7: Send onboarding notification / email
    try {
      await sendEmail({
        to: params.email,
        subject: `Welcome to Skillset Go! Candidate ID: ${candidateId}`,
        template: 'onboarding_activated',
        data: {
          studentName: params.fullName,
          candidateId: candidateId,
          batchName: batchName,
          domain: domainName,
          internshipTitle: internshipTitle,
          track: track,
          enrollmentId: enrollment.id
        }
      });
    } catch (emailErr) {
      console.warn('[OnboardingService] Onboarding email warning:', emailErr);
    }

    // Create in-app notification
    try {
      const existingNotifs = JSON.parse(localStorage.getItem('ssg_notifications') || '[]');
      const newNotif: AppNotification = {
        id: `notif-${Date.now()}`,
        recipient_id: studentId,
        title: '🎉 Onboarding Completed & Candidate ID Assigned',
        message: `You have been assigned Candidate ID ${candidateId} for ${domainName} in ${batchName}.`,
        notification_type: 'application_update',
        is_read: false,
        created_at: new Date().toISOString()
      };
      existingNotifs.unshift(newNotif);
      localStorage.setItem('ssg_notifications', JSON.stringify(existingNotifs));
    } catch {}

    // STEP 8: Access control check
    const requirementsSatisfied = enrollmentStatus === 'Active';

    return {
      success: true,
      candidateId,
      profile,
      enrollment,
      tasks: roadmapTasks,
      requirementsSatisfied,
      message: requirementsSatisfied
        ? `Student onboarded successfully! Full workspace unlocked.`
        : `Student onboarded with Candidate ID ${candidateId}. Practical materials locked pending enrollment completion.`
    };
  } catch (err: any) {
    console.error('[OnboardingService] Onboarding error:', err);
    return {
      success: false,
      candidateId: '',
      profile: {} as any,
      enrollment: {} as any,
      tasks: [],
      requirementsSatisfied: false,
      message: 'Onboarding failed',
      error: err.message || 'Unknown error'
    };
  }
}

/**
 * Checks if a student satisfies all prerequisites to access internship materials
 * (weekly submissions, repo links, project workspaces, credential claim).
 */
export function checkEnrollmentRequirements(enrollment?: Enrollment | null, profile?: StudentProfile | null): {
  satisfied: boolean;
  isPendingPayment: boolean;
  isPendingTerms: boolean;
  isEmailVerified: boolean;
  missingRequirements: string[];
} {
  const missing: string[] = [];

  const isEmailVerified = profile ? profile.email_verified !== false : true;
  if (!isEmailVerified) {
    missing.push('Verify Email Address');
  }

  if (!enrollment) {
    return {
      satisfied: false,
      isPendingPayment: false,
      isPendingTerms: true,
      isEmailVerified,
      missingRequirements: ['No Active Enrollment Found']
    };
  }

  const isPendingTerms = enrollment.status === 'Pending Terms' || (!enrollment.terms_accepted && !profile?.terms_consent_at);
  if (isPendingTerms) {
    missing.push('Accept Internship Terms & Academic Honor Code');
  }

  const isPendingPayment = enrollment.status === 'Pending Payment' && enrollment.track === 'Verified';
  if (isPendingPayment) {
    missing.push('Complete Verified Track Enrollment Fee (₹1,999)');
  }

  const satisfied = !isPendingTerms && !isPendingPayment && isEmailVerified && enrollment.status === 'Active';

  return {
    satisfied,
    isPendingPayment,
    isPendingTerms,
    isEmailVerified,
    missingRequirements: missing
  };
}

/**
 * Unlocks enrollment requirements for a student immediately.
 */
export function satisfyEnrollmentRequirements(studentId: string, enrollmentId?: string): boolean {
  try {
    const enrollments: Enrollment[] = JSON.parse(localStorage.getItem('ssg_enrollments') || '[]');
    const updated = enrollments.map(e => {
      if (e.student_id === studentId || e.id === enrollmentId) {
        return {
          ...e,
          status: 'Active' as const,
          terms_accepted: true
        };
      }
      return e;
    });
    localStorage.setItem('ssg_enrollments', JSON.stringify(updated));

    const students: StudentProfile[] = JSON.parse(localStorage.getItem('ssg_students') || '[]');
    const updatedStudents = students.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          terms_consent_at: new Date().toISOString(),
          onboarding_status: 'active' as const,
          email_verified: true
        };
      }
      return s;
    });
    localStorage.setItem('ssg_students', JSON.stringify(updatedStudents));

    return true;
  } catch (err) {
    console.error('Failed to satisfy enrollment requirements:', err);
    return false;
  }
}
