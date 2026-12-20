import { createContext, useCallback, useContext, useState } from 'react';
import { storageService } from '../services/storageService';
import { useToast } from './ToastContext';
import { generateProjectThumbnail } from '../utils/formatters';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const { toast } = useToast();
  const [students, setStudents] = useState(() => storageService.getStudents());
  const [projects, setProjects] = useState(() => storageService.getProjects());
  const [certifications, setCertifications] = useState(() => storageService.getCertifications());
  const [recruiters, setRecruiters] = useState(() => storageService.getRecruiters());

  const persistStudents = useCallback(
    (next) => {
      setStudents(next);
      const res = storageService.saveStudents(next);
      if (!res.ok) toast.error(res.error);
      return res;
    },
    [toast]
  );

  const persistProjects = useCallback(
    (next) => {
      setProjects(next);
      const res = storageService.saveProjects(next);
      if (!res.ok) toast.error(res.error);
      return res;
    },
    [toast]
  );

  const persistCertifications = useCallback(
    (next) => {
      setCertifications(next);
      const res = storageService.saveCertifications(next);
      if (!res.ok) toast.error(res.error);
      return res;
    },
    [toast]
  );

  const persistRecruiters = useCallback(
    (next) => {
      setRecruiters(next);
      const res = storageService.saveRecruiters(next);
      if (!res.ok) toast.error(res.error);
      return res;
    },
    [toast]
  );

  const appendActivity = (student, text, type = 'profile') => {
    const entry = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      text,
      time: new Date().toISOString(),
      type,
    };
    const existing = Array.isArray(student.recentActivities) ? student.recentActivities : [];
    return [entry, ...existing].slice(0, 12);
  };

  const addStudent = useCallback(
    (newStudent) => {
      const next = [newStudent, ...students];
      persistStudents(next);
      return newStudent;
    },
    [students, persistStudents]
  );

  const updateStudent = useCallback(
    (studentId, updates, activityMessage) => {
      const next = students.map((stu) => {
        if (stu.id !== studentId) return stu;
        const merged = { ...stu, ...updates };
        if (activityMessage) {
          merged.recentActivities = appendActivity(stu, activityMessage, 'profile');
        }
        return merged;
      });
      return persistStudents(next);
    },
    [students, persistStudents]
  );

  // Skills CRUD
  const addSkill = useCallback(
    (studentId, skill) => {
      const newSkill = { ...skill, id: `sk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` };
      const next = students.map((s) =>
        s.id === studentId
          ? {
              ...s,
              skills: [...(s.skills || []), newSkill],
              recentActivities: appendActivity(s, `Added skill "${skill.name}"`, 'skill'),
            }
          : s
      );
      return persistStudents(next);
    },
    [students, persistStudents]
  );

  const updateSkill = useCallback(
    (studentId, skillId, updates) => {
      const next = students.map((s) =>
        s.id === studentId
          ? {
              ...s,
              skills: (s.skills || []).map((sk) => (sk.id === skillId ? { ...sk, ...updates } : sk)),
            }
          : s
      );
      return persistStudents(next);
    },
    [students, persistStudents]
  );

  const deleteSkill = useCallback(
    (studentId, skillId) => {
      const next = students.map((s) =>
        s.id === studentId
          ? { ...s, skills: (s.skills || []).filter((sk) => sk.id !== skillId) }
          : s
      );
      return persistStudents(next);
    },
    [students, persistStudents]
  );

  // Projects CRUD
  const addProject = useCallback(
    (studentId, projectData) => {
      const newProject = {
        ...projectData,
        id: `proj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        studentId,
        image:
          projectData.image ||
          generateProjectThumbnail(
            projectData.title,
            projectData.technologies?.[0] || 'Software',
            projects.length
          ),
        createdAt: new Date().toISOString(),
      };
      const res = persistProjects([newProject, ...projects]);
      if (res.ok) {
        const nextStudents = students.map((s) =>
          s.id === studentId
            ? { ...s, recentActivities: appendActivity(s, `Published project "${projectData.title}"`, 'project') }
            : s
        );
        persistStudents(nextStudents);
      }
      return { ...res, project: newProject };
    },
    [projects, students, persistProjects, persistStudents]
  );

  const updateProject = useCallback(
    (projectId, updates) => {
      const next = projects.map((p) => (p.id === projectId ? { ...p, ...updates } : p));
      return persistProjects(next);
    },
    [projects, persistProjects]
  );

  const deleteProject = useCallback(
    (projectId) => {
      const next = projects.filter((p) => p.id !== projectId);
      return persistProjects(next);
    },
    [projects, persistProjects]
  );

  // Certifications CRUD
  const addCertification = useCallback(
    (studentId, certData) => {
      const newCert = {
        ...certData,
        id: `cert-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        studentId,
      };
      const res = persistCertifications([newCert, ...certifications]);
      if (res.ok) {
        const nextStudents = students.map((s) =>
          s.id === studentId
            ? { ...s, recentActivities: appendActivity(s, `Added certification "${certData.title}"`, 'cert') }
            : s
        );
        persistStudents(nextStudents);
      }
      return { ...res, certification: newCert };
    },
    [certifications, students, persistCertifications, persistStudents]
  );

  const updateCertification = useCallback(
    (certId, updates) => {
      const next = certifications.map((c) => (c.id === certId ? { ...c, ...updates } : c));
      return persistCertifications(next);
    },
    [certifications, persistCertifications]
  );

  const deleteCertification = useCallback(
    (certId) => {
      const next = certifications.filter((c) => c.id !== certId);
      return persistCertifications(next);
    },
    [certifications, persistCertifications]
  );

  // Achievements CRUD
  const addAchievement = useCallback(
    (studentId, achievementData) => {
      const newAch = {
        ...achievementData,
        id: `ach-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      };
      const next = students.map((s) =>
        s.id === studentId
          ? {
              ...s,
              achievements: [newAch, ...(s.achievements || [])],
              recentActivities: appendActivity(s, `Logged achievement "${achievementData.title}"`, 'achievement'),
            }
          : s
      );
      return persistStudents(next);
    },
    [students, persistStudents]
  );

  const updateAchievement = useCallback(
    (studentId, achievementId, updates) => {
      const next = students.map((s) =>
        s.id === studentId
          ? {
              ...s,
              achievements: (s.achievements || []).map((a) =>
                a.id === achievementId ? { ...a, ...updates } : a
              ),
            }
          : s
      );
      return persistStudents(next);
    },
    [students, persistStudents]
  );

  const deleteAchievement = useCallback(
    (studentId, achievementId) => {
      const next = students.map((s) =>
        s.id === studentId
          ? {
              ...s,
              achievements: (s.achievements || []).filter((a) => a.id !== achievementId),
            }
          : s
      );
      return persistStudents(next);
    },
    [students, persistStudents]
  );

  // Coding Platforms & GitHub
  const updateCodingPlatform = useCallback(
    (studentId, platformKey, platformData) => {
      const next = students.map((s) => {
        if (s.id !== studentId) return s;
        return {
          ...s,
          codingProfiles: {
            ...(s.codingProfiles || {}),
            [platformKey]: {
              ...platformData,
              lastUpdated: new Date().toISOString(),
              source: 'self-reported',
            },
          },
          recentActivities: appendActivity(s, `Updated ${platformKey.toUpperCase()} self-reported stats`, 'coding'),
        };
      });
      return persistStudents(next);
    },
    [students, persistStudents]
  );

  const updateGithubProfile = useCallback(
    (studentId, githubUpdates) => {
      const next = students.map((s) => {
        if (s.id !== studentId) return s;
        return {
          ...s,
          github: {
            ...(s.github || {}),
            ...githubUpdates,
            source: 'self-reported',
          },
          recentActivities: appendActivity(s, 'Updated GitHub portfolio details', 'github'),
        };
      });
      return persistStudents(next);
    },
    [students, persistStudents]
  );

  // Recruiter Actions
  const addRecruiter = useCallback(
    (newRecruiter) => {
      const next = [newRecruiter, ...recruiters];
      persistRecruiters(next);
      return newRecruiter;
    },
    [recruiters, persistRecruiters]
  );

  const updateRecruiter = useCallback(
    (recruiterId, updates) => {
      const next = recruiters.map((r) => (r.id === recruiterId ? { ...r, ...updates } : r));
      return persistRecruiters(next);
    },
    [recruiters, persistRecruiters]
  );

  const toggleSaveStudent = useCallback(
    (recruiterId, studentId) => {
      const next = recruiters.map((r) => {
        if (r.id !== recruiterId) return r;
        const exists = (r.savedStudentIds || []).includes(studentId);
        const savedStudentIds = exists
          ? r.savedStudentIds.filter((id) => id !== studentId)
          : [...(r.savedStudentIds || []), studentId];
        return { ...r, savedStudentIds };
      });
      return persistRecruiters(next);
    },
    [recruiters, persistRecruiters]
  );

  const toggleShortlistStudent = useCallback(
    (recruiterId, studentId, defaultStatus = 'Shortlisted') => {
      const next = recruiters.map((r) => {
        if (r.id !== recruiterId) return r;
        const shortlist = r.shortlist || [];
        const exists = shortlist.some((item) => item.studentId === studentId);
        const updatedShortlist = exists
          ? shortlist.filter((item) => item.studentId !== studentId)
          : [
              {
                studentId,
                status: defaultStatus,
                note: r.notes?.[studentId] || '',
                updatedAt: new Date().toISOString(),
              },
              ...shortlist,
            ];
        return { ...r, shortlist: updatedShortlist };
      });
      return persistRecruiters(next);
    },
    [recruiters, persistRecruiters]
  );

  const updateShortlistEntry = useCallback(
    (recruiterId, studentId, updates) => {
      const next = recruiters.map((r) => {
        if (r.id !== recruiterId) return r;
        const shortlist = (r.shortlist || []).map((item) =>
          item.studentId === studentId
            ? { ...item, ...updates, updatedAt: new Date().toISOString() }
            : item
        );
        const notes = updates.note !== undefined ? { ...(r.notes || {}), [studentId]: updates.note } : r.notes;
        return { ...r, shortlist, notes };
      });
      return persistRecruiters(next);
    },
    [recruiters, persistRecruiters]
  );

  const saveRecruiterNote = useCallback(
    (recruiterId, studentId, noteText) => {
      const next = recruiters.map((r) => {
        if (r.id !== recruiterId) return r;
        const notes = { ...(r.notes || {}), [studentId]: noteText };
        const shortlist = (r.shortlist || []).map((item) =>
          item.studentId === studentId
            ? { ...item, note: noteText, updatedAt: new Date().toISOString() }
            : item
        );
        return { ...r, notes, shortlist };
      });
      return persistRecruiters(next);
    },
    [recruiters, persistRecruiters]
  );

  const resetAllDemoData = useCallback(() => {
    const fresh = storageService.resetAllDemoData();
    setStudents(fresh.students);
    setProjects(fresh.projects);
    setCertifications(fresh.certifications);
    setRecruiters(fresh.recruiters);
    toast.success('Prototype demo data restored to initial state.');
  }, [toast]);

  return (
    <DataContext.Provider
      value={{
        students,
        projects,
        certifications,
        recruiters,
        addStudent,
        updateStudent,
        addSkill,
        updateSkill,
        deleteSkill,
        addProject,
        updateProject,
        deleteProject,
        addCertification,
        updateCertification,
        deleteCertification,
        addAchievement,
        updateAchievement,
        deleteAchievement,
        updateCodingPlatform,
        updateGithubProfile,
        addRecruiter,
        updateRecruiter,
        toggleSaveStudent,
        toggleShortlistStudent,
        updateShortlistEntry,
        saveRecruiterNote,
        resetAllDemoData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
}
