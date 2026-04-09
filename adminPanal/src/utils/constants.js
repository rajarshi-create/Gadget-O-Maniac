export const EVENT_TYPES = [
  'All',
  'Prompting',
  'Gaming',
  'Robotics',
  'Quiz/Puzzle',
  'Cad-Design',
  'Model & Project presentation',
  'Debate',
  'Photography',
  'IDEA PITCHING'
];

export const STATUS_OPTIONS = [
  { value: 'All', label: 'All Status', color: 'gray' },
  { value: 'Pending', label: 'Pending', color: 'yellow' },
  { value: 'Approved', label: 'Approved', color: 'green' },
  { value: 'Rejected', label: 'Rejected', color: 'red' }
];

export const REGISTRATION_STATUS = {
  PENDING: 'Pending',
  APPROVED: 'Approved',
  REJECTED: 'Rejected'
};

export const API_ENDPOINTS = {
  REGISTRATIONS: '/api/registrations',
  UPDATE_STATUS: '/api/registrations/:id/status',
  DELETE_REGISTRATION: '/api/registrations/:id',
  EXPORT_DATA: '/api/registrations/export'
};

export const TABLE_CONFIG = {
  ROWS_PER_PAGE: 10,
  DEFAULT_SORT: 'id',
  SORT_DIRECTION: 'asc'
};
