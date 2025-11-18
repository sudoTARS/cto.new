'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { waitlistFormSchema, WaitlistFormData } from '@/lib/validation'
import { exportToExcel, WaitlistRecord } from '@/lib/excel-export'

interface FormState {
  isSubmitting: boolean
  isSuccess: boolean
  error: string | null
  data: WaitlistRecord[]
}

const INTERESTS = [
  'Tanker Trading',
  'Container Trading',
  'Bulk Commodities',
  'Fleet Management',
  'Logistics',
  'Risk Management',
  'Market Analysis',
  'Compliance',
]

export const WaitlistForm = () => {
  const [formState, setFormState] = useState<FormState>({
    isSubmitting: false,
    isSuccess: false,
    error: null,
    data: [],
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<WaitlistFormData>({
    resolver: zodResolver(waitlistFormSchema),
    defaultValues: {
      interests: [],
      experience: '2-5',
    },
  })

  const onSubmit = async (data: WaitlistFormData) => {
    setFormState(prev => ({
      ...prev,
      isSubmitting: true,
      error: null,
    }))

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500))

      const newRecord: WaitlistRecord = {
        ...data,
        interests: data.interests.join(', '),
        signupDate: new Date().toISOString().split('T')[0],
      }

      setFormState(prev => ({
        ...prev,
        data: [...prev.data, newRecord],
        isSuccess: true,
        isSubmitting: false,
      }))

      reset()

      // Clear success message after 3 seconds
      setTimeout(() => {
        setFormState(prev => ({ ...prev, isSuccess: false }))
      }, 3000)
    } catch (err) {
      setFormState(prev => ({
        ...prev,
        error: 'Failed to submit form. Please try again.',
        isSubmitting: false,
      }))
    }
  }

  const handleExport = () => {
    if (formState.data.length === 0) {
      setFormState(prev => ({
        ...prev,
        error: 'No data to export. Please submit the form first.',
      }))
      setTimeout(() => {
        setFormState(prev => ({ ...prev, error: null }))
      }, 3000)
      return
    }
    exportToExcel(formState.data)
  }

  return (
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-xl border border-purple-500/20 rounded-3xl p-8 md:p-12 glow-box shadow-2xl"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-white">
          Join the <span className="gradient-text">Future</span>
        </h2>
        <p className="text-purple-200 mb-8">
          Get early access to the next generation of shipbroking
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Name Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-purple-100 mb-2">
                First Name
              </label>
              <input
                {...register('firstName')}
                type="text"
                placeholder="John"
                className={`w-full glass-input text-white placeholder-purple-300/50 rounded-lg px-4 py-3 ${
                  errors.firstName ? 'input-error' : ''
                }`}
              />
              {errors.firstName && (
                <p className="text-red-400 text-sm mt-1">{errors.firstName.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-purple-100 mb-2">
                Last Name
              </label>
              <input
                {...register('lastName')}
                type="text"
                placeholder="Smith"
                className={`w-full glass-input text-white placeholder-purple-300/50 rounded-lg px-4 py-3 ${
                  errors.lastName ? 'input-error' : ''
                }`}
              />
              {errors.lastName && (
                <p className="text-red-400 text-sm mt-1">{errors.lastName.message}</p>
              )}
            </div>
          </div>

          {/* Email and Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-purple-100 mb-2">
                Email
              </label>
              <input
                {...register('email')}
                type="email"
                placeholder="john@example.com"
                className={`w-full glass-input text-white placeholder-purple-300/50 rounded-lg px-4 py-3 ${
                  errors.email ? 'input-error' : ''
                }`}
              />
              {errors.email && (
                <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-purple-100 mb-2">
                Phone
              </label>
              <input
                {...register('phone')}
                type="tel"
                placeholder="+1-555-0123"
                className={`w-full glass-input text-white placeholder-purple-300/50 rounded-lg px-4 py-3 ${
                  errors.phone ? 'input-error' : ''
                }`}
              />
              {errors.phone && (
                <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>
              )}
            </div>
          </div>

          {/* Company and Position */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-purple-100 mb-2">
                Company
              </label>
              <input
                {...register('company')}
                type="text"
                placeholder="Maritime Solutions Inc."
                className={`w-full glass-input text-white placeholder-purple-300/50 rounded-lg px-4 py-3 ${
                  errors.company ? 'input-error' : ''
                }`}
              />
              {errors.company && (
                <p className="text-red-400 text-sm mt-1">{errors.company.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-purple-100 mb-2">
                Position
              </label>
              <input
                {...register('position')}
                type="text"
                placeholder="Senior Broker"
                className={`w-full glass-input text-white placeholder-purple-300/50 rounded-lg px-4 py-3 ${
                  errors.position ? 'input-error' : ''
                }`}
              />
              {errors.position && (
                <p className="text-red-400 text-sm mt-1">{errors.position.message}</p>
              )}
            </div>
          </div>

          {/* Experience Level */}
          <div>
            <label className="block text-sm font-semibold text-purple-100 mb-3">
              Years of Experience
            </label>
            <select
              {...register('experience')}
              className="w-full glass-input text-white rounded-lg px-4 py-3 bg-purple-900/30"
            >
              <option value="0-2">0-2 years</option>
              <option value="2-5">2-5 years</option>
              <option value="5-10">5-10 years</option>
              <option value="10+">10+ years</option>
            </select>
            {errors.experience && (
              <p className="text-red-400 text-sm mt-1">{errors.experience.message}</p>
            )}
          </div>

          {/* Interests */}
          <div>
            <label className="block text-sm font-semibold text-purple-100 mb-3">
              Areas of Interest
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {INTERESTS.map(interest => (
                <label key={interest} className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    value={interest}
                    {...register('interests')}
                    className="w-4 h-4 accent-purple-500 cursor-pointer"
                  />
                  <span className="ml-2 text-sm text-purple-200 group-hover:text-white transition">
                    {interest}
                  </span>
                </label>
              ))}
            </div>
            {errors.interests && (
              <p className="text-red-400 text-sm mt-1">{errors.interests.message}</p>
            )}
          </div>

          {/* Status Messages */}
          {formState.error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 text-red-200"
            >
              {formState.error}
            </motion.div>
          )}

          {formState.isSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-green-500/20 border border-green-500/50 rounded-lg p-4 text-green-200 success-glow"
            >
              ✓ Successfully added to waitlist! Total signups: {formState.data.length}
            </motion.div>
          )}

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={formState.isSubmitting}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 px-6 rounded-lg button-glow hover:from-purple-500 hover:to-pink-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {formState.isSubmitting ? (
              <span className="flex items-center justify-center">
                <span className="loader mr-2" style={{ width: '20px', height: '20px' }}></span>
                Joining...
              </span>
            ) : (
              'Join the Waitlist'
            )}
          </motion.button>
        </form>

        {/* Export Button - Only show if there's data */}
        {formState.data.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 pt-6 border-t border-purple-500/20"
          >
            <p className="text-purple-200 text-sm mb-3">
              {formState.data.length} signup(s) recorded
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleExport}
              className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold py-3 px-6 rounded-lg button-glow hover:from-cyan-500 hover:to-blue-500 transition-all duration-300"
            >
              📊 Export to Excel ({formState.data.length})
            </motion.button>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
