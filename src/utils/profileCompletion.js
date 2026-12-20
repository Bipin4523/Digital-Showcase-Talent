/**
 * Computes real-time student profile completion score and actionable checklist.
 */

export function calculateProfileCompletion(student, projects = [], certifications = []) {
  if (!student) {
    return { percentage: 0, completedCount: 0, totalCount: 9, items: [] };
  }

  const hasPersonal = Boolean(
    student.fullName &&
      student.email &&
      student.bio &&
      student.location &&
      (student.linkedinUrl || student.portfolioUrl)
  );

  const hasAcademics = Boolean(
    student.college &&
      student.degree &&
      student.branch &&
      student.cgpa !== undefined &&
      student.cgpa !== '' &&
      student.graduationYear
  );

  const hasSkills = Array.isArray(student.skills) && student.skills.length >= 3;
  const hasProjects = Array.isArray(projects) && projects.length >= 1;
  const hasCertifications = Array.isArray(certifications) && certifications.length >= 1;

  const cp = student.codingProfiles || {};
  const hasCoding = Boolean(
    cp.leetcode?.username ||
      cp.hackerrank?.username ||
      cp.codechef?.username ||
      cp.codeforces?.username ||
      cp.gfg?.username
  );

  const gh = student.github || {};
  const hasGithub = Boolean(gh.username && (gh.publicRepos > 0 || (gh.popularRepos && gh.popularRepos.length > 0)));

  const hasAchievements = Array.isArray(student.achievements) && student.achievements.length >= 1;
  const hasResume = Boolean(student.resume?.fileName || (hasAcademics && hasSkills && hasProjects));

  const items = [
    {
      id: 'personal',
      label: 'Complete Personal Info & Social Links',
      completed: hasPersonal,
      route: '/student-dashboard/profile',
      weight: 15,
    },
    {
      id: 'academics',
      label: 'Add Academic Details & CGPA',
      completed: hasAcademics,
      route: '/student-dashboard/academics',
      weight: 10,
    },
    {
      id: 'skills',
      label: 'Add at least 3 Technical Skills',
      completed: hasSkills,
      route: '/student-dashboard/skills',
      weight: 10,
    },
    {
      id: 'projects',
      label: 'Showcase at least 1 Project',
      completed: hasProjects,
      route: '/student-dashboard/projects',
      weight: 15,
    },
    {
      id: 'certifications',
      label: 'Upload or Add 1+ Certification',
      completed: hasCertifications,
      route: '/student-dashboard/certifications',
      weight: 10,
    },
    {
      id: 'coding',
      label: 'Add Coding Platform Profiles',
      completed: hasCoding,
      route: '/student-dashboard/coding',
      weight: 15,
    },
    {
      id: 'github',
      label: 'Connect GitHub Portfolio & Repositories',
      completed: hasGithub,
      route: '/student-dashboard/github',
      weight: 10,
    },
    {
      id: 'achievements',
      label: 'Log Internships, Hackathons, or Awards',
      completed: hasAchievements,
      route: '/student-dashboard/achievements',
      weight: 10,
    },
    {
      id: 'resume',
      label: 'Prepare or Upload Resume',
      completed: hasResume,
      route: '/student-dashboard/resume',
      weight: 5,
    },
  ];

  const percentage = items.reduce((sum, item) => sum + (item.completed ? item.weight : 0), 0);
  const completedCount = items.filter((i) => i.completed).length;

  return {
    percentage,
    completedCount,
    totalCount: items.length,
    items,
  };
}
