import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BarChart3,
  Briefcase,
  Code2,
  Compass,
  FileCheck2,
  FolderGit2,
  Github,
  GraduationCap,
  Layers,
  Search,
  Sparkles,
  UserPlus,
  CheckCircle2,
} from 'lucide-react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Button } from '../../components/common/Button';
import { Badge, SelfReportedBadge } from '../../components/common/Badge';
import { Card } from '../../components/common/Card';
import { StudentCard } from '../../components/common/StudentCard';
import { useData } from '../../context/DataContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const FEATURES = [
  {
    icon: Layers,
    title: 'Student Digital Portfolio',
    description:
      'Replace static one-page PDFs with a living public URL showcasing academics, skills, internships, and projects.',
    accent: 'text-blue-600 bg-blue-50 dark:bg-blue-950/60 dark:text-blue-400',
  },
  {
    icon: Code2,
    title: 'Coding Platform Integration',
    description:
      'Consolidate LeetCode, HackerRank, CodeChef, Codeforces, and GeeksforGeeks milestones in one clean breakdown.',
    accent: 'text-violet-600 bg-violet-50 dark:bg-violet-950/60 dark:text-violet-400',
  },
  {
    icon: Github,
    title: 'GitHub Showcase',
    description:
      'Highlight repositories, primary programming languages, stars, and open-source momentum with API-ready structure.',
    accent: 'text-slate-800 bg-slate-100 dark:bg-slate-800 dark:text-slate-200',
  },
  {
    icon: Award,
    title: 'Certifications Management',
    description:
      'Store certificate images or PDFs alongside credential IDs, issuing organizations, and verification links.',
    accent: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400',
  },
  {
    icon: Search,
    title: 'Recruiter Discovery',
    description:
      'Enable hiring teams to filter candidates by CGPA, branch, skills, coding scores, and shortlist top talent.',
    accent: 'text-amber-600 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400',
  },
  {
    icon: BarChart3,
    title: 'Performance Analytics',
    description:
      'Track profile completion, problem difficulty distributions, and skill balance with clear interactive charts.',
    accent: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 dark:text-indigo-400',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Create your profile.',
    description: 'Sign up as a student in seconds and set up your academic identity and public URL.',
    icon: UserPlus,
  },
  {
    step: '02',
    title: 'Add your achievements.',
    description: 'Upload projects, certifications, internships, hackathons, and technical skills.',
    icon: FileCheck2,
  },
  {
    step: '03',
    title: 'Connect coding platforms.',
    description: 'Record your LeetCode, CodeChef, Codeforces, HackerRank, GfG, and GitHub stats.',
    icon: Code2,
  },
  {
    step: '04',
    title: 'Showcase your capabilities.',
    description: 'Control section visibility and share your /student/your-name portfolio link.',
    icon: FolderGit2,
  },
  {
    step: '05',
    title: 'Get discovered by recruiters.',
    description: 'Hiring teams filter, evaluate, annotate, and shortlist candidates effortlessly.',
    icon: Briefcase,
  },
];

export function LandingPage() {
  useDocumentTitle('');
  const { students, projects, certifications } = useData();

  const featuredStudents = students.slice(0, 6);
  const flagship = students[0];

  const stats = [
    { label: 'Student Portfolios (Demo)', value: `${students.length * 150}+`, detail: `${students.length} interactive sample profiles` },
    { label: 'Showcased Projects', value: `${projects.length * 120}+`, detail: 'Full-stack, AI/ML & Systems' },
    { label: 'Certifications Logged', value: `${certifications.length * 95}+`, detail: 'Cloud, Security & Engineering' },
    { label: 'Hiring Partners (Demo)', value: '85+', detail: 'Tech Startups & Campus Teams' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B1120] dark:text-slate-100">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-slate-950">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>One Platform. Every Achievement. Your Digital Identity.</span>
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.1] dark:text-white">
              Your Achievements Deserve More Than a Resume.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              Build your digital identity, showcase your skills, track your coding achievements and
              connect with opportunities.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link to="/register/student">
                <Button size="lg" variant="primary">
                  <GraduationCap className="h-5 w-5" />
                  Create Student Profile
                </Button>
              </Link>
              <Link to="/explore">
                <Button size="lg" variant="outline">
                  <Compass className="h-5 w-5" />
                  Explore Digital Showcase
                </Button>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Public Portfolio URLs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                5 Coding Platforms + GitHub
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Dedicated Recruiter Suite
              </span>
            </div>
          </div>

          {/* Right Product Preview Card */}
          <div className="lg:col-span-6">
            {flagship && (
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-xl dark:border-slate-800 dark:bg-slate-900/90 sm:p-6">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 rounded-md bg-white px-2.5 py-0.5 font-mono text-[11px] text-slate-500 border border-slate-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400">
                      digitalshowcase.app/student/{flagship.slug}
                    </span>
                  </div>
                  <SelfReportedBadge label="Live Prototype Preview" />
                </div>

                <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={flagship.avatar}
                        alt={flagship.fullName}
                        className="h-14 w-14 rounded-xl border border-slate-200 object-cover dark:border-slate-700"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                            {flagship.fullName}
                          </h2>
                          <Badge tone="blue">Class of {flagship.graduationYear}</Badge>
                        </div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {flagship.college} • {flagship.branch}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-lg font-bold text-blue-600 dark:text-blue-400">
                        {flagship.cgpa}
                      </span>
                      <p className="text-[11px] text-slate-500">CGPA / 10.0</p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-3">
                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900">
                      <p className="text-[11px] text-slate-500">LeetCode Solved</p>
                      <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 dark:text-white">
                        {flagship.codingProfiles?.leetcode?.totalSolved}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        Rating {flagship.codingProfiles?.leetcode?.rating}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900">
                      <p className="text-[11px] text-slate-500">GitHub Repos</p>
                      <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 dark:text-white">
                        {flagship.github?.publicRepos}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {flagship.github?.followers} followers
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900">
                      <p className="text-[11px] text-slate-500">Projects & Certs</p>
                      <p className="mt-0.5 font-mono text-lg font-bold text-slate-900 dark:text-white">
                        {projects.filter((p) => p.studentId === flagship.id).length} /{' '}
                        {certifications.filter((c) => c.studentId === flagship.id).length}
                      </p>
                      <p className="text-[10px] text-slate-400">Showcased</p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {flagship.skills.slice(0, 6).map((sk) => (
                      <Badge key={sk.id} tone="slate">
                        {sk.name}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                    <Link
                      to={`/student/${flagship.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Inspect Bipin’s Public Profile
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/login/recruiter"
                      className="text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                    >
                      Recruiter Demo →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PLATFORM STATISTICS */}
      <section className="border-b border-slate-200 bg-slate-50/70 py-12 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              Platform Snapshot (Sample Demonstration Metrics)
            </span>
            <Badge tone="violet">Prototype Data Loaded</Badge>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((st) => (
              <Card key={st.label} className="p-5">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{st.label}</p>
                <p className="mt-1.5 font-mono text-2xl font-bold text-slate-900 dark:text-white">
                  {st.value}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{st.detail}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Badge tone="blue">Platform Capabilities</Badge>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Everything students build, unified for hiring teams.
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Designed with the clarity of modern developer tools so every project, rating, and
              credential speaks for itself.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <Card key={feat.title} hover className="p-6">
                  <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${feat.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {feat.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="border-y border-slate-200 bg-white py-16 sm:py-20 dark:border-slate-800 dark:bg-slate-950"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <Badge tone="violet">How It Works</Badge>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              From campus coursework to recruiter shortlist in 5 steps
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative flex flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                      STEP {item.step}
                    </span>
                    <Icon className="h-4 w-4 text-slate-400" />
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED STUDENT PROFILES */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge tone="emerald">Featured Portfolios</Badge>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Explore Student Digital Identities
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Click any student card to inspect their public digital portfolio without logging in.
              </p>
            </div>
            <Link to="/explore">
              <Button variant="outline" size="sm">
                View All {students.length} Students
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredStudents.map((stu) => (
              <StudentCard
                key={stu.id}
                student={stu}
                projectCount={projects.filter((p) => p.studentId === stu.id).length}
                certCount={certifications.filter((c) => c.studentId === stu.id).length}
              />
            ))}
          </div>
        </div>
      </section>

      {/* DUAL PORTAL CTA (STUDENT VS RECRUITER) */}
      <section id="about" className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="border-blue-200 bg-blue-50/40 p-7 dark:border-blue-900/60 dark:bg-blue-950/20">
              <Badge tone="blue">For Students</Badge>
              <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
                Own your narrative across every technical platform
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Build and edit your academic details, projects, certificates, coding scores, and
                resume from one intuitive workspace.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/login/student">
                  <Button variant="primary" size="sm">
                    Student Login
                  </Button>
                </Link>
                <Link to="/register/student">
                  <Button variant="outline" size="sm">
                    Register as Student
                  </Button>
                </Link>
              </div>
            </Card>

            <Card className="border-slate-800 bg-slate-900 p-7 text-white dark:border-slate-700 dark:bg-slate-900">
              <Badge tone="violet">For Recruiters</Badge>
              <h3 className="mt-3 text-xl font-bold text-white">
                Discover, filter, and shortlist verified-ready talent faster
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Filter students by CGPA, college, branch, skills, LeetCode volume, and GitHub
                repositories with personal shortlisting notes.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/login/recruiter">
                  <Button variant="secondary" size="sm">
                    Recruiter Login
                  </Button>
                </Link>
                <Link to="/register/recruiter">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-slate-700 bg-slate-800 text-white hover:bg-slate-700 hover:text-white"
                  >
                    Register as Recruiter
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
