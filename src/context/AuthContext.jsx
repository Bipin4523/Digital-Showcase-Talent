import { createContext, useContext, useMemo, useState } from 'react';
import { storageService } from '../services/storageService';
import { useData } from './DataContext';
import { DEFAULT_VISIBILITY } from '../data/mockStudents';
import { generateAvatarDataUri, slugify } from '../utils/formatters';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { students, recruiters, addStudent, addRecruiter } = useData();
  const [session, setSession] = useState(() => storageService.getAuthSession());

  const currentUser = useMemo(() => {
    if (!session) return null;
    if (session.role === 'student') {
      return students.find((s) => s.id === session.userId) || null;
    }
    if (session.role === 'recruiter') {
      return recruiters.find((r) => r.id === session.userId) || null;
    }
    return null;
  }, [session, students, recruiters]);

  const establishSession = (role, userId, rememberMe = true) => {
    const nextSession = { role, userId, rememberMe, loggedInAt: new Date().toISOString() };
    setSession(nextSession);
    storageService.saveAuthSession(nextSession);
  };

  const loginStudent = (email, password, rememberMe = true) => {
    const normalized = email.trim().toLowerCase();
    const match = students.find((s) => s.email.toLowerCase() === normalized);
    if (!match) {
      return { ok: false, error: 'No student account found with that email.' };
    }
    if (match.password && match.password !== password) {
      return { ok: false, error: 'Incorrect password. Try "password123" for demo accounts.' };
    }
    establishSession('student', match.id, rememberMe);
    return { ok: true, user: match };
  };

  const demoLoginStudent = (studentId = 'stu-1') => {
    const match = students.find((s) => s.id === studentId) || students[0];
    if (!match) return { ok: false, error: 'No demo student available.' };
    establishSession('student', match.id, true);
    return { ok: true, user: match };
  };

  const registerStudent = (formData) => {
    const normalized = formData.email.trim().toLowerCase();
    if (students.some((s) => s.email.toLowerCase() === normalized)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const baseSlug = slugify(formData.fullName) || 'student';
    let uniqueSlug = baseSlug;
    let counter = 1;
    while (students.some((s) => s.slug === uniqueSlug)) {
      uniqueSlug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    const newStudent = {
      id: `stu-${Date.now()}`,
      slug: uniqueSlug,
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      password: formData.password,
      phone: '',
      avatar: generateAvatarDataUri(formData.fullName, students.length),
      college: formData.college.trim(),
      degree: 'B.Tech',
      branch: formData.branch.trim(),
      graduationYear: Number(formData.graduationYear),
      semester: '1st Semester',
      cgpa: '',
      location: '',
      headline: `${formData.branch.trim()} Student at ${formData.college.trim()}`,
      bio: '',
      linkedinUrl: '',
      portfolioUrl: '',
      academicAchievements: [],
      skills: [],
      codingProfiles: {
        leetcode: { username: '', totalSolved: 0, easy: 0, medium: 0, hard: 0, rating: 0, globalRanking: 0, source: 'self-reported' },
        hackerrank: { username: '', stars: 0, badges: 0, certifications: 0, skillScore: 0, source: 'self-reported' },
        codechef: { username: '', currentRating: 0, highestRating: 0, stars: 0, globalRanking: 0, source: 'self-reported' },
        codeforces: { username: '', currentRating: 0, maxRating: 0, rank: '', problemsSolved: 0, source: 'self-reported' },
        gfg: { username: '', problemsSolved: 0, codingScore: 0, instituteRank: 0, source: 'self-reported' },
      },
      github: {
        username: '',
        profileUrl: '',
        publicRepos: 0,
        followers: 0,
        following: 0,
        totalContributions: 0,
        heatmap: Array.from({ length: 20 }, () => Array(7).fill(0)),
        languages: [],
        popularRepos: [],
        source: 'self-reported',
      },
      achievements: [],
      resume: { fileName: '', uploadedAt: '', dataUrl: null, summary: '' },
      visibility: { ...DEFAULT_VISIBILITY },
      recentActivities: [
        {
          id: `act-${Date.now()}`,
          text: 'Created Digital Showcase student profile',
          time: new Date().toISOString(),
          type: 'profile',
        },
      ],
      createdAt: new Date().toISOString(),
    };

    addStudent(newStudent);
    establishSession('student', newStudent.id, true);
    return { ok: true, user: newStudent };
  };

  const loginRecruiter = (email, password, rememberMe = true) => {
    const normalized = email.trim().toLowerCase();
    const match = recruiters.find((r) => r.email.toLowerCase() === normalized);
    if (!match) {
      return { ok: false, error: 'No recruiter account found with that work email.' };
    }
    if (match.password && match.password !== password) {
      return { ok: false, error: 'Incorrect password. Try "password123" for demo accounts.' };
    }
    establishSession('recruiter', match.id, rememberMe);
    return { ok: true, user: match };
  };

  const demoLoginRecruiter = (recruiterId = 'rec-1') => {
    const match = recruiters.find((r) => r.id === recruiterId) || recruiters[0];
    if (!match) return { ok: false, error: 'No demo recruiter available.' };
    establishSession('recruiter', match.id, true);
    return { ok: true, user: match };
  };

  const registerRecruiter = (formData) => {
    const normalized = formData.email.trim().toLowerCase();
    if (recruiters.some((r) => r.email.toLowerCase() === normalized)) {
      return { ok: false, error: 'A recruiter account with this official email already exists.' };
    }
    const newRecruiter = {
      id: `rec-${Date.now()}`,
      name: formData.name.trim(),
      company: formData.company.trim(),
      email: formData.email.trim(),
      designation: formData.designation.trim(),
      password: formData.password,
      location: 'India',
      savedStudentIds: [],
      shortlist: [],
      notes: {},
    };
    addRecruiter(newRecruiter);
    establishSession('recruiter', newRecruiter.id, true);
    return { ok: true, user: newRecruiter };
  };

  const logout = () => {
    setSession(null);
    storageService.saveAuthSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        session,
        currentUser,
        role: currentUser ? session?.role : null,
        isAuthenticated: Boolean(currentUser),
        loginStudent,
        demoLoginStudent,
        registerStudent,
        loginRecruiter,
        demoLoginRecruiter,
        registerRecruiter,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
