"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { ChevronDown, Check } from "lucide-react";
import { useRecaptcha } from "@/components/common/useRecaptcha";
import { enquiryFields, enquiryMessageMinWords, enquiryOptions, validateEnquiry, type EnquiryInput } from "@/utils/enquiries";

export default function EnquiryForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const [errors, setErrors] = useState<Partial<EnquiryInput>>({});
  const [feedback, setFeedback] = useState<{ message: string; success: boolean } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const activeSubmission = useRef(false);
  const lastAttempt = useRef<{ id: string; payload: string } | null>(null);
  const captcha = useRecaptcha();

  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);

  function clearError(field: keyof EnquiryInput) {
    setErrors((current) => ({ ...current, [field]: undefined }));
    setFeedback(null);
  }

  function fieldProps(field: keyof EnquiryInput) {
    return {
      name: field,
      required: true,
      maxLength: field === "phone" ? undefined : enquiryFields[field].max,
      "aria-invalid": Boolean(errors[field]),
      "aria-describedby": errors[field] ? `enquiry-${field}-error` : undefined,
      onChange: () => clearError(field),
    };
  }

  function fieldError(field: keyof EnquiryInput) {
    return errors[field] && (
      <p id={`enquiry-${field}-error`} className="mt-2 text-sm text-red-700">
        {errors[field]}
      </p>
    );
  }

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (activeSubmission.current) return;

    const form = event.currentTarget;
    const result = validateEnquiry(Object.fromEntries(new FormData(form)));
    setErrors(result.errors);
    setFeedback(null);
    if (!result.valid) {
      setFeedback({ message: "Check the highlighted fields.", success: false });
      const firstInvalid = Object.keys(result.errors)[0];
      const target = firstInvalid === "enquiryType"
        ? dropdownButtonRef.current
        : form.elements.namedItem(firstInvalid);
      if (target instanceof HTMLElement) target.focus();
      return;
    }

    if (!captcha.token) {
      setFeedback({ message: "Please check the reCAPTCHA checkbox.", success: false });
      return;
    }

    activeSubmission.current = true;
    setSubmitting(true);
    setIsOpen(false);
    try {
      const payload = JSON.stringify(result.data);
      if (lastAttempt.current?.payload !== payload) {
        lastAttempt.current = { id: crypto.randomUUID(), payload };
      }
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: lastAttempt.current.id, ...result.data, captchaToken: captcha.token }),
      });
      const outcome = await response.json();
      if (!response.ok) {
        setErrors(outcome.errors ?? {});
        setFeedback({ message: outcome.message || "Unable to submit your enquiry.", success: false });
        return;
      }

      lastAttempt.current = null;
      form.reset();
      setSelected("");
      setFeedback({ message: outcome.message, success: true });
    } catch {
      setFeedback({ message: "Unable to submit your enquiry. Please try again.", success: false });
    } finally {
      captcha.reset();
      activeSubmission.current = false;
      setSubmitting(false);
    }
  }

  /* Close Dropdown On Outside Click */
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const inputClass = `
    w-full
    min-w-0
    bg-[#F3F3F3]
    border border-[#EDEDED]
    rounded-[14px]
    px-5
    py-4
    font-nunito-sans
    text-[14px]
    text-black
    placeholder:text-black
    placeholder:opacity-100
    outline-none
    focus:border-[#439897]
    transition-all duration-300
  `;

  return (
    <section className="scroll-mt-24 lg:scroll-mt-32 pb-16 sm:pb-16 md:pb-24 lg:pb-24" id="enquiryform">
      <div className="container-custom">

        {/* Heading */}
        <h2
          className="
            mb-8 md:mb-12
            font-avenir
            font-extrabold
            leading-[1.15]
            text-[#101C1C]
            text-[32px]
            sm:text-[36px]
            md:text-[40px]
          "
        >
          How Can We Help?
        </h2>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.95fr_1fr] gap-8 lg:gap-10 items-stretch">

          {/* Left Side Form */}
          <form
            onSubmit={submitEnquiry}
            method="post"
            action="/api/enquiries"
            noValidate
            aria-busy={submitting}
            className="flex min-w-0 flex-col gap-6 md:gap-8"
          >
            <fieldset disabled={submitting} className="flex min-w-0 flex-col gap-6 md:gap-8">

              {/* First Name and Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                <div>
                  <input
                    type="text"
                    {...fieldProps("firstName")}
                    autoComplete="given-name"
                    placeholder="First Name"
                    aria-label="First Name"
                    className={inputClass}
                  />
                  {fieldError("firstName")}
                </div>

                <div>
                  <input
                    type="text"
                    {...fieldProps("lastName")}
                    autoComplete="family-name"
                    placeholder="Last Name"
                    aria-label="Last Name"
                    className={inputClass}
                  />
                  {fieldError("lastName")}
                </div>
              </div>

              {/* Company Name */}
              <div>
                <input
                  type="text"
                  {...fieldProps("companyName")}
                  autoComplete="organization"
                  placeholder="Company Name"
                  aria-label="Company Name"
                  className={inputClass}
                />
                {fieldError("companyName")}
              </div>

              {/* Email and Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                <div>
                  <input
                    type="email"
                    {...fieldProps("email")}
                    autoComplete="email"
                    placeholder="Email address"
                    aria-label="Email address"
                    className={inputClass}
                  />
                  {fieldError("email")}
                </div>

                <div>
                  <input
                    type="tel"
                    {...fieldProps("phone")}
                    autoComplete="tel"
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    placeholder="Phone number (10 digits)"
                    aria-label="Phone Number"
                    className={inputClass}
                  />
                  {fieldError("phone")}
                </div>
              </div>

              {/* City and Enquiry Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                <div>
                  <input
                    type="text"
                    {...fieldProps("city")}
                    autoComplete="address-level2"
                    placeholder="City"
                    aria-label="City"
                    className={inputClass}
                  />
                  {fieldError("city")}
                </div>

                {/* Custom Dropdown */}
                <div
                  ref={dropdownRef}
                  className="relative min-w-0"
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setIsOpen(false);
                      dropdownButtonRef.current?.focus();
                    }
                  }}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setIsOpen(false);
                    }
                  }}
                >

                  {/* Hidden Input For Submission */}
                  <input
                    type="hidden"
                    name="enquiryType"
                    value={selected}
                  />

                  {/* Dropdown Button */}
                  <button
                    ref={dropdownButtonRef}
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    aria-label={`How can we help? ${
                      enquiryOptions.find(
                        (item) => item.value === selected
                      )?.label || ""
                    }`}
                    aria-expanded={isOpen}
                    aria-controls="enquiry-options"
                    aria-describedby={errors.enquiryType ? "enquiry-enquiryType-error" : undefined}
                    className={`
                      ${inputClass}
                      flex items-center justify-between
                      gap-3
                      text-left
                      cursor-pointer
                      ${isOpen ? "border-[#439897]!" : ""}
                      ${errors.enquiryType ? "border-red-700!" : ""}
                    `}
                  >
                    <span className="min-w-0">
                      {enquiryOptions.find(
                        (item) => item.value === selected
                      )?.label || "How can we help?"}
                    </span>

                    <ChevronDown
                      size={20}
                      className={`
                        shrink-0
                        text-black
                        transition-transform duration-300
                        ${isOpen ? "rotate-180" : "rotate-0"}
                      `}
                    />
                  </button>

                  {/* Dropdown Options */}
                  <div
                    id="enquiry-options"
                    inert={!isOpen}
                    className={`
                      absolute
                      left-0
                      right-0
                      top-full
                      mt-2
                      z-50
                      bg-white
                      border border-[#EDEDED]
                      rounded-[14px]
                      shadow-[0_8px_30px_rgba(0,0,0,0.10)]
                      p-2
                      max-h-[320px]
                      overflow-y-auto
                      transition-[opacity,visibility]
                      duration-300
                      ease-in-out
                      ${
                        isOpen
                          ? "visible opacity-100"
                          : "invisible opacity-0 pointer-events-none"
                      }
                    `}
                  >
                    {enquiryOptions.map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        aria-pressed={selected === item.value}
                        onClick={() => {
                          setSelected(item.value);
                          clearError("enquiryType");
                          setIsOpen(false);
                          dropdownButtonRef.current?.focus();
                        }}
                        className={`
                          flex
                          w-full
                          items-center
                          justify-between
                          gap-3
                          text-left
                          px-4
                          py-3
                          rounded-[8px]
                          font-nunito-sans
                          text-[14px]
                          cursor-pointer
                          transition-colors duration-300
                          hover:bg-[#195D60]
                          hover:text-white
                          focus-visible:bg-[#195D60]
                          focus-visible:text-white
                          ${
                            selected === item.value
                              ? "bg-[#195D60] text-white"
                              : "bg-white text-black"
                          }
                        `}
                      >
                        <span>{item.label}</span>

                        {selected === item.value && (
                          <Check
                            size={16}
                            className="shrink-0 text-white"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                  {fieldError("enquiryType")}
                </div>
              </div>

              {/* Message */}
              <div>
                <textarea
                  {...fieldProps("message")}
                  placeholder={`Message (at least ${enquiryMessageMinWords} words)`}
                  aria-label="Message"
                  rows={5}
                  className={`${inputClass} min-h-[150px] resize-y`}
                />
                {fieldError("message")}
              </div>

              {captcha.checkbox}

              {/* Submit Button */}
              <button
                type="submit"
                className="
                  mt-2
                  w-full
                  rounded-full
                  bg-[#149598]
                  hover:bg-[#195D60]
                  px-6 py-4
                  font-nunito-sans-extra-bold
                  text-[16px]
                  sm:text-[18px]
                  text-white
                  cursor-pointer
                  disabled:cursor-wait disabled:opacity-60
                  transition-colors duration-300
                "
              >
                {submitting ? "Submitting…" : "Submit Enquiry"}
              </button>
            </fieldset>
            {feedback && (
              <p role={feedback.success ? "status" : "alert"} className={feedback.success ? "text-[#195D60]" : "text-red-700"}>
                {feedback.message}
              </p>
            )}
          </form>

          {/* Right Side Get In Touch Card */}
          <div
            className="
              relative
              isolate
              overflow-hidden
              min-h-0
              lg:min-h-[420px]
              rounded-[16px]
              bg-[#1B3D3C]
              p-6
              sm:p-8
              lg:p-8
            "
          >

            {/* Card Content */}
            <div className="relative z-10">
              <h3
                className="
                  font-avenir
                  font-extrabold
                  text-[28px]
                  sm:text-[32px]
                  lg:text-[36px]
                  leading-[1.15]
                  text-white
                "
              >
                GET IN TOUCH
              </h3>

              <p
                className="
                  mt-5
                  font-nunito-sans
                  font-normal
                  text-[16px]
                  sm:text-[18px]
                  leading-[1.5]
                  tracking-[0.02em]
                  text-[#E0EEEE]
                "
              >
                Whether you need support with PoSH compliance,
                Internal Committee advisory, workplace investigations,
                training programmes, annual reporting, or workplace
                resources, our team is here to help.
              </p>
            </div>

            {/* Decorative Spheres */}
            <div className="hidden lg:block absolute inset-0 pointer-events-none">

              {/* Left Sphere */}
              <div
                className="
                  absolute
                  bottom-[3%]
                  left-[-2%]
                  w-[48%]
                  aspect-square
                  rounded-full
                  bg-[radial-gradient(circle_at_65%_20%,#83C9C9_0%,#287C7D_35%,#075457_65%,#003D40_100%)]
                  shadow-[0_15px_30px_rgba(0,0,0,0.25)]
                "
              />

              {/* Right Large Sphere */}
              <div
                className="
                  absolute
                  bottom-[-2%]
                  right-[-3%]
                  w-[62%]
                  aspect-square
                  rounded-full
                  bg-[radial-gradient(circle_at_75%_20%,#B1E4E4_0%,#469B9D_30%,#086063_65%,#003D40_100%)]
                  shadow-[0_15px_30px_rgba(0,0,0,0.25)]
                "
              />

              {/* Top Small Sphere */}
              <div
                className="
                  absolute
                  bottom-[36%]
                  left-[25%]
                  w-[34%]
                  aspect-square
                  rounded-full
                  bg-[radial-gradient(circle_at_75%_20%,#B1E4E4_0%,#469B9D_30%,#086063_65%,#003D40_100%)]
                  shadow-[0_15px_30px_rgba(0,0,0,0.25)]
                "
              />

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
