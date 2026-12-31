import assert from 'node:assert/strict';
import {
  normalizeIndianMobile,
  splitDisplayName,
  parseDepartmentValue,
  parseAvailabilityValue,
  validateApplication,
} from './formHelpers.js';

// normalizeIndianMobile
assert.equal(normalizeIndianMobile('+91 98765 43210'), '9876543210');
assert.equal(normalizeIndianMobile('09876543210'), '9876543210');
assert.equal(normalizeIndianMobile('98765-43210'), '9876543210');
assert.equal(normalizeIndianMobile('919876543210'), '9876543210');
assert.equal(normalizeIndianMobile('9876543210999'), '9876543210');

// splitDisplayName
assert.deepEqual(splitDisplayName(''), { firstName: '', lastName: '' });
assert.deepEqual(splitDisplayName('Arnav'), { firstName: 'Arnav', lastName: '' });
assert.deepEqual(splitDisplayName('Arnav Sanjay Nisal'), {
  firstName: 'Arnav',
  lastName: 'Sanjay Nisal',
});

// parseDepartmentValue
assert.deepEqual(
  parseDepartmentValue('SOET — B.Tech. Computer Science and Engineering (CSE)'),
  { schoolId: 'soet', program: 'B.Tech. Computer Science and Engineering (CSE)' }
);
assert.deepEqual(parseDepartmentValue('MCA (Master of Computer Applications)'), {
  schoolId: 'sosm',
  program: 'MCA (Master of Computer Applications)',
});
assert.deepEqual(parseDepartmentValue('Unknown Dept'), {
  schoolId: '',
  program: '',
});

// parseAvailabilityValue
assert.deepEqual(parseAvailabilityValue('Yes'), {
  availability: 'Yes',
  availabilityNote: '',
});
assert.deepEqual(parseAvailabilityValue('Limited'), {
  availability: 'Limited',
  availabilityNote: '',
});
assert.deepEqual(parseAvailabilityValue('Limited — Exams — Jan 10'), {
  availability: 'Limited',
  availabilityNote: 'Exams — Jan 10',
});

// validateApplication
const valid = {
  firstName: 'Arnav',
  lastName: 'Nisal',
  whatsapp: '9021677216',
  schoolId: 'soet',
  program: 'B.Tech. Computer Science and Engineering (CSE)',
  year: 'TY',
  primaryRole: 'Curation & Speaker Experience Head',
  secondaryRole: 'None',
  openToVolunteer: 'Yes',
  firstMonthPriority: 'Draft speaker outreach shortlist.',
  availability: 'Yes',
};
assert.deepEqual(validateApplication(valid), {});
assert.ok(validateApplication({ ...valid, whatsapp: '12345' }).whatsapp);
assert.ok(
  validateApplication({ ...valid, secondaryRole: valid.primaryRole })
    .secondaryRole
);
assert.deepEqual(
  Object.keys(validateApplication({ ...valid, firstName: '   ' })),
  ['firstName']
);

console.log('formHelpers assertions passed');
