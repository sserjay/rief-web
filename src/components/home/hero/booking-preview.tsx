import { Check, Calendar, Share2, CheckCircle2, UserRound } from "lucide-react";

export const BOOKING_STAGES = [
  {
    id: "shared",
    status: "Shared",
    title: "Brightside Studio · Portrait session",
    duration: "60 mins",
    location: "At studio",
    sentVia: "Link sent via WhatsApp",
    price: 85,
    description: "Service link shared with customer",
    icon: Share2,
  },
  {
    id: "requested",
    status: "Requested",
    customer: "Sam Taylor",
    description: "Sam Taylor requested Tue at 10:00",
    detail: "No account needed · Sent in 30 seconds",
    icon: UserRound,
  },
  {
    id: "approved",
    status: "Approved",
    action: "You tapped Approve",
    description: "No calendar clash · Confirmation sent",
    icon: Check,
  },
  {
    id: "booked",
    status: "Booked",
    date: "Tue 22 Dec",
    time: "10:00",
    price: "£85.00",
    description: "Both sides confirmed",
    detail: "Payment arranged directly",
    icon: Calendar,
  },
  {
    id: "done",
    status: "Done",
    action: "Appointment marked as done",
    description: "Job thread complete",
    detail: "Saved to client history",
    icon: CheckCircle2,
  },
] as const;

export default function BookingPreview() {
  return (
    <div className="w-full">
      <div className="space-y-0">
        {BOOKING_STAGES.map((stage, index) => {
          const Icon = stage.icon;

          return (
            <div key={stage.id} className="relative flex gap-4 pb-5 last:pb-0">
              {index !== BOOKING_STAGES.length - 1 && (
                <div className="absolute left-5 top-10 bottom-0 w-px bg-border" />
              )}

              <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border bg-card shadow">
                <Icon className="size-5 text-primary" />
              </div>

              <div className="min-w-0 flex-1 rounded-xl border bg-card p-4 shadow-xs">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs border px-2 py-0.5 rounded-sm bg-accent/50 border-accent">
                    {stage.status}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {String(index + 1).padStart(2, "0")} / 05
                  </span>
                </div>

                {stage.id === "shared" && (
                  <>
                    <p className="font-medium">{stage.title}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {stage.duration} · {stage.location} · {stage.sentVia}
                    </p>
                  </>
                )}

                {stage.id === "requested" && (
                  <>
                    <p className="font-medium">{stage.description}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {stage.detail}
                    </p>
                  </>
                )}

                {stage.id === "approved" && (
                  <>
                    <p className="font-medium">{stage.action}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {stage.description}
                    </p>
                  </>
                )}

                {stage.id === "booked" && (
                  <>
                    <p className="font-medium">
                      {stage.date} · {stage.time} · {stage.price}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {stage.description} · {stage.detail}
                    </p>
                  </>
                )}

                {stage.id === "done" && (
                  <>
                    <p className="font-medium">{stage.action}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {stage.description} · {stage.detail}
                    </p>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
