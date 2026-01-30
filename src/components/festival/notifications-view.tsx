import { cn } from "@/lib/utils";
import { Zap, Utensils } from "lucide-react";

const notifications = [
  {
    type: "artist",
    icon: Zap,
    iconBg: "bg-purple-100 dark:bg-purple-900",
    iconColor: "text-purple-600 dark:text-purple-300",
    title: "Surprise Guest!",
    description: "Don't miss a special guest appearance at the Main Stage in 15 minutes.",
    time: "2m ago",
  },
  {
    type: "food",
    icon: Utensils,
    iconBg: "bg-green-100 dark:bg-green-900",
    iconColor: "text-green-600 dark:text-green-300",
    title: "Happy Hour",
    description: "50% off all drinks at the Oasis Bar for the next hour. Cheers!",
    time: "30m ago",
  },
  {
    type: "artist",
    icon: Zap,
    iconBg: "bg-purple-100 dark:bg-purple-900",
    iconColor: "text-purple-600 dark:text-purple-300",
    title: "Schedule Change",
    description: "DJ Lumina will now be playing at 10 PM instead of 9 PM at the Neon Garden.",
    time: "1h ago",
  },
];

export function NotificationsView() {
  return (
    <div className="bg-slate-50 dark:bg-neutral-950 min-h-full">
       <header className="sticky top-0 z-10 p-4 bg-background/80 backdrop-blur-sm border-b">
        <h1 className="text-xl font-bold text-center">Notifications</h1>
      </header>
      <div className="p-2 md:p-4">
        <ul className="space-y-3">
          {notifications.map((item, index) => (
            <li key={index} className="flex items-start gap-4 p-4 bg-card rounded-lg shadow-sm">
              <div className={cn("flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center", item.iconBg)}>
                <item.icon className={cn("w-5 h-5", item.iconColor)} />
              </div>
              <div className="flex-grow">
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
                <p className="text-xs text-muted-foreground/70 mt-1">{item.time}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
