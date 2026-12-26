"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Check, X, Loader2, Upload, ArrowRight, ArrowLeft } from "lucide-react";
import { api } from "@/utils/api";

type PageState = "checking" | "collect" | "submitting" | "done" | "error";

interface DocApplicant {
  applicantId: string;
  firstName: string;
  lastName: string;
}

const POLL_INTERVAL_MS = 3000;
const MAX_POLL_ATTEMPTS = 10;
const MAX_IMAGE_SIZE_MB = 5;

const labelStyle = {
  fontSize: "18px",
  fontWeight: 500,
  lineHeight: "140%",
  letterSpacing: "-0.02em",
  color: "var(--text-heading)",
} as const;

const helperStyle = {
  fontSize: "14px",
  fontWeight: 400,
  lineHeight: "150%",
  color: "var(--text-body)",
} as const;

function DocumentsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const sessionId = searchParams.get("session_id") || "";

  const [state, setState] = useState<PageState>("checking");
  const [error, setError] = useState("");
  const [applicants, setApplicants] = useState<DocApplicant[]>([]);
  const [referenceNumber, setReferenceNumber] = useState("");
  const [orderApplicantId, setOrderApplicantId] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showErrors, setShowErrors] = useState(false);

  const [passportImages, setPassportImages] = useState<Record<string, string>>({});
  const [photoImages, setPhotoImages] = useState<Record<string, string>>({});
  const [passportConsent, setPassportConsent] = useState<Record<string, boolean>>({});
  const [photoConsent, setPhotoConsent] = useState<Record<string, boolean>>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const attemptsRef = useRef(0);

  useEffect(() => {
    if (!sessionId) {
      setError("Missing payment session.");
      setState("error");
      return;
    }

    let cancelled = false;
    const poll = async () => {
      try {
        const result = await api.getPaymentStatus(sessionId);
        if (cancelled) return;
        if (result.status === "paid" && result.applicants?.length) {
          setApplicants(result.applicants);
          setReferenceNumber(result.referenceNumber || "");
          setOrderApplicantId(result.applicantId || "");
          setState("collect");
          return;
        }
        if (result.status === "failed") {
          setError("This payment session was not completed. Please apply again.");
          setState("error");
          return;
        }
        attemptsRef.current += 1;
        if (attemptsRef.current >= MAX_POLL_ATTEMPTS) {
          setError("Payment is still being confirmed. Please come back to this page in a few minutes.");
          setState("error");
          return;
        }
        setTimeout(poll, POLL_INTERVAL_MS);
      } catch (err: any) {
        if (!cancelled) {
          setError(err?.message || "Unable to verify payment.");
          setState("error");
        }
      }
    };
    poll();
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  const current = applicants[currentIndex];
  const isLast = currentIndex === applicants.length - 1;

  const readFile = (file: File, key: string, setter: (v: string) => void) => {
    const sizeMB = file.size / (1024 * 1024);
    if (sizeMB > MAX_IMAGE_SIZE_MB) {
      setFieldErrors((p) => ({ ...p, [key]: `Image is too large (${sizeMB.toFixed(1)}MB). Maximum ${MAX_IMAGE_SIZE_MB}MB.` }));
      return;
    }
    if (!file.type.startsWith("image/")) {
      setFieldErrors((p) => ({ ...p, [key]: "Please upload a valid image file (JPG, PNG, WebP)." }));
      return;
    }
    setFieldErrors((p) => {
      const next = { ...p };
      delete next[key];
      return next;
    });
    const reader = new FileReader();
    reader.onload = () => setter(String(reader.result));
    reader.readAsDataURL(file);
  };

  const currentValid = current
    ? Boolean(passportImages[current.applicantId]) &&
      Boolean(photoImages[current.applicantId]) &&
      Boolean(passportConsent[current.applicantId]) &&
      Boolean(photoConsent[current.applicantId]) &&
      !fieldErrors[`passport-${current.applicantId}`] &&
      !fieldErrors[`photo-${current.applicantId}`]
    : false;

  const handleNext = async () => {
    if (!current) return;
    if (!currentValid) {
      setShowErrors(true);
      return;
    }
    if (!isLast) {
      setShowErrors(false);
      setCurrentIndex(currentIndex + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setState("submitting");
    try {
      await api.submitApplicantDocuments({
        sessionId,
        documents: applicants.map((a) => ({
          applicantId: a.applicantId,
          passportImageUrl: passportImages[a.applicantId],
          personalPhotoUrl: photoImages[a.applicantId],
          imageConsent: passportConsent[a.applicantId],
          photoConsent: photoConsent[a.applicantId],
        })),
      });
      setState("done");
    } catch (err: any) {
      setError(err?.message || "Failed to upload documents. Please try again.");
      setState("collect");
    }
  };

  const checkbox = (checked: boolean, onClick: () => void) => (
    <div
      onClick={onClick}
      style={{
        width: "24px",
        height: "24px",
        borderRadius: "6px",
        border: checked ? "2px solid var(--primary)" : "1px solid var(--form-border)",
        background: checked ? "var(--primary)" : "var(--input-bg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        cursor: "pointer",
        marginTop: "2px",
      }}
    >
      {checked && <Check style={{ width: "16px", height: "16px", color: "var(--hero-text)" }} />}
    </div>
  );

  const uploadBox = (image: string | undefined, key: string, label: string, hint: string) => (
    <div>
      <label
        htmlFor={key}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          width: "100%",
          height: "140px",
          borderRadius: "16px",
          border: `1px dashed ${fieldErrors[key] ? "var(--error-text)" : "var(--form-border)"}`,
          background: "var(--form-bg)",
          cursor: "pointer",
          overflow: "hidden",
        }}
      >
        {image ? (
          <img src={image} alt={label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <>
            <Upload style={{ width: "28px", height: "28px", color: "var(--icon-muted)" }} />
            <span style={{ fontSize: "16px", fontWeight: 500, color: "var(--text-heading)" }}>{label}</span>
            <span style={helperStyle}>{hint}</span>
          </>
        )}
      </label>
      <input
        id={key}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file || !current) return;
          if (key.startsWith("passport-")) {
            readFile(file, key, (v) => setPassportImages((p) => ({ ...p, [current.applicantId]: v })));
          } else {
            readFile(file, key, (v) => setPhotoImages((p) => ({ ...p, [current.applicantId]: v })));
          }
          e.target.value = "";
        }}
      />
      {fieldErrors[key] && (
        <p style={{ fontSize: "13px", color: "var(--error-text)", marginTop: "8px" }}>{fieldErrors[key]}</p>
      )}
    </div>
  );

  if (state === "done") {
    return (
      <main style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
        <div
          style={{
            width: "100%",
            maxWidth: "520px",
            background: "var(--card)",
            borderRadius: "24px",
            padding: "32px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              background: "var(--success-text)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Check style={{ width: "32px", height: "32px", color: "var(--hero-text)" }} />
          </div>
          <h1 style={{ fontSize: "24px", fontWeight: 600, color: "var(--text-heading)" }}>Application Submitted!</h1>
          <p style={helperStyle}>
            Your application and documents have been received. Save your Applicant ID to track your status.
          </p>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", width: "100%" }}>
            <div style={{ flex: 1, minWidth: "160px", padding: "16px", borderRadius: "16px", background: "var(--accent-bg)" }}>
              <p style={{ fontSize: "14px", color: "var(--text-body)" }}>Applicant ID</p>
              <p style={{ fontSize: "18px", fontWeight: 600, color: "var(--text-heading)", marginTop: "4px" }}>{orderApplicantId}</p>
            </div>
            <div style={{ flex: 1, minWidth: "160px", padding: "16px", borderRadius: "16px", background: "var(--accent-bg)" }}>
              <p style={{ fontSize: "14px", color: "var(--text-body)" }}>Reference Number</p>
              <p style={{ fontSize: "18px", fontWeight: 600, color: "var(--text-heading)", marginTop: "4px" }}>{referenceNumber}</p>
            </div>
          </div>
          <a
            href="/track-status"
            className="flex items-center justify-center"
            style={{
              height: "48px",
              gap: "8px",
              borderRadius: "999px",
              padding: "12px 24px",
              background: "var(--primary)",
              color: "var(--hero-text)",
              fontSize: "16px",
              fontWeight: 500,
              textDecoration: "none",
              marginTop: "8px",
            }}
          >
            Track Application
            <ArrowRight style={{ width: "20px", height: "20px" }} />
          </a>
        </div>
      </main>
    );
  }

  return (
    <main style={{ minHeight: "70vh", padding: "48px 24px" }}>
      <div
        style={{
          width: "100%",
          maxWidth: "640px",
          margin: "0 auto",
          background: "var(--card)",
          borderRadius: "24px",
          overflow: "hidden",
        }}
      >
        {state === "checking" && (
          <div style={{ padding: "48px", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", textAlign: "center" }}>
            <Loader2 style={{ width: "48px", height: "48px", color: "var(--primary)" }} className="animate-spin" />
            <p style={{ fontSize: "20px", fontWeight: 500, color: "var(--text-heading)" }}>Confirming your payment...</p>
            <p style={helperStyle}>Please wait, this only takes a moment.</p>
          </div>
        )}

        {state === "error" && (
          <div style={{ padding: "48px", display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", textAlign: "center" }}>
            <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#FDE8E8", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <X style={{ width: "32px", height: "32px", color: "#DF1C41" }} />
            </div>
            <p style={{ fontSize: "20px", fontWeight: 500, color: "var(--text-heading)" }}>Unable to load your application</p>
            <p style={helperStyle}>{error || "Something went wrong. Please contact support."}</p>
            <a
              href="/"
              style={{
                height: "48px",
                borderRadius: "999px",
                padding: "12px 24px",
                background: "var(--primary)",
                color: "var(--hero-text)",
                fontSize: "16px",
                fontWeight: 500,
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
              }}
            >
              Back to Home
            </a>
          </div>
        )}

        {(state === "collect" || state === "submitting") && current && (
          <>
            <div style={{ padding: "32px 32px 0" }}>
              <p style={{ fontSize: "14px", color: "var(--text-body)", marginBottom: "8px" }}>
                Traveller {currentIndex + 1} of {applicants.length}
              </p>
              <h1 style={{ fontSize: "28px", fontWeight: 600, color: "var(--text-heading)" }}>
                {current.firstName} {current.lastName}
              </h1>
              <p style={{ ...helperStyle, marginTop: "8px" }}>
                Upload the required documents for this traveller to complete the application.
              </p>
            </div>

            <div style={{ padding: "24px 32px", display: "flex", flexDirection: "column", gap: "24px" }}>
              {/* Passport image */}
              <div>
                <p style={{ ...labelStyle, marginBottom: "8px" }}>Passport image *</p>
                {uploadBox(
                  passportImages[current.applicantId],
                  `passport-${current.applicantId}`,
                  "Upload passport image",
                  "Clear photo of the passport bio page"
                )}
                <div className="flex items-start" style={{ gap: "12px", marginTop: "12px" }}>
                  {checkbox(Boolean(passportConsent[current.applicantId]), () =>
                    setPassportConsent((p) => ({ ...p, [current.applicantId]: !p[current.applicantId] }))
                  )}
                  <p style={{ fontSize: "15px", color: "var(--text-heading)" }}>
                    I confirm this passport image is clear, valid and belongs to {current.firstName} {current.lastName}. *
                  </p>
                </div>
              </div>

              {/* Personal photo */}
              <div>
                <p style={{ ...labelStyle, marginBottom: "8px" }}>Your photo *</p>
                {uploadBox(
                  photoImages[current.applicantId],
                  `photo-${current.applicantId}`,
                  "Upload your photo",
                  "Recent, front-facing photo"
                )}
                <div className="flex items-start" style={{ gap: "12px", marginTop: "12px" }}>
                  {checkbox(Boolean(photoConsent[current.applicantId]), () =>
                    setPhotoConsent((p) => ({ ...p, [current.applicantId]: !p[current.applicantId] }))
                  )}
                  <p style={{ fontSize: "15px", color: "var(--text-heading)" }}>
                    I confirm this is a recent photograph of {current.firstName} {current.lastName}. *
                  </p>
                </div>
              </div>

              {showErrors && !currentValid && (
                <p style={{ fontSize: "14px", color: "var(--error-text)" }}>
                  Please upload both images and tick both consent checkboxes to continue.
                </p>
              )}
              {error && state === "collect" && (
                <p style={{ fontSize: "14px", color: "var(--error-text)" }}>{error}</p>
              )}
            </div>

            {/* Footer nav */}
            <div
              className="flex items-center justify-between"
              style={{ borderTop: "1px solid var(--form-border)", padding: "24px 32px", gap: "16px" }}
            >
              {currentIndex > 0 ? (
                <button
                  onClick={() => setCurrentIndex(currentIndex - 1)}
                  className="flex items-center justify-center"
                  style={{
                    height: "48px",
                    gap: "8px",
                    paddingLeft: "20px",
                    paddingRight: "20px",
                    borderRadius: "999px",
                    background: "var(--card)",
                    border: "1px solid var(--form-border)",
                    color: "var(--primary)",
                    fontSize: "16px",
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                  disabled={state === "submitting"}
                >
                  <ArrowLeft style={{ width: "20px", height: "20px" }} />
                  Back
                </button>
              ) : (
                <p style={helperStyle}>Documents are required for every traveller.</p>
              )}
              <button
                onClick={handleNext}
                disabled={state === "submitting"}
                className="flex items-center justify-center"
                style={{
                  height: "48px",
                  gap: "8px",
                  padding: "12px 24px",
                  borderRadius: "999px",
                  background: currentValid ? "var(--primary)" : "var(--form-border)",
                  color: "var(--hero-text)",
                  fontSize: "16px",
                  fontWeight: 500,
                  border: "none",
                  cursor: state === "submitting" ? "wait" : "pointer",
                }}
              >
                {state === "submitting" ? (
                  <>
                    <Loader2 style={{ width: "20px", height: "20px" }} className="animate-spin" />
                    Submitting...
                  </>
                ) : isLast ? (
                  "Submit application"
                ) : (
                  <>
                    Next traveller
                    <ArrowRight style={{ width: "20px", height: "20px" }} />
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default function PaymentDocumentsPage() {
  return (
    <Suspense fallback={null}>
      <DocumentsContent />
    </Suspense>
  );
}
