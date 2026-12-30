"use client";

import { Info, X } from "lucide-react";

interface PaymentNoticeModalProps {
  serviceCharge: number;
  onConfirm: () => void;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export default function PaymentNoticeModal({ serviceCharge, onConfirm, onCancel, isSubmitting }: PaymentNoticeModalProps) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0, 0, 0, 0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
      }}
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "480px",
          background: "var(--card)",
          borderRadius: "24px",
          padding: "32px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        {/* Top row: info icon + title + close */}
        <div className="flex items-start justify-between">
          <div className="flex items-center" style={{ gap: "16px" }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "999px",
                background: "var(--accent-bg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Info style={{ width: "20px", height: "20px", color: "var(--primary)" }} />
            </div>
            <p style={{ fontSize: "20px", fontWeight: 500, lineHeight: "140%", letterSpacing: "-0.02em", color: "var(--text-heading)" }}>
              Before you pay
            </p>
          </div>
          <X
            style={{ width: "24px", height: "24px", color: "var(--placeholder-text)", cursor: "pointer", flexShrink: 0 }}
            onClick={onCancel}
          />
        </div>

        {/* Notice */}
        <p style={{ fontSize: "16px", fontWeight: 400, lineHeight: "150%", letterSpacing: "-0.01em", color: "var(--text-body)" }}>
          Private service, not affiliated with the UK Government. You can apply yourself on{" "}
          <a href="https://www.gov.uk/eta" target="_blank" rel="noopener noreferrer" style={{ color: "var(--primary)", fontWeight: 500, textDecoration: "underline" }}>
            GOV.UK
          </a>{" "}
          for £20. We charge an extra £{serviceCharge.toFixed(2)} to check and submit your application.
        </p>

        {/* Buttons */}
        <div className="flex items-center justify-end" style={{ gap: "16px" }}>
          <button
            onClick={onCancel}
            disabled={isSubmitting}
            className="flex items-center justify-center"
            style={{
              height: "48px",
              gap: "8px",
              borderRadius: "999px",
              paddingTop: "12px",
              paddingRight: "20px",
              paddingBottom: "12px",
              paddingLeft: "20px",
              border: "1px solid var(--form-border)",
              background: "var(--card)",
              color: "var(--primary)",
              fontSize: "16px",
              fontWeight: 500,
              cursor: isSubmitting ? "not-allowed" : "pointer",
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isSubmitting}
            className="flex items-center justify-center"
            style={{
              height: "48px",
              gap: "8px",
              borderRadius: "999px",
              paddingTop: "12px",
              paddingRight: "20px",
              paddingBottom: "12px",
              paddingLeft: "20px",
              background: isSubmitting ? "var(--form-border)" : "var(--primary)",
              color: "var(--hero-text)",
              fontSize: "16px",
              fontWeight: 500,
              cursor: isSubmitting ? "not-allowed" : "pointer",
            }}
          >
            {isSubmitting ? "Processing..." : "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}
