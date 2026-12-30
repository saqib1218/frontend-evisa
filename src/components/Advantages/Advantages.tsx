import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Advantages() {
  return (
    <div className="mx-auto px-4 md:px-10" style={{ maxWidth: "1440px" }}>
      {/* Desktop: text left, button right */}
      <div className="hidden md:flex md:items-end md:justify-between">
        <div className="flex flex-col" style={{ maxWidth: "752px", gap: "32px" }}>
          <h2
            style={{
              fontSize: "48px",
              fontWeight: 500,
              lineHeight: "120%",
              letterSpacing: "-0.03em",
              color: "var(--text-heading)",
            }}
          >
            Advantages of Applying Through Our Service
          </h2>
          <p
            style={{
              fontSize: "18px",
              fontWeight: 400,
              lineHeight: "140%",
              letterSpacing: "-0.02em",
              color: "var(--muted)",
            }}
          >
            A single mistake can delay or derail your application. Our specialists review every submission to help you get it right the first time.
          </p>
        </div>
        <Link
          href="/apply"
          className="flex items-center justify-center gap-2 rounded-full bg-primary text-white transition-colors hover:bg-primary-hover"
          style={{
            width: "226px",
            height: "48px",
            paddingTop: "12px",
            paddingRight: "20px",
            paddingBottom: "12px",
            paddingLeft: "20px",
            flexShrink: 0,
          }}
        >
          Start My Application
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Mobile: centered text + full width button */}
      <div className="flex flex-col items-center md:hidden">
        <h2
          className="text-center"
          style={{
            fontSize: "32px",
            fontWeight: 500,
            lineHeight: "135%",
            letterSpacing: "-0.02em",
            color: "var(--text-heading)",
          }}
        >
          Advantages of Applying Through Our Service
        </h2>
        <p
          className="text-center mt-4"
          style={{
            fontSize: "16px",
            fontWeight: 400,
            lineHeight: "150%",
            letterSpacing: "-0.01em",
            color: "var(--muted)",
          }}
        >
          A single mistake can delay or derail your application. Our specialists review every submission to help you get it right the first time.
        </p>
        <Link
          href="/apply"
          className="flex items-center justify-center gap-2 rounded-full bg-primary text-white transition-colors hover:bg-primary-hover w-full mt-6"
          style={{
            height: "48px",
            paddingTop: "12px",
            paddingRight: "20px",
            paddingBottom: "12px",
            paddingLeft: "20px",
          }}
        >
          Start My Application
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Fee breakdown table */}
      <div
        className="mt-8 overflow-hidden"
        style={{
          width: "100%",
          maxWidth: "1360px",
          borderRadius: "12px",
          border: "1px solid var(--form-border)",
        }}
      >
        <div
          className="flex bg-primary"
          style={{ padding: "16px 24px", alignItems: "center" }}
        >
          <div style={{ flex: 2 }}>
            <span className="text-white" style={{ fontSize: "16px", fontWeight: 500 }}>Fee Component</span>
          </div>
          <div style={{ flex: 1, textAlign: "center" }}>
            <span className="text-white" style={{ fontSize: "16px", fontWeight: 500 }}>Fee Type</span>
          </div>
          <div style={{ flex: 1, textAlign: "center" }}>
            <span className="text-white" style={{ fontSize: "16px", fontWeight: 500 }}>Fee Amount</span>
          </div>
        </div>

        {[
          { component: "Official Government Fee", type: "UK Home Office", amount: "£20 (Official Direct Fee)" },
          { component: "Agency Assistance Fee", type: "Evisa ETA Consultancy", amount: "Service Fee (shown before payment)" },
          { component: "Total Cost", type: "Combined Service", amount: "Shown before payment" },
        ].map((row, index) => (
          <div
            key={row.component}
            className="flex flex-col md:flex-row"
            style={{
              gap: "8px",
              padding: "16px 24px",
              borderBottom: index < 2 ? "1px solid var(--form-border)" : "none",
              alignItems: "center",
            }}
          >
            <div style={{ flex: 2, width: "100%" }}>
              <span style={{ fontSize: "16px", fontWeight: 400, lineHeight: "150%", letterSpacing: "-0.01em", color: "var(--general)" }}>
                {row.component}
              </span>
            </div>
            <div style={{ flex: 1, width: "100%", textAlign: "center" }}>
              <span style={{ fontSize: "16px", fontWeight: 400, lineHeight: "150%", letterSpacing: "-0.01em", color: "var(--muted)" }}>
                {row.type}
              </span>
            </div>
            <div style={{ flex: 1, width: "100%", textAlign: "center" }}>
              <span style={{ fontSize: "16px", fontWeight: 500, lineHeight: "150%", letterSpacing: "-0.01em", color: "var(--general)" }}>
                {row.amount}
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
