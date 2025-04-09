"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]

export default function Signupuser() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    email: "",
    bloodGroup: "",
    weight: "",
    pregDate: "",
    expectedDelivery: "",
    address: "",
    medicalHistory: "",
    username: "",
    password: "",
    confirmPassword: "",
    emergencyContact: "",
    hospitalName: "",
    hospitalAddress: "",
  })
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Calculate pregnancy week
  const calculatePregnancyWeek = () => {
    if (!form.pregDate) return null

    const pregnancyDate = new Date(form.pregDate)
    const today = new Date()
    const diffTime = Math.abs(today - pregnancyDate)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    const weeks = Math.floor(diffDays / 7)
    const days = diffDays % 7

    return { weeks, days }
  }

  const pregnancyProgress = calculatePregnancyWeek()

  // Step validation
  const canProceedStep1 =
    form.fullName.trim() &&
    /^\d{10}$/.test(form.mobile) &&
    form.email.trim() &&
    form.bloodGroup &&
    form.weight &&
    form.pregDate &&
    form.expectedDelivery &&
    form.address.trim() &&
    form.username.trim() &&
    form.password.length >= 6 &&
    form.password === form.confirmPassword

  const canProceedStep2 =
    /^\d{10}$/.test(form.emergencyContact) && form.hospitalName.trim() && form.hospitalAddress.trim()

  const handleChange = (e) => {
    const { name, value, type } = e.target

    // For number inputs, ensure value is a number
    if (type === "number") {
      const numValue = value === "" ? "" : Number.parseFloat(value)
      setForm({ ...form, [name]: numValue })
    } else {
      setForm({ ...form, [name]: value })
    }

    setError("")
    setSuccess("")
  }

  const nextStep = () => {
    setError("")
    if (step === 1 && !canProceedStep1) {
      setError("Please fill all required fields correctly.")
      return
    }
    setStep(2)
  }

  const prevStep = () => {
    setError("")
    setStep(1)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!canProceedStep2) {
      setError("Please fill all emergency details correctly.")
      return
    }

    setError("")
    setIsSubmitting(true)

    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: form.username,
          email: form.email,
          password: form.password,
          // Add other user details as needed
          fullName: form.fullName,
          mobile: form.mobile,
          bloodGroup: form.bloodGroup,
          weight: form.weight,
          pregDate: form.pregDate,
          expectedDelivery: form.expectedDelivery,
          address: form.address,
          medicalHistory: form.medicalHistory,
          emergencyContact: form.emergencyContact,
          hospitalName: form.hospitalName,
          hospitalAddress: form.hospitalAddress
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess("Account created successfully! Redirecting to login...")
        // Redirect to login after 1.5 seconds
        setTimeout(() => navigate("/login"), 1500)
      } else {
        setError(data.message || "Registration failed")
      }
    } catch (error) {
      setError("Error connecting to server")
      console.error('Registration error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Password strength indicator
  const getPasswordStrength = (password) => {
    if (!password) return { strength: 0, label: "" }

    let strength = 0

    if (password.length >= 8) strength += 1
    if (/[A-Z]/.test(password)) strength += 1
    if (/[0-9]/.test(password)) strength += 1
    if (/[^A-Za-z0-9]/.test(password)) strength += 1

    const labels = ["Weak", "Fair", "Good", "Strong"]
    const colors = ["#f87171", "#fbbf24", "#34d399", "#60a5fa"]

    return {
      strength,
      label: labels[strength - 1] || "",
      color: colors[strength - 1] || "#f87171",
    }
  }

  const passwordStrength = getPasswordStrength(form.password)

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-sky-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-white/60">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={prevStep}
            disabled={step === 1}
            className={`flex items-center text-gray-500 hover:text-pink-600 transition-colors ${
              step === 1 ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 mr-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <span className="px-3 py-1 bg-pink-100 text-pink-600 rounded-full text-sm font-medium">
            Maternity Registration
          </span>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-between mb-8">
          {[1, 2].map((num) => (
            <div key={num} className="flex-1 px-1">
              <div
                className={`w-full h-2 rounded-full transition-colors ${
                  step === num ? "bg-pink-500" : step > num ? "bg-pink-300" : "bg-gray-200"
                }`}
              />
              <div className="flex justify-between items-center mt-2">
                <div
                  className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                    step === num
                      ? "bg-pink-500 text-white"
                      : step > num ? "bg-pink-300 text-white" : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {num}
                </div>
                <p
                  className={`text-xs font-medium ${
                    step === num ? "text-pink-600" : step > num ? "text-pink-400" : "text-gray-400"
                  }`}
                >
                  {num === 1 ? "Personal Details" : "Emergency Info"}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-2 flex-shrink-0"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 text-green-600 px-4 py-3 rounded-lg text-sm flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-2 flex-shrink-0"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              {success}
            </div>
          )}

          {/* Step 1: Personal Details */}
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Personal Information</h2>

              {/* Name and Contact */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Basic Details</h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="fullName">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                    placeholder="Enter your full name"
                    value={form.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="mobile">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <span className="text-gray-500">+91</span>
                      </div>
                      <input
                        id="mobile"
                        name="mobile"
                        type="tel"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        className="w-full pl-12 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                        placeholder="10-digit number"
                        value={form.mobile}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Medical Information */}
              <div className="space-y-4 pt-2">
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Medical Information</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="bloodGroup">
                      Blood Group <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="bloodGroup"
                      name="bloodGroup"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                      value={form.bloodGroup}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select blood group</option>
                      {BLOOD_GROUPS.map((bg) => (
                        <option key={bg} value={bg}>
                          {bg}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="weight">
                      Weight (kg) <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="weight"
                      name="weight"
                      type="number"
                      min={30}
                      max={150}
                      step="0.1"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                      placeholder="Enter your weight"
                      value={form.weight}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="pregDate">
                      Pregnancy Start Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="pregDate"
                      name="pregDate"
                      type="date"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                      value={form.pregDate}
                      onChange={handleChange}
                      required
                    />
                    {pregnancyProgress && pregnancyProgress.weeks > 0 && (
                      <p className="text-xs text-pink-600 mt-1">
                        You are {pregnancyProgress.weeks} weeks and {pregnancyProgress.days} days pregnant
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="expectedDelivery">
                      Expected Delivery Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="expectedDelivery"
                      name="expectedDelivery"
                      type="date"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                      value={form.expectedDelivery}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="address">
                    Residential Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    rows={2}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                    placeholder="Enter your complete address"
                    value={form.address}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="medicalHistory">
                    Previous Medical History (if any)
                  </label>
                  <input
                    id="medicalHistory"
                    name="medicalHistory"
                    type="text"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                    placeholder="E.g., diabetes, hypertension, previous C-section"
                    value={form.medicalHistory}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Account Information */}
              <div className="space-y-4 pt-2">
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Account Information</h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="username">
                    Username <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                    placeholder="Choose a username"
                    value={form.username}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">
                      Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                        placeholder="Create a password"
                        value={form.password}
                        onChange={handleChange}
                        required
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                            <path
                              fillRule="evenodd"
                              d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        ) : (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z"
                              clipRule="evenodd"
                            />
                            <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                          </svg>
                        )}
                      </button>
                    </div>
                    {form.password && (
                      <div className="mt-1">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all"
                              style={{
                                width: `${passwordStrength.strength * 25}%`,
                                backgroundColor: passwordStrength.color,
                              }}
                            ></div>
                          </div>
                          <span className="text-xs ml-2" style={{ color: passwordStrength.color }}>
                            {passwordStrength.label}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500">
                          Use 8+ characters with a mix of letters, numbers & symbols
                        </p>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="confirmPassword">
                      Confirm Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                        placeholder="Re-enter password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        required
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                            <path
                              fillRule="evenodd"
                              d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        ) : (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z"
                              clipRule="evenodd"
                            />
                            <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                          </svg>
                        )}
                      </button>
                    </div>
                    {form.password && form.confirmPassword && form.password !== form.confirmPassword && (
                      <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  disabled={!canProceedStep1}
                  onClick={nextStep}
                  className={`flex items-center px-6 py-2.5 rounded-lg font-medium text-white transition ${
                    canProceedStep1 ? "bg-pink-500 hover:bg-pink-600" : "bg-pink-300 cursor-not-allowed"
                  }`}
                >
                  Next Step
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 ml-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Emergency Details */}
          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Emergency Information</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="emergencyContact">
                    Emergency Contact Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <span className="text-gray-500">+91</span>
                    </div>
                    <input
                      id="emergencyContact"
                      name="emergencyContact"
                      type="tel"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      className="w-full pl-12 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                      placeholder="Emergency contact number"
                      value={form.emergencyContact}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">This number will be contacted in case of emergency</p>
                </div>

                <div className="bg-sky-50 p-4 rounded-lg border border-sky-100 mb-4">
                  <h3 className="text-sm font-medium text-sky-800 mb-2">Preferred Hospital Information</h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="hospitalName">
                        Hospital Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="hospitalName"
                        name="hospitalName"
                        type="text"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                        placeholder="Enter preferred hospital name"
                        value={form.hospitalName}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="hospitalAddress">
                        Hospital Address <span className="text-pink-500">*</span>
                      </label>
                      <textarea
                        id="hospitalAddress"
                        name="hospitalAddress"
                        rows={3}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition"
                        placeholder="Enter hospital address"
                        value={form.hospitalAddress}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 p-4 rounded-lg border border-amber-100">
                  <div className="flex items-start">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-amber-500 mr-2 mt-0.5 flex-shrink-0"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <div>
                      <h4 className="text-sm font-medium text-amber-800">Important Note</h4>
                      <p className="text-xs text-amber-700 mt-1">
                        Please ensure all emergency contact information is accurate. This information will be used in
                        case of medical emergencies.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex items-center px-6 py-2.5 rounded-lg font-medium bg-gray-200 hover:bg-gray-300 transition"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </button>

                <button
                  type="submit"
                  disabled={!canProceedStep2 || isSubmitting}
                  className={`flex items-center px-6 py-2.5 rounded-lg font-medium text-white transition ${
                    !canProceedStep2 || isSubmitting
                      ? "bg-pink-300 cursor-not-allowed"
                      : "bg-pink-500 hover:bg-pink-600"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Processing...
                    </>
                  ) : (
                    "Complete Registration"
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
 
        <p className="text-center text-gray-600 mt-8">
          Already have an account?{" "}
          <Link to='/login' className="text-pink-500 hover:text-pink-700 font-medium transition">
            Log in
          </Link>
        </p>
      </div>
    </div>
  )
}
