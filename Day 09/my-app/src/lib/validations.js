import { z } from 'zod';
export const authSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters')
})

export const taskSchema = z.object({
    title: z.string().min(1, 'Title is required').max(255),
    description: z.string().optional()
})