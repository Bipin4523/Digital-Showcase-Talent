import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldAlert,
  Search,
  Star,
  SlidersHorizontal,
  GraduationCap,
  Building2,
} from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';
import { ThemeToggle } from '../../components/common/ThemeToggle';
import { Button } from '../../components/common/Button';
import { FormField, inputClassName } from '../../components/common/FormField';
import { Modal } from '../../components/common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { validateRecruiterRegistration, isValidEmail } from '../../utils/validators';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

function RecruiterSidePanel() {
  return (
    <div className="relative hidden flex-col justify-between overflow-hidden bg-slate-950 p-10 text-white lg:flex lg:w-[46%] lg:border-l lg:border-slate-800">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/40 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-300">
          <Building2 className="h-3.5 w-3.5" />
          Recruiter Talent Suite
        </span>
        <BrandLogo to="/" darkText size="sm" />
      </div>

      <div className="my-auto space-y-6">
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Hire beyond bullet points. Discover proven student builders.
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          Access structured engineering profiles across top campuses—filter by CGPA, branch,
          live projects, certifications, and coding consistency.
        </p>

        {/* Executive preview widget */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-semibold text-slate-300">Pipeline Snapshot</span>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
              Active Hiring
            </span>
          </div>
          <div className="mt-4 space-y-3 text-xs text-slate-300">
            <div className="flex items-center gap-3">
              <Search className="h-4 w-4 text-violet-400" />
              <span>Multi-attribute search across colleges, skills &amp; ratings</span>
            </div>
            <div className="flex items-center gap-3">
              <SlidersHorizontal className="h-4 w-4 text-violet-400" />
              <span>Filter by CGPA threshold, LeetCode &amp; GitHub repositories</span>
            </div>
            <div className="flex items-center gap-3">
              <Star className="h-4 w-4 text-violet-400" />
              <span>Save profiles, write private notes &amp; manage shortlists</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-800 pt-5 text-xs text-slate-400">
        <span>Are you a student building a portfolio?</span>
        <Link
          to="/login/student"
          className="inline-flex items-center gap-1 font-semibold text-blue-400 hover:underline"
        >
          <GraduationCap className="h-3.5 w-3.5" />
          Student Login
        </Link>
      </div>
    </div>
  );
}

export function RecruiterLoginPage() {
  useDocumentTitle('Recruiter Login');
  const navigate = useNavigate();
  const { loginRecruiter, demoLoginRecruiter } = useAuth();
  const { recruiters } = useData();
  const { toast } = useToast();

  const [email, setEmail] = useState('vikram.rao@finstack-demo.com');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!isValidEmail(email)) nextErrors.email = 'Please enter a valid work email.';
    if (!password) nextErrors.password = 'Password is required.';
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setLoading(true);
    setTimeout(() => {
      const res = loginRecruiter(email, password, rememberMe);
      setLoading(false);
      if (!res.ok) {
        setErrors({ form: res.error });
        toast.error(res.error);
        return;
      }
      toast.success(`Welcome to Recruiter Suite, ${res.user.name}`);
      navigate('/recruiter-dashboard');
    }, 250);
  };

  const handleQuickDemo = (recruiterId) => {
    const res = demoLoginRecruiter(recruiterId);
    if (res.ok) {
      toast.success(`Signed in as ${res.user.name} (${res.user.company})`);
      navigate('/recruiter-dashboard');
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950">
      {/* Left Form Side — inverted layout compared to Student Login */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-10">
        <div className="flex items-center justify-between">
          <BrandLogo to="/" subtitle="Enterprise Hiring Portal" />
          <div className="flex items-center gap-3">
            <Link
              to="/login/student"
              className="text-xs font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
            >
              Student Portal →
            </Link>
            <ThemeToggle />
          </div>
        </div>

        <div className="mx-auto my-8 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-violet-600">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                Corporate Talent Access
              </span>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                Recruiter Sign In
              </h1>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>
              <strong>Demo Authentication Only:</strong> Uses local mock data &amp;{' '}
              <code>localStorage</code>. Not real enterprise security.
            </span>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {errors.form && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300">
                {errors.form}
              </div>
            )}

            <FormField label="Work Email" required error={errors.email}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className={inputClassName}
              />
            </FormField>

            <FormField label="Password" required error={errors.password}>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className={`${inputClassName} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </FormField>

            <div className="flex items-center justify-between text-xs">
              <label className="inline-flex cursor-pointer items-center gap-2 text-slate-600 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
                />
                Remember Me
              </label>
              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="font-semibold text-violet-600 hover:underline dark:text-violet-400"
              >
                Forgot Password?
              </button>
            </div>

            <Button type="submit" variant="secondary" loading={loading} className="w-full" size="lg">
              Login as Recruiter
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          {/* Demo Recruiter Accounts */}
          <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Quick Demo Recruiter Login (password: <code>password123</code>)
            </p>
            <div className="mt-2.5 space-y-2">
              {recruiters.slice(0, 2).map((rec) => (
                <button
                  key={rec.id}
                  type="button"
                  onClick={() => handleQuickDemo(rec.id)}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-left transition hover:border-violet-400 hover:bg-violet-50/40 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-violet-500"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">{rec.name}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {rec.designation} • {rec.company}
                    </p>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
                </button>
              ))}
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-slate-600 dark:text-slate-400">
            New hiring organization?{' '}
            <Link
              to="/register/recruiter"
              className="font-semibold text-violet-600 hover:underline dark:text-violet-400"
            >
              Register Recruiter Account
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-slate-400">
          Digital Showcase • Recruiter Talent Suite
        </p>
      </div>

      <RecruiterSidePanel />

      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Recruiter Demo Password Help"
        subtitle="Frontend prototype mode"
      >
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          This frontend prototype does not dispatch password reset emails. Use password{' '}
          <code>password123</code> for the sample recruiter accounts or click a quick demo login
          button.
        </p>
        <div className="mt-5 flex justify-end">
          <Button variant="secondary" onClick={() => setForgotOpen(false)}>
            Close
          </Button>
        </div>
      </Modal>
    </div>
  );
}

export function RecruiterRegisterPage() {
  useDocumentTitle('Recruiter Registration');
  const navigate = useNavigate();
  const { registerRecruiter } = useAuth();
  const { toast } = useToast();

  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    designation: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const updateField = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateRecruiterRegistration(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const res = registerRecruiter(form);
      setLoading(false);
      if (!res.ok) {
        setErrors({ email: res.error });
        toast.error(res.error);
        return;
      }
      toast.success(`Recruiter workspace ready for ${res.user.company}!`);
      navigate('/recruiter-dashboard');
    }, 250);
  };

  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950">
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-10">
        <div className="flex items-center justify-between">
          <BrandLogo to="/" subtitle="Enterprise Hiring Portal" />
          <div className="flex items-center gap-3">
            <Link
              to="/register/student"
              className="text-xs font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
            >
              Student Registration →
            </Link>
            <ThemeToggle />
          </div>
        </div>

        <div className="mx-auto my-6 w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-violet-600">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                Recruiter Onboarding
              </span>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                Create Recruiter Account
              </h1>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>
              <strong>Demonstration Mode:</strong> Account stored locally in browser{' '}
              <code>localStorage</code> for prototype evaluation.
            </span>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Recruiter Name" required error={errors.name}>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="Neha Kulkarni"
                  className={inputClassName}
                />
              </FormField>

              <FormField label="Company Name" required error={errors.company}>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => updateField('company', e.target.value)}
                  placeholder="Acme Cloud Corp"
                  className={inputClassName}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Official Email" required error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="neha@acmecloud.com"
                  className={inputClassName}
                />
              </FormField>

              <FormField label="Designation" required error={errors.designation}>
                <input
                  type="text"
                  value={form.designation}
                  onChange={(e) => updateField('designation', e.target.value)}
                  placeholder="Technical Recruiter"
                  className={inputClassName}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Password" required error={errors.password}>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  placeholder="Min. 6 characters"
                  className={inputClassName}
                />
              </FormField>

              <FormField label="Confirm Password" required error={errors.confirmPassword}>
                <input
                  type="password"
                  value={form.confirmPassword}
                  onChange={(e) => updateField('confirmPassword', e.target.value)}
                  placeholder="Repeat password"
                  className={inputClassName}
                />
              </FormField>
            </div>

            <Button type="submit" variant="secondary" loading={loading} className="w-full" size="lg">
              Launch Recruiter Workspace
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-600 dark:text-slate-400">
            Already have a recruiter account?{' '}
            <Link
              to="/login/recruiter"
              className="font-semibold text-violet-600 hover:underline dark:text-violet-400"
            >
              Sign in here
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-slate-400">
          Digital Showcase • Recruiter Onboarding
        </p>
      </div>

      <RecruiterSidePanel />
    </div>
  );
}
