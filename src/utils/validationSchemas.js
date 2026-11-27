import { z } from 'zod';
import { ISSUE_SEVERITIES, ROLES } from './constants';

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  ward: z.string().min(2, 'Please provide your ward or locality'),
  role: z.enum([ROLES.CITIZEN, ROLES.MODERATOR, ROLES.DEPARTMENT, ROLES.ADMIN]).default(ROLES.CITIZEN),
});

export const reportIssueSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  category: z.string().min(1, 'Please select a category'),
  severity: z.enum([
    ISSUE_SEVERITIES.LOW,
    ISSUE_SEVERITIES.MEDIUM,
    ISSUE_SEVERITIES.HIGH,
    ISSUE_SEVERITIES.CRITICAL,
  ]),
  description: z.string().min(15, 'Description must be at least 15 characters'),
  address: z.string().min(5, 'Please provide the issue location address'),
});

export const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  ward: z.string().min(2, 'Please provide your ward or locality'),
});
