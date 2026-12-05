import type { DemoProfile } from "@/types/job";

/** A fictional job seeker, used for the signed-in demonstration state. */
export const demoProfile: DemoProfile = {
  name: "Alex Morgan",
  email: "alex.morgan@example.com",
  location: "Austin, TX",
  desiredTitles: ["Frontend Developer", "Full Stack Engineer", "Software Engineer"],
  desiredPayPerHour: 55,
  preferredWorkTypes: ["remote", "hybrid"],
  resumes: ["Alex_Morgan_Resume_2026.pdf", "Alex_Morgan_Resume_Short.pdf"],
};

export interface DemoMessage {
  id: string;
  from: string;
  org: string;
  subject: string;
  preview: string;
  time: string;
  unread: boolean;
  body: string[];
}

export const demoMessages: DemoMessage[] = [
  {
    id: "m1",
    from: "Priya Raman",
    org: "Bluepine Software",
    subject: "Next steps for your Frontend Developer application",
    preview: "Thanks for applying. We'd love to schedule a short intro call this week.",
    time: "10:42 AM",
    unread: true,
    body: [
      "Hi Alex,",
      "Thanks for applying to the Junior Frontend Developer role. We'd love to schedule a short, relaxed intro call this week to learn more about you and answer your questions.",
      "Please reply with two or three times that work for you.",
      "Priya, Talent Team",
    ],
  },
  {
    id: "m2",
    from: "Marcus Bell",
    org: "Northwind Health",
    subject: "Your application was received",
    preview: "We received your application and our team is reviewing it now.",
    time: "Yesterday",
    unread: true,
    body: [
      "Hello Alex,",
      "We received your application for Frontend Developer. Our team is reviewing it, and you should hear from us within a week.",
      "Marcus, Recruiting",
    ],
  },
  {
    id: "m3",
    from: "CareerFriend Team",
    org: "CareerFriend",
    subject: "Welcome to CareerFriend (demo)",
    preview: "This is a demonstration message. No real email or message is ever sent.",
    time: "Mon",
    unread: false,
    body: [
      "Welcome to the CareerFriend mockup.",
      "Messages shown here are fictional examples that demonstrate how conversations with employers would look.",
    ],
  },
];

export interface DemoNotification {
  id: string;
  text: string;
  time: string;
  unread: boolean;
}

export const demoNotifications: DemoNotification[] = [
  { id: "n1", text: "3 new Frontend Developer jobs match your profile", time: "1h ago", unread: true },
  { id: "n2", text: "Bluepine Software sent you a message", time: "3h ago", unread: true },
  { id: "n3", text: "A job you saved was updated: Senior Full Stack Engineer", time: "Yesterday", unread: false },
];

export interface DemoApplicant {
  id: string;
  name: string;
  jobTitle: string;
  location: string;
  appliedDays: number;
  status: "New" | "Reviewed" | "Interview" | "Offer";
  experience: string;
}

/** Fictional candidates for the employer Applicants placeholder. */
export const demoApplicants: DemoApplicant[] = [
  { id: "a1", name: "Jordan Lee", jobTitle: "Frontend Developer", location: "St. Paul, MN", appliedDays: 1, status: "New", experience: "4 years" },
  { id: "a2", name: "Samira Haddad", jobTitle: "Frontend Developer", location: "Minneapolis, MN", appliedDays: 2, status: "Reviewed", experience: "6 years" },
  { id: "a3", name: "Devon Brooks", jobTitle: "IT Support Specialist", location: "Bloomington, MN", appliedDays: 2, status: "Interview", experience: "2 years" },
  { id: "a4", name: "Mei Tanaka", jobTitle: "Data Analyst", location: "Madison, WI", appliedDays: 3, status: "New", experience: "3 years" },
  { id: "a5", name: "Chris Alvarez", jobTitle: "IT Support Specialist", location: "Minneapolis, MN", appliedDays: 4, status: "Reviewed", experience: "1 year" },
  { id: "a6", name: "Naomi Fischer", jobTitle: "Data Analyst", location: "Remote", appliedDays: 5, status: "Offer", experience: "5 years" },
  { id: "a7", name: "Tyrone Washington", jobTitle: "Frontend Developer", location: "Chicago, IL", appliedDays: 6, status: "New", experience: "2 years" },
];
