import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, Send, CheckCircle2, FileText, Users } from 'lucide-react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { FormField, inputClassName } from '../../components/common/FormField';
import { useToast } from '../../context/ToastContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle('About');
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120]">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <Badge tone="blue">About Digital Showcase</Badge>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          One Platform. Every Achievement. Your Digital Identity.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          College students build real engineering skills across many disconnected platforms —
          GitHub repositories, competitive programming profiles, cloud certifications, internships,
          and campus hackathons. Traditional static resumes flatten that work into two lines of
          bullet text.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card className="p-6">
            <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <h2 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
              Built for Transparency
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              In this frontend prototype, self-reported coding scores and GitHub entries are clearly
              labeled as manual entries rather than verified API fetches. Our architecture is
              already structured with clean service adapters for future backend verification.
            </p>
          </Card>

          <Card className="p-6">
            <ShieldCheck className="h-6 w-6 text-violet-600 dark:text-violet-400" />
            <h2 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
              Student Privacy Control
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Students decide which sections appear on their public showcase URL, from contact
              details and CGPA to resume downloads and coding leaderboards.
            </p>
          </Card>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/explore">
            <Button>Explore Student Profiles</Button>
          </Link>
          <Link to="/register/student">
            <Button variant="outline">Create Student Profile</Button>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function ContactPage() {
  useDocumentTitle('Contact');
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', role: 'Student', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error('Please fill in all fields before submitting.');
      return;
    }
    setSent(true);
    toast.success('Demo message recorded! No backend server is connected in this prototype.');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <Badge tone="blue">Contact</Badge>
        <h1 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
          Get in touch with Digital Showcase
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Questions about campus partnerships, recruiter workflows, or the frontend prototype?
        </p>

        <Card className="mt-8 p-6">
          {sent ? (
            <div className="py-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
              <h2 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
                Thanks for reaching out, {form.name}!
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Your demo inquiry has been captured locally in the frontend UI.
              </p>
              <Button className="mt-5" variant="outline" onClick={() => setSent(false)}>
                Send Another Note
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="Your Name" required>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Bipin Pusuluri"
                    className={inputClassName}
                  />
                </FormField>
                <FormField label="Email Address" required>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className={inputClassName}
                  />
                </FormField>
              </div>
              <FormField label="I am a">
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className={inputClassName}
                >
                  <option value="Student">Student</option>
                  <option value="Recruiter">Recruiter / Hiring Team</option>
                  <option value="University">University Placement Cell</option>
                </select>
              </FormField>
              <FormField label="Message" required>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us how we can help..."
                  className={inputClassName}
                />
              </FormField>
              <Button type="submit">
                <Send className="h-4 w-4" />
                Send Demo Message
              </Button>
            </form>
          )}
        </Card>

        <div className="mt-6 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Mail className="h-4 w-4" />
          <span>Prototype Support Email: hello@digitalshowcase-demo.app</span>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function PrivacyPolicyPage() {
  useDocumentTitle('Privacy Policy');
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <Badge tone="slate">Legal</Badge>
        <h1 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">Privacy Policy</h1>
        <Card className="mt-6 space-y-4 p-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <p>
            <strong>Frontend Prototype Notice:</strong> Digital Showcase currently operates purely
            as a client-side React demonstration application. All profile updates, uploaded preview
            files, certifications, and recruiter shortlists are stored locally in your browser’s{' '}
            <code>localStorage</code>.
          </p>
          <p>
            No personal data is transmitted to external servers or third-party databases during this
            prototype phase. Students can toggle public visibility controls inside{' '}
            <strong>Student Dashboard → Settings</strong> to decide which sections appear on their
            public portfolio route.
          </p>
          <p>
            You can clear or reset all stored prototype data at any time from either dashboard’s
            Settings page.
          </p>
        </Card>
      </main>
      <Footer />
    </div>
  );
}

export function TermsPage() {
  useDocumentTitle('Terms and Conditions');
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120]">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <Badge tone="slate">Legal</Badge>
        <h1 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
          Terms and Conditions
        </h1>
        <Card className="mt-6 space-y-4 p-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
            <FileText className="h-4 w-4 text-blue-600" />
            <span>Prototype Usage Terms</span>
          </div>
          <p>
            1. <strong>Demonstration Authentication:</strong> Student and Recruiter login flows in
            this application use mock accounts and client-side state for UI demonstration only and
            do not provide production security.
          </p>
          <p>
            2. <strong>Self-Reported Metrics:</strong> Coding platform scores and GitHub figures
            entered during the prototype phase are self-reported by students and labeled as manual
            entries until backend API verification is enabled.
          </p>
          <p>
            3. <strong>Sample Data:</strong> Default student profiles, recruiter companies,
            projects, and certifications included in the starter dataset are illustrative sample
            records.
          </p>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
