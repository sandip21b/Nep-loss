import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { BMICalculator } from "@/components/bmi-calculator";
import { NotificationScheduler } from "@/components/notification-scheduler";
import { NepaliDietPlan } from "@/components/nepali-diet-plan";
import { Footer } from "@/components/footer";
import { Utensils, Heart, Scale, Leaf } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <HeroSection />

        {/* BMI Calculator Section */}
        <section id="bmi-calculator" className="py-20 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                Step 1
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
                Know Your Body Mass Index
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
                Your BMI helps determine whether you&apos;re at a healthy weight.
                Calculate yours to get personalized diet recommendations.
              </p>
            </div>
            <BMICalculator />
          </div>
        </section>

        {/* Reminders Section */}
        <section id="reminders" className="py-20 px-4 sm:px-6 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                Step 2
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
                Set Your Meal Reminders
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
                Consistent meal timing is key to healthy weight loss. Let us
                remind you when it&apos;s time to eat.
              </p>
            </div>
            <NotificationScheduler />
          </div>
        </section>

        {/* Diet Plan Section */}
        <section id="diet-plan" className="py-20 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                Step 3
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
                Follow Your Personalized Diet
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
                A complete 7-day meal plan featuring traditional Nepali foods,
                optimized for healthy and sustainable weight loss.
              </p>
            </div>
            <NepaliDietPlan />
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-4 sm:px-6 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
                Why Nepali Diet for Weight Loss?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
                Traditional Nepali cuisine is naturally balanced, rich in
                nutrients, and perfect for sustainable weight management.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Utensils,
                  title: "Balanced Nutrition",
                  description:
                    "Dal Bhat provides complete proteins, carbs, and essential nutrients in every meal.",
                },
                {
                  icon: Leaf,
                  title: "Natural Ingredients",
                  description:
                    "Fresh vegetables, lentils, and spices without processed foods or additives.",
                },
                {
                  icon: Scale,
                  title: "Portion Control",
                  description:
                    "Traditional Nepali meals are naturally portioned for optimal health.",
                },
                {
                  icon: Heart,
                  title: "Heart Healthy",
                  description:
                    "Low in saturated fats and high in fiber, perfect for cardiovascular health.",
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="bg-card p-6 rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 sm:p-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 text-balance">
                Start Your Health Journey Today
              </h2>
              <p className="text-muted-foreground mb-8 text-pretty">
                Join thousands of Nepalis who have transformed their health
                using traditional foods and modern nutrition science.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#bmi-calculator"
                  className="inline-flex items-center justify-center h-12 px-8 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  Calculate BMI Now
                </a>
                <a
                  href="#diet-plan"
                  className="inline-flex items-center justify-center h-12 px-8 border border-border rounded-lg font-semibold text-foreground hover:bg-muted transition-colors"
                >
                  View Diet Plans
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
