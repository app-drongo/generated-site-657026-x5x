// Enhanced by AI on 2025-08-07T21:19:51.075Z
// Section: contact
// Category: contact

"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  BarChart, 
  PieChart, 
  TrendingUp, 
  DollarSign,
  LineChart,
  Calculator,
  Briefcase,
  Shield
} from "lucide-react"

export default function Services() {
  const [selectedService, setSelectedService] = useState<string | null>(null)

  const handleServiceClick = (serviceId: string) => {
    setSelectedService(serviceId)
  }

  const services = [
    {
      id: "financial-analysis",
      icon: BarChart,
      title: "Financial Analysis",
      description: "Comprehensive analysis of your financial statements to identify strengths, weaknesses, and opportunities for growth.",
      details: "Get expert insights into your balance sheet, income statement, and cash flow to make informed business decisions."
    },
    {
      id: "investment-planning",
      icon: TrendingUp,
      title: "Investment Planning",
      description: "Strategic investment planning tailored to your risk tolerance and financial goals.",
      details: "Develop a personalized investment strategy to maximize returns while managing risk appropriately."
    },
    {
      id: "tax-optimization",
      icon: Calculator,
      title: "Tax Optimization",
      description: "Minimize your tax burden through legal strategies and careful financial planning.",
      details: "Stay compliant while taking advantage of all available deductions and credits to reduce your tax liability."
    }
  ]

  const specializations = [
    {
      icon: Briefcase,
      title: "Small Business Advisory",
      description: "Specialized financial guidance for startups and small businesses to establish strong financial foundations.",
    },
    {
      icon: DollarSign,
      title: "Wealth Management",
      description: "Comprehensive wealth management services to preserve and grow your assets over time.",
    },
    {
      icon: Shield,
      title: "Risk Assessment",
      description: "Thorough evaluation of financial risks and implementation of mitigation strategies.",
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Services
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Expert Financial
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Consulting Services
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Personalized financial solutions to help you achieve your goals, maximize profits, and secure your financial future.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Core Services */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <LineChart className="size-6 text-primary" />
                Core Services
              </CardTitle>
              <CardDescription>
                Comprehensive financial consulting services tailored to your specific needs.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {services.map((service) => (
                  <div 
                    key={service.id}
                    onClick={() => handleServiceClick(service.id)}
                    className={`p-6 border rounded-lg cursor-pointer transition-all ${
                      selectedService === service.id 
                        ? "border-primary bg-primary/5" 
                        : "border-border/50 hover:border-primary/20"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        {React.createElement(service.icon, { className: "size-6 text-primary" })}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg mb-2">{service.title}</h4>
                        <p className="text-muted-foreground mb-3">{service.description}</p>
                        {selectedService === service.id && (
                          <p className="text-sm bg-background p-3 rounded-md border border-border/50">
                            {service.details}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                <Button className="w-full text-base py-6 group">
                  Schedule a Consultation
                  <TrendingUp className="ml-2 size-4 transition-transform group-hover:translate-y-[-2px]" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Specializations */}
          <div className="space-y-8">
            {/* Areas of Expertise */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <PieChart className="size-5 text-primary" />
                Areas of Expertise
              </h3>
              <div className="grid gap-4">
                {specializations.map((specialization, index) => {
                  const Icon = specialization.icon
                  return (
                    <Card key={index} className="border-border/50 hover:border-primary/20 transition-colors cursor-pointer group">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <Icon className="size-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">{specialization.title}</h4>
                            <p className="text-sm text-muted-foreground">{specialization.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>

            {/* Client Testimonial */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Briefcase className="size-5 text-primary" />
                  Client Success
                </h3>
                <blockquote className="italic text-muted-foreground mb-4">
                  "The financial consulting services provided were instrumental in helping my business increase profitability by 32% in just six months. The strategic guidance and personalized approach made all the difference."
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="font-semibold text-primary">JD</span>
                  </div>
                  <div>
                    <p className="font-medium">James Donovan</p>
                    <p className="text-sm text-muted-foreground">CEO, Innovate Tech</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Why Choose Me */}
            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                  <Shield className="size-5 text-primary" />
                  Why Choose My Services
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                      <span className="text-xs text-primary font-bold">✓</span>
                    </div>
                    <span>15+ years of financial industry experience</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                      <span className="text-xs text-primary font-bold">✓</span>
                    </div>
                    <span>Certified Financial Planner (CFP) and CFA charterholder</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                      <span className="text-xs text-primary font-bold">✓</span>
                    </div>
                    <span>Personalized approach tailored to your unique situation</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                      <span className="text-xs text-primary font-bold">✓</span>
                    </div>
                    <span>Proven track record of client success</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}