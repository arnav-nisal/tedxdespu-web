import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Loader2,
  Lock,
  Pencil,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import SimpleHeader from '../components/SimpleHeader.jsx';
import Footer from '../components/Footer.jsx';
import SmoothSelect from '../components/SmoothSelect.jsx';
import {
  auth,
  googleProvider,
  isFirebaseConfigured,
  isVerifiedDespuUser,
} from '../lib/firebase.js';
import {
  COMPLIANCE_NOTE,
  ROLES,
  ROLE_BY_SLUG,
  YEARS_OF_STUDY,
} from '../data/roles.js';
import { SCHOOLS, SCHOOL_BY_ID } from '../data/schools.js';

const EASE = [0.16, 1, 0.3, 1];
const DOMAIN_ERROR =
  'Please sign in using your official @despu.edu.in Google account.';
const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL;

const INPUT_CLASS =
  'w-full rounded-xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white placeholder-gray-500 transition-[border-color,background-color,box-shadow] duration-200 focus:border-[#E62B1E] focus:bg-black/70 focus:outline-none focus:ring-2 focus:ring-[#E62B1E]/25';

const LABEL_CLASS = 'block text-sm font-medium text-gray-200 mb-2';

const SCHOOL_OPTIONS = SCHOOLS.map((school) => ({
  value: school.id,
  label: school.name,
  badge: school.short,
}));

const YEAR_OPTIONS = YEARS_OF_STUDY.map((y) => ({
  value: y,
  label: y,
}));

const PRIMARY_ROLE_OPTIONS = ROLES.map((r) => ({
  value: r.title,
  label: r.title,
  description: r.teamSize,
}));

function GoogleLogo() {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.2 1.2-1.4 3.6-5.5 3.6-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.9 2.9 14.7 2 12 2 6.5 2 2 6.5 2 12s4.5 10 10 10c5.8 0 9.6-4.1 9.6-9.8 0-.7-.1-1.2-.2-2H12z"
      />
      <path
        fill="#34A853"
        d="M3.1 7.3l3.2 2.4C7.2 7.5 9.4 6 12 6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.9 2.9 14.7 2 12 2 8.2 2 4.9 4.2 3.1 7.3z"
      />
      <path
        fill="#FBBC05"
        d="M12 22c2.6 0 4.8-.9 6.4-2.4l-3-2.5c-.8.6-1.9 1-3.4 1-3 0-5.5-2-6.4-4.7l-3.2 2.5C4.2 19.6 7.8 22 12 22z"
      />
      <path
        fill="#4285F4"
        d="M21.6 12.2c0-.7-.1-1.2-.2-2H12v3.9h5.5c-.3 1.4-1.1 2.5-2.1 3.1l3 2.5c1.8-1.6 3.2-4.2 3.2-7.5z"
      />
    </svg>
  );
}

function normalizeIndianMobile(raw) {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  return digits.slice(0, 10);
}

function splitDisplayName(displayName = '') {
  const parts = displayName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: '', lastName: '' };
  if (parts.length === 1) return { firstName: parts[0], lastName: '' };
  return { firstName: parts[0], lastName: parts.slice(1).join(' ') };
}

function parseDepartmentValue(department = '') {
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
    const allPrograms = school.groups.flatMap((g) => g.programs);
    const exactMatch = allPrograms.find(
      (p) => p.toLowerCase() === raw.toLowerCase()
    );
    if (exactMatch) {
      return { schoolId: school.id, program: exactMatch };
    }
  }
  return { schoolId: '', program: '' };
}

function parseAvailabilityValue(val = '') {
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

function formatTimestamp(isoString) {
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

export default function ApplyPage() {
  const [searchParams] = useSearchParams();
  const roleSlugParam = (searchParams.get('role') || '').toLowerCase();
  const preselectedRole = ROLE_BY_SLUG[roleSlugParam]?.title || '';

  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [schoolId, setSchoolId] = useState('');
  const [program, setProgram] = useState('');
  const [year, setYear] = useState('');
  const [primaryRole, setPrimaryRole] = useState(preselectedRole);
  const [secondaryRole, setSecondaryRole] = useState('None');
  const [openToCoreMember, setOpenToCoreMember] = useState('');
  const [experience, setExperience] = useState('');
  const [portfolio, setPortfolio] = useState('');
  const [firstMonthPriority, setFirstMonthPriority] = useState('');
  const [availability, setAvailability] = useState('');
  const [availabilityNote, setAvailabilityNote] = useState('');

  const [ackVolunteer, setAckVolunteer] = useState(false);
  const [ackNoSpeaking, setAckNoSpeaking] = useState(false);
  const [ackTedProfile, setAckTedProfile] = useState(false);

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const [checkingStatus, setCheckingStatus] = useState(false);
  const [existingApp, setExistingApp] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const submittingRef = useRef(false);
  const errorBannerRef = useRef(null);
  const lastCheckedUidRef = useRef(null);

  const populateFormFromApp = (app) => {
    if (!app) return;
    const parsedName = splitDisplayName(app.fullName || '');
    const parsedDept = parseDepartmentValue(app.department || '');
    const parsedAvail = parseAvailabilityValue(app.availability || '');

    setFirstName(parsedName.firstName);
    setLastName(parsedName.lastName);
    setWhatsapp(normalizeIndianMobile(String(app.whatsapp || '')));
    setSchoolId(parsedDept.schoolId);
    setProgram(parsedDept.program);
    setYear(app.year || '');
    setPrimaryRole(app.primaryRole || '');
    setSecondaryRole(app.secondaryRole || 'None');
    setOpenToCoreMember(app.openToCoreMember || '');
    setExperience(app.experience || '');
    setPortfolio(app.portfolio || '');
    setFirstMonthPriority(app.firstMonthPriority || '');
    setAvailability(parsedAvail.availability);
    setAvailabilityNote(parsedAvail.availabilityNote);
    setAckVolunteer(true);
    setAckNoSpeaking(true);
    setAckTedProfile(true);
    setFieldErrors({});
  };

  const resetFormForUser = (firebaseUser) => {
    const parsed = splitDisplayName(firebaseUser?.displayName || '');
    setFirstName(parsed.firstName);
    setLastName(parsed.lastName);
    setWhatsapp('');
    setSchoolId('');
    setProgram('');
    setYear('');
    setPrimaryRole(preselectedRole);
    setSecondaryRole('None');
    setOpenToCoreMember('');
    setExperience('');
    setPortfolio('');
    setFirstMonthPriority('');
    setAvailability('');
    setAvailabilityNote('');
    setAckVolunteer(false);
    setAckNoSpeaking(false);
    setAckTedProfile(false);
    setFieldErrors({});
  };

  const checkExistingApplication = async (firebaseUser) => {
    if (!firebaseUser || !APPS_SCRIPT_URL) return;
    setCheckingStatus(true);
    try {
      const idToken = await firebaseUser.getIdToken(true);
      const response = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'status', idToken }),
      });
      const rawText = await response.text();
      const result = JSON.parse(rawText);
      if (result?.ok && result.applied && result.application) {
        setExistingApp(result.application);
        setIsEditing(false);
      } else if (result?.ok && result.applied === false) {
        setExistingApp(null);
        setIsEditing(false);
      }
    } catch {
      // Gracefully fall back to normal form if the backend doesn't support status checks yet.
    } finally {
      setCheckingStatus(false);
    }
  };

  const selectedSchool = SCHOOL_BY_ID[schoolId] || null;

  const programGroups = useMemo(() => {
    if (!selectedSchool) return [];
    return selectedSchool.groups.map((group) => ({
      label: group.label,
      options: group.programs.map((p) => ({ value: p, label: p })),
    }));
  }, [selectedSchool]);

  const totalProgramsCount = useMemo(
    () => programGroups.reduce((sum, g) => sum + g.options.length, 0),
    [programGroups]
  );

  const secondaryRoleOptions = useMemo(
    () => [
      { value: 'None', label: 'None' },
      ...ROLES.filter((r) => r.title !== primaryRole).map((r) => ({
        value: r.title,
        label: r.title,
        description: r.teamSize,
      })),
    ],
    [primaryRole]
  );

  useEffect(() => {
    document.title = 'Apply — TEDxDESPU Core Committee';
    return () => {
      document.title = 'TEDxDESPU';
    };
  }, []);

  useEffect(() => {
    if (preselectedRole) {
      setPrimaryRole(preselectedRole);
      setSecondaryRole((prev) => (prev === preselectedRole ? 'None' : prev));
    }
  }, [preselectedRole]);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) return;

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        setUser(null);
        setAuthReady(true);
        return;
      }

      if (!isVerifiedDespuUser(currentUser)) {
        try {
          await signOut(auth);
        } catch {
          // Ignore sign-out errors during rejection cleanup
        }
        setUser(null);
        setAuthError(DOMAIN_ERROR);
        setAuthReady(true);
        return;
      }

      setUser(currentUser);
      const parsed = splitDisplayName(currentUser.displayName || '');
      setFirstName((prev) => prev || parsed.firstName);
      setLastName((prev) => prev || parsed.lastName);
      setAuthReady(true);

      if (lastCheckedUidRef.current !== currentUser.uid) {
        lastCheckedUidRef.current = currentUser.uid;
        checkExistingApplication(currentUser);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async (isSwitch = false) => {
    if (!isFirebaseConfigured || !auth) {
      setAuthError(
        'Firebase authentication is not configured yet. Please add the VITE_FIREBASE_* variables in .env.'
      );
      return;
    }

    setAuthError('');
    setSubmitError('');
    setAuthLoading(true);

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const signedInUser = result.user;

      if (!isVerifiedDespuUser(signedInUser)) {
        await signOut(auth);
        setUser(null);
        setAuthError(DOMAIN_ERROR);
        return;
      }

      setUser(signedInUser);
      lastCheckedUidRef.current = signedInUser.uid;
      if (isSwitch) {
        setSubmittedData(null);
        setExistingApp(null);
        setIsEditing(false);
        resetFormForUser(signedInUser);
      } else {
        const parsed = splitDisplayName(signedInUser.displayName || '');
        setFirstName((prev) => prev || parsed.firstName);
        setLastName((prev) => prev || parsed.lastName);
      }
      await checkExistingApplication(signedInUser);
    } catch (err) {
      const code = err?.code || '';
      if (
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request'
      ) {
        // User intentionally closed the popup; keep UI quiet and ready.
      } else if (code === 'auth/popup-blocked') {
        setAuthError(
          'Your browser blocked the Google sign-in popup. Please allow popups for this site and try again.'
        );
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          'This domain is not yet authorized in Firebase Authentication. Add localhost or your deployed domain in the Firebase Console.'
        );
      } else {
        setAuthError(
          err?.message || 'Google sign-in failed. Please try again.'
        );
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const clearFieldError = (key) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const validateForm = () => {
    const errors = {};

    if (!firstName.trim()) {
      errors.firstName = 'First name is required.';
    }
    if (!lastName.trim()) {
      errors.lastName = 'Last name is required.';
    }
    if (!/^[6-9]\d{9}$/.test(whatsapp.trim())) {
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
    if (openToCoreMember !== 'Yes' && openToCoreMember !== 'No') {
      errors.openToCoreMember = 'Please select Yes or No.';
    }
    if (!firstMonthPriority.trim()) {
      errors.firstMonthPriority =
        'Please describe one concrete priority for your first month.';
    }
    if (availability !== 'Yes' && availability !== 'Limited') {
      errors.availability = 'Please confirm your campus availability.';
    }

    return errors;
  };

  const allCheckboxesChecked = ackVolunteer && ackNoSpeaking && ackTedProfile;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;

    setSubmitError('');

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError('Please review the highlighted fields before submitting.');
      const firstKey = Object.keys(errors)[0];
      const firstEl = document.getElementById(`field-${firstKey}`);
      firstEl?.focus();
      firstEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    if (!allCheckboxesChecked) {
      setSubmitError('Please check all three mandatory declarations to submit.');
      return;
    }

    if (!auth?.currentUser || !isVerifiedDespuUser(auth.currentUser)) {
      setUser(null);
      setAuthError(DOMAIN_ERROR);
      return;
    }

    if (!APPS_SCRIPT_URL) {
      setSubmitError(
        'Submission endpoint is not configured. Missing VITE_APPS_SCRIPT_URL.'
      );
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const idToken = await auth.currentUser.getIdToken(true);
      const trimmedFirst = firstName.trim();
      const trimmedLast = lastName.trim();
      const fullName = `${trimmedFirst} ${trimmedLast}`.trim();
      const availabilityValue =
        availability === 'Limited' && availabilityNote.trim()
          ? `Limited — ${availabilityNote.trim()}`
          : availability;

      const action = isEditing && existingApp ? 'update' : 'submit';
      const payload = {
        action,
        idToken,
        firstName: trimmedFirst,
        lastName: trimmedLast,
        fullName,
        whatsapp: whatsapp.trim(),
        school: selectedSchool.label,
        program,
        department: `${selectedSchool.short} — ${program}`,
        year,
        primaryRole,
        secondaryRole: secondaryRole || 'None',
        openToVolunteer: openToCoreMember,
        openToCoreMember,
        experience: experience.trim(),
        portfolio: portfolio.trim(),
        firstMonthPriority: firstMonthPriority.trim(),
        availability: availabilityValue,
      };

      const response = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });

      const rawText = await response.text();
      let result;
      try {
        result = JSON.parse(rawText);
      } catch {
        throw new Error(
          'Unexpected response from the application server. Please try again in a moment.'
        );
      }

      if (result?.ok) {
        const savedRecord = result.application || {
          timestamp: new Date().toISOString(),
          email: auth.currentUser.email,
          fullName,
          whatsapp: payload.whatsapp,
          department: payload.department,
          year: payload.year,
          primaryRole: payload.primaryRole,
          secondaryRole: payload.secondaryRole,
          openToCoreMember: payload.openToCoreMember,
          experience: payload.experience,
          portfolio: payload.portfolio,
          firstMonthPriority: payload.firstMonthPriority,
          availability: payload.availability,
        };
        setExistingApp(savedRecord);
        setSubmittedData({
          fullName,
          email: auth.currentUser.email,
          school: `${selectedSchool.short} — ${program}`,
          primaryRole: payload.primaryRole,
          isUpdate: action === 'update',
        });
        setIsEditing(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setSubmitError(
          result?.error ||
            'Could not submit your application. Please try again.'
        );
        if (result?.code === 'ALREADY_APPLIED') {
          await checkExistingApplication(auth.currentUser);
        }
        requestAnimationFrame(() => {
          errorBannerRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
          });
        });
      }
    } catch (err) {
      setSubmitError(
        err?.message ||
          'Network error while submitting your application. Please check your connection and try again.'
      );
      requestAnimationFrame(() => {
        errorBannerRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SimpleHeader />

      <main className="relative z-10 min-h-screen px-6 pt-28 pb-20">
        {/* Ambient spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-1/2 top-24 -translate-x-1/2 w-[360px] h-[360px] sm:w-[680px] sm:h-[680px] rounded-full bg-[radial-gradient(circle_at_center,rgba(230,43,30,0.12)_0%,transparent_65%)]"
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="text-center mb-10"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E62B1E]/35 bg-[#E62B1E]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-red-200 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E62B1E]" aria-hidden="true" />
              Core Committee Recruitment
            </span>
            <h1 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Department Head Application
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-gray-400">
              Apply to lead a department for the inaugural TEDxDESPU Core Committee. Verified <span className="text-gray-200 font-medium">@despu.edu.in</span> Google sign-in is required.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-gray-200">
              <CalendarClock className="h-3.5 w-3.5 text-[#E62B1E]" aria-hidden="true" />
              <span>Applications close 5th Jan</span>
            </div>
          </motion.div>

          {/* Loading Auth State */}
          {!authReady && (
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-12 text-center backdrop-blur-md">
              <Loader2 className="mx-auto h-7 w-7 animate-spin text-[#E62B1E]" aria-hidden="true" />
              <p className="mt-4 text-sm text-gray-400">Checking authentication status…</p>
            </div>
          )}

          {/* Confirmation Card */}
          {authReady && submittedData && (
            <motion.section
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              aria-live="polite"
              className="rounded-3xl border border-white/15 bg-white/[0.05] p-8 sm:p-10 text-center backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </div>

              <h2 className="mt-6 text-2xl sm:text-3xl font-bold text-white">
                {submittedData.isUpdate ? 'Application Updated' : 'Application Received'}
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base leading-relaxed text-gray-300">
                {submittedData.isUpdate
                  ? 'Your changes have been saved. Shortlisted candidates will be contacted via WhatsApp/email for in-person campus interviews.'
                  : 'Thank you for applying to lead TEDxDESPU. Shortlisted candidates will be contacted via WhatsApp/email for in-person campus interviews.'}
              </p>

              <dl className="mx-auto mt-8 max-w-md divide-y divide-white/10 rounded-2xl border border-white/10 bg-black/40 text-left text-sm">
                <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <dt className="text-gray-400">Applicant</dt>
                  <dd className="font-medium text-white text-right">{submittedData.fullName}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <dt className="text-gray-400">Verified Email</dt>
                  <dd className="font-medium text-white text-right break-all">{submittedData.email}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <dt className="text-gray-400 shrink-0">Program</dt>
                  <dd className="font-medium text-gray-200 text-right">{submittedData.school}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <dt className="text-gray-400">Primary Role</dt>
                  <dd className="font-medium text-[#ff6b61] text-right">{submittedData.primaryRole}</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                {existingApp && (
                  <button
                    type="button"
                    onClick={() => {
                      populateFormFromApp(existingApp);
                      setSubmittedData(null);
                      setIsEditing(true);
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/40 hover:bg-white/[0.1] cursor-pointer"
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                    <span>Edit application</span>
                  </button>
                )}
                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E62B1E] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(230,43,30,0.35)] transition-[background-color,transform] duration-200 hover:bg-[#ff3628] hover:-translate-y-0.5"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to TEDxDESPU</span>
                </Link>
              </div>
            </motion.section>
          )}

          {/* Sign-In Gate */}
          {authReady && !user && !submittedData && (
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 sm:p-10 text-center backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E62B1E]/10 border border-[#E62B1E]/25 text-[#E62B1E]">
                <ShieldCheck className="h-7 w-7" aria-hidden="true" />
              </div>

              <h2 className="mt-5 text-xl sm:text-2xl font-bold text-white">
                Verify your DESPU identity
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-400">
                Sign in with your official{' '}
                <span className="font-semibold text-white">@despu.edu.in</span>{' '}
                Google account to unlock the application form. One submission per student email.
              </p>

              {preselectedRole && (
                <div className="mx-auto mt-5 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-2xl sm:rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-center text-xs text-gray-300">
                  <span>Selected role:</span>
                  <span className="font-semibold text-white">{preselectedRole}</span>
                </div>
              )}

              {authError && (
                <div
                  role="alert"
                  className="mx-auto mt-6 flex max-w-md items-start gap-3 rounded-2xl border border-[#E62B1E]/50 bg-[#E62B1E]/15 px-4 py-3.5 text-left text-sm text-red-100"
                >
                  <AlertCircle className="h-5 w-5 shrink-0 text-[#E62B1E] mt-0.5" aria-hidden="true" />
                  <span>{authError}</span>
                </div>
              )}

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => handleGoogleSignIn(false)}
                  disabled={authLoading}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-gray-900 shadow-[0_10px_32px_rgba(255,255,255,0.12)] transition-[transform,background-color,box-shadow] duration-200 hover:bg-gray-100 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 cursor-pointer"
                >
                  {authLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin text-gray-700" aria-hidden="true" />
                  ) : (
                    <GoogleLogo />
                  )}
                  <span>
                    {authLoading
                      ? 'Opening Google Sign-In…'
                      : 'Sign in with Google (@despu.edu.in)'}
                  </span>
                </button>
              </div>

              <p className="mt-6 text-xs text-gray-500">
                {COMPLIANCE_NOTE}
              </p>
            </motion.section>
          )}

          {/* Checking existing submission */}
          {authReady && user && checkingStatus && !submittedData && (
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-12 text-center backdrop-blur-md">
              <Loader2 className="mx-auto h-7 w-7 animate-spin text-[#E62B1E]" aria-hidden="true" />
              <p className="mt-4 text-sm text-gray-400">Checking your application status…</p>
            </div>
          )}

          {/* Already Applied Card */}
          {authReady && user && !checkingStatus && existingApp && !isEditing && !submittedData && (
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="rounded-3xl border border-white/15 bg-white/[0.05] p-8 sm:p-10 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
            >
              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/35 bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h2 className="mt-5 text-2xl sm:text-3xl font-bold text-white">
                  You&apos;ve already applied
                </h2>
                <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-gray-300">
                  We already have an application submitted from{' '}
                  <span className="font-semibold text-white break-all">{user.email}</span>.
                  Want to update your answers before applications close on 5th Jan?
                </p>
              </div>

              <dl className="mx-auto mt-7 max-w-lg divide-y divide-white/10 rounded-2xl border border-white/10 bg-black/40 text-left text-sm">
                <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <dt className="text-gray-400 shrink-0">Applicant</dt>
                  <dd className="font-medium text-white text-right">{existingApp.fullName}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <dt className="text-gray-400 shrink-0">Program</dt>
                  <dd className="font-medium text-gray-200 text-right">{existingApp.department}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <dt className="text-gray-400 shrink-0">Year</dt>
                  <dd className="font-medium text-gray-200 text-right">{existingApp.year}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <dt className="text-gray-400 shrink-0">Primary Role</dt>
                  <dd className="font-medium text-[#ff6b61] text-right">{existingApp.primaryRole}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <dt className="text-gray-400 shrink-0">Secondary Role</dt>
                  <dd className="font-medium text-gray-200 text-right">{existingApp.secondaryRole || 'None'}</dd>
                </div>
                {existingApp.timestamp && formatTimestamp(existingApp.timestamp) && (
                  <div className="flex items-center justify-between gap-4 px-5 py-3.5">
                    <dt className="text-gray-400 shrink-0">Last Updated</dt>
                    <dd className="text-xs text-gray-400 text-right">
                      {formatTimestamp(existingApp.timestamp)}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    populateFormFromApp(existingApp);
                    setSubmitError('');
                    setIsEditing(true);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#E62B1E] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(230,43,30,0.35)] transition-[background-color,transform] duration-200 hover:bg-[#ff3628] hover:-translate-y-0.5 cursor-pointer"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  <span>Edit Application</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleGoogleSignIn(true)}
                  disabled={authLoading}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-gray-200 transition-colors hover:border-white/35 hover:text-white cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  <span>Switch account</span>
                </button>
              </div>
            </motion.section>
          )}

          {/* Application Form */}
          {authReady && user && !checkingStatus && (!existingApp || isEditing) && !submittedData && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              {/* Editing Banner */}
              {isEditing && existingApp && (
                <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[#E62B1E]/35 bg-[#E62B1E]/10 px-5 py-3.5 text-sm text-red-100">
                  <div className="flex items-center gap-2.5">
                    <Pencil className="h-4 w-4 shrink-0 text-[#E62B1E]" aria-hidden="true" />
                    <span>Editing your existing application. Saving will update your row in place.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setSubmitError('');
                      setFieldErrors({});
                    }}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3.5 py-1.5 text-xs font-medium text-gray-200 hover:border-white/35 hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Cancel</span>
                  </button>
                </div>
              )}
              {/* Verified Account Bar */}
              <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.08] px-5 py-4 backdrop-blur-md">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-300">
                      Verified DESPU Account
                    </p>
                    <p className="truncate text-sm font-medium text-white">
                      {user.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleGoogleSignIn(true)}
                  disabled={authLoading || isSubmitting}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs font-medium text-gray-200 transition-colors hover:border-white/35 hover:text-white disabled:opacity-50 cursor-pointer"
                >
                  {authLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>Switch account</span>
                </button>
              </div>

              {(authError || submitError) && (
                <div
                  ref={errorBannerRef}
                  role="alert"
                  className="mb-6 flex items-start gap-3 rounded-2xl border border-[#E62B1E]/55 bg-[#E62B1E]/15 px-5 py-4 text-sm text-red-100"
                >
                  <AlertCircle className="h-5 w-5 shrink-0 text-[#E62B1E] mt-0.5" aria-hidden="true" />
                  <span>{submitError || authError}</span>
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-8 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-10 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.45)]"
              >
                {/* Section: Applicant Details */}
                <fieldset className="space-y-5">
                  <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E62B1E] pb-2 border-b border-white/10 w-full">
                    Personal &amp; Academic Details
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="field-firstName" className={LABEL_CLASS}>
                        First Name <span className="text-[#E62B1E]">*</span>
                      </label>
                      <input
                        id="field-firstName"
                        type="text"
                        required
                        autoComplete="given-name"
                        value={firstName}
                        onChange={(e) => {
                          setFirstName(e.target.value);
                          clearFieldError('firstName');
                        }}
                        placeholder="First name"
                        className={INPUT_CLASS}
                      />
                      {fieldErrors.firstName && (
                        <p className="mt-1.5 text-xs text-[#ff6b61]">{fieldErrors.firstName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="field-lastName" className={LABEL_CLASS}>
                        Last Name <span className="text-[#E62B1E]">*</span>
                      </label>
                      <input
                        id="field-lastName"
                        type="text"
                        required
                        autoComplete="family-name"
                        value={lastName}
                        onChange={(e) => {
                          setLastName(e.target.value);
                          clearFieldError('lastName');
                        }}
                        placeholder="Last name"
                        className={INPUT_CLASS}
                      />
                      {fieldErrors.lastName && (
                        <p className="mt-1.5 text-xs text-[#ff6b61]">{fieldErrors.lastName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="field-email" className={LABEL_CLASS}>
                        College Email ID{' '}
                        <span className="text-emerald-400/90 text-xs font-normal">(verified)</span>
                      </label>
                      <div className="relative">
                        <input
                          id="field-email"
                          type="email"
                          value={user.email || ''}
                          readOnly
                          disabled
                          className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 pr-10 text-sm text-gray-300 cursor-not-allowed"
                        />
                        <Lock
                          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-400/80"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="field-whatsapp" className={LABEL_CLASS}>
                        WhatsApp Number <span className="text-[#E62B1E]">*</span>
                      </label>
                      <div className="relative flex">
                        <span className="inline-flex items-center rounded-l-xl border border-r-0 border-white/15 bg-white/[0.06] px-3 text-sm text-gray-400 select-none">
                          +91
                        </span>
                        <input
                          id="field-whatsapp"
                          type="tel"
                          inputMode="numeric"
                          required
                          autoComplete="tel-national"
                          maxLength={14}
                          value={whatsapp}
                          onChange={(e) => {
                            setWhatsapp(normalizeIndianMobile(e.target.value));
                            clearFieldError('whatsapp');
                          }}
                          placeholder="9876543210"
                          className={`${INPUT_CLASS} rounded-l-none`}
                        />
                      </div>
                      {fieldErrors.whatsapp ? (
                        <p className="mt-1.5 text-xs text-[#ff6b61]">{fieldErrors.whatsapp}</p>
                      ) : (
                        <p className="mt-1.5 text-xs text-gray-500">10-digit Indian mobile</p>
                      )}
                    </div>
                  </div>

                  {/* School & Dependent Program Selection */}
                  <div className="grid grid-cols-1 gap-5">
                    <div>
                      <label htmlFor="field-school" className={LABEL_CLASS}>
                        School <span className="text-[#E62B1E]">*</span>
                      </label>
                      <SmoothSelect
                        id="field-school"
                        value={schoolId}
                        onChange={(nextSchoolId) => {
                          setSchoolId(nextSchoolId);
                          setProgram('');
                          clearFieldError('school');
                          clearFieldError('program');
                        }}
                        options={SCHOOL_OPTIONS}
                        placeholder="Select your DESPU school"
                      />
                      {fieldErrors.school && (
                        <p className="mt-1.5 text-xs text-[#ff6b61]">{fieldErrors.school}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <div className="sm:col-span-2">
                        <label htmlFor="field-program" className={LABEL_CLASS}>
                          Program / Course <span className="text-[#E62B1E]">*</span>
                        </label>
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.div
                            key={schoolId || 'none'}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2, ease: EASE }}
                          >
                            <SmoothSelect
                              id="field-program"
                              value={program}
                              onChange={(nextProgram) => {
                                setProgram(nextProgram);
                                clearFieldError('program');
                              }}
                              groups={programGroups}
                              disabled={!selectedSchool}
                              searchable={totalProgramsCount >= 6}
                              searchPlaceholder={`Search ${selectedSchool?.short || ''} programs…`}
                              placeholder={
                                selectedSchool
                                  ? `Select your ${selectedSchool.short} UG / PG program`
                                  : 'Select a school first'
                              }
                            />
                          </motion.div>
                        </AnimatePresence>
                        {fieldErrors.program && (
                          <p className="mt-1.5 text-xs text-[#ff6b61]">{fieldErrors.program}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="field-year" className={LABEL_CLASS}>
                          Year of Study <span className="text-[#E62B1E]">*</span>
                        </label>
                        <SmoothSelect
                          id="field-year"
                          value={year}
                          onChange={(nextYear) => {
                            setYear(nextYear);
                            clearFieldError('year');
                          }}
                          options={YEAR_OPTIONS}
                          placeholder="Select year"
                        />
                        {fieldErrors.year && (
                          <p className="mt-1.5 text-xs text-[#ff6b61]">{fieldErrors.year}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </fieldset>

                {/* Section: Role Preferences */}
                <fieldset className="space-y-5">
                  <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E62B1E] pb-2 border-b border-white/10 w-full">
                    Role Preferences
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="field-primaryRole" className={LABEL_CLASS}>
                        Primary Role Choice <span className="text-[#E62B1E]">*</span>
                      </label>
                      <SmoothSelect
                        id="field-primaryRole"
                        value={primaryRole}
                        onChange={(next) => {
                          setPrimaryRole(next);
                          if (secondaryRole === next) {
                            setSecondaryRole('None');
                          }
                          clearFieldError('primaryRole');
                          clearFieldError('secondaryRole');
                        }}
                        options={PRIMARY_ROLE_OPTIONS}
                        placeholder="Select a Department Head role"
                      />
                      {fieldErrors.primaryRole && (
                        <p className="mt-1.5 text-xs text-[#ff6b61]">{fieldErrors.primaryRole}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="field-secondaryRole" className={LABEL_CLASS}>
                        Secondary Role Choice{' '}
                        <span className="text-gray-500 font-normal">(optional)</span>
                      </label>
                      <SmoothSelect
                        id="field-secondaryRole"
                        value={secondaryRole}
                        onChange={(next) => {
                          setSecondaryRole(next);
                          clearFieldError('secondaryRole');
                        }}
                        options={secondaryRoleOptions}
                        placeholder="None"
                      />
                      {fieldErrors.secondaryRole && (
                        <p className="mt-1.5 text-xs text-[#ff6b61]">{fieldErrors.secondaryRole}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <p className={LABEL_CLASS}>
                      Open to joining as a Volunteer if not selected as Head?{' '}
                      <span className="text-[#E62B1E]">*</span>
                    </p>
                    <div
                      id="field-openToCoreMember"
                      tabIndex={-1}
                      className="flex flex-wrap gap-3 outline-none"
                    >
                      {['Yes', 'No'].map((option) => {
                        const selected = openToCoreMember === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => {
                              setOpenToCoreMember(option);
                              clearFieldError('openToCoreMember');
                            }}
                            aria-pressed={selected}
                            className={`rounded-xl border px-6 py-2.5 text-sm font-medium transition-[border-color,background-color,color] duration-200 cursor-pointer ${
                              selected
                                ? 'border-[#E62B1E] bg-[#E62B1E]/20 text-white'
                                : 'border-white/15 bg-black/40 text-gray-300 hover:border-white/30 hover:text-white'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                    {fieldErrors.openToCoreMember && (
                      <p className="mt-1.5 text-xs text-[#ff6b61]">
                        {fieldErrors.openToCoreMember}
                      </p>
                    )}
                  </div>
                </fieldset>

                {/* Section: Experience & Vision */}
                <fieldset className="space-y-5">
                  <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E62B1E] pb-2 border-b border-white/10 w-full">
                    Experience &amp; Thinking
                  </legend>

                  <div>
                    <label htmlFor="field-experience" className={LABEL_CLASS}>
                      Relevant Experience &amp; Past Work{' '}
                      <span className="text-gray-500 font-normal">(optional)</span>
                    </label>
                    <p className="mb-2.5 text-xs leading-relaxed text-gray-400">
                      Not required — this is open to newcomers too. Past experience is a bonus, not a filter, and first-time applicants will not be at a disadvantage.
                    </p>
                    <textarea
                      id="field-experience"
                      rows={4}
                      value={experience}
                      onChange={(e) => {
                        setExperience(e.target.value);
                        clearFieldError('experience');
                      }}
                      placeholder="Optional: share any events, clubs, projects, creative work, or personal initiatives you've worked on — or skip if you're applying for the first time."
                      className={`${INPUT_CLASS} resize-y`}
                    />
                    {fieldErrors.experience && (
                      <p className="mt-1.5 text-xs text-[#ff6b61]">{fieldErrors.experience}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="field-portfolio" className={LABEL_CLASS}>
                      Portfolio / Work Links{' '}
                      <span className="text-gray-500 font-normal">(optional)</span>
                    </label>
                    <input
                      id="field-portfolio"
                      type="text"
                      value={portfolio}
                      onChange={(e) => setPortfolio(e.target.value)}
                      placeholder="https://..."
                      className={INPUT_CLASS}
                    />
                    <p className="mt-1.5 text-xs text-gray-500">
                      Instagram, Behance, Drive reel, GitHub, LinkedIn — strongly recommended for Design &amp; Production
                    </p>
                  </div>

                  <div>
                    <label htmlFor="field-firstMonthPriority" className={LABEL_CLASS}>
                      If selected as Head of this team, what is one concrete thing you would prioritize in your first month?{' '}
                      <span className="text-[#E62B1E]">*</span>
                    </label>
                    <textarea
                      id="field-firstMonthPriority"
                      required
                      rows={3}
                      value={firstMonthPriority}
                      onChange={(e) => {
                        setFirstMonthPriority(e.target.value);
                        clearFieldError('firstMonthPriority');
                      }}
                      placeholder="Be specific about an outcome, milestone, or system you would build in your first 30 days."
                      className={`${INPUT_CLASS} resize-y`}
                    />
                    {fieldErrors.firstMonthPriority && (
                      <p className="mt-1.5 text-xs text-[#ff6b61]">
                        {fieldErrors.firstMonthPriority}
                      </p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="block text-sm font-medium text-gray-200">
                        Campus availability for in-person interviews &amp; weekly Core Syncs through March 2027{' '}
                        <span className="text-[#E62B1E]">*</span>
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Event date is TBA (tentatively March 2027).
                      </p>
                    </div>
                    <div
                      id="field-availability"
                      tabIndex={-1}
                      className="flex flex-wrap gap-3 outline-none"
                    >
                      {['Yes', 'Limited'].map((option) => {
                        const selected = availability === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => {
                              setAvailability(option);
                              clearFieldError('availability');
                            }}
                            aria-pressed={selected}
                            className={`rounded-xl border px-6 py-2.5 text-sm font-medium transition-[border-color,background-color,color] duration-200 cursor-pointer ${
                              selected
                                ? 'border-[#E62B1E] bg-[#E62B1E]/20 text-white'
                                : 'border-white/15 bg-black/40 text-gray-300 hover:border-white/30 hover:text-white'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                    {availability === 'Limited' && (
                      <input
                        type="text"
                        value={availabilityNote}
                        onChange={(e) => setAvailabilityNote(e.target.value)}
                        placeholder="Optional note (e.g., internship dates, exam schedule)"
                        className={INPUT_CLASS}
                      />
                    )}
                    {fieldErrors.availability && (
                      <p className="mt-1.5 text-xs text-[#ff6b61]">
                        {fieldErrors.availability}
                      </p>
                    )}
                  </div>
                </fieldset>

                {/* Section: Mandatory Acknowledgements */}
                <fieldset className="space-y-4">
                  <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E62B1E] pb-2 border-b border-white/10 w-full">
                    Mandatory Declarations
                  </legend>

                  <label className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-black/30 p-4 cursor-pointer transition-colors hover:border-white/25">
                    <input
                      type="checkbox"
                      checked={ackVolunteer}
                      onChange={(e) => setAckVolunteer(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 rounded border-white/30 accent-[#E62B1E] cursor-pointer"
                    />
                    <span className="text-sm leading-relaxed text-gray-300">
                      I understand this is a 100% unpaid volunteer role and shortlisted candidates will be invited for an in-person interview on campus.
                    </span>
                  </label>

                  <label className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-black/30 p-4 cursor-pointer transition-colors hover:border-white/25">
                    <input
                      type="checkbox"
                      checked={ackNoSpeaking}
                      onChange={(e) => setAckNoSpeaking(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 rounded border-white/30 accent-[#E62B1E] cursor-pointer"
                    />
                    <span className="text-sm leading-relaxed text-gray-300">
                      I understand that under TEDx rules, Organizing Committee members (Heads and team members) are strictly ineligible to apply or speak on stage at TEDxDESPU.
                    </span>
                  </label>

                  <label className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-black/30 p-4 cursor-pointer transition-colors hover:border-white/25">
                    <input
                      type="checkbox"
                      checked={ackTedProfile}
                      onChange={(e) => setAckTedProfile(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 rounded border-white/30 accent-[#E62B1E] cursor-pointer"
                    />
                    <span className="text-sm leading-relaxed text-gray-300">
                      If selected, I agree to create a free personal TED.com profile for official event-page credit.
                    </span>
                  </label>
                </fieldset>

                {/* Submit Bar */}
                <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                  <p className="text-xs text-gray-500">
                    {allCheckboxesChecked
                      ? 'Ready to submit your application.'
                      : 'Check all three declarations above or click Agree to all.'}
                  </p>
                  <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => {
                        const next = !allCheckboxesChecked;
                        setAckVolunteer(next);
                        setAckNoSpeaking(next);
                        setAckTedProfile(next);
                      }}
                      aria-pressed={allCheckboxesChecked}
                      className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 text-sm font-medium transition-[border-color,background-color,color] duration-200 disabled:opacity-50 cursor-pointer ${
                        allCheckboxesChecked
                          ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/20'
                          : 'border-white/20 bg-white/[0.05] text-gray-200 hover:border-white/40 hover:bg-white/[0.1] hover:text-white'
                      }`}
                    >
                      <CheckCircle2
                        className={`h-4 w-4 ${
                          allCheckboxesChecked ? 'text-emerald-400' : 'text-gray-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{allCheckboxesChecked ? 'Agreed to all' : 'Agree to all'}</span>
                    </button>

                    <button
                      type="submit"
                      disabled={!allCheckboxesChecked || isSubmitting}
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E62B1E] px-8 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_12px_36px_rgba(230,43,30,0.35)] transition-[transform,background-color,box-shadow,opacity] duration-200 hover:bg-[#ff3628] hover:-translate-y-0.5 hover:shadow-[0_16px_44px_rgba(230,43,30,0.5)] disabled:opacity-45 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:bg-[#E62B1E] cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>{isEditing ? 'Saving…' : 'Submitting…'}</span>
                        </>
                      ) : (
                        <>
                          <span>{isEditing ? 'Save Changes' : 'Submit Application'}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
