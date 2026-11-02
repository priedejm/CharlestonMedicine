import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SERVICES = [
  "Concierge Medicine",
  "Physical Health",
  "Behavioral Health",
  "Women's Health",
  "IV Drip Services",
  "Other",
];

const EMPTY_FORM = { name: "", email: "", phone: "", service: "", message: "" };
const NO_ERRORS = { name: false, email: false, message: false };

export function LeadForm({ darkLabel = false }: { darkLabel?: boolean }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState(NO_ERRORS);
  const [loading, setLoading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const labelCls = darkLabel ? "text-white/85" : "text-navy";
  const errorCls = darkLabel ? "text-red-300" : "text-red-600";

  const update = (field: keyof typeof EMPTY_FORM) => (value: string) => {
    setFormData((f) => ({ ...f, [field]: value }));
    if (field in errors) setErrors((e) => ({ ...e, [field]: false }));
  };

  const validateForm = () => {
    const { name, email, message } = formData;
    const newErrors = { name: !name.trim(), email: !email.trim(), message: !message.trim() };
    setErrors(newErrors);
    return !Object.values(newErrors).includes(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    fetch("https://ludo.pythonanywhere.com/contactEmailCharlestonMedicine", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        number: formData.phone,
        subject: `New Welcome Visit request from ${formData.name}`,
        content: `Interested in: ${formData.service || "Not specified"}\n\n${formData.message}`,
      }),
    }).catch((error) => {
      console.error("Error sending message:", error);
    });

    setTimeout(() => {
      setLoading(false);
      setSubmitSuccess(true);
      setFormData(EMPTY_FORM);
      setErrors(NO_ERRORS);
      setTimeout(() => setSubmitSuccess(false), 3000);
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name" className={labelCls}>Full name</Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={(e) => update("name")(e.target.value)}
            aria-invalid={errors.name}
            placeholder="Jane Doe"
            className="bg-white"
          />
          {errors.name && <p className={`text-sm ${errorCls}`}>Please enter your name.</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email" className={labelCls}>Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={(e) => update("email")(e.target.value)}
            aria-invalid={errors.email}
            placeholder="jane@example.com"
            className="bg-white"
          />
          {errors.email && <p className={`text-sm ${errorCls}`}>Please enter your email.</p>}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="phone" className={labelCls}>Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => update("phone")(e.target.value)}
            placeholder="(843) 555-0000"
            className="bg-white"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="service" className={labelCls}>Interested in</Label>
          <Select name="service" value={formData.service} onValueChange={update("service")}>
            <SelectTrigger id="service" className="bg-white">
              <SelectValue placeholder="Select a service" />
            </SelectTrigger>
            <SelectContent>
              {SERVICES.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="message" className={labelCls}>Message</Label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={(e) => update("message")(e.target.value)}
          aria-invalid={errors.message}
          placeholder="Tell us a little about what you're looking for. Please don't include medical details."
          className="bg-white"
        />
        {errors.message && <p className={`text-sm ${errorCls}`}>Please enter a message.</p>}
      </div>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex h-12 items-center justify-center rounded-full bg-gold px-7 text-sm font-medium text-navy shadow-sm transition hover:bg-gold/90 disabled:opacity-60"
      >
        {loading ? "Sending…" : "Request a Welcome Visit"}
      </button>
      {submitSuccess && (
        <p role="status" className={darkLabel ? "text-white" : "text-navy"}>
          Thanks - we'll be in touch shortly.
        </p>
      )}
    </form>
  );
}
