"use client"

import { useState } from "react"

const SPECIALTIES = [
  "Gynecology",
  "Cardiology",
  "Pediatrics",
  "Orthopedics",
  "Neurology",
  "Oncology",
  "General Surgery",
  "Urology",
  "Dermatology",
  "ENT",
  "Others",
]
const STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
]
const HOSPITAL_TYPES = ["Government", "Private", "Clinic", "Multispecialty", "Specialty Hospital", "Others"]

export default function HospitalSignUp() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    hospitalName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    hospitalType: "",
    year: "",
    beds: "",
    specialties: [],
    regNumber: "",
    regCertificate: null,
    otherLicenses: [],
    gstNumber: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    mapsUrl: "",
  })
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleChange = (e) => {
    const { name, value, type, files } = e.target
    if (type === "file") {
      if (name === "regCertificate") {
        setForm({ ...form, regCertificate: files[0] })
      } else if (name === "otherLicenses") {
        setForm({ ...form, otherLicenses: Array.from(files) })
      }
    } else {
      setForm({ ...form, [name]: value })
    }
    setError("")
    setSuccess("")
  }

  const handleSpecialtyChange = (e) => {
    const { value, checked } = e.target
    let updated = [...form.specialties]
    if (checked) {
      updated.push(value)
    } else {
      updated = updated.filter((s) => s !== value)
    }
    setForm({ ...form, specialties: updated })
  }

  // Step validation
  const canProceedStep1 =
    form.hospitalName.trim() &&
    form.email.trim() &&
    /^\d{10}$/.test(form.phone) &&
    form.password.length >= 6 &&
    form.password === form.confirmPassword

  const canProceedStep2 = form.hospitalType && form.year && form.beds && form.specialties.length > 0

  const canProceedStep3 = form.regNumber.trim() && form.regCertificate

  const canProceedStep4 = form.address.trim() && form.city.trim() && form.state && form.pincode.trim()

  const nextStep = () => {
    setError("")
    if (step === 1 && !canProceedStep1) {
      setError("Please complete all required fields correctly.")
      return
    }
    if (step === 2 && !canProceedStep2) {
      setError("Please complete all hospital information.")
      return
    }
    if (step === 3 && !canProceedStep3) {
      setError("Please provide registration number and certificate.")
      return
    }
    setStep((s) => s + 1)
  }

  const prevStep = () => {
    setError("")
    setStep((s) => s - 1)
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canProceedStep4) {
      setError("Please complete all location details.");
      return;
    }
    setError("");
    setSuccess("");

    // Convert regCertificate and otherLicenses to base64 if they are File objects
    const toBase64 = file =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
      });

    let regCertificateBase64 = form.regCertificate;
    if (form.regCertificate instanceof File) {
      regCertificateBase64 = await toBase64(form.regCertificate);
    }

    let otherLicensesBase64 = [];
    for (let file of form.otherLicenses) {
      if (file instanceof File) {
        otherLicensesBase64.push(await toBase64(file));
      } else {
        otherLicensesBase64.push(file);
      }
    }

    const payload = {
      hospitalName: form.hospitalName,
      email: form.email,
      phone: form.phone,
      password: form.password,
      hospitalType: form.hospitalType,
      year: form.year,
      beds: form.beds,
      specialties: form.specialties,
      regNumber: form.regNumber,
      regCertificate: regCertificateBase64,
      otherLicenses: otherLicensesBase64,
      gstNumber: form.gstNumber,
      address: form.address,
      city: form.city,
      state: form.state,
      pincode: form.pincode,
      mapsUrl: form.mapsUrl,
    };

    try {
      const res = await fetch('http://localhost:5000/api/hospital-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setSuccess("Hospital account created successfully! Redirecting to login...");
        setTimeout(() => window.location.href = "/login", 1500);
      } else {
        const data = await res.json();
        setError(data.error || "Failed to submit application.");
      }
    } catch (err) {
      setError("Error connecting to server.");
    }
  };

  // Step icons
  const renderStepIcon = (stepNumber) => {
    if (step > stepNumber) {
      return (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
      )
    }

    switch (stepNumber) {
      case 1:
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        )
      case 2:
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
        )
      case 3:
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
        )
      case 4:
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-sky-50 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => (step === 1 ? null : prevStep())}
              disabled={step === 1}
              className={`flex items-center text-gray-500 hover:text-gray-700 transition-colors ${step === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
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
            <span className="px-3 py-1 bg-sky-50 text-sky-700 rounded-full text-sm font-medium">
              Hospital Registration
            </span>
          </div>
          <h1 className="text-2xl font-bold text-center text-gray-800">Create Hospital Account</h1>
          <p className="text-center text-gray-500 mt-1">Complete the form to register your hospital</p>

          {/* Progress Steps */}
          <div className="flex justify-between mt-8 px-2">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="flex flex-col items-center">
                <div
                  className={`
                    flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all
                    ${
                      step === num
                        ? "border-rose-500 bg-rose-50 text-rose-600"
                        : step > num
                          ? "border-green-500 bg-green-50 text-green-600"
                          : "border-gray-200 text-gray-400"
                    }
                  `}
                >
                  {renderStepIcon(num)}
                </div>
                <div
                  className={`h-1 w-16 ${num < 4 ? "block" : "hidden"} ${step > num ? "bg-green-500" : "bg-gray-200"}`}
                />
                <span
                  className={`text-xs font-medium mt-2 ${
                    step === num ? "text-rose-600" : step > num ? "text-green-600" : "text-gray-400"
                  }`}
                >
                  Step {num}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6">
          <form onSubmit={handleSubmit}>
            {error && <div className="mb-6 bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">{error}</div>}
            {success && <div className="mb-6 bg-green-50 text-green-600 px-4 py-3 rounded-lg text-sm">{success}</div>}

            {/* Step 1: Account Credentials */}
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Account Credentials</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="hospitalName">
                      Hospital Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="hospitalName"
                      name="hospitalName"
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
                      placeholder="Enter hospital name"
                      value={form.hospitalName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">
                      Official Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
                      placeholder="official@hospital.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="phone">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
                      placeholder="10-digit phone number"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">
                      Password <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
                      placeholder="Create a password (min. 6 characters)"
                      value={form.password}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="confirmPassword">
                      Confirm Password <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
                      placeholder="Re-enter your password"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                    {form.password && form.confirmPassword && form.password !== form.confirmPassword && (
                      <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Basic Hospital Information */}
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Basic Hospital Information</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="hospitalType">
                      Type of Hospital <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="hospitalType"
                      name="hospitalType"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
                      value={form.hospitalType}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select hospital type</option>
                      {HOSPITAL_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="year">
                        Year of Establishment <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="year"
                        name="year"
                        type="number"
                        min="1900"
                        max={new Date().getFullYear()}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
                        placeholder="e.g., 1995"
                        value={form.year}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="beds">
                        Number of Beds <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="beds"
                        name="beds"
                        type="number"
                        min={1}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
                        placeholder="e.g., 100"
                        value={form.beds}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Medical Specialties Offered <span className="text-red-500">*</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SPECIALTIES.map((spec) => (
                        <label
                          key={spec}
                          className={`
                            cursor-pointer px-3 py-1.5 rounded-full text-sm transition-colors
                            ${
                              form.specialties.includes(spec)
                                ? "bg-rose-500 text-white"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }
                          `}
                        >
                          <input
                            type="checkbox"
                            className="sr-only"
                            value={spec}
                            checked={form.specialties.includes(spec)}
                            onChange={handleSpecialtyChange}
                          />
                          {spec}
                        </label>
                      ))}
                    </div>
                    {form.specialties.length === 0 && (
                      <p className="text-xs text-gray-500 mt-1">Select at least one specialty</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Registration & Verification */}
            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Registration & Verification</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="regNumber">
                      Hospital Registration Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="regNumber"
                      name="regNumber"
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
                      placeholder="Enter registration number"
                      value={form.regNumber}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="regCertificate">
                      Upload Registration Certificate (PDF/JPG) <span className="text-red-500">*</span>
                    </label>
                    <div className="mt-1 flex items-center justify-center w-full">
                      <label
                        htmlFor="regCertificate"
                        className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition"
                      >
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <svg
                            className="w-8 h-8 mb-3 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                            ></path>
                          </svg>
                          <p className="mb-2 text-sm text-gray-500">
                            <span className="font-semibold">Click to upload</span> or drag and drop
                          </p>
                          <p className="text-xs text-gray-500">PDF, JPG or PNG (Max. 10MB)</p>
                        </div>
                        <input
                          id="regCertificate"
                          name="regCertificate"
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          className="hidden"
                          onChange={handleChange}
                          required
                        />
                      </label>
                    </div>
                    {form.regCertificate && (
                      <p className="text-sm text-gray-600 mt-2">Selected: {form.regCertificate.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="otherLicenses">
                      Upload Other Licenses (Optional)
                    </label>
                    <div className="mt-1 flex items-center justify-center w-full">
                      <label
                        htmlFor="otherLicenses"
                        className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition"
                      >
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <p className="text-sm text-gray-500">
                            <span className="font-semibold">Click to upload</span> multiple files
                          </p>
                        </div>
                        <input
                          id="otherLicenses"
                          name="otherLicenses"
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          multiple
                          className="hidden"
                          onChange={handleChange}
                        />
                      </label>
                    </div>
                    {form.otherLicenses.length > 0 && (
                      <div className="mt-2">
                        <p className="text-sm font-medium text-gray-600">Selected files:</p>
                        <ul className="text-xs text-gray-500 list-disc list-inside mt-1">
                          {form.otherLicenses.map((file, i) => (
                            <li key={i}>{file.name}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="gstNumber">
                      GST Number (Optional)
                    </label>
                    <input
                      id="gstNumber"
                      name="gstNumber"
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
                      placeholder="Enter GST number"
                      value={form.gstNumber}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Location Details */}
            {step === 4 && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">Location Details</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="address">
                      Full Address <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
                      placeholder="Enter complete address"
                      value={form.address}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="city">
                        City <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="city"
                        name="city"
                        type="text"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
                        placeholder="Enter city"
                        value={form.city}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="state">
                        State <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="state"
                        name="state"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
                        value={form.state}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select state</option>
                        {STATES.map((state) => (
                          <option key={state} value={state}>
                            {state}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="pincode">
                        Pincode <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="pincode"
                        name="pincode"
                        type="text"
                        pattern="[0-9]*"
                        maxLength={6}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
                        placeholder="Enter pincode"
                        value={form.pincode}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="mapsUrl">
                        Google Maps Location URL (Optional)
                      </label>
                      <input
                        id="mapsUrl"
                        name="mapsUrl"
                        type="url"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition"
                        placeholder="https://maps.google.com/..."
                        value={form.mapsUrl}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-6 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium transition"
                >
                  Previous
                </button>
              ) : (
                <div></div> // Empty div to maintain layout
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={
                    (step === 1 && !canProceedStep1) ||
                    (step === 2 && !canProceedStep2) ||
                    (step === 3 && !canProceedStep3)
                  }
                  className={`px-6 py-2 rounded-lg font-medium text-white transition ${
                    (step === 1 && !canProceedStep1) ||
                    (step === 2 && !canProceedStep2) ||
                    (step === 3 && !canProceedStep3)
                      ? "bg-rose-300 cursor-not-allowed"
                      : "bg-rose-500 hover:bg-rose-600"
                  }`}
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!canProceedStep4}
                  className={`px-6 py-2 rounded-lg font-medium text-white transition ${
                    !canProceedStep4 ? "bg-rose-300 cursor-not-allowed" : "bg-rose-500 hover:bg-rose-600"
                  }`}
                >
                  Submit Application
                </button>
              )}
            </div>
          </form>

          {/* Login Link */}
          <div className="text-center mt-8 text-sm text-gray-500">
            Already have an account?{" "}
            <a href="#" className="font-medium text-rose-500 hover:text-rose-600">
              Log in
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
