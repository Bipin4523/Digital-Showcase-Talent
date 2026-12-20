/**
 * Reusable form validation helpers.
 */

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

export function isValidUrl(url) {
  if (!url || !url.trim()) return true; // optional URLs allowed unless required
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateStudentRegistration(data) {
  const errors = {};
  if (!data.fullName?.trim() || data.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }
  if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!data.password || data.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  if (!data.college?.trim()) {
    errors.college = 'College name is required.';
  }
  if (!data.branch?.trim()) {
    errors.branch = 'Branch / department is required.';
  }
  const year = Number(data.graduationYear);
  if (!year || year < 2020 || year > 2032) {
    errors.graduationYear = 'Enter a valid graduation year (2020–2032).';
  }
  return errors;
}

export function validateRecruiterRegistration(data) {
  const errors = {};
  if (!data.name?.trim() || data.name.trim().length < 2) {
    errors.name = 'Recruiter name must be at least 2 characters.';
  }
  if (!data.company?.trim()) {
    errors.company = 'Company name is required.';
  }
  if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid official work email.';
  }
  if (!data.designation?.trim()) {
    errors.designation = 'Designation is required.';
  }
  if (!data.password || data.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
}

export function validateCgpa(value) {
  if (value === '' || value === null || value === undefined) return 'CGPA is required.';
  const num = Number(value);
  if (Number.isNaN(num) || num < 0 || num > 10) {
    return 'CGPA must be between 0.0 and 10.0.';
  }
  return null;
}
