import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X, Users } from 'lucide-react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { StudentCard } from '../../components/common/StudentCard';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { useData } from '../../context/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { inputClassName } from '../../components/common/FormField';

export function ExploreStudentsPage() {
  useDocumentTitle('Explore Students');
  const { students, projects, certifications } = useData();

  const [query, setQuery] = useState('');
  const [branchFilter, setBranchFilter] = useState('');
  const [gradYearFilter, setGradYearFilter] = useState('');
  const [minCgpa, setMinCgpa] = useState('');
  const [sortBy, setSortBy] = useState('recent');

  const branches = useMemo(
    () => Array.from(new Set(students.map((s) => s.branch).filter(Boolean))).sort(),
    [students]
  );
  const gradYears = useMemo(
    () => Array.from(new Set(students.map((s) => s.graduationYear).filter(Boolean))).sort(),
    [students]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = students.filter((s) => {
      if (q) {
        const hay = [
          s.fullName,
          s.college,
          s.branch,
          s.headline,
          s.location,
          ...(s.skills || []).map((sk) => sk.name),
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (branchFilter && s.branch !== branchFilter) return false;
      if (gradYearFilter && String(s.graduationYear) !== String(gradYearFilter)) return false;
      if (minCgpa && Number(s.cgpa || 0) < Number(minCgpa)) return false;
      return true;
    });

    if (sortBy === 'cgpa') {
      return [...list].sort((a, b) => Number(b.cgpa || 0) - Number(a.cgpa || 0));
    }
    if (sortBy === 'leetcode') {
      return [...list].sort(
        (a, b) =>
          (b.codingProfiles?.leetcode?.totalSolved || 0) -
          (a.codingProfiles?.leetcode?.totalSolved || 0)
      );
    }
    if (sortBy === 'github') {
      return [...list].sort((a, b) => (b.github?.publicRepos || 0) - (a.github?.publicRepos || 0));
    }
    return list;
  }, [students, query, branchFilter, gradYearFilter, minCgpa, sortBy]);

  const clearAll = () => {
    setQuery('');
    setBranchFilter('');
    setGradYearFilter('');
    setMinCgpa('');
    setSortBy('recent');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Badge tone="blue">Public Talent Directory</Badge>
            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Explore Digital Showcase Portfolios
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Browse publicly accessible student profiles across engineering colleges, coding
              platforms, and project showcases.
            </p>
          </div>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            Showing <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{filtered.length}</span> of{' '}
            {students.length} students
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-4">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, college, or skill (e.g. React, Python)..."
                className={`${inputClassName} pl-10`}
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
                className={inputClassName}
                aria-label="Filter by branch"
              >
                <option value="">All Branches</option>
                {branches.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                value={gradYearFilter}
                onChange={(e) => setGradYearFilter(e.target.value)}
                className={inputClassName}
                aria-label="Filter by graduation year"
              >
                <option value="">All Years</option>
                {gradYears.map((y) => (
                  <option key={y} value={y}>
                    Class of {y}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-1">
              <input
                type="number"
                step="0.1"
                min="0"
                max="10"
                value={minCgpa}
                onChange={(e) => setMinCgpa(e.target.value)}
                placeholder="Min CGPA"
                className={inputClassName}
                aria-label="Minimum CGPA"
              />
            </div>

            <div className="flex items-center gap-2 md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={inputClassName}
                aria-label="Sort students"
              >
                <option value="recent">Sort: Default</option>
                <option value="cgpa">Sort: CGPA High-Low</option>
                <option value="leetcode">Sort: LeetCode Solved</option>
                <option value="github">Sort: GitHub Repos</option>
              </select>
              {(query || branchFilter || gradYearFilter || minCgpa) && (
                <Button variant="ghost" size="sm" onClick={clearAll} title="Reset filters">
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              icon={Users}
              title="No matching student profiles"
              description="Try widening your CGPA threshold, clearing the branch filter, or searching a broader skill keyword."
              actionLabel="Reset All Filters"
              onAction={clearAll}
            />
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((stu) => (
              <StudentCard
                key={stu.id}
                student={stu}
                projectCount={projects.filter((p) => p.studentId === stu.id).length}
                certCount={certifications.filter((c) => c.studentId === stu.id).length}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
