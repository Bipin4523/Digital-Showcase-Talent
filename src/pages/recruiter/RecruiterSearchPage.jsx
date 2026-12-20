import { useMemo, useState } from 'react';
import { Search, RotateCcw, Users } from 'lucide-react';
import { RecruiterShell } from '../../components/recruiter/RecruiterShell';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { StudentCard } from '../../components/common/StudentCard';
import { EmptyState } from '../../components/common/EmptyState';
import { FormField, inputClassName } from '../../components/common/FormField';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const INITIAL_FILTERS = {
  keyword: '',
  college: '',
  branch: '',
  graduationYear: '',
  minCgpa: '',
  language: '',
  skill: '',
  minLeetcode: '',
  minRepos: '',
  minCerts: '',
  sortBy: 'cgpa',
};

export function RecruiterSearchPage() {
  useDocumentTitle('Search Candidates');
  const { currentUser } = useAuth();
  const { students, projects, certifications, toggleSaveStudent, toggleShortlistStudent } = useData();
  const { toast } = useToast();
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const savedSet = useMemo(
    () => new Set(currentUser?.savedStudentIds || []),
    [currentUser?.savedStudentIds]
  );
  const shortlistSet = useMemo(
    () => new Set((currentUser?.shortlist || []).map((i) => i.studentId)),
    [currentUser?.shortlist]
  );

  const colleges = useMemo(
    () => Array.from(new Set(students.map((s) => s.college).filter(Boolean))).sort(),
    [students]
  );
  const branches = useMemo(
    () => Array.from(new Set(students.map((s) => s.branch).filter(Boolean))).sort(),
    [students]
  );
  const years = useMemo(
    () => Array.from(new Set(students.map((s) => s.graduationYear).filter(Boolean))).sort(),
    [students]
  );
  const languages = useMemo(() => {
    const set = new Set();
    students.forEach((s) => {
      (s.skills || []).forEach((sk) => {
        if (sk.category === 'Programming Languages') set.add(sk.name);
      });
      (s.github?.languages || []).forEach((l) => set.add(l.name));
    });
    return Array.from(set).sort();
  }, [students]);

  const results = useMemo(() => {
    const kw = filters.keyword.trim().toLowerCase();
    const skillKw = filters.skill.trim().toLowerCase();

    const matched = students.filter((s) => {
      const stuCertCount = certifications.filter((c) => c.studentId === s.id).length;

      if (kw) {
        const hay = [
          s.fullName,
          s.college,
          s.branch,
          s.headline,
          s.bio,
          ...(s.skills || []).map((sk) => sk.name),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      if (filters.college && s.college !== filters.college) return false;
      if (filters.branch && s.branch !== filters.branch) return false;
      if (filters.graduationYear && String(s.graduationYear) !== String(filters.graduationYear)) {
        return false;
      }
      if (filters.minCgpa && Number(s.cgpa || 0) < Number(filters.minCgpa)) return false;
      if (filters.language) {
        const hasLangSkill = (s.skills || []).some(
          (sk) => sk.name.toLowerCase() === filters.language.toLowerCase()
        );
        const hasGhLang = (s.github?.languages || []).some(
          (l) => l.name.toLowerCase() === filters.language.toLowerCase()
        );
        if (!hasLangSkill && !hasGhLang) return false;
      }
      if (skillKw) {
        const hasSkill = (s.skills || []).some((sk) => sk.name.toLowerCase().includes(skillKw));
        if (!hasSkill) return false;
      }
      if (
        filters.minLeetcode &&
        (s.codingProfiles?.leetcode?.totalSolved || 0) < Number(filters.minLeetcode)
      ) {
        return false;
      }
      if (filters.minRepos && (s.github?.publicRepos || 0) < Number(filters.minRepos)) {
        return false;
      }
      if (filters.minCerts && stuCertCount < Number(filters.minCerts)) return false;

      return true;
    });

    if (filters.sortBy === 'cgpa') {
      return [...matched].sort((a, b) => Number(b.cgpa || 0) - Number(a.cgpa || 0));
    }
    if (filters.sortBy === 'leetcode') {
      return [...matched].sort(
        (a, b) =>
          (b.codingProfiles?.leetcode?.totalSolved || 0) -
          (a.codingProfiles?.leetcode?.totalSolved || 0)
      );
    }
    if (filters.sortBy === 'repos') {
      return [...matched].sort((a, b) => (b.github?.publicRepos || 0) - (a.github?.publicRepos || 0));
    }
    if (filters.sortBy === 'certs') {
      return [...matched].sort(
        (a, b) =>
          certifications.filter((c) => c.studentId === b.id).length -
          certifications.filter((c) => c.studentId === a.id).length
      );
    }
    return matched;
  }, [students, certifications, filters]);

  if (!currentUser) return null;

  const setFilter = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  return (
    <RecruiterShell
      title="Search Candidates"
      subtitle="Filter student talent across colleges, branches, CGPA, programming languages, skills, LeetCode, GitHub & certifications."
    >
      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            Candidate Filters
          </p>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-500">
              <strong className="font-mono text-violet-600 dark:text-violet-400">
                {results.length}
              </strong>{' '}
              matching candidates
            </span>
            <Button
              size="xs"
              variant="ghost"
              onClick={() => setFilters(INITIAL_FILTERS)}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </Button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          <FormField label="Search Keyword" className="lg:col-span-2">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={filters.keyword}
                onChange={(e) => setFilter('keyword', e.target.value)}
                placeholder="Name, college, headline, or keyword..."
                className={`${inputClassName} pl-10`}
              />
            </div>
          </FormField>

          <FormField label="College">
            <select
              value={filters.college}
              onChange={(e) => setFilter('college', e.target.value)}
              className={inputClassName}
            >
              <option value="">All Colleges</option>
              {colleges.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Branch">
            <select
              value={filters.branch}
              onChange={(e) => setFilter('branch', e.target.value)}
              className={inputClassName}
            >
              <option value="">All Branches</option>
              {branches.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Graduation Year">
            <select
              value={filters.graduationYear}
              onChange={(e) => setFilter('graduationYear', e.target.value)}
              className={inputClassName}
            >
              <option value="">Any Year</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Minimum CGPA">
            <input
              type="number"
              step="0.1"
              min="0"
              max="10"
              value={filters.minCgpa}
              onChange={(e) => setFilter('minCgpa', e.target.value)}
              placeholder="e.g. 8.5"
              className={inputClassName}
            />
          </FormField>

          <FormField label="Programming Language">
            <select
              value={filters.language}
              onChange={(e) => setFilter('language', e.target.value)}
              className={inputClassName}
            >
              <option value="">Any Language</option>
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Technical Skill Contains">
            <input
              type="text"
              value={filters.skill}
              onChange={(e) => setFilter('skill', e.target.value)}
              placeholder="e.g. React, Docker, Kafka"
              className={inputClassName}
            />
          </FormField>

          <FormField label="Min LeetCode Solved">
            <input
              type="number"
              min="0"
              value={filters.minLeetcode}
              onChange={(e) => setFilter('minLeetcode', e.target.value)}
              placeholder="e.g. 300"
              className={inputClassName}
            />
          </FormField>

          <FormField label="Min GitHub Repos">
            <input
              type="number"
              min="0"
              value={filters.minRepos}
              onChange={(e) => setFilter('minRepos', e.target.value)}
              placeholder="e.g. 20"
              className={inputClassName}
            />
          </FormField>

          <FormField label="Min Certifications">
            <input
              type="number"
              min="0"
              value={filters.minCerts}
              onChange={(e) => setFilter('minCerts', e.target.value)}
              placeholder="e.g. 2"
              className={inputClassName}
            />
          </FormField>

          <FormField label="Sort Results By">
            <select
              value={filters.sortBy}
              onChange={(e) => setFilter('sortBy', e.target.value)}
              className={inputClassName}
            >
              <option value="cgpa">CGPA (High to Low)</option>
              <option value="leetcode">LeetCode Problems Solved</option>
              <option value="repos">GitHub Public Repos</option>
              <option value="certs">Certifications Count</option>
            </select>
          </FormField>
        </div>
      </Card>

      {results.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={Users}
            title="No candidates match those criteria"
            description="Try relaxing your CGPA, LeetCode, or repository minimums to broaden the candidate pool."
            actionLabel="Clear All Filters"
            onAction={() => setFilters(INITIAL_FILTERS)}
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {results.map((stu) => (
            <StudentCard
              key={stu.id}
              student={stu}
              projectCount={projects.filter((p) => p.studentId === stu.id).length}
              certCount={certifications.filter((c) => c.studentId === stu.id).length}
              profileLink={`/recruiter-dashboard/candidate/${stu.slug}`}
              showRecruiterActions
              isSaved={savedSet.has(stu.id)}
              isShortlisted={shortlistSet.has(stu.id)}
              onToggleSave={(id) => {
                const wasSaved = savedSet.has(id);
                toggleSaveStudent(currentUser.id, id);
                toast.success(wasSaved ? 'Removed from Saved' : 'Saved candidate profile!');
              }}
              onToggleShortlist={(id) => {
                const wasShortlisted = shortlistSet.has(id);
                toggleShortlistStudent(currentUser.id, id);
                toast.success(wasShortlisted ? 'Removed from Shortlist' : 'Added to Shortlist!');
              }}
            />
          ))}
        </div>
      )}
    </RecruiterShell>
  );
}
