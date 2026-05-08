"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Leaf, Flame, Apple, Clock } from "lucide-react";

interface Meal {
  name: string;
  description: string;
  calories: number;
  protein: number;
  items: string[];
  tips: string;
}

interface DayPlan {
  breakfast: Meal;
  lunch: Meal;
  snack: Meal;
  dinner: Meal;
}

const weeklyPlan: Record<string, DayPlan> = {
  monday: {
    breakfast: {
      name: "Light Start",
      description: "Energizing morning meal",
      calories: 350,
      protein: 12,
      items: ["Chiura (beaten rice) with curd", "Seasonal fruits", "Green tea"],
      tips: "Avoid adding sugar to your tea for better results",
    },
    lunch: {
      name: "Traditional Dal Bhat",
      description: "Balanced Nepali meal",
      calories: 550,
      protein: 18,
      items: [
        "Brown rice (1 cup)",
        "Dal (lentil soup)",
        "Spinach tarkari",
        "Cucumber salad",
      ],
      tips: "Use less oil while preparing tarkari",
    },
    snack: {
      name: "Healthy Snack",
      description: "Afternoon energy boost",
      calories: 150,
      protein: 6,
      items: ["Roasted chickpeas", "Buttermilk (mahi)"],
      tips: "Roasted chickpeas are rich in fiber and protein",
    },
    dinner: {
      name: "Light Dinner",
      description: "Easy to digest evening meal",
      calories: 400,
      protein: 15,
      items: [
        "Roti (2 pieces)",
        "Mixed vegetable curry",
        "Dal",
        "Small portion of achar",
      ],
      tips: "Eat dinner at least 2-3 hours before bed",
    },
  },
  tuesday: {
    breakfast: {
      name: "Protein Rich",
      description: "High protein morning",
      calories: 380,
      protein: 18,
      items: ["Boiled eggs (2)", "Whole wheat roti", "Fresh fruits", "Masala tea (no sugar)"],
      tips: "Eggs provide essential amino acids for muscle building",
    },
    lunch: {
      name: "Khichdi Day",
      description: "Light and nutritious",
      calories: 480,
      protein: 16,
      items: [
        "Khichdi (rice + dal)",
        "Ghee (1 tsp)",
        "Mixed vegetable raita",
        "Papad (roasted)",
      ],
      tips: "Khichdi is easy to digest and very nutritious",
    },
    snack: {
      name: "Fruit Break",
      description: "Natural sweetness",
      calories: 120,
      protein: 2,
      items: ["Apple or pear", "Green tea"],
      tips: "Fruits provide natural energy without processed sugar",
    },
    dinner: {
      name: "Vegetable Focus",
      description: "Fiber rich dinner",
      calories: 380,
      protein: 14,
      items: [
        "Cauliflower and potato tarkari",
        "Brown rice (half cup)",
        "Dal",
        "Tomato achar",
      ],
      tips: "Load up on vegetables for fiber and nutrients",
    },
  },
  wednesday: {
    breakfast: {
      name: "Sattu Shake",
      description: "Traditional energy drink",
      calories: 320,
      protein: 14,
      items: ["Sattu drink with lemon", "Banana", "Handful of almonds"],
      tips: "Sattu keeps you full for longer and aids digestion",
    },
    lunch: {
      name: "Fish Day",
      description: "Omega-3 boost",
      calories: 520,
      protein: 25,
      items: [
        "Grilled fish curry",
        "Brown rice",
        "Green leafy vegetables",
        "Lemon wedge",
      ],
      tips: "Fish provides healthy fats essential for brain health",
    },
    snack: {
      name: "Mung Bean",
      description: "Protein snack",
      calories: 140,
      protein: 8,
      items: ["Sprouted mung beans salad", "Lemon juice"],
      tips: "Sprouts are packed with enzymes and nutrients",
    },
    dinner: {
      name: "Soup Night",
      description: "Warm and filling",
      calories: 350,
      protein: 12,
      items: [
        "Mixed dal soup",
        "Whole wheat roti (2)",
        "Cucumber raita",
      ],
      tips: "Soup helps with hydration and is easy on digestion",
    },
  },
  thursday: {
    breakfast: {
      name: "Oats Nepali Style",
      description: "Fiber rich start",
      calories: 340,
      protein: 11,
      items: ["Oats with milk", "Mixed nuts", "Seasonal fruit"],
      tips: "Oats help in lowering cholesterol levels",
    },
    lunch: {
      name: "Chicken Day",
      description: "Lean protein meal",
      calories: 550,
      protein: 30,
      items: [
        "Grilled chicken curry (less oil)",
        "Brown rice",
        "Saag (green leafy)",
        "Tomato chutney",
      ],
      tips: "Remove chicken skin to reduce fat content",
    },
    snack: {
      name: "Nuts Mix",
      description: "Healthy fats",
      calories: 180,
      protein: 6,
      items: ["Mixed nuts (walnuts, almonds)", "Black tea"],
      tips: "Nuts provide healthy fats and keep you satiated",
    },
    dinner: {
      name: "Light Thukpa",
      description: "Nepali noodle soup",
      calories: 380,
      protein: 14,
      items: [
        "Vegetable thukpa",
        "Lots of green vegetables",
        "Light broth",
      ],
      tips: "Add more vegetables and less noodles for weight loss",
    },
  },
  friday: {
    breakfast: {
      name: "Sel Roti Light",
      description: "Traditional treat",
      calories: 300,
      protein: 8,
      items: ["Sel roti (1 small)", "Aloo achar", "Masala tea"],
      tips: "Enjoy traditional foods in moderation",
    },
    lunch: {
      name: "Mushroom Special",
      description: "Plant-based protein",
      calories: 480,
      protein: 16,
      items: [
        "Mushroom curry",
        "Brown rice",
        "Dal",
        "Radish pickle",
      ],
      tips: "Mushrooms are low in calories but high in nutrients",
    },
    snack: {
      name: "Lassi Time",
      description: "Probiotic boost",
      calories: 130,
      protein: 6,
      items: ["Plain lassi (no sugar)", "Few roasted peanuts"],
      tips: "Lassi aids in digestion and gut health",
    },
    dinner: {
      name: "Simple Dinner",
      description: "Easy to prepare",
      calories: 400,
      protein: 15,
      items: [
        "Moong dal",
        "Roti (2)",
        "Bottle gourd (lauka) sabji",
        "Onion salad",
      ],
      tips: "Lauka is excellent for weight loss and digestion",
    },
  },
  saturday: {
    breakfast: {
      name: "Weekend Brunch",
      description: "Relaxed morning",
      calories: 400,
      protein: 15,
      items: ["Vegetable omelette", "Whole wheat toast", "Fresh juice"],
      tips: "Include colorful vegetables in your omelette",
    },
    lunch: {
      name: "Newari Style",
      description: "Traditional Newari meal",
      calories: 520,
      protein: 20,
      items: [
        "Chiura (beaten rice)",
        "Alu tama (potato & bamboo shoot)",
        "Bhatmas (soybean)",
        "Achar",
      ],
      tips: "Soybeans are excellent source of plant protein",
    },
    snack: {
      name: "Fruit Chaat",
      description: "Sweet & tangy",
      calories: 120,
      protein: 2,
      items: ["Mixed fruit chaat with chaat masala", "No sugar added"],
      tips: "Fruits provide natural sugars and vitamins",
    },
    dinner: {
      name: "Paneer Delight",
      description: "Protein rich dinner",
      calories: 450,
      protein: 22,
      items: [
        "Paneer tikka (grilled)",
        "Mixed salad",
        "Roti (2)",
        "Mint chutney",
      ],
      tips: "Grilling reduces the need for oil",
    },
  },
  sunday: {
    breakfast: {
      name: "Puri Day",
      description: "Cheat day breakfast",
      calories: 450,
      protein: 10,
      items: ["Whole wheat puri (2 small)", "Aloo tarkari", "Curd"],
      tips: "Keep portion sizes small on cheat days",
    },
    lunch: {
      name: "Mutton Special",
      description: "Weekly treat",
      calories: 600,
      protein: 35,
      items: [
        "Mutton curry (lean cuts)",
        "Brown rice",
        "Green salad",
        "Raita",
      ],
      tips: "Choose lean cuts and remove visible fat",
    },
    snack: {
      name: "Light Snack",
      description: "Balance the day",
      calories: 100,
      protein: 3,
      items: ["Cucumber sticks", "Hummus"],
      tips: "Keep snacks light after a heavy lunch",
    },
    dinner: {
      name: "Detox Dinner",
      description: "Reset for the week",
      calories: 320,
      protein: 12,
      items: [
        "Vegetable soup",
        "Salad with olive oil",
        "Roti (1)",
      ],
      tips: "Light dinner helps in digestion and better sleep",
    },
  },
};

const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function NepaliDietPlan() {
  const [selectedDay, setSelectedDay] = useState("monday");

  const plan = weeklyPlan[selectedDay];

  const MealCard = ({ meal, mealTime }: { meal: Meal; mealTime: string }) => (
    <div className="p-4 bg-card rounded-xl border border-border hover:border-primary/30 transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-1">
            {mealTime}
          </p>
          <h4 className="font-bold text-foreground">{meal.name}</h4>
          <p className="text-xs text-muted-foreground">{meal.description}</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary" className="text-xs">
            <Flame className="h-3 w-3 mr-1" />
            {meal.calories} cal
          </Badge>
        </div>
      </div>

      <div className="space-y-2 mb-3">
        {meal.items.map((item, index) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span className="text-muted-foreground">{item}</span>
          </div>
        ))}
      </div>

      <div className="flex items-start gap-2 p-2 bg-accent/30 rounded-lg">
        <Leaf className="h-4 w-4 text-primary shrink-0 mt-0.5" />
        <p className="text-xs text-muted-foreground">{meal.tips}</p>
      </div>
    </div>
  );

  return (
    <Card className="w-full border-0 shadow-lg">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-2xl font-bold text-foreground flex items-center justify-center gap-2">
          <Apple className="h-6 w-6 text-primary" />
          7-Day Nepali Diet Plan
        </CardTitle>
        <p className="text-muted-foreground text-sm">
          Traditional meals optimized for healthy weight loss
        </p>
      </CardHeader>
      <CardContent>
        <Tabs value={selectedDay} onValueChange={setSelectedDay}>
          <TabsList className="grid grid-cols-7 mb-6 h-auto p-1">
            {days.map((day, index) => (
              <TabsTrigger
                key={day}
                value={day}
                className="text-xs py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {dayLabels[index]}
              </TabsTrigger>
            ))}
          </TabsList>

          {days.map((day) => (
            <TabsContent key={day} value={day} className="mt-0">
              <div className="flex items-center justify-between mb-4 p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-foreground capitalize">
                    {day}&apos;s Plan
                  </span>
                </div>
                <div className="flex gap-3 text-xs">
                  <span className="text-muted-foreground">
                    Total:{" "}
                    <span className="font-semibold text-foreground">
                      {weeklyPlan[day].breakfast.calories +
                        weeklyPlan[day].lunch.calories +
                        weeklyPlan[day].snack.calories +
                        weeklyPlan[day].dinner.calories}{" "}
                      cal
                    </span>
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <MealCard meal={weeklyPlan[day].breakfast} mealTime="Breakfast" />
                <MealCard meal={weeklyPlan[day].lunch} mealTime="Lunch" />
                <MealCard meal={weeklyPlan[day].snack} mealTime="Snack" />
                <MealCard meal={weeklyPlan[day].dinner} mealTime="Dinner" />
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}
