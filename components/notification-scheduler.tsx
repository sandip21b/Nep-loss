"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Bell, Coffee, Sun, Utensils, Moon, Check } from "lucide-react";

interface MealReminder {
  id: string;
  name: string;
  time: string;
  icon: React.ReactNode;
  enabled: boolean;
}

export function NotificationScheduler() {
  const [reminders, setReminders] = useState<MealReminder[]>([
    {
      id: "breakfast",
      name: "Breakfast Reminder",
      time: "7:00 AM",
      icon: <Coffee className="h-5 w-5" />,
      enabled: true,
    },
    {
      id: "morning-snack",
      name: "Morning Snack",
      time: "10:00 AM",
      icon: <Sun className="h-5 w-5" />,
      enabled: false,
    },
    {
      id: "lunch",
      name: "Lunch Reminder",
      time: "12:30 PM",
      icon: <Utensils className="h-5 w-5" />,
      enabled: true,
    },
    {
      id: "evening-snack",
      name: "Evening Snack",
      time: "4:00 PM",
      icon: <Sun className="h-5 w-5" />,
      enabled: false,
    },
    {
      id: "dinner",
      name: "Dinner Reminder",
      time: "7:30 PM",
      icon: <Moon className="h-5 w-5" />,
      enabled: true,
    },
  ]);

  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>("default");
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    if ("Notification" in window) {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
      if (permission === "granted") {
        new Notification("NepFit Notifications Enabled!", {
          body: "You will now receive meal reminders on time.",
          icon: "/favicon.ico",
        });
      }
    }
  };

  const toggleReminder = (id: string) => {
    setReminders((prev) =>
      prev.map((reminder) =>
        reminder.id === id ? { ...reminder, enabled: !reminder.enabled } : reminder
      )
    );
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const sendTestNotification = () => {
    if (notificationPermission === "granted") {
      new Notification("NepFit Reminder", {
        body: "Time to have a healthy Nepali meal! Try some dal bhat with vegetables.",
        icon: "/favicon.ico",
      });
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto border-0 shadow-lg relative overflow-hidden">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-2xl font-bold text-foreground flex items-center justify-center gap-2">
          <Bell className="h-6 w-6 text-primary" />
          Meal Reminders
        </CardTitle>
        <p className="text-muted-foreground text-sm">
          Get notified at the right time to eat healthy
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {notificationPermission !== "granted" && (
          <div className="bg-accent/50 rounded-lg p-4 text-center">
            <p className="text-sm text-muted-foreground mb-3">
              Enable notifications to receive meal reminders
            </p>
            <Button onClick={requestPermission} variant="default" size="sm">
              <Bell className="mr-2 h-4 w-4" />
              Enable Notifications
            </Button>
          </div>
        )}

        <div className="space-y-3">
          {reminders.map((reminder) => (
            <div
              key={reminder.id}
              className={`flex items-center justify-between p-4 rounded-lg transition-all duration-200 ${
                reminder.enabled
                  ? "bg-primary/5 border border-primary/20"
                  : "bg-muted/50 border border-transparent"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`p-2 rounded-full ${
                    reminder.enabled ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {reminder.icon}
                </div>
                <div>
                  <p className="font-medium text-sm text-foreground">{reminder.name}</p>
                  <p className="text-xs text-muted-foreground">{reminder.time}</p>
                </div>
              </div>
              <Switch
                checked={reminder.enabled}
                onCheckedChange={() => toggleReminder(reminder.id)}
                aria-label={`Toggle ${reminder.name}`}
              />
            </div>
          ))}
        </div>

        {notificationPermission === "granted" && (
          <Button
            onClick={sendTestNotification}
            variant="outline"
            className="w-full mt-4"
          >
            Send Test Notification
          </Button>
        )}
      </CardContent>

      {/* Toast notification */}
      <div
        className={`absolute bottom-4 left-1/2 -translate-x-1/2 bg-foreground text-background px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-all duration-300 ${
          showToast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <Check className="h-4 w-4" />
        Reminder updated!
      </div>
    </Card>
  );
}
