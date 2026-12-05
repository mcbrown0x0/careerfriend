"use client";

import * as React from "react";
import { ArrowLeft } from "lucide-react";
import { demoMessages } from "@/data/people";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

/** Read-only message inbox with a simulated reply box. Used by both seeker and employer areas. */
export function MessagesView({ title = "Messages" }: { title?: string }) {
  const [openId, setOpenId] = React.useState<string | null>(null);
  const [reply, setReply] = React.useState("");
  const { toast } = useToast();
  const selected = demoMessages.find((m) => m.id === openId) ?? null;

  return (
    <div className="mx-auto w-full max-w-[1200px] px-3 py-5 sm:px-5 sm:py-8">
      <h1 className="mb-1 text-2xl font-bold sm:text-[28px]">{title}</h1>
      <p className="mb-4 text-[15px] text-muted-foreground">Sample conversations. Replies are not sent anywhere.</p>
      <div className="grid overflow-hidden rounded-lg border border-border bg-white md:min-h-[420px] md:grid-cols-[340px_1fr]">
        <ul className={cn("divide-y divide-border md:border-r md:border-border", selected && "max-md:hidden")}>
          {demoMessages.map((m) => (
            <li key={m.id}>
              <button
                type="button"
                onClick={() => setOpenId(m.id)}
                aria-current={openId === m.id ? "true" : undefined}
                className={cn("w-full p-4 text-left hover:bg-secondary", openId === m.id && "bg-primary/5")}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={cn("truncate text-sm", m.unread ? "font-bold" : "font-medium")}>{m.from}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">{m.time}</span>
                </div>
                <p className="truncate text-xs text-muted-foreground">{m.org}</p>
                <p className={cn("mt-1 truncate text-sm", m.unread && "font-semibold")}>{m.subject}</p>
                <p className="truncate text-[13px] text-muted-foreground">{m.preview}</p>
              </button>
            </li>
          ))}
        </ul>

        <div className={cn("p-5", !selected && "max-md:hidden")}>
          {selected ? (
            <div>
              <Button variant="ghost" size="sm" className="-ml-2 mb-2 md:hidden" onClick={() => setOpenId(null)}>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All messages
              </Button>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold">{selected.subject}</h2>
                <Badge variant="outline">Demo message</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {selected.from}, {selected.org} · {selected.time}
              </p>
              <div className="mt-4 space-y-3 text-[15px] leading-6">
                {selected.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <form
                className="mt-6 space-y-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!reply.trim()) return;
                  toast({ title: "Reply recorded (demo)", description: "Nothing was sent." });
                  setReply("");
                }}
              >
                <label htmlFor="reply" className="sr-only">
                  Reply
                </label>
                <Textarea id="reply" rows={3} placeholder="Write a reply…" value={reply} onChange={(e) => setReply(e.target.value)} />
                <Button type="submit" size="sm" disabled={!reply.trim()}>
                  Send reply
                </Button>
              </form>
            </div>
          ) : (
            <p className="py-16 text-center text-sm text-muted-foreground">Select a message to read it.</p>
          )}
        </div>
      </div>
    </div>
  );
}
