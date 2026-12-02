"use client";

import { useState, type FormEvent } from "react";
import { IMAGES } from "@/lib/images";
import { DISTRICT, SCHOOLS } from "@/lib/district";
import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  AlertCircle,
  Building2,
  Bus,
  CheckCircle2,
  Clock3,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Printer,
  RotateCcw,
  Send,
  ShieldAlert,
} from "lucide-react";

const TOPICS = [
  "General Question",
  "Enrollment & Registration",
  "Transportation",
  "Food Service",
  "Special Education",
  "Technology Help",
  "Athletics",
  "Board Comment",
  "Other",
];

const DEPARTMENTS = [
  { name: "Superintendent", phone: "(570) 555-0101", email: "superintendent@cgasd.org" },
  { name: "Business Office", phone: "(570) 555-0103", email: "businessoffice@cgasd.org" },
  { name: "Curriculum & Instruction", phone: "(570) 555-0105", email: "curriculum@cgasd.org" },
  { name: "Special Education", phone: "(570) 555-0106", email: "specialed@cgasd.org" },
  { name: "Food Service", phone: "(570) 555-0107", email: "foodservice@cgasd.org" },
  { name: "Transportation", phone: "(570) 555-0108", email: "transportation@cgasd.org" },
  { name: "Technology Help Desk", phone: "(570) 555-0126", email: "helpdesk@cgasd.org" },
  { name: "Registrar", phone: "(570) 555-0158", email: "registrar@cgasd.org" },
];

type FormValues = { name: string; email: string; topic: string; message: string };
type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY_FORM: FormValues = { name: "", email: "", topic: "", message: "" };

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your full name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address, for example name@example.com.";
  }
  if (!values.topic) errors.topic = "Please choose a topic so we can route your message.";
  if (!values.message.trim()) errors.message = "Please enter a message.";
  return errors;
}

export function ContactView({ navigate }: { navigate: (to: string) => void }) {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [pending, setPending] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  function update(key: keyof FormValues, val: string) {
    setValues((prev) => ({ ...prev, [key]: val }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  }

  function resetForm() {
    setValues(EMPTY_FORM);
    setErrors({});
    setServerError(null);
    setSuccess(null);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.values(found).some(Boolean)) return;

    setPending(true);
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          topic: values.topic,
          message: values.message.trim(),
        }),
      });
      const data: { message?: string; error?: string } | null = await res
        .json()
        .catch(() => null);
      if (res.ok && data?.message) {
        setSuccess(data.message);
      } else {
        setServerError(
          data?.error ??
            "Your message could not be sent. Please try again, or call the District Office at (570) 555-0100.",
        );
      }
    } catch {
      setServerError(
        "We could not reach the district server. Please try again, or call the District Office at (570) 555-0100.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="We answer every message within two business days"
        image={IMAGES.adminBuilding}
        alt="The columned stone administration building of the Cedar Grove Area School District"
        crumbs={[{ label: "Home", href: "#/" }, { label: "Contact" }]}
        navigate={navigate}
      />

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12">
        {/* ---------- Info cards ---------- */}
        <section aria-labelledby="contact-general-heading">
          <SectionHeading kicker="District Offices" title="General Inquiries" />
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="p-5">
              <CardContent className="p-0">
                <h3
                  id="contact-general-heading"
                  className="flex items-center gap-2 font-display text-[16px] font-bold text-primary"
                >
                  <Building2 className="h-4.5 w-4.5 text-gold" aria-hidden /> District Office
                </h3>
                <ul className="mt-3 space-y-2 text-[13px] text-foreground/85">
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                    {DISTRICT.address}, {DISTRICT.city}, {DISTRICT.state} {DISTRICT.zip}
                  </li>
                  <li className="flex items-start gap-2">
                    <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                    <span className="font-semibold text-primary">{DISTRICT.phone}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Printer className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                    Fax {DISTRICT.fax}
                  </li>
                  <li className="flex items-start gap-2">
                    <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                    <a href={`mailto:${DISTRICT.email}`} className="font-semibold text-primary hover:underline">
                      {DISTRICT.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                    {DISTRICT.hours}
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-5">
              <CardContent className="p-0">
                <h3 className="flex items-center gap-2 font-display text-[16px] font-bold text-primary">
                  <ShieldAlert className="h-4.5 w-4.5 text-gold" aria-hidden /> Safe School Helpline
                </h3>
                <p className="mt-3 font-display text-2xl font-bold text-primary">1-800-555-0199</p>
                <p className="mt-2 text-[13px] leading-relaxed text-foreground/85">
                  Anonymous and confidential, answered 24 hours a day, every day of the year. Report
                  bullying, threats, self-harm concerns, or anything that threatens student safety.
                </p>
                <p className="mt-3 rounded-sm bg-secondary/50 p-3 text-[12.5px] leading-relaxed text-foreground/80">
                  Reports may also be made about students or staff at any district building; names
                  are never requested.
                </p>
              </CardContent>
            </Card>

            <Card className="p-5">
              <CardContent className="p-0">
                <h3 className="flex items-center gap-2 font-display text-[16px] font-bold text-primary">
                  <Bus className="h-4.5 w-4.5 text-gold" aria-hidden /> Transportation Center
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-foreground/85">
                  48 bus routes cover the district&rsquo;s 142 square miles every school day, from
                  the Borough to the farthest township corner.
                </p>
                <p className="mt-3 flex items-center gap-2 text-[13px] text-foreground/85">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                  Dispatch:{" "}
                  <span className="font-semibold text-primary">(570) 555-0108</span>
                </p>
                <p className="mt-3 rounded-sm bg-secondary/50 p-3 text-[12.5px] leading-relaxed text-foreground/80">
                  Call dispatch before 6:00 AM for same-day pickup changes; route stop times are
                  available in the Family Portal.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <hr className="border-border" aria-hidden />

        {/* ---------- Quick dial ---------- */}
        <section aria-labelledby="quickdial-heading">
          <SectionHeading kicker="Departments" title="Department Quick Dial" />
          <Card className="overflow-hidden py-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/60 hover:bg-secondary/60">
                  <TableHead className="text-primary">Department</TableHead>
                  <TableHead className="text-primary">Phone</TableHead>
                  <TableHead className="text-primary">Email</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {DEPARTMENTS.map((d) => (
                  <TableRow key={d.name}>
                    <TableCell className="font-semibold text-foreground">{d.name}</TableCell>
                    <TableCell className="text-foreground/85">{d.phone}</TableCell>
                    <TableCell>
                      <a
                        href={`mailto:${d.email}`}
                        className="text-[13px] font-medium text-primary hover:underline"
                      >
                        {d.email}
                      </a>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
          <p id="quickdial-heading" className="sr-only">
            Department quick dial directory
          </p>
        </section>

        <hr className="border-border" aria-hidden />

        {/* ---------- Campus map ---------- */}
        <section aria-labelledby="campus-heading">
          <SectionHeading kicker="Visit Us" title="Campus Map" />
          <Card className="overflow-hidden pt-0">
            <img
              src={IMAGES.campusAerial}
              alt="Aerial view of the Cedar Grove Area School District campus along Orchard Street"
              className="h-56 w-full object-cover sm:h-64"
            />
            <CardContent className="p-5">
              <h3 id="campus-heading" className="sr-only">
                District buildings and addresses
              </h3>
              <ul className="grid gap-2 sm:grid-cols-2">
                {SCHOOLS.map((s) => (
                  <li
                    key={s.slug}
                    className="flex items-start gap-2.5 rounded-sm border border-border bg-secondary/40 px-3 py-2.5"
                  >
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                    <div>
                      <p className="text-[13.5px] font-semibold text-primary">{s.name}</p>
                      <p className="text-[12.5px] text-muted-foreground">{s.address}</p>
                    </div>
                  </li>
                ))}
                <li className="flex items-start gap-2.5 rounded-sm border border-gold/60 bg-gold/15 px-3 py-2.5">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  <div>
                    <p className="text-[13.5px] font-semibold text-primary">District Office</p>
                    <p className="text-[12.5px] text-foreground/80">
                      {DISTRICT.address}, {DISTRICT.city}, {DISTRICT.state} {DISTRICT.zip}
                    </p>
                  </div>
                </li>
              </ul>
              <p className="mt-4 text-[12.5px] leading-relaxed text-muted-foreground">
                All buildings share the 18845 ZIP code. Visitors should enter through the main
                office and present photo identification; parking is available in the visitors&rsquo;
                lot at each building.
              </p>
            </CardContent>
          </Card>
        </section>

        <hr className="border-border" aria-hidden />

        {/* ---------- Message form ---------- */}
        <section id="form" aria-labelledby="form-heading" className="scroll-mt-24">
          <SectionHeading kicker="Write To Us" title="Send Us a Message" />
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
            <Card className="p-5 sm:p-6">
              <CardContent className="p-0">
                {success ? (
                  <div className="flex flex-col items-center py-8 text-center">
                    <span
                      aria-hidden
                      className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-gold"
                    >
                      <CheckCircle2 className="h-7 w-7" />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-primary">
                      Message Received
                    </h3>
                    <p className="mt-2 max-w-md text-[14px] leading-relaxed text-foreground/80">
                      {success}
                    </p>
                    <Button variant="outline" className="mt-6" onClick={resetForm}>
                      <RotateCcw className="mr-1 h-4 w-4" /> Send another message
                    </Button>
                  </div>
                ) : (
                  <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-name">Full Name</Label>
                        <Input
                          id="contact-name"
                          value={values.name}
                          onChange={(e) => update("name", e.target.value)}
                          placeholder="Jane Doe"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "contact-name-error" : undefined}
                        />
                        {errors.name ? (
                          <p id="contact-name-error" className="text-[12.5px] font-medium text-destructive">
                            {errors.name}
                          </p>
                        ) : null}
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-email">Email</Label>
                        <Input
                          id="contact-email"
                          type="email"
                          value={values.email}
                          onChange={(e) => update("email", e.target.value)}
                          placeholder="you@example.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? "contact-email-error" : undefined}
                        />
                        {errors.email ? (
                          <p id="contact-email-error" className="text-[12.5px] font-medium text-destructive">
                            {errors.email}
                          </p>
                        ) : null}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-topic">Topic</Label>
                      <Select value={values.topic} onValueChange={(v) => update("topic", v)}>
                        <SelectTrigger
                          id="contact-topic"
                          className="w-full"
                          aria-invalid={Boolean(errors.topic)}
                          aria-describedby={errors.topic ? "contact-topic-error" : undefined}
                        >
                          <SelectValue placeholder="Select a topic" />
                        </SelectTrigger>
                        <SelectContent>
                          {TOPICS.map((t) => (
                            <SelectItem key={t} value={t}>
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.topic ? (
                        <p id="contact-topic-error" className="text-[12.5px] font-medium text-destructive">
                          {errors.topic}
                        </p>
                      ) : null}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-message">Message</Label>
                      <Textarea
                        id="contact-message"
                        rows={6}
                        value={values.message}
                        onChange={(e) => update("message", e.target.value)}
                        placeholder="How can we help?"
                        className="min-h-32"
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "contact-message-error" : undefined}
                      />
                      {errors.message ? (
                        <p id="contact-message-error" className="text-[12.5px] font-medium text-destructive">
                          {errors.message}
                        </p>
                      ) : null}
                    </div>
                    {serverError ? (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" aria-hidden />
                        <AlertTitle>Your message could not be sent</AlertTitle>
                        <AlertDescription>{serverError}</AlertDescription>
                      </Alert>
                    ) : null}
                    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
                      {pending ? (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
                      ) : (
                        <Send className="mr-2 h-4 w-4" aria-hidden />
                      )}
                      {pending ? "Sending" : "Send Message"}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            <aside className="rounded-md border border-border bg-secondary/50 p-5">
              <h3 className="font-display text-[15.5px] font-bold text-primary">Routing Your Message</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-foreground/80">
                Messages are routed to the appropriate department based on the topic you select, so
                choosing the closest match gets you a faster reply.
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-foreground/80">
                For urgent safety concerns, do not use this form — call the Safe School Helpline at{" "}
                <span className="font-semibold text-primary">1-800-555-0199</span> instead.
              </p>
            </aside>
          </div>
        </section>
      </div>
    </>
  );
}

export default ContactView;
