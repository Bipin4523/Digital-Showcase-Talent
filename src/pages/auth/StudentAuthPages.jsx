import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
  Code2,
  Award,
  Briefcase,
} from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';
import { ThemeToggle } from '../../components/common/ThemeToggle';
import { Button } from '../../components/common/Button';
import { FormField, inputClassName } from '../../components/common/FormField';
import { Modal } from '../../components/common/Modal';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { validateStudentRegistration, isValidEmail } from '../../utils/validators';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

function DemoNotice() {
  return (
    <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/90 p-3 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
      <span>
        <strong>Demonstration Authentication:</strong> Frontend-only login using mock data &amp;{' '}
        <code>localStorage</code>. Not real security.
      </span>
    </div>
  );
}

function StudentSidePanel() {
  return (
    <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-violet-700 p-10 text-white lg:flex lg:w-[46%]">
      <div className="relative z-10 flex items-center justify-between">
        <BrandLogo to="/" darkText subtitle="Student Creator Portal" />
        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
          For Students
        </span>
      </div>

      <div className="relative z-10 my-auto space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
          <Sparkles className="h-3.5 w-3.5" />
          One Platform. Every Achievement.
        </div>
        <h2 className="text-3xl font-extrabold leading-tight">
          Turn coursework, code, and certifications into a standout digital identity.
        </h2>
        <p className="text-sm leading-relaxed text-blue-100">
          Maintain your living portfolio at <code>/student/your-name</code> and stay discoverable
          for engineering internships and graduate roles.
        </p>

        <div className="space-y-3 pt-2">
          {[
            { icon: Code2, text: 'Track LeetCode, Codeforces, CodeChef, HackerRank & GfG' },
            { icon: Award, text: 'Upload certificates & verifiable project case studies' },
            { icon: CheckCircle2, text: 'Control exact public visibility for every profile section' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.text}
                className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-3 text-sm backdrop-blur-xs"
              >
                <Icon className="h-4 w-4 shrink-0 text-blue-200" />
                <span>{item.text}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-5 text-xs text-blue-100">
        <span>Hiring for a team instead?</span>
        <Link
          to="/login/recruiter"
          className="inline-flex items-center gap-1 font-semibold text-white hover:underline"
        >
          <Briefcase className="h-3.5 w-3.5" />
          Switch to Recruiter Portal
        </Link>
      </div>
    </div>
  );
}

export function StudentLoginPage() {
  useDocumentTitle('Student Login');
  const navigate = useNavigate();
  const { loginStudent, demoLoginStudent } = useAuth();
  const { students } = useData();
  const { toast } = useToast();

  const [email, setEmail] = useState('bipin.pusuluri@student.edu');
  const [password, setPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!isValidEmail(email)) nextErrors.email = 'Please enter a valid student email.';
    if (!password) nextErrors.password = 'Password is required.';
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setLoading(true);
    setTimeout(() => {
      const res = loginStudent(email, password, rememberMe);
      setLoading(false);
      if (!res.ok) {
        setErrors({ form: res.error });
        toast.error(res.error);
        return;
      }
      toast.success(`Welcome back, ${res.user.fullName}!`);
      navigate('/student-dashboard');
    }, 250);
  };

  const handleQuickDemo = (studentId) => {
    const res = demoLoginStudent(studentId);
    if (res.ok) {
      toast.success(`Signed in to demo student account: ${res.user.fullName}`);
      navigate('/student-dashboard');
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120]">
      <StudentSidePanel />

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-10">
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <BrandLogo to="/" />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <Link
              to="/login/recruiter"
              className="text-xs font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
            >
              Recruiter Login →
            </Link>
            <ThemeToggle />
          </div>
        </div>

        <div className="mx-auto my-8 w-full max-w-md">
          <div className="mb-6 flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Student Portal
              </span>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                Student Sign In
              </h1>
            </div>
          </div>

          <DemoNotice />

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {errors.form && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300">
                {errors.form}
              </div>
            )}

            <FormField label="Email" required error={errors.email}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                className={inputClassName}
              />
            </FormField>

            <FormField label="Password" required error={errors.password}>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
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
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                Remember Me
              </label>
              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                Forgot Password?
              </button>
            </div>

            <Button type="submit" loading={loading} className="w-full" size="lg">
              Login as Student
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          {/* Demo Account Quick Switchers */}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              One-Click Demo Student Accounts
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              Password for all preset accounts: <code>password123</code>
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {students.slice(0, 2).map((stu) => (
                <button
                  key={stu.id}
                  type="button"
                  onClick={() => handleQuickDemo(stu.id)}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-2 text-left transition hover:border-blue-400 hover:bg-blue-50/50 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-blue-500"
                >
                  <img src={stu.avatar} alt={stu.fullName} className="h-8 w-8 rounded-lg" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                      {stu.fullName}
                    </p>
                    <p className="truncate text-[10px] text-slate-500 dark:text-slate-400">
                      {stu.college}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
            Don’t have a student profile yet?{' '}
            <Link
              to="/register/student"
              className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              Create Student Account
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-slate-400">
          Digital Showcase • Student Authentication UI
        </p>
      </div>

      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Demo Password Help"
        subtitle="Frontend prototype authentication"
      >
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Because Digital Showcase is a frontend-only prototype without an email server, password
          reset emails are disabled. Use password <code>password123</code> for any preset student
          account, or use one of the one-click demo sign-in buttons.
        </p>
        <div className="mt-5 flex justify-end">
          <Button onClick={() => setForgotOpen(false)}>Got it</Button>
        </div>
      </Modal>
    </div>
  );
}

export function StudentRegisterPage() {
  useDocumentTitle('Student Registration');
  const navigate = useNavigate();
  const { registerStudent } = useAuth();
  const { toast } = useToast();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    college: '',
    branch: '',
    graduationYear: '2026',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const updateField = (key, val) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateStudentRegistration(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const res = registerStudent(form);
      setLoading(false);
      if (!res.ok) {
        setErrors({ email: res.error });
        toast.error(res.error);
        return;
      }
      toast.success(`Profile created! Welcome to Digital Showcase, ${res.user.fullName}.`);
      navigate('/student-dashboard');
    }, 250);
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120]">
      <StudentSidePanel />

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-10">
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <BrandLogo to="/" />
          </div>
          <div className="ml-auto flex items-center gap-3">
            <Link
              to="/register/recruiter"
              className="text-xs font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
            >
              Recruiter Registration →
            </Link>
            <ThemeToggle />
          </div>
        </div>

        <div className="mx-auto my-6 w-full max-w-lg">
          <div className="mb-5 flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Student Registration
              </span>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                Create Your Digital Showcase
              </h1>
            </div>
          </div>

          <DemoNotice />

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="Full Name" required error={errors.fullName}>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="Aarav Mehta"
                  className={inputClassName}
                />
              </FormField>

              <FormField label="Email" required error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="aarav@college.edu"
                  className={inputClassName}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField label="College Name" required error={errors.college}>
                <input
                  type="text"
                  value={form.college}
                  onChange={(e) => updateField('college', e.target.value)}
                  placeholder="NIT Surathkal"
                  className={inputClassName}
                />
              </FormField>

              <FormField label="Branch" required error={errors.branch}>
                <input
                  type="text"
                  value={form.branch}
                  onChange={(e) => updateField('branch', e.target.value)}
                  placeholder="Computer Science & Engineering"
                  className={inputClassName}
                />
              </FormField>
            </div>

            <FormField label="Graduation Year" required error={errors.graduationYear}>
              <select
                value={form.graduationYear}
                onChange={(e) => updateField('graduationYear', e.target.value)}
                className={inputClassName}
              >
                {[2024, 2025, 2026, 2027, 2028, 2029, 2030].map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </FormField>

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

            <Button type="submit" loading={loading} className="w-full" size="lg">
              Create Student Profile
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-600 dark:text-slate-400">
            Already registered as a student?{' '}
            <Link
              to="/login/student"
              className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              Sign in here
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-slate-400">
          Digital Showcase • Student Registration
        </p>
      </div>
    </div>
  );
}
