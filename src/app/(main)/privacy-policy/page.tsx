"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import privacy from "@/images/privacy.svg";

const sections = [
  { id: "who-we-are", label: "Who We Are" },
  { id: "what-we-collect", label: "What We Collect" },
  { id: "why-we-use-it", label: "Why We Use It" },
  { id: "who-we-share-it-with", label: "Who We Share It With" },
  { id: "how-long-we-keep-it", label: "How Long We Keep It" },
  { id: "your-rights", label: "Your Rights" },
  { id: "complaints", label: "Complaints" },
];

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

const tocItemStyle = {
  fontSize: "16px",
  fontWeight: 400,
  lineHeight: "150%",
  letterSpacing: "-0.01em",
  color: "var(--text-body)",
};

export default function PrivacyPolicyPage() {
  const [activeSection, setActiveSection] = useState(0);
  const [tocOpen, setTocOpen] = useState(false);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setActiveSection(index);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (index: number) => {
    setTocOpen(false);
    sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main>
      {/* Hero image section */}
      <div className="mx-auto px-4" style={{ maxWidth: "1408px" }}>
        <div className="relative w-full md:!h-[400px] hero-image-container" style={{ height: "228px" }}>
          <Image
            src={privacy}
            alt="Privacy Policy"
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
              Privacy Policy
            </h1>
          </div>
        </div>
      </div>

      {/* Content section */}
      <div className="mx-auto px-4 md:!px-10 md:!pt-[120px] md:!pb-[120px]" style={{ maxWidth: "1440px", paddingTop: "48px", paddingBottom: "48px" }}>
        <p style={{ fontSize: "14px", fontWeight: 400, color: "var(--muted)", marginBottom: "16px" }}>
          Last updated: 31 December 2026
        </p>
        {/* Mobile: Table of Contents Dropdown */}
        <div className="md:hidden" style={{ marginBottom: "24px" }}>
          <button
            onClick={() => setTocOpen(!tocOpen)}
            className="flex w-full items-center justify-between rounded-lg border border-gray-200 px-4 py-3"
            style={{ background: "var(--form-bg)" }}
          >
            <span style={{ ...headingStyle, fontSize: "16px" }}>Table of Contents</span>
            <ChevronDown className={`h-5 w-5 transition-transform ${tocOpen ? "rotate-180" : ""}`} style={{ color: "var(--primary)" }} />
          </button>
          {tocOpen && (
            <div className="mt-2 flex flex-col rounded-lg border border-gray-200 px-4 py-2" style={{ background: "var(--form-bg)" }}>
              {sections.map((section, index) => (
                <div
                  key={section.id}
                  onClick={() => scrollToSection(index)}
                  style={{
                    ...tocItemStyle,
                    padding: "8px 0",
                    cursor: "pointer",
                    color: activeSection === index ? "var(--primary)" : "var(--text-body)",
                    fontWeight: activeSection === index ? 500 : 400,
                  }}
                >
                  {section.label}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col md:flex-row" style={{ gap: "80px" }}>
          {/* Left: Table of Contents - Desktop only */}
          <div className="hidden md:flex md:flex-col" style={{ flexShrink: 0, width: "300px", position: "sticky", top: "40px", height: "fit-content", alignSelf: "flex-start" }}>
            <h2 style={{ ...headingStyle, marginBottom: "16px" }}>Table of Contents</h2>
            <div className="relative" style={{ paddingLeft: "16px" }}>
              {/* Track line */}
              <div style={{ position: "absolute", left: "0", top: "0", bottom: "0", width: "2px", background: "var(--form-border)" }} />
              {/* Active progress */}
              <div
                style={{
                  position: "absolute",
                  left: "0",
                  top: "0",
                  width: "2px",
                  background: "var(--primary)",
                  height: `${((activeSection + 1) / sections.length) * 100}%`,
                  transition: "height 0.3s ease",
                }}
              />
              {sections.map((section, index) => (
                <div
                  key={section.id}
                  onClick={() => scrollToSection(index)}
                  style={{
                    ...tocItemStyle,
                    marginBottom: "16px",
                    cursor: "pointer",
                    color: activeSection === index ? "var(--primary)" : "var(--text-body)",
                    fontWeight: activeSection === index ? 500 : 400,
                    transition: "color 0.3s ease, font-weight 0.3s ease",
                    position: "relative",
                  }}
                >
                  {section.label}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Content */}
          <div className="flex flex-col" style={{ flex: 1 }}>
            <p style={{ ...bodyStyle, marginBottom: "24px" }}>
              Avenza Solutions LTD (&quot;we,&quot; &quot;us,&quot; &quot;our&quot;) is an independent travel assistance service that helps applicants prepare and submit UK Electronic Travel Authorisation (ETA) applications through evisa-eta.co.uk (the &quot;Website&quot;). We are not affiliated with, endorsed by, or acting on behalf of the UK government or any government agency. This Privacy Policy explains how we collect, use, store, and protect your personal information.
            </p>

            {/* Who We Are */}
            <div ref={(el) => { sectionRefs.current[0] = el; }} data-index={0} id={sections[0].id}>
              <h2 className="md:!text-[24px]" style={{ ...headingStyle, marginTop: "24px" }}>Who We Are</h2>
              <p style={{ ...bodyStyle, marginTop: "8px" }}>
                Avenza Solutions LTD (Company No. 17412830), 12 Chequers Orchard, Iver, SL0 9NH, is responsible for your personal data.
              </p>
              <p style={{ ...bodyStyle, marginTop: "8px" }}>
                Email: <a href="mailto:contact@evisa-eta.co.uk" style={{ color: "var(--primary)", fontWeight: 500 }}>contact@evisa-eta.co.uk</a>
              </p>
            </div>

            {/* What We Collect */}
            <div ref={(el) => { sectionRefs.current[1] = el; }} data-index={1} id={sections[1].id}>
              <h2 className="md:!text-[24px]" style={{ ...headingStyle, marginTop: "24px" }}>What We Collect</h2>
              <div style={{ marginTop: "8px", display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  "Name, date of birth, gender, nationality and country of birth",
                  "Passport details and passport photos or scans",
                  "Email, phone number and address",
                  "Application answers and order details",
                  "Payment records",
                  "IP address, browser, device and cookie information",
                ].map((item, i) => (
                  <div key={i} className="flex items-start" style={{ gap: "8px" }}>
                    <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--text-body)", flexShrink: 0, marginTop: "8px", marginLeft: "12px" }} />
                    <span style={{ ...bodyStyle }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Why We Use It */}
            <div ref={(el) => { sectionRefs.current[2] = el; }} data-index={2} id={sections[2].id}>
              <h2 className="md:!text-[24px]" style={{ ...headingStyle, marginTop: "24px" }}>Why We Use It</h2>
              <div style={{ marginTop: "8px", display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  "To check and submit your application and support you (our contract with you)",
                  "To keep tax and accounting records (legal duty)",
                  "To prevent fraud and handle disputes (our legitimate interests)",
                  "For advertising cookies, only if you agree (consent)",
                ].map((item, i) => (
                  <div key={i} className="flex items-start" style={{ gap: "8px" }}>
                    <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--text-body)", flexShrink: 0, marginTop: "8px", marginLeft: "12px" }} />
                    <span style={{ ...bodyStyle }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Who We Share It With */}
            <div ref={(el) => { sectionRefs.current[3] = el; }} data-index={3} id={sections[3].id}>
              <h2 className="md:!text-[24px]" style={{ ...headingStyle, marginTop: "24px" }}>Who We Share It With</h2>
              <div style={{ marginTop: "8px", display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  "The UK Home Office, to submit your application",
                  "Our payment provider: Whop",
                  "Our website hosting and email providers",
                  "Advisers or authorities, when the law requires it",
                ].map((item, i) => (
                  <div key={i} className="flex items-start" style={{ gap: "8px" }}>
                    <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--text-body)", flexShrink: 0, marginTop: "8px", marginLeft: "12px" }} />
                    <span style={{ ...bodyStyle }}>{item}</span>
                  </div>
                ))}
              </div>
              <p style={{ ...bodyStyle, marginTop: "8px" }}>
                We do not sell your data. Some providers may store data outside the UK. When they do, we use the legal protections that UK law requires.
              </p>
            </div>

            {/* How Long We Keep It */}
            <div ref={(el) => { sectionRefs.current[4] = el; }} data-index={4} id={sections[4].id}>
              <h2 className="md:!text-[24px]" style={{ ...headingStyle, marginTop: "24px" }}>How Long We Keep It</h2>
              <div style={{ marginTop: "8px", display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  "Passport photos and scans: deleted 30 days after your application is finished",
                  "Application details: deleted after 6 months",
                  "Payment and tax records: kept for 6 years",
                ].map((item, i) => (
                  <div key={i} className="flex items-start" style={{ gap: "8px" }}>
                    <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--text-body)", flexShrink: 0, marginTop: "8px", marginLeft: "12px" }} />
                    <span style={{ ...bodyStyle }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Your Rights */}
            <div ref={(el) => { sectionRefs.current[5] = el; }} data-index={5} id={sections[5].id}>
              <h2 className="md:!text-[24px]" style={{ ...headingStyle, marginTop: "24px" }}>Your Rights</h2>
              <p style={{ ...bodyStyle, marginTop: "8px" }}>
                You can ask to see, correct, delete or move your data. You can also object to or limit how we use it, or withdraw consent.
              </p>
              <p style={{ ...bodyStyle, marginTop: "8px" }}>
                To use these rights, email <a href="mailto:contact@evisa-eta.co.uk" style={{ color: "var(--primary)", fontWeight: 500 }}>contact@evisa-eta.co.uk</a>. We will reply within one month.
              </p>
            </div>

            {/* Complaints */}
            <div ref={(el) => { sectionRefs.current[6] = el; }} data-index={6} id={sections[6].id}>
              <h2 className="md:!text-[24px]" style={{ ...headingStyle, marginTop: "24px" }}>Complaints</h2>
              <p style={{ ...bodyStyle, marginTop: "8px" }}>
                Please contact us first at <a href="mailto:contact@evisa-eta.co.uk" style={{ color: "var(--primary)", fontWeight: 500 }}>contact@evisa-eta.co.uk</a>. You can also complain to the Information Commissioner&apos;s Office at <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" style={{ color: "var(--primary)", fontWeight: 500 }}>ico.org.uk</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
