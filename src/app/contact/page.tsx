"use client";

import { useState, type FormEvent } from "react";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FaqSection } from "@/components/sections/FaqSection";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback("");

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setStatus("error");
      setFeedback("Please fill out all fields before sending.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = (await res.json()) as { success?: boolean; message?: string; error?: string };
      if (!res.ok || !data.success) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      setFeedback(data.message || "Message sent successfully.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  }

  return (
    <div className="pt-[65px]">
      <Section ariaLabel="Contact us">
        <Container size="narrow" className="flex flex-col items-center gap-[40px]">
          <div className="flex flex-col items-center gap-[16px] text-center">
            <Eyebrow>Contact us</Eyebrow>
            <h1 className="preset-section-h2">Get in touch.</h1>
            <p className="preset-body-p max-w-[520px] text-white/60">
              Feel free to reach out with any questions, bug reports, or build
              requests. We&apos;re happy to help.
            </p>
          </div>

          <Card className="w-full">
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[20px]">
              <div className="grid grid-cols-2 gap-[16px] max-[809.98px]:grid-cols-1">
                <label className="flex flex-col gap-[8px]">
                  <span className="preset-small-p text-white">Name</span>
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name here"
                    required
                    className="h-[46px] rounded-[12px] bg-[#1c1c1c] px-[14px] preset-small-p text-white placeholder:text-white/40 border border-white/[0.08] focus:border-[#4bd927] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-[8px]">
                  <span className="preset-small-p text-white">Email</span>
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email here"
                    required
                    className="h-[46px] rounded-[12px] bg-[#1c1c1c] px-[14px] preset-small-p text-white placeholder:text-white/40 border border-white/[0.08] focus:border-[#4bd927] focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-[8px]">
                <span className="preset-small-p text-white">Subject</span>
                <input
                  type="text"
                  name="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="What is your inquiry about?"
                  required
                  className="h-[46px] rounded-[12px] bg-[#1c1c1c] px-[14px] preset-small-p text-white placeholder:text-white/40 border border-white/[0.08] focus:border-[#4bd927] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-[8px]">
                <span className="preset-small-p text-white">Message</span>
                <textarea
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Enter your message here"
                  required
                  className="rounded-[12px] bg-[#1c1c1c] p-[14px] preset-small-p text-white placeholder:text-white/40 border border-white/[0.08] focus:border-[#4bd927] focus:outline-none"
                />
              </label>

              {feedback && (
                <p
                  role="status"
                  className={
                    status === "success"
                      ? "preset-small-p text-[#4bd927]"
                      : "preset-small-p text-[#ff791b]"
                  }
                >
                  {feedback}
                </p>
              )}

              <Button
                type="submit"
                variant="white"
                fullWidth
                disabled={status === "submitting"}
              >
                {status === "submitting" ? "Sending..." : "Send message"}
              </Button>
            </form>
          </Card>
        </Container>
      </Section>

      <FaqSection />
    </div>
  );
}
