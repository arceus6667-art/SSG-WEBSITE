import React, { useState, useEffect } from 'react';
import { Award, CheckCircle2, Clock, Plus, ExternalLink, Github, Send, AlertCircle, Shield, FileText } from 'lucide-react';
import { Internship, MajorProject, StudentProjectSubmission, CustomProjectRequest } from '../../types';
import { getActiveUser, fetchStudentEnrollments } from '../../lib/studentData';
import { getMajorProjectsForDomain, getStoredProjectSubmissions, saveStoredProjectSubmissions, getStoredCustomProjects, saveStoredCustomProjects, isValidHttpUrl } from '../../lib/projectData';

interface DashboardProjectsProps {
  onNavigate: (route: string) => void;
}

export const DashboardProjects: React.FC<DashboardProjectsProps> = ({ onNavigate }) => {
  const [enrollments, setEnrollments] = useState<any[]>([]);
  const [selectedDomain, setSelectedDomain] = useState('web-development');
  const [projects, setProjects] = useState<MajorProject[]>([]);
  const [submissions, setSubmissions] = useState<StudentProjectSubmission[]>([]);
  const [customProjects, setCustomProjects] = useState<CustomProjectRequest[]>([]);
  const [user, setUser] = useState<any>(null);

  // Submit modal state
  const [activeProjectForSubmit, setActiveProjectForSubmit] = useState<MajorProject | null>(null);
  const [problemStatement, setProblemStatement] = useState('');
  const [solutionDesc, setSolutionDesc] = useState('');
  const [techUsed, setTechUsed] = useState('React, Node.js, PostgreSQL');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [challenges, setChallenges] = useState('');
  const [keyLearnings, setKeyLearnings] = useState('');
  const [futureImprovements, setFutureImprovements] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Custom project modal state
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customProblem, setCustomProblem] = useState('');
  const [customSolution, setCustomSolution] = useState('');
  const [customTech, setCustomTech] = useState('');
  const [customOutcome, setCustomOutcome] = useState('');

  useEffect(() => {
    async function load() {
      const u = await getActiveUser();
      if (!u) return;
      setUser(u);

      const enrRes = await fetchStudentEnrollments(u.id);
      if (enrRes.data && enrRes.data.length > 0) {
        setEnrollments(enrRes.data);
        const domain = enrRes.data[0].domain.toLowerCase().includes('ai') ? 'artificial-intelligence' : 'web-development';
        setSelectedDomain(domain);
        setProjects(getMajorProjectsForDomain(domain));
      } else {
        setProjects(getMajorProjectsForDomain('web-development'));
      }

      setSubmissions(getStoredProjectSubmissions());
      setCustomProjects(getStoredCustomProjects().filter(c => c.student_id === u.id));
    }
    load();
  }, []);

  const approvedCount = submissions.filter(s => s.status === 'approved').length;

  const handleSubmitProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProjectForSubmit || !user) return;

    if (!isValidHttpUrl(githubUrl)) {
      setErrorMsg('Please enter a valid GitHub repository URL (starting with http:// or https://)');
      return;
    }
    if (liveUrl && !isValidHttpUrl(liveUrl)) {
      setErrorMsg('Please enter a valid live deployment URL');
      return;
    }
    if (!isValidHttpUrl(linkedinUrl)) {
      setErrorMsg('Please enter a valid LinkedIn post showcase URL');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const newSub: StudentProjectSubmission = {
        id: 'sub-' + Math.random().toString(36).substring(2, 9),
        student_id: user.id,
        project_id: activeProjectForSubmit.id,
        project_title: activeProjectForSubmit.title,
        problem_statement: problemStatement,
        solution_description: solutionDesc,
        technologies_used: techUsed.split(',').map(t => t.trim()),
        github_url: githubUrl,
        live_url: liveUrl,
        linkedin_url: linkedinUrl,
        challenges_faced: challenges,
        key_learnings: keyLearnings,
        future_improvements: futureImprovements,
        status: 'under_review',
        created_at: new Date().toISOString()
      };

      const all = getStoredProjectSubmissions();
      all.unshift(newSub);
      saveStoredProjectSubmissions(all);
      setSubmissions(all);

      setSuccessMsg('Major project successfully submitted for mentor evaluation!');
      setActiveProjectForSubmit(null);
      // Reset form
      setProblemStatement('');
      setSolutionDesc('');
      setGithubUrl('');
      setLiveUrl('');
      setLinkedinUrl('');
      setChallenges('');
      setKeyLearnings('');
      setFutureImprovements('');
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit project');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const newCustom: CustomProjectRequest = {
      id: 'cust-' + Math.random().toString(36).substring(2, 9),
      student_id: user.id,
      student_name: user.full_name || 'Student',
      internship_id: enrollments[0]?.internship_id || '1',
      title: customTitle,
      problem_statement: customProblem,
      proposed_solution: customSolution,
      technology_stack: customTech.split(',').map(t => t.trim()),
      expected_outcome: customOutcome,
      status: 'pending_approval',
      created_at: new Date().toISOString()
    };

    const all = getStoredCustomProjects();
    all.unshift(newCustom);
    saveStoredCustomProjects(all);
    setCustomProjects(all.filter(c => c.student_id === user.id));
    setShowCustomModal(false);
    setCustomTitle('');
    setCustomProblem('');
    setCustomSolution('');
    setCustomTech('');
    setCustomOutcome('');
    setSuccessMsg('Custom project proposal submitted for admin approval.');
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header & Rule Banner */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Major Projects & Deliverables</h1>
            <p className="text-sm text-slate-600">Choose from 10 predefined industry projects or propose a custom project.</p>
          </div>
          <div className="bg-indigo-50 border border-indigo-200 px-4 py-2.5 rounded-2xl flex items-center gap-3">
            <Award className="w-5 h-5 text-indigo-600 shrink-0" />
            <div className="text-xs">
              <span className="font-bold text-indigo-900 block">Completion Rule:</span>
              <span className="text-indigo-700">You must successfully complete at least <strong className="text-indigo-900">3 major projects</strong> to qualify for internship completion.</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              {approvedCount}/3
            </div>
            <div>
              <span className="text-sm font-bold text-slate-900 block">Major Projects Approved</span>
              <span className="text-xs text-slate-500">{approvedCount >= 3 ? '🎉 Minimum requirement met! You are eligible for completion.' : `Complete ${3 - Math.min(3, approvedCount)} more project(s) to unlock certification.`}</span>
            </div>
          </div>
          <button
            onClick={() => setShowCustomModal(true)}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold text-xs hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-sm"
          >
            <Plus className="w-4 h-4" /> Propose Custom Project
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm rounded-2xl font-medium flex items-center justify-between">
          <span>{successMsg}</span>
          <button onClick={() => setSuccessMsg(null)} className="text-emerald-700 font-bold hover:text-emerald-900">×</button>
        </div>
      )}

      {/* Predefined Projects Grid (10 options) */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Predefined Domain Projects (Choose 3–5)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((proj) => {
            const sub = submissions.find(s => s.project_id === proj.id);
            return (
              <div key={proj.id} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                      proj.difficulty === 'Advanced' ? 'bg-purple-50 text-purple-700' : proj.difficulty === 'Intermediate' ? 'bg-blue-50 text-blue-700' : 'bg-emerald-50 text-emerald-700'
                    }`}>
                      {proj.difficulty}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-indigo-600" /> {proj.estimated_effort}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">{proj.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{proj.description}</p>

                  <div className="space-y-1.5 pt-2">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Suggested Technologies:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.suggested_technologies.map((t, idx) => (
                        <span key={idx} className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Required Deliverables:</span>
                    <ul className="list-disc list-inside text-xs text-slate-600 space-y-0.5">
                      {proj.required_deliverables.map((d, idx) => (
                        <li key={idx}>{d}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    {sub ? (
                      <span className={`text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider ${
                        sub.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : sub.status === 'changes_requested' ? 'bg-amber-100 text-amber-800' : 'bg-indigo-100 text-indigo-800'
                      }`}>
                        Status: {sub.status.replace('_', ' ')} {sub.score ? `(${sub.score}/100)` : ''}
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-slate-500">Not started yet</span>
                    )}
                  </div>
                  <button
                    onClick={() => setActiveProjectForSubmit(proj)}
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-xs hover:bg-indigo-700 transition-colors shadow-sm"
                  >
                    {sub ? 'View / Resubmit' : 'Submit Solution'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Custom Projects Section */}
      {customProjects.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900">Your Custom Project Proposals</h3>
          <div className="space-y-3">
            {customProjects.map((cp) => (
              <div key={cp.id} className="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{cp.title}</h4>
                  <p className="text-xs text-slate-600 mt-0.5">{cp.problem_statement}</p>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                  cp.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : cp.status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {cp.status.replace('_', ' ')}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBMISSION MODAL */}
      {activeProjectForSubmit && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">Major Project Submission</span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">{activeProjectForSubmit.title}</h3>
              </div>
              <button onClick={() => setActiveProjectForSubmit(null)} className="text-slate-400 hover:text-slate-600 text-xl font-bold">×</button>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl font-medium">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmitProject} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Problem Statement / Objectives *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Describe the problem your project solves..."
                  value={problemStatement}
                  onChange={e => setProblemStatement(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Solution Description *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Explain your architectural implementation and features..."
                  value={solutionDesc}
                  onChange={e => setSolutionDesc(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Technologies Used (Comma separated) *</label>
                  <input
                    type="text"
                    required
                    value={techUsed}
                    onChange={e => setTechUsed(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">GitHub Repository URL *</label>
                  <input
                    type="url"
                    required
                    placeholder="https://github.com/username/repo"
                    value={githubUrl}
                    onChange={e => setGithubUrl(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Live / Deployed Project URL (Vercel Preferred)</label>
                  <input
                    type="url"
                    placeholder="https://project.vercel.app"
                    value={liveUrl}
                    onChange={e => setLiveUrl(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">Vercel is preferred for web apps where applicable.</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">LinkedIn Post Showcase URL *</label>
                  <input
                    type="url"
                    required
                    placeholder="https://linkedin.com/posts/username_project"
                    value={linkedinUrl}
                    onChange={e => setLinkedinUrl(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">Publish a professional LinkedIn post about your project.</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Challenges Faced & How You Overcame Them *</label>
                <textarea
                  required
                  rows={2}
                  value={challenges}
                  onChange={e => setChallenges(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Key Learnings *</label>
                <textarea
                  required
                  rows={2}
                  value={keyLearnings}
                  onChange={e => setKeyLearnings(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProjectForSubmit(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 shadow-md shadow-indigo-200 disabled:opacity-50"
                >
                  {submitting ? 'Submitting...' : 'Submit Deliverables'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CUSTOM PROJECT PROPOSAL MODAL */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6 my-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-bold text-slate-900">Propose a Custom Project</h3>
              <button onClick={() => setShowCustomModal(false)} className="text-slate-400 hover:text-slate-600 text-xl font-bold">×</button>
            </div>

            <form onSubmit={handleCustomSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  value={customTitle}
                  onChange={e => setCustomTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Problem Statement *</label>
                <textarea
                  required
                  rows={2}
                  value={customProblem}
                  onChange={e => setCustomProblem(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Proposed Solution *</label>
                <textarea
                  required
                  rows={2}
                  value={customSolution}
                  onChange={e => setCustomSolution(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Technology Stack (Comma separated) *</label>
                <input
                  type="text"
                  required
                  value={customTech}
                  onChange={e => setCustomTech(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Expected Outcome *</label>
                <input
                  type="text"
                  required
                  value={customOutcome}
                  onChange={e => setCustomOutcome(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowCustomModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 shadow-sm"
                >
                  Submit Proposal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
