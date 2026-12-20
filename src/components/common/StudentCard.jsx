import { Link } from 'react-router-dom';
import { Award, Code2, Github, GraduationCap, Bookmark, Star, ArrowUpRight } from 'lucide-react';
import { Card } from './Card';
import { Badge } from './Badge';
import { Button } from './Button';

export function StudentCard({
  student,
  projectCount = 0,
  certCount = 0,
  profileLink = `/student/${student.slug}`,
  showRecruiterActions = false,
  isSaved = false,
  isShortlisted = false,
  onToggleSave = null,
  onToggleShortlist = null,
}) {
  const leetcodeSolved = student.codingProfiles?.leetcode?.totalSolved || 0;
  const githubUsername = student.github?.username;
  const topSkills = (student.skills || []).slice(0, 4);
  const extraSkills = Math.max(0, (student.skills || []).length - 4);

  return (
    <Card hover className="flex h-full flex-col justify-between p-5">
      <div>
        {/* Top Row: Avatar, Name & Actions */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src={student.avatar}
              alt={student.fullName}
              className="h-12 w-12 shrink-0 rounded-xl border border-slate-200 object-cover dark:border-slate-700"
            />
            <div className="min-w-0">
              <Link
                to={profileLink}
                className="block truncate text-base font-semibold text-slate-900 transition hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
              >
                {student.fullName}
              </Link>
              <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
                {student.headline || `${student.branch} Student`}
              </p>
            </div>
          </div>

          {showRecruiterActions ? (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onToggleSave?.(student.id)}
                title={isSaved ? 'Remove from Saved' : 'Save Profile'}
                className={`rounded-lg border p-1.5 transition ${
                  isSaved
                    ? 'border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-400'
                    : 'border-slate-200 text-slate-400 hover:bg-slate-50 hover:text-slate-700 dark:border-slate-700 dark:hover:bg-slate-800'
                }`}
              >
                <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => onToggleShortlist?.(student.id)}
                title={isShortlisted ? 'Remove from Shortlist' : 'Shortlist Candidate'}
                className={`rounded-lg border p-1.5 transition ${
                  isShortlisted
                    ? 'border-violet-200 bg-violet-50 text-violet-600 dark:border-violet-800 dark:bg-violet-950/60 dark:text-violet-400'
                    : 'border-slate-200 text-slate-400 hover:bg-slate-50 hover:text-slate-700 dark:border-slate-700 dark:hover:bg-slate-800'
                }`}
              >
                <Star className={`h-4 w-4 ${isShortlisted ? 'fill-current' : ''}`} />
              </button>
            </div>
          ) : (
            <Badge tone="blue" className="shrink-0">
              Class of {student.graduationYear}
            </Badge>
          )}
        </div>

        {/* College, Branch & CGPA */}
        <div className="mt-4 space-y-1.5 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 truncate font-medium text-slate-700 dark:text-slate-200">
              <GraduationCap className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
              <span className="truncate">{student.college}</span>
            </span>
            {student.cgpa !== '' && student.cgpa !== undefined && (
              <span className="shrink-0 rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-800 shadow-2xs dark:bg-slate-900 dark:text-slate-200">
                CGPA {Number(student.cgpa).toFixed(2)}
              </span>
            )}
          </div>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            {student.degree ? `${student.degree} • ` : ''}
            {student.branch}
          </p>
        </div>

        {/* Technical Skills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {topSkills.map((sk) => (
            <span
              key={sk.id}
              className="rounded-lg border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              {sk.name}
            </span>
          ))}
          {extraSkills > 0 && (
            <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              +{extraSkills} more
            </span>
          )}
          {topSkills.length === 0 && (
            <span className="text-xs italic text-slate-400">Skills not added yet</span>
          )}
        </div>
      </div>

      {/* Bottom Stats + CTA */}
      <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300" title="GitHub handle">
            <Github className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span className="truncate font-mono text-[11px]">
              {githubUsername ? `@${githubUsername}` : '—'}
            </span>
          </div>
          <div
            className="flex items-center justify-center gap-1.5 text-slate-600 dark:text-slate-300"
            title="Self-reported LeetCode problems solved"
          >
            <Code2 className="h-3.5 w-3.5 shrink-0 text-blue-500" />
            <span className="font-mono text-[11px] font-medium">{leetcodeSolved} LC</span>
          </div>
          <div
            className="flex items-center justify-end gap-1.5 text-slate-600 dark:text-slate-300"
            title="Certifications & Projects"
          >
            <Award className="h-3.5 w-3.5 shrink-0 text-violet-500" />
            <span className="font-mono text-[11px] font-medium">
              {certCount} Certs · {projectCount} Proj
            </span>
          </div>
        </div>

        <Link to={profileLink} className="mt-4 block">
          <Button variant="outline" size="sm" className="w-full justify-between">
            <span>View Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>
    </Card>
  );
}
