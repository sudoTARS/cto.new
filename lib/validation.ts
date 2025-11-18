import { z } from 'zod'

export const waitlistFormSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().min(2, 'Company name must be at least 2 characters'),
  position: z.string().min(2, 'Position must be at least 2 characters'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  interests: z.array(z.string()).min(1, 'Please select at least one area of interest'),
  experience: z.enum(['0-2', '2-5', '5-10', '10+'], {
    errorMap: () => ({ message: 'Please select your experience level' }),
  }),
})

export type WaitlistFormData = z.infer<typeof waitlistFormSchema>
