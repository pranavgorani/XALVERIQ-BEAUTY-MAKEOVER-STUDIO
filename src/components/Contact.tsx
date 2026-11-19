'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, MapPin, Phone, Mail, Clock, Calendar, AlertCircle } from 'lucide-react';
import { siteContent } from '@/data/content';

const contactFormSchema = z.object({
  fullName: z.string().min(2, { message: 'Please enter your full name (at least 2 characters)' }),
  phone: z.string().min(7, { message: 'Please enter a valid phone number' }),
  email: z.string().email({ message: 'Please provide a valid email address' }).optional().or(z.literal('')),
  service: z.string().min(1, { message: 'Please select a service' }),
  preferredDate: z.string().min(1, { message: 'Please select your preferred date' }),
  eventLocation: z.string().min(2, { message: 'Please specify the event location / venue' }),
  notes: z.string().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the privacy policy to submit',
  }),
  // Honeypot field (must stay empty)
  studio_secret_bot_field: z.string().max(0, { message: 'Bot submission detected' }),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const { contact, meta } = siteContent;
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      service: contact.servicesList[0] || 'Bridal Makeup',
      preferredDate: '',
      eventLocation: '',
      notes: '',
      consent: false,
      studio_secret_bot_field: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    // Demo mode: simulate delay and display success state without saving or sending
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmittedData(data);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setSubmittedData(null);
    reset();
  };

  return (
    <section
      id="contact"
      aria-label="Contact and Appointment Request"
      className="py-24 sm:py-32 bg-cream-100 text-espresso-900 border-b border-stone-200/80"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Atelier Copy & Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <div className="text-xs uppercase tracking-wideeyebrow text-terracotta-600 font-medium mb-3">
                {contact.eyebrow}
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-espresso-950 font-light tracking-tight leading-tight">
                {contact.headingPrefix}
                <span className="italic font-normal">{contact.headingItalic}</span>
              </h2>

              <p className="mt-6 text-xl sm:text-2xl font-serif italic text-espresso-900 font-light">
                &ldquo;{contact.copy}&rdquo;
              </p>

              <p className="mt-4 text-sm sm:text-base text-espresso-800/85 font-light leading-relaxed">
                {contact.subcopy}
              </p>

              {/* Atelier Details List */}
              <div className="mt-10 space-y-5 pt-8 border-t border-stone-300/80 text-sm font-light text-espresso-900">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-terracotta-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs uppercase tracking-wide font-medium text-espresso-950">
                      Studio Atelier
                    </span>
                    <span className="text-espresso-800">{meta.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-terracotta-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs uppercase tracking-wide font-medium text-espresso-950">
                      Direct Concierge
                    </span>
                    <a
                      href={`tel:${meta.phone}`}
                      className="text-espresso-800 hover:text-terracotta-600 transition-colors"
                    >
                      {meta.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-terracotta-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs uppercase tracking-wide font-medium text-espresso-950">
                      Email Inquiries
                    </span>
                    <a
                      href={`mailto:${meta.email}`}
                      className="text-espresso-800 hover:text-terracotta-600 transition-colors"
                    >
                      {meta.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-terracotta-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs uppercase tracking-wide font-medium text-espresso-950">
                      Opening Hours
                    </span>
                    <span className="text-espresso-800">{meta.hours}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-stone-200 text-xs text-espresso-700/80">
              Personalized appointments are arranged with dedicated buffer times between clients for utmost privacy and relaxation.
            </div>
          </motion.div>

          {/* Right Column: Appointment Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 bg-cream-50 p-8 sm:p-10 lg:p-12 border border-stone-300 shadow-md relative"
          >
            <AnimatePresence mode="wait">
              {isSubmitted && submittedData ? (
                <motion.div
                  key="success-state"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="py-10 text-center flex flex-col items-center justify-center space-y-5"
                >
                  <div className="w-16 h-16 rounded-full bg-terracotta-100 text-terracotta-700 flex items-center justify-center shadow-inner">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="text-xs uppercase tracking-wideeyebrow text-terracotta-600 font-medium">
                    Demo Mode • Inquiry Received
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl text-espresso-950 font-normal">
                    Thank You, {submittedData.fullName}
                  </h3>

                  <p className="text-sm text-espresso-800/90 max-w-md font-light leading-relaxed">
                    Your appointment request for{' '}
                    <strong className="font-medium text-espresso-950">{submittedData.service}</strong> on{' '}
                    <span className="italic">{submittedData.preferredDate}</span> has been simulated in demo mode. No personal data was saved or dispatched.
                  </p>

                  <div className="p-4 bg-cream-100 border border-stone-200 text-xs text-espresso-800 text-left w-full max-w-md space-y-1">
                    <div className="font-medium uppercase tracking-wider text-[10px] text-terracotta-700">
                      Request Summary:
                    </div>
                    <div>Location: {submittedData.eventLocation}</div>
                    <div>Phone: {submittedData.phone}</div>
                    {submittedData.email && <div>Email: {submittedData.email}</div>}
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-4 px-8 py-3 bg-espresso-900 text-cream-100 hover:bg-terracotta-600 text-xs uppercase tracking-luxury font-medium transition-colors"
                  >
                    Send Another Request
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-6"
                >
                  <div className="border-b border-stone-200 pb-4">
                    <h3 className="font-serif text-2xl sm:text-3xl text-espresso-950 font-normal">
                      {contact.formTitle}
                    </h3>
                    <p className="text-xs text-espresso-700 font-light mt-1">
                      Fields marked with an asterisk (*) are required.
                    </p>
                  </div>

                  {/* Honeypot field (hidden from real users) */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="studio_secret_bot_field">Leave this field blank</label>
                    <input
                      id="studio_secret_bot_field"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...register('studio_secret_bot_field')}
                    />
                  </div>

                  {/* Two Column Row: Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs uppercase tracking-wider text-espresso-900 font-medium mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        placeholder="e.g. Eleanor Vance"
                        {...register('fullName')}
                        className={`w-full px-4 py-3 bg-white border text-sm text-espresso-950 placeholder-stone-400 focus:outline-none transition-colors ${
                          errors.fullName
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-stone-300 focus:border-espresso-900'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1 font-light">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs uppercase tracking-wider text-espresso-900 font-medium mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="e.g. +1 (555) 234-5678"
                        {...register('phone')}
                        className={`w-full px-4 py-3 bg-white border text-sm text-espresso-950 placeholder-stone-400 focus:outline-none transition-colors ${
                          errors.phone
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-stone-300 focus:border-espresso-900'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1 font-light">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Two Column Row: Email & Service */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs uppercase tracking-wider text-espresso-900 font-medium mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="eleanor@example.com"
                        {...register('email')}
                        className={`w-full px-4 py-3 bg-white border text-sm text-espresso-950 placeholder-stone-400 focus:outline-none transition-colors ${
                          errors.email
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-stone-300 focus:border-espresso-900'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1 font-light">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="service-select"
                        className="block text-xs uppercase tracking-wider text-espresso-900 font-medium mb-1.5"
                      >
                        Desired Service *
                      </label>
                      <select
                        id="service-select"
                        {...register('service')}
                        className="w-full px-4 py-3 bg-white border border-stone-300 text-sm text-espresso-950 focus:outline-none focus:border-espresso-900 transition-colors"
                      >
                        {contact.servicesList.map((srv) => (
                          <option key={srv} value={srv}>
                            {srv}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1 font-light">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.service.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Two Column Row: Preferred Date & Location */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="block text-xs uppercase tracking-wider text-espresso-900 font-medium mb-1.5"
                      >
                        Preferred Date *
                      </label>
                      <div className="relative">
                        <input
                          id="preferredDate"
                          type="date"
                          {...register('preferredDate')}
                          className={`w-full px-4 py-3 bg-white border text-sm text-espresso-950 focus:outline-none transition-colors ${
                            errors.preferredDate
                              ? 'border-red-400 focus:border-red-500'
                              : 'border-stone-300 focus:border-espresso-900'
                          }`}
                        />
                      </div>
                      {errors.preferredDate && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1 font-light">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.preferredDate.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="eventLocation"
                        className="block text-xs uppercase tracking-wider text-espresso-900 font-medium mb-1.5"
                      >
                        Event Location / Venue *
                      </label>
                      <input
                        id="eventLocation"
                        type="text"
                        placeholder="e.g. Studio Atelier or The Glasshouse Estate"
                        {...register('eventLocation')}
                        className={`w-full px-4 py-3 bg-white border text-sm text-espresso-950 placeholder-stone-400 focus:outline-none transition-colors ${
                          errors.eventLocation
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-stone-300 focus:border-espresso-900'
                        }`}
                      />
                      {errors.eventLocation && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1 font-light">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.eventLocation.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Notes / Special Requests */}
                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-xs uppercase tracking-wider text-espresso-900 font-medium mb-1.5"
                    >
                      Notes or Styling Inspirations
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      placeholder="Share details about your wedding outfit, skin sensitivity, bridal party size, or aesthetic preferences..."
                      {...register('notes')}
                      className="w-full px-4 py-3 bg-white border border-stone-300 text-sm text-espresso-950 placeholder-stone-400 focus:outline-none focus:border-espresso-900 transition-colors resize-none"
                    />
                  </div>

                  {/* Consent Checkbox */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        {...register('consent')}
                        className="mt-1 w-4 h-4 rounded-none border-stone-300 text-espresso-900 focus:ring-terracotta-500"
                      />
                      <span className="text-xs text-espresso-800 leading-normal font-light">
                        I acknowledge that this inquiry is a consultation request, and I agree to the{' '}
                        <Link
                          href="/privacy"
                          className="underline decoration-terracotta-500 text-espresso-950 hover:text-terracotta-600"
                        >
                          privacy policy
                        </Link>
                        . All bookings require personal confirmation by the studio concierge.
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1 font-light">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.consent.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 px-8 bg-espresso-950 text-cream-50 hover:bg-terracotta-600 text-xs uppercase tracking-luxury font-medium transition-all duration-300 shadow-md flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      <Calendar className="w-4 h-4 text-gold-400" />
                      <span>{isSubmitting ? 'Processing Request...' : contact.buttonLabel}</span>
                    </button>
                  </div>

                  {/* Footnote under form */}
                  <div className="pt-2 text-center text-xs text-espresso-700/80 italic font-serif">
                    {contact.footnote}
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
