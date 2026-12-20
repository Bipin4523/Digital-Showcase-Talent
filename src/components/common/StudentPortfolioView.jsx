import { useState } from 'react';
import {
  Award,
  Code2,
  Download,
  ExternalLink,
  Eye,
  FolderGit2,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Share2,
  Star,
  GitFork,
  Trophy,
  Calendar,
  Building,
  FileText,
} from 'lucide-react';
import { Card } from './Card';
import { Badge, SelfReportedBadge } from './Badge';
import { Button } from './Button';
import { Modal } from './Modal';
import { DEFAULT_VISIBILITY, SKILL_CATEGORIES } from '../../data/mockStudents';
import { useToast } from '../../context/ToastContext';
import { formatDate, formatFullDate } from '../../utils/formatters';

export function StudentPortfolioView({
  student,
  projects = [],
  certifications = [],
  respectVisibility = true,
  topBanner = null,
}) {
  const { toast } = useToast();
  const [previewCert, setPreviewCert] = useState(null);

  if (!student) return null;

  const vis = respectVisibility
    ? { ...DEFAULT_VISIBILITY, ...(student.visibility || {}) }
    : Object.keys(DEFAULT_VISIBILITY).reduce((acc, k) => ({ ...acc, [k]: true }), {});

  const cp = student.codingProfiles || {};
  const gh = student.github || {};
  const resume = student.resume || {};

  const handleShare = () => {
    const url = `${window.location.origin}/student/${student.slug}`;
    navigator.clipboard?.writeText(url);
    toast.success('Public profile URL copied to clipboard!');
  };

  const handleResumeDownload = () => {
    if (resume.dataUrl) {
      const a = document.createElement('a');
      a.href = resume.dataUrl;
      a.download = resume.fileName || `${student.slug}-resume.pdf`;
      a.click();
      toast.success('Downloading uploaded resume PDF...');
    } else {
      toast.info('Opening printable Digital Showcase resume view...');
      window.print();
    }
  };

  const heatColor = (val) => {
    if (val >= 6) return 'bg-emerald-600 dark:bg-emerald-400';
    if (val >= 4) return 'bg-emerald-500/80 dark:bg-emerald-500';
    if (val >= 2) return 'bg-emerald-300 dark:bg-emerald-700';
    if (val >= 1) return 'bg-emerald-100 dark:bg-emerald-900/70';
    return 'bg-slate-100 dark:bg-slate-800';
  };

  return (
    <div className="space-y-6">
      {topBanner}

      {/* PROFILE HEADER */}
      <Card className="overflow-hidden p-0">
        <div className="h-28 bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 sm:h-32" />
        <div className="px-6 pb-6">
          <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-wrap items-end gap-4">
              <img
                src={student.avatar}
                alt={student.fullName}
                className="h-24 w-24 rounded-2xl border-4 border-white bg-white object-cover shadow-md dark:border-slate-900 dark:bg-slate-900"
              />
              <div className="pt-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {student.fullName}
                  </h1>
                  <Badge tone="blue">Class of {student.graduationYear}</Badge>
                </div>
                <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                  {student.headline || `${student.branch} Student`}
                </p>
              </div>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2.5">
              <Button size="sm" variant="outline" onClick={handleShare}>
                <Share2 className="h-4 w-4" />
                Share Profile
              </Button>
              {vis.resume && (
                <Button size="sm" onClick={handleResumeDownload}>
                  <Download className="h-4 w-4" />
                  {resume.dataUrl ? 'Download Resume' : 'Print / Save Resume'}
                </Button>
              )}
            </div>
          </div>

          {/* Contact & Social Strip */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
            {student.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                {student.location}
              </span>
            )}
            {vis.email && student.email && (
              <a
                href={`mailto:${student.email}`}
                className="inline-flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400"
              >
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                {student.email}
              </a>
            )}
            {vis.phone && student.phone && (
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-slate-400" />
                {student.phone}
              </span>
            )}
            {student.linkedinUrl && (
              <a
                href={student.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            )}
            {student.portfolioUrl && (
              <a
                href={student.portfolioUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-violet-600 hover:underline dark:text-violet-400"
              >
                <Globe className="h-3.5 w-3.5" />
                Portfolio
              </a>
            )}
            {vis.github && gh.profileUrl && (
              <a
                href={gh.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:underline dark:text-slate-200"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}
          </div>
        </div>
      </Card>

      {/* ABOUT & ACADEMICS */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className={vis.academics ? 'lg:col-span-7 p-6' : 'lg:col-span-12 p-6'}>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">About</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {student.bio || 'No bio added yet.'}
          </p>
        </Card>

        {vis.academics && (
          <Card className="lg:col-span-5 p-6">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
                <GraduationCap className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                Academic Information
              </h2>
              {vis.cgpa && student.cgpa !== '' && (
                <Badge tone="blue" className="font-mono font-bold">
                  CGPA {Number(student.cgpa).toFixed(2)}
                </Badge>
              )}
            </div>
            <p className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
              {student.college}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {student.degree || 'B.Tech'} • {student.branch} • {student.semester}
            </p>

            {(student.academicAchievements || []).length > 0 && (
              <ul className="mt-3 space-y-1 text-xs text-slate-600 dark:text-slate-300">
                {student.academicAchievements.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        )}
      </div>

      {/* TECHNICAL SKILLS */}
      {vis.skills && (student.skills || []).length > 0 && (
        <Card className="p-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Technical Skills</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((category) => {
              const items = student.skills.filter((sk) => sk.category === category);
              if (items.length === 0) return null;
              return (
                <div
                  key={category}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {category}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {items.map((sk) => (
                      <Badge key={sk.id} tone="slate">
                        {sk.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* PROJECTS */}
      {vis.projects && (
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <FolderGit2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              Projects Showcase ({projects.length})
            </h2>
          </div>

          {projects.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">No projects published yet.</p>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="relative h-40 w-full overflow-hidden border-b border-slate-200 dark:border-slate-800">
                    <img src={proj.image} alt={proj.title} className="h-full w-full object-cover" />
                    <div className="absolute top-3 right-3">
                      <Badge tone={proj.status === 'Featured' ? 'violet' : 'emerald'}>
                        {proj.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {proj.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {proj.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {(proj.technologies || []).map((t) => (
                          <Badge key={t} tone="slate">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-4 border-t border-slate-200/70 pt-3 text-xs font-semibold dark:border-slate-800">
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-slate-700 hover:text-blue-600 dark:text-slate-300"
                        >
                          <Github className="h-3.5 w-3.5" />
                          Code
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-blue-600 hover:underline dark:text-blue-400"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* CODING ACHIEVEMENTS */}
      {vis.codingProfiles && (
        <Card className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Code2 className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              Coding Achievements
            </h2>
            <SelfReportedBadge />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cp.leetcode?.username && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">LeetCode</span>
                  <span className="font-mono text-xs text-slate-500">@{cp.leetcode.username}</span>
                </div>
                <p className="mt-2 font-mono text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {cp.leetcode.totalSolved} Solved
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Easy {cp.leetcode.easy} · Med {cp.leetcode.medium} · Hard {cp.leetcode.hard}
                </p>
                <p className="mt-1 font-mono text-xs text-slate-600 dark:text-slate-300">
                  Rating: {cp.leetcode.rating} · Rank #{cp.leetcode.globalRanking?.toLocaleString()}
                </p>
              </div>
            )}

            {cp.codeforces?.username && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">Codeforces</span>
                  <span className="font-mono text-xs text-slate-500">@{cp.codeforces.username}</span>
                </div>
                <p className="mt-2 font-mono text-2xl font-bold text-violet-600 dark:text-violet-400">
                  {cp.codeforces.currentRating}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Rank: {cp.codeforces.rank || 'Rated'} · Max {cp.codeforces.maxRating}
                </p>
                <p className="mt-1 font-mono text-xs text-slate-600 dark:text-slate-300">
                  {cp.codeforces.problemsSolved} problems solved
                </p>
              </div>
            )}

            {cp.codechef?.username && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">CodeChef</span>
                  <span className="font-mono text-xs text-slate-500">@{cp.codechef.username}</span>
                </div>
                <p className="mt-2 font-mono text-2xl font-bold text-amber-600 dark:text-amber-400">
                  {cp.codechef.currentRating} ({cp.codechef.stars}★)
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Highest: {cp.codechef.highestRating} · Rank #{cp.codechef.globalRanking}
                </p>
              </div>
            )}

            {cp.hackerrank?.username && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">HackerRank</span>
                  <span className="font-mono text-xs text-slate-500">@{cp.hackerrank.username}</span>
                </div>
                <p className="mt-2 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {cp.hackerrank.stars}★ · {cp.hackerrank.badges} Badges
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Skill Score: {cp.hackerrank.skillScore} · {cp.hackerrank.certifications} Certs
                </p>
              </div>
            )}

            {cp.gfg?.username && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    GeeksforGeeks
                  </span>
                  <span className="font-mono text-xs text-slate-500">@{cp.gfg.username}</span>
                </div>
                <p className="mt-2 font-mono text-2xl font-bold text-green-600 dark:text-green-400">
                  {cp.gfg.problemsSolved} Solved
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Coding Score: {cp.gfg.codingScore} · Institute Rank #{cp.gfg.instituteRank}
                </p>
              </div>
            )}
          </div>
        </Card>
      )}

      {/* GITHUB STATISTICS */}
      {vis.github && gh.username && (
        <Card className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Github className="h-4 w-4" />
              GitHub Statistics (@{gh.username})
            </h2>
            <SelfReportedBadge label="Manual Entry • API Ready" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40">
              <p className="text-xs text-slate-500">Public Repos</p>
              <p className="font-mono text-xl font-bold text-slate-900 dark:text-white">
                {gh.publicRepos}
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40">
              <p className="text-xs text-slate-500">Followers</p>
              <p className="font-mono text-xl font-bold text-slate-900 dark:text-white">
                {gh.followers}
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40">
              <p className="text-xs text-slate-500">Following</p>
              <p className="font-mono text-xl font-bold text-slate-900 dark:text-white">
                {gh.following}
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40">
              <p className="text-xs text-slate-500">Contributions (Est.)</p>
              <p className="font-mono text-xl font-bold text-slate-900 dark:text-white">
                {gh.totalContributions}
              </p>
            </div>
          </div>

          {gh.heatmap && (
            <div className="mt-5 overflow-x-auto">
              <p className="mb-2 text-xs font-medium text-slate-500">
                Contributions Graph Placeholder
              </p>
              <div className="inline-flex gap-1.5">
                {gh.heatmap.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1.5">
                    {week.map((val, dIdx) => (
                      <div key={dIdx} className={`h-3 w-3 rounded-[2px] ${heatColor(val)}`} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {(gh.popularRepos || []).length > 0 && (
            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
              {gh.popularRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.url || gh.profileUrl || '#'}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-slate-200 p-3.5 transition hover:border-blue-400 dark:border-slate-800 dark:hover:border-blue-600"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                      {repo.name}
                    </span>
                    <Badge tone="slate">{repo.language}</Badge>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">
                    {repo.description}
                  </p>
                  <div className="mt-2.5 flex items-center gap-3 font-mono text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3 text-amber-500" /> {repo.stars}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3 w-3" /> {repo.forks}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </Card>
      )}

      {/* CERTIFICATIONS & ACHIEVEMENTS */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {vis.certifications && (
          <Card className="p-6">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Award className="h-4 w-4 text-violet-600 dark:text-violet-400" />
              Certifications ({certifications.length})
            </h2>
            {certifications.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">No certifications listed yet.</p>
            ) : (
              <div className="mt-4 space-y-3">
                {certifications.map((c) => (
                  <div
                    key={c.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{c.title}</p>
                      <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                        {c.issuer}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-500">
                        Issued {formatDate(c.issueDate)}
                        {c.credentialId ? ` • ID: ${c.credentialId}` : ''}
                      </p>
                    </div>
                    <div className="no-print flex shrink-0 items-center gap-1.5">
                      <Button size="xs" variant="outline" onClick={() => setPreviewCert(c)}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      {c.verificationUrl && (
                        <a href={c.verificationUrl} target="_blank" rel="noreferrer">
                          <Button size="xs" variant="ghost">
                            <ExternalLink className="h-3 w-3" />
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}

        {vis.achievements && (
          <Card className="p-6">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Trophy className="h-4 w-4 text-amber-500" />
              Achievements &amp; Experience ({(student.achievements || []).length})
            </h2>
            {(student.achievements || []).length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">No achievements listed yet.</p>
            ) : (
              <div className="mt-4 space-y-3">
                {student.achievements.map((ach) => (
                  <div
                    key={ach.id}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge tone="blue">{ach.category}</Badge>
                      {ach.date && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                          <Calendar className="h-3 w-3" />
                          {ach.date}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
                      {ach.title}
                    </p>
                    <p className="flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                      <Building className="h-3 w-3 text-slate-400" />
                      {ach.organization}
                    </p>
                    {ach.outcome && (
                      <p className="mt-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        {ach.outcome}
                      </p>
                    )}
                    {ach.description && (
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {ach.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}
      </div>

      {/* RESUME CARD */}
      {vis.resume && (
        <Card className="no-print flex flex-wrap items-center justify-between gap-4 p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Candidate Resume
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {resume.fileName
                  ? `${resume.fileName} ready for download`
                  : 'Printable Digital Showcase resume ready'}
              </p>
            </div>
          </div>
          <Button size="sm" onClick={handleResumeDownload}>
            <Download className="h-4 w-4" />
            {resume.dataUrl ? 'Download Resume PDF' : 'Download / Print Resume'}
          </Button>
        </Card>
      )}

      {/* Certificate Preview Modal */}
      <Modal
        isOpen={Boolean(previewCert)}
        onClose={() => setPreviewCert(null)}
        title={previewCert?.title || 'Credential Preview'}
        subtitle={previewCert ? `${previewCert.issuer} • ${formatFullDate(previewCert.issueDate)}` : ''}
      >
        {previewCert && (
          <div className="space-y-4">
            {previewCert.fileDataUrl ? (
              previewCert.fileType === 'pdf' ? (
                <iframe
                  src={previewCert.fileDataUrl}
                  title={previewCert.title}
                  className="h-80 w-full rounded-xl border border-slate-200 dark:border-slate-700"
                />
              ) : (
                <img
                  src={previewCert.fileDataUrl}
                  alt={previewCert.title}
                  className="max-h-80 w-full rounded-xl border border-slate-200 object-contain dark:border-slate-700"
                />
              )
            ) : (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center dark:border-slate-800 dark:bg-slate-800/50">
                <Award className="mx-auto h-10 w-10 text-blue-600 dark:text-blue-400" />
                <h4 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                  {previewCert.title}
                </h4>
                <p className="text-xs text-slate-500">{previewCert.issuer}</p>
                {previewCert.credentialId && (
                  <p className="mt-2 font-mono text-xs text-slate-600 dark:text-slate-300">
                    Credential ID: {previewCert.credentialId}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
