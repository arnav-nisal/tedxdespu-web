import { YEARS_OF_STUDY } from '../data/roles.js';
import { SCHOOLS, SCHOOL_BY_ID } from '../data/schools.js';

export function normalizeIndianMobile(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits.slice(0, 10);
}

export function splitDisplayName(displayName = '') {
  const parts = String(displayName).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: '', lastName: '' };
  if (parts.length === 1) return { firstName: parts[0], lastName: '' };
  return { firstName: parts[0], lastName: parts.slice(1).join(' ') };
}

export function parseDepartmentValue(department = '') {
  const raw = String(department).trim();
  if (!raw) return { schoolId: '', program: '' };

  for (const school of SCHOOLS) {
    const prefix = `${school.short} — `;
    if (raw.toLowerCase().startsWith(prefix.toLowerCase())) {
      return {
        schoolId: school.id,
        program: raw.slice(prefix.length).trim(),
      };
    }
    const exactMatch = school.groups
      .flatMap((g) => g.programs)
      .find((p) => p.toLowerCase() === raw.toLowerCase());
    if (exactMatch) {
      return { schoolId: school.id, program: exactMatch };
    }
  }
  return { schoolId: '', program: '' };
}

export function parseAvailabilityValue(val = '') {
  const raw = String(val).trim();
  if (raw === 'Yes') return { availability: 'Yes', availabilityNote: '' };
  if (raw.startsWith('Limited — ')) {
    return {
      availability: 'Limited',
      availabilityNote: raw.slice('Limited — '.length).trim(),
    };
  }
  if (raw.startsWith('Limited')) {
    return { availability: 'Limited', availabilityNote: '' };
  }
  return { availability: '', availabilityNote: '' };
}

export function formatTimestamp(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function validateApplication({
  firstName,
  lastName,
  whatsapp,
  schoolId,
  program,
  year,
  primaryRole,
  secondaryRole,
  openToVolunteer,
  firstMonthPriority,
  availability,
}) {
  const errors = {};

  if (!String(firstName || '').trim()) {
    errors.firstName = 'First name is required.';
  }
  if (!String(lastName || '').trim()) {
    errors.lastName = 'Last name is required.';
  }
  if (!/^[6-9]\d{9}$/.test(String(whatsapp || '').trim())) {
    errors.whatsapp = 'Enter a valid 10-digit Indian WhatsApp number.';
  }
  if (!schoolId || !SCHOOL_BY_ID[schoolId]) {
    errors.school = 'Please select your school.';
  }
  if (!program) {
    errors.program = 'Please select your program / course.';
  }
  if (!YEARS_OF_STUDY.includes(year)) {
    errors.year = 'Please select your year of study.';
  }
  if (!primaryRole) {
    errors.primaryRole = 'Please choose your primary role.';
  }
  if (secondaryRole !== 'None' && secondaryRole === primaryRole) {
    errors.secondaryRole =
      'Secondary role must be different from your primary role.';
  }
  if (openToVolunteer !== 'Yes' && openToVolunteer !== 'No') {
    errors.openToCoreMember = 'Please select Yes or No.';
  }
  if (!String(firstMonthPriority || '').trim()) {
    errors.firstMonthPriority =
      'Please describe one concrete priority for your first month.';
  }
  if (availability !== 'Yes' && availability !== 'Limited') {
    errors.availability = 'Please confirm your campus availability.';
  }

  return errors;
}
