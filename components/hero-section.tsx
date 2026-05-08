"use client";

import { Button } from "@/components/ui/button";
import { ChevronDown, Leaf, Target, Bell } from "lucide-react";

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-8">
          <Leaf className="h-4 w-4" />
          Traditional Nepali Diet for Modern Health
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6 text-balance">
          Transform Your Health
          <br />
          <span className="text-primary">the Nepali Way</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed text-pretty">
          Calculate your BMI, get personalized meal reminders, and discover how
          traditional Nepali cuisine can help you achieve your weight loss goals
          naturally.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button
            size="lg"
            className="h-14 px-8 text-base font-semibold"
            onClick={() => scrollToSection("bmi-calculator")}
          >
            <Target className="mr-2 h-5 w-5" />
            Calculate Your BMI
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-14 px-8 text-base font-semibold"
            onClick={() => scrollToSection("diet-plan")}
          >
            View Diet Plan
          </Button>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            { icon: Target, text: "BMI Calculator" },
            { icon: Bell, text: "Meal Reminders" },
            { icon: Leaf, text: "Nepali Diet Plans" },
          ].map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-card px-4 py-2 rounded-full shadow-sm border border-border"
            >
              <feature.icon className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">{feature.text}</span>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={() => scrollToSection("bmi-calculator")}
          className="animate-bounce"
          aria-label="Scroll down"
        >
          <ChevronDown className="h-8 w-8 text-muted-foreground" />
        </button>
      </div>
    </section>
  );
}
