import { CheckCircle2, Mail } from 'lucide-react'
import React, { useState } from 'react'
import { Button } from '../components/Buttons'

interface ContactFormState {
  name: string
  businessName: string
  email: string
  requirement: string
}

interface FormErrors {
  name?: string
  businessName?: string
  email?: string
  requirement?: string
}

const INITIAL_FORM: ContactFormState = {
  name: '',
  businessName: '',
  email: '',
  requirement: '',
}

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submittedRecord, setSubmittedRecord] = useState<ContactFormState | null>(null)

  const validate = (values: ContactFormState): FormErrors => {
    const nextErrors: FormErrors = {}
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.'
    }
    if (!values.businessName.trim()) {
      nextErrors.businessName = 'Please enter your business or organisation name.'
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter an email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!values.requirement.trim() || values.requirement.trim().length < 15) {
      nextErrors.requirement =
        'Please describe your operational challenge or requirement (at least 15 characters).'
    }
    return nextErrors
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const validationErrors = validate(form)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      return
    }
    setSubmittedRecord({
      name: form.name.trim(),
      businessName: form.businessName.trim(),
      email: form.email.trim(),
      requirement: form.requirement.trim(),
    })
  }

  const buildMailtoHref = (record: ContactFormState) => {
    const subject = encodeURIComponent(
      `Operational Software Enquiry — ${record.businessName}`
    )
    const body = encodeURIComponent(
      `Name: ${record.name}\nBusiness: ${record.businessName}\nEmail: ${record.email}\n\nRequirement Description:\n${record.requirement}`
    )
    return `mailto:?subject=${subject}&body=${body}`
  }

  return (
    <div className="bg-[#F5F2EA] py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-[#315BEA]">
                Contact
              </p>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#202321]">
                Have an operational challenge worth solving?
              </h1>
              <p className="text-base text-[#555851] leading-relaxed">
                Tell us how your business currently works, where the difficulties are, and
                what you would like to improve. We can explore a practical software or
                automation solution around your requirements.
              </p>
            </div>

            <div className="bg-white border border-[#DFDED7] rounded-md p-6 space-y-4">
              <h2 className="text-xs font-mono uppercase tracking-wider text-[#73766F]">
                Direct Contact Placeholders
              </h2>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-4 border-b border-[#DFDED7] pb-2">
                  <dt className="text-[#73766F]">Contact</dt>
                  <dd className="font-mono text-[#202321]">[Your Name]</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#DFDED7] pb-2">
                  <dt className="text-[#73766F]">Phone</dt>
                  <dd className="font-mono text-[#202321]">[Phone Number]</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-[#DFDED7] pb-2">
                  <dt className="text-[#73766F]">Email</dt>
                  <dd className="font-mono text-[#202321]">[Email Address]</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#73766F]">Website</dt>
                  <dd className="font-mono text-[#202321]">[Website]</dd>
                </div>
              </dl>
              <p className="text-xs text-[#73766F] leading-relaxed">
                Contact placeholders are displayed intentionally until live business
                contact details and email delivery are configured.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#DFDED7] rounded-md p-6 sm:p-8">
              {submittedRecord ? (
                <div className="space-y-5">
                  <div className="flex items-start gap-3 p-4 bg-[#E5F1EA] border border-[#BBDAC7] rounded text-[#1E633E]">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h2 className="text-sm font-semibold">
                        Local Demonstration Confirmation — Enquiry Validated
                      </h2>
                      <p className="text-xs leading-relaxed">
                        Your inputs passed local form validation. Because this portfolio
                        runs as a static browser application without a backend email
                        service, no email has been transmitted automatically.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-[#FAF8F3] border border-[#DFDED7] rounded space-y-2 text-xs">
                    <div className="font-mono text-[#73766F] uppercase">
                      Captured Requirement Summary
                    </div>
                    <div>
                      <strong>Name:</strong> {submittedRecord.name}
                    </div>
                    <div>
                      <strong>Business Name:</strong> {submittedRecord.businessName}
                    </div>
                    <div>
                      <strong>Email:</strong> {submittedRecord.email}
                    </div>
                    <div>
                      <strong>Requirement Description:</strong>{' '}
                      {submittedRecord.requirement}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={buildMailtoHref(submittedRecord)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded bg-[#315BEA] text-white hover:bg-[#2448C7]"
                    >
                      <Mail className="w-4 h-4" />
                      Draft in Email Client (mailto)
                    </a>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSubmittedRecord(null)
                        setForm(INITIAL_FORM)
                        setErrors({})
                      }}
                    >
                      Submit Another Enquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-[#DFDED7] pb-4">
                    <h2 className="text-lg font-semibold text-[#202321]">
                      Discuss a Requirement
                    </h2>
                    <p className="text-xs text-[#73766F] mt-1">
                      All fields are required. Validation runs locally in your browser.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#202321] mb-1.5"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-3 py-2 text-sm bg-white border border-[#DFDED7] rounded text-[#202321]"
                        aria-invalid={Boolean(errors.name)}
                      />
                      {errors.name && (
                        <p className="text-xs text-[#9E2D24] mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-business"
                        className="block text-xs font-medium text-[#202321] mb-1.5"
                      >
                        Business name
                      </label>
                      <input
                        id="contact-business"
                        type="text"
                        value={form.businessName}
                        onChange={(e) =>
                          setForm({ ...form, businessName: e.target.value })
                        }
                        placeholder="Company or team name"
                        className="w-full px-3 py-2 text-sm bg-white border border-[#DFDED7] rounded text-[#202321]"
                        aria-invalid={Boolean(errors.businessName)}
                      />
                      {errors.businessName && (
                        <p className="text-xs text-[#9E2D24] mt-1">
                          {errors.businessName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#202321] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.example"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DFDED7] rounded text-[#202321]"
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && (
                      <p className="text-xs text-[#9E2D24] mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-requirement"
                      className="block text-xs font-medium text-[#202321] mb-1.5"
                    >
                      Requirement description
                    </label>
                    <textarea
                      id="contact-requirement"
                      rows={5}
                      value={form.requirement}
                      onChange={(e) =>
                        setForm({ ...form, requirement: e.target.value })
                      }
                      placeholder="Describe the workflow, data handling challenge, or operational bottleneck you want to improve..."
                      className="w-full px-3 py-2 text-sm bg-white border border-[#DFDED7] rounded text-[#202321]"
                      aria-invalid={Boolean(errors.requirement)}
                    />
                    {errors.requirement && (
                      <p className="text-xs text-[#9E2D24] mt-1">{errors.requirement}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <Button type="submit" variant="primary" size="lg">
                      Submit Requirement (Local Demo)
                    </Button>
                    <span className="text-xs text-[#73766F]">
                      No backend email service is connected.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
