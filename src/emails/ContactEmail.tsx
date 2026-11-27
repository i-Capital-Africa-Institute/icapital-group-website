import {
  Html,
  Head,
  Preview,
  Section,
  Text,
  Img,
  Container,
} from "@react-email/components";
import * as React from "react";

interface ContactEmailProps {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const ContactEmail = ({
  name,
  email,
  subject,
  message,
}: ContactEmailProps) => {
  // Use jsDelivr Cloudflare CDN so Gmail/Outlook can reliably load the image
  const logoUrl =
    "https://cdn.jsdelivr.net/gh/i-Capital-Africa-Institute/icapital-group-website@master/public/images/i-logo.png";

  return (
    <Html>
      <Head />
      <Preview>New Contact Form Submission from {name}</Preview>
      <Section style={{ background: "#f6f6f6", padding: "40px 0" }}>
        <Container
          style={{
            background: "#fff",
            borderRadius: 8,
            maxWidth: 520,
            margin: "0 auto",
            boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
            overflow: "hidden",
            border: "1px solid #e5e7eb",
          }}
        >
          {/* Dark Navy Brand Banner so the white logo is crisp and clear */}
          <Section
            style={{
              background: "#061C3D",
              padding: "28px 24px",
              textAlign: "center",
              borderBottom: "3px solid #F97316",
            }}
          >
            <Img
              src={logoUrl}
              alt="iCapital Institute Logo"
              width={220}
              style={{
                margin: "0 auto",
                display: "block",
                maxWidth: "100%",
                height: "auto",
              }}
            />
          </Section>

          <Section style={{ padding: "32px" }}>
            <Text
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "#061C3D",
                marginBottom: 20,
                borderBottom: "1px solid #f0f0f0",
                paddingBottom: 12,
              }}
            >
              New Contact Form Submission
            </Text>
            <Text style={{ fontSize: 15, color: "#333", marginBottom: 10 }}>
              <strong>Name:</strong> {name}
            </Text>
            <Text style={{ fontSize: 15, color: "#333", marginBottom: 10 }}>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${email}`} style={{ color: "#F97316", textDecoration: "none" }}>
                {email}
              </a>
            </Text>
            <Text style={{ fontSize: 15, color: "#333", marginBottom: 14 }}>
              <strong>Subject:</strong> {subject}
            </Text>
            <Section
              style={{
                background: "#f9fafb",
                borderLeft: "3px solid #061C3D",
                padding: "16px",
                borderRadius: "4px",
                margin: "16px 0 24px 0",
              }}
            >
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#6b7280",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  margin: "0 0 8px 0",
                }}
              >
                Message
              </Text>
              <Text
                style={{
                  fontSize: 15,
                  color: "#1f2937",
                  lineHeight: "1.6",
                  margin: 0,
                  whiteSpace: "pre-wrap",
                }}
              >
                {message}
              </Text>
            </Section>
            <Text
              style={{
                fontSize: 12,
                color: "#9ca3af",
                marginTop: 24,
                textAlign: "center",
              }}
            >
              &copy; {new Date().getFullYear()} The iCapital Africa Institute. All rights reserved.
            </Text>
          </Section>
        </Container>
      </Section>
    </Html>
  );
};

export default ContactEmail;
