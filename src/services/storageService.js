import { INITIAL_STUDENTS } from '../data/mockStudents';
import { INITIAL_PROJECTS } from '../data/mockProjects';
import { INITIAL_CERTIFICATIONS } from '../data/mockCertifications';
import { INITIAL_RECRUITERS } from '../data/mockRecruiters';

const STORAGE_KEYS = {
  VERSION: 'ds_v1_schema',
  STUDENTS: 'ds_v1_students',
  PROJECTS: 'ds_v1_projects',
  CERTIFICATIONS: 'ds_v1_certifications',
  RECRUITERS: 'ds_v1_recruiters',
  AUTH: 'ds_v1_auth',
  THEME: 'ds_v1_theme',
};

const CURRENT_SCHEMA_VERSION = '1.0.0';

function safeGet(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`Storage read failed for ${key}:`, err);
    return fallback;
  }
}

function safeSet(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return { ok: true };
  } catch (err) {
    console.error(`Storage write failed for ${key}:`, err);
    return {
      ok: false,
      error: 'Browser storage limit reached. Try removing large uploaded files or resetting demo data.',
    };
  }
}

/**
 * Seeds prototype storage if empty or version changes.
 */
export function initializeStorage() {
  const version = window.localStorage.getItem(STORAGE_KEYS.VERSION);
  if (!version || version !== CURRENT_SCHEMA_VERSION) {
    if (!window.localStorage.getItem(STORAGE_KEYS.STUDENTS)) {
      safeSet(STORAGE_KEYS.STUDENTS, INITIAL_STUDENTS);
    }
    if (!window.localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
      safeSet(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
    }
    if (!window.localStorage.getItem(STORAGE_KEYS.CERTIFICATIONS)) {
      safeSet(STORAGE_KEYS.CERTIFICATIONS, INITIAL_CERTIFICATIONS);
    }
    if (!window.localStorage.getItem(STORAGE_KEYS.RECRUITERS)) {
      safeSet(STORAGE_KEYS.RECRUITERS, INITIAL_RECRUITERS);
    }
    window.localStorage.setItem(STORAGE_KEYS.VERSION, CURRENT_SCHEMA_VERSION);
  }
}

export const storageService = {
  keys: STORAGE_KEYS,

  getStudents() {
    initializeStorage();
    return safeGet(STORAGE_KEYS.STUDENTS, INITIAL_STUDENTS);
  },

  saveStudents(students) {
    return safeSet(STORAGE_KEYS.STUDENTS, students);
  },

  getProjects() {
    initializeStorage();
    return safeGet(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
  },

  saveProjects(projects) {
    return safeSet(STORAGE_KEYS.PROJECTS, projects);
  },

  getCertifications() {
    initializeStorage();
    return safeGet(STORAGE_KEYS.CERTIFICATIONS, INITIAL_CERTIFICATIONS);
  },

  saveCertifications(certifications) {
    return safeSet(STORAGE_KEYS.CERTIFICATIONS, certifications);
  },

  getRecruiters() {
    initializeStorage();
    return safeGet(STORAGE_KEYS.RECRUITERS, INITIAL_RECRUITERS);
  },

  saveRecruiters(recruiters) {
    return safeSet(STORAGE_KEYS.RECRUITERS, recruiters);
  },

  getAuthSession() {
    return safeGet(STORAGE_KEYS.AUTH, null);
  },

  saveAuthSession(session) {
    if (!session) {
      window.localStorage.removeItem(STORAGE_KEYS.AUTH);
      return { ok: true };
    }
    return safeSet(STORAGE_KEYS.AUTH, session);
  },

  getTheme() {
    try {
      return window.localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
    } catch {
      return 'light';
    }
  },

  saveTheme(theme) {
    try {
      window.localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {
      // ignore storage errors for theme
    }
  },

  resetAllDemoData() {
    safeSet(STORAGE_KEYS.STUDENTS, INITIAL_STUDENTS);
    safeSet(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
    safeSet(STORAGE_KEYS.CERTIFICATIONS, INITIAL_CERTIFICATIONS);
    safeSet(STORAGE_KEYS.RECRUITERS, INITIAL_RECRUITERS);
    window.localStorage.setItem(STORAGE_KEYS.VERSION, CURRENT_SCHEMA_VERSION);
    return {
      students: INITIAL_STUDENTS,
      projects: INITIAL_PROJECTS,
      certifications: INITIAL_CERTIFICATIONS,
      recruiters: INITIAL_RECRUITERS,
    };
  },
};
