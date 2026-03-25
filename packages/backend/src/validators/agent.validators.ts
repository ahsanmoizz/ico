import { z } from 'zod';

export const stage1IndividualSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  whatsapp: z.string().min(8, 'WhatsApp number is required'),
  country: z.string().min(2, 'Country is required'),
  state: z.string().min(2, 'State is required'),
  city: z.string().min(2, 'City is required'),
  area: z.string().min(2, 'Area is required'),
  areaServiced: z.string().min(2, 'Area serviced is required'),
  preApprovalDescription: z.string().min(10, 'A short cover letter / description is required'),
});

export const stage1CompanySchema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  email: z.string().email('Invalid email address'),
  contactNumber: z.string().min(8, 'Contact number is required'),
  country: z.string().min(2, 'Country is required'),
  state: z.string().min(2, 'State is required'),
  city: z.string().min(2, 'City is required'),
  area: z.string().min(2, 'Area is required'),
  areaServiced: z.string().min(2, 'Area serviced is required'),
  preApprovalDescription: z.string().min(10, 'A short cover letter / description is required'),
});

export type Stage1IndividualDto = z.infer<typeof stage1IndividualSchema>;
export type Stage1CompanyDto = z.infer<typeof stage1CompanySchema>;
