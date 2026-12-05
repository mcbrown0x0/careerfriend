"use client";

import * as React from "react";
import { CheckCircle2 } from "lucide-react";
import { isEmail } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Select, Textarea } from "@/components/ui/input";
import { Panel } from "@/components/layout/page-shell";

export function ContactForm() {
  const [values, setValues] = React.useState({ name: "", email: "", topic: "", message: "" });
  const [errors, setErrors] = React.useState<Partial<Record<keyof typeof values, string>>>({});
  const [sent, setSent] = React.useState(false);

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (values.name.trim().length < 2) next.name = "Enter your name.";
    if (!isEmail(values.email)) next.email = "Enter a valid email address.";
    if (!values.topic) next.topic = "Choose a topic.";
    if (values.message.trim().length < 10) next.message = "Write at least a sentence (10 characters).";
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  if (sent) {
    return (
      <Panel>
        <div className="flex gap-3 text-success-foreground">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <h2 className="font-semibold">Thanks, {values.name.split(" ")[0]}. This was a demo.</h2>
            <p className="mt-1 text-sm text-foreground/80">Your message was not sent anywhere. In the real product it would reach the CareerFriend team.</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() => {
                setSent(false);
                setValues({ name: "", email: "", topic: "", message: "" });
              }}
            >
              Write another message
            </Button>
          </div>
        </div>
      </Panel>
    );
  }

  return (
    <Panel>
      <form onSubmit={submit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="c-name">Name</Label>
            <Input id="c-name" value={values.name} onChange={set("name")} autoComplete="name" aria-invalid={!!errors.name} />
            <FieldError>{errors.name}</FieldError>
          </div>
          <div>
            <Label htmlFor="c-email">Email</Label>
            <Input id="c-email" type="email" value={values.email} onChange={set("email")} autoComplete="email" aria-invalid={!!errors.email} />
            <FieldError>{errors.email}</FieldError>
          </div>
        </div>
        <div>
          <Label htmlFor="c-topic">Topic</Label>
          <Select id="c-topic" value={values.topic} onChange={set("topic")} aria-invalid={!!errors.topic}>
            <option value="">Select a topic</option>
            <option>Career Support</option>
            <option>Employer questions</option>
            <option>Report a problem</option>
            <option>Something else</option>
          </Select>
          <FieldError>{errors.topic}</FieldError>
        </div>
        <div>
          <Label htmlFor="c-message">Message</Label>
          <Textarea id="c-message" rows={5} value={values.message} onChange={set("message")} aria-invalid={!!errors.message} />
          <FieldError>{errors.message}</FieldError>
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className="text-[13px] text-muted-foreground">Demo form: nothing is sent.</p>
          <Button type="submit">Send message</Button>
        </div>
      </form>
    </Panel>
  );
}
