"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Scale, Ruler, Target } from "lucide-react";

type BMICategory = "underweight" | "normal" | "overweight" | "obese";

interface BMIResult {
  value: number;
  category: BMICategory;
  message: string;
}

export function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState<BMIResult | null>(null);

  const calculateBMI = () => {
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height) / 100; // Convert cm to m

    if (weightNum > 0 && heightNum > 0) {
      const bmi = weightNum / (heightNum * heightNum);
      let category: BMICategory;
      let message: string;

      if (bmi < 18.5) {
        category = "underweight";
        message = "You are underweight. Consider a balanced diet with more calories.";
      } else if (bmi < 25) {
        category = "normal";
        message = "Congratulations! You have a healthy weight. Maintain your current lifestyle.";
      } else if (bmi < 30) {
        category = "overweight";
        message = "You are overweight. A balanced Nepali diet can help you reach a healthy weight.";
      } else {
        category = "obese";
        message = "You are in the obese range. Please consult a healthcare provider for guidance.";
      }

      setResult({ value: bmi, category, message });
    }
  };

  const getCategoryColor = (category: BMICategory) => {
    switch (category) {
      case "underweight":
        return "text-blue-600 bg-blue-50";
      case "normal":
        return "text-primary bg-primary/10";
      case "overweight":
        return "text-amber-600 bg-amber-50";
      case "obese":
        return "text-red-600 bg-red-50";
    }
  };

  const getCategoryLabel = (category: BMICategory) => {
    switch (category) {
      case "underweight":
        return "Underweight";
      case "normal":
        return "Normal Weight";
      case "overweight":
        return "Overweight";
      case "obese":
        return "Obese";
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto border-0 shadow-lg">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-2xl font-bold text-foreground">
          BMI Calculator
        </CardTitle>
        <p className="text-muted-foreground text-sm">
          Calculate your Body Mass Index
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="weight" className="flex items-center gap-2 text-sm font-medium">
              <Scale className="h-4 w-4 text-primary" />
              Weight (kg)
            </Label>
            <Input
              id="weight"
              type="number"
              placeholder="Enter your weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="h-12"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="height" className="flex items-center gap-2 text-sm font-medium">
              <Ruler className="h-4 w-4 text-primary" />
              Height (cm)
            </Label>
            <Input
              id="height"
              type="number"
              placeholder="Enter your height"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="h-12"
            />
          </div>
        </div>

        <Button onClick={calculateBMI} className="w-full h-12 text-base font-semibold">
          <Target className="mr-2 h-5 w-5" />
          Calculate BMI
        </Button>

        {result && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center">
              <div className="text-5xl font-bold text-foreground mb-2">
                {result.value.toFixed(1)}
              </div>
              <div
                className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold ${getCategoryColor(
                  result.category
                )}`}
              >
                {getCategoryLabel(result.category)}
              </div>
            </div>
            <p className="text-center text-muted-foreground text-sm leading-relaxed">
              {result.message}
            </p>

            {/* BMI Scale Visual */}
            <div className="mt-4 space-y-2">
              <div className="flex h-3 rounded-full overflow-hidden">
                <div className="w-1/4 bg-blue-400" />
                <div className="w-1/4 bg-green-500" />
                <div className="w-1/4 bg-amber-400" />
                <div className="w-1/4 bg-red-400" />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{"<18.5"}</span>
                <span>18.5</span>
                <span>25</span>
                <span>30</span>
                <span>{"40+"}</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
