import Image from "next/image";
import privacy from "@/images/privacy.svg";

const headingStyle = {
  fontSize: "20px",
  fontWeight: 500,
  lineHeight: "140%",
  letterSpacing: "-0.02em",
  color: "var(--text-heading)",
};

const bodyStyle = {
  fontSize: "16px",
  fontWeight: 400,
  lineHeight: "150%",
  letterSpacing: "-0.01em",
  color: "var(--text-body)",
};

export default function RefundPolicyPage() {
  return (
    <main>
      {/* Hero image section */}
      <div className="mx-auto px-4" style={{ maxWidth: "1408px" }}>
        <div className="relative w-full md:!h-[400px] hero-image-container" style={{ height: "228px" }}>
          <Image
            src={privacy}
            alt="Refund Policy"
            fill
            className="object-cover"
            style={{ borderRadius: "16px" }}
            priority
            sizes="(max-width: 768px) 100vw, 1408px"
            loading="eager"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
            <h1
              className="text-white text-center md:!text-[56px] md:!leading-[110%] md:!tracking-[-0.03em]"
              style={{
                fontSize: "32px",
                fontWeight: 500,
                lineHeight: "135%",
                letterSpacing: "-0.02em",
                textAlign: "center",
              }}
            >
              Refund Policy
            </h1>
          </div>
        </div>
      </div>

      {/* Content section */}
      <div className="mx-auto px-4 md:!px-10 md:!pt-[120px] md:!pb-[120px]" style={{ maxWidth: "1440px", paddingTop: "48px", paddingBottom: "48px" }}>
        <div className="mx-auto" style={{ maxWidth: "968px" }}>
          <p style={{ fontSize: "14px", fontWeight: 400, color: "var(--muted)", marginBottom: "16px" }}>
            Last updated: 31 December 2026
          </p>
          <p style={{ ...bodyStyle, marginBottom: "24px" }}>
            This service is run by Avenza Solutions LTD (Company No. 17412830). We are a private company, not the UK Government.
          </p>

          <h2 className="md:!text-[24px]" style={{ ...headingStyle, marginTop: "24px" }}>What You Pay</h2>
          <div style={{ marginTop: "8px", display: "flex", flexDirection: "column", gap: "8px" }}>
            {[
              "Government ETA fee: £20",
              "Our service fee: Depends on your selected package",
            ].map((item, i) => (
              <div key={i} className="flex items-start" style={{ gap: "8px" }}>
                <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--text-body)", flexShrink: 0, marginTop: "8px", marginLeft: "12px" }} />
                <span style={{ ...bodyStyle }}>{item}</span>
              </div>
            ))}
          </div>

          <h2 className="md:!text-[24px]" style={{ ...headingStyle, marginTop: "24px" }}>Before We Submit Your Application</h2>
          <p style={{ ...bodyStyle, marginTop: "8px" }}>
            You can cancel and get a full refund of both fees.
          </p>

          <h2 className="md:!text-[24px]" style={{ ...headingStyle, marginTop: "24px" }}>After We Submit Your Application</h2>
          <div style={{ marginTop: "8px", display: "flex", flexDirection: "column", gap: "8px" }}>
            {[
              "The £20 government fee cannot be refunded.",
              "Our service fee is not refunded, because our work is complete.",
            ].map((item, i) => (
              <div key={i} className="flex items-start" style={{ gap: "8px" }}>
                <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--text-body)", flexShrink: 0, marginTop: "8px", marginLeft: "12px" }} />
                <span style={{ ...bodyStyle }}>{item}</span>
              </div>
            ))}
          </div>

          <h2 className="md:!text-[24px]" style={{ ...headingStyle, marginTop: "24px" }}>If We Make a Mistake</h2>
          <div style={{ marginTop: "8px", display: "flex", flexDirection: "column", gap: "8px" }}>
            {[
              "If our mistake causes your application to be refused, we will refund both fees in full.",
              "If you were charged twice or by mistake, we will refund the extra payment in full.",
            ].map((item, i) => (
              <div key={i} className="flex items-start" style={{ gap: "8px" }}>
                <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--text-body)", flexShrink: 0, marginTop: "8px", marginLeft: "12px" }} />
                <span style={{ ...bodyStyle }}>{item}</span>
              </div>
            ))}
          </div>

          <h2 className="md:!text-[24px]" style={{ ...headingStyle, marginTop: "24px" }}>If the Government Refuses or Delays Your Application</h2>
          <p style={{ ...bodyStyle, marginTop: "8px" }}>
            The government makes the decision, not us. Our fee is not refunded unless we made a mistake.
          </p>

          <h2 className="md:!text-[24px]" style={{ ...headingStyle, marginTop: "24px" }}>Your 14-Day Right to Cancel</h2>
          <p style={{ ...bodyStyle, marginTop: "8px" }}>
            You can normally cancel within 14 days of ordering. If you ask us to start straight away, you lose this right once we have submitted your application.
          </p>

          <h2 className="md:!text-[24px]" style={{ ...headingStyle, marginTop: "24px" }}>How to Ask for a Refund</h2>
          <p style={{ ...bodyStyle, marginTop: "8px" }}>
            Email <a href="mailto:contact@evisa-eta.co.uk" style={{ color: "var(--primary)", fontWeight: 500 }}>contact@evisa-eta.co.uk</a> with your full name, order number and reason.
          </p>
          <div style={{ marginTop: "8px", display: "flex", flexDirection: "column", gap: "8px" }}>
            {[
              "We will reply with a decision within 3 working days.",
              "Approved refunds are sent to your original payment method within 5 to 10 working days.",
            ].map((item, i) => (
              <div key={i} className="flex items-start" style={{ gap: "8px" }}>
                <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--text-body)", flexShrink: 0, marginTop: "8px", marginLeft: "12px" }} />
                <span style={{ ...bodyStyle }}>{item}</span>
              </div>
            ))}
          </div>

          <h2 className="md:!text-[24px]" style={{ ...headingStyle, marginTop: "24px" }}>Your Legal Rights</h2>
          <p style={{ ...bodyStyle, marginTop: "8px" }}>
            This policy does not affect your legal rights.
          </p>
        </div>
      </div>
    </main>
  );
}
