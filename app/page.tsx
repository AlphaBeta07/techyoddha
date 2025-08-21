"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, Trophy, Zap, Eye, Code, Sparkles, Sword, Shield } from "lucide-react"

export default function TechYoddhaPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/60 via-blue-900/40 to-indigo-900/60 animate-gradient-shift"></div>

          {/* Floating geometric shapes */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-xl animate-float-slow"></div>
            <div className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-br from-accent/30 to-primary/30 rounded-full blur-lg animate-float-medium"></div>
            <div className="absolute bottom-32 left-40 w-40 h-40 bg-gradient-to-br from-primary/15 to-accent/15 rounded-full blur-2xl animate-float-fast"></div>
            <div className="absolute bottom-20 right-20 w-28 h-28 bg-gradient-to-br from-accent/25 to-primary/25 rounded-full blur-xl animate-float-slow"></div>
          </div>

          {/* Animated grid pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-grid-pattern animate-grid-move"></div>
          </div>

          {/* Flowing particles */}
          <div className="absolute inset-0 opacity-40">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-particle-1"></div>
            <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-accent rounded-full animate-particle-2"></div>
            <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-primary/70 rounded-full animate-particle-3"></div>
            <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-accent rounded-full animate-particle-4"></div>
            <div className="absolute top-1/2 left-1/6 w-2 h-2 bg-primary/50 rounded-full animate-particle-5"></div>
            <div className="absolute bottom-1/3 right-1/6 w-1 h-1 bg-accent/70 rounded-full animate-particle-6"></div>
          </div>

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <div className="mb-8">
            <Badge
              variant="secondary"
              className="mb-6 text-sm font-medium glass-card px-6 py-2 border border-primary/30"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Department of Computer Science & Engineering (AI & ML)
            </Badge>

            <h1 className="font-serif font-black text-6xl md:text-8xl lg:text-9xl mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent shimmer-text glow-effect">
              TECH YODDHA
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Join the ultimate tech battle! Three rounds of mind-bending challenges await the bravest warriors.
              <span className="block mt-2 text-accent font-semibold">Are you ready to claim your destiny?</span>
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12 text-sm md:text-base">
            <div className="flex items-center gap-3 glass-card px-6 py-3 rounded-xl neon-border">
              <Calendar className="w-5 h-5 text-primary" />
              <span className="font-semibold">25 August</span>
            </div>
            <div className="flex items-center gap-3 glass-card px-6 py-3 rounded-xl neon-border">
              <Clock className="w-5 h-5 text-primary" />
              <span className="font-semibold">10:00 AM</span>
            </div>
            <div className="flex items-center gap-3 glass-card px-6 py-3 rounded-xl neon-border">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="font-semibold">Auditorium Hall</span>
            </div>
            <div className="flex items-center gap-3 glass-card px-6 py-3 rounded-xl neon-border">
              <Trophy className="w-5 h-5 text-accent" />
              <span className="font-semibold">₹50 Entry Fee</span>
            </div>
          </div>

          <div className="space-y-4">
            <Button
              size="lg"
              className="premium-button text-xl px-12 py-8 font-bold rounded-2xl transform hover:scale-105 transition-all duration-300"
              onClick={() => window.open("https://forms.gle/hLYWrY3gWcX685Sx9", "_blank")}
            >
              <Sword className="w-6 h-6 mr-3" />
              REGISTER NOW!
            </Button>
            <p className="text-sm text-muted-foreground animate-pulse">
              ⚡ Limited seats • First come, first served ⚡
            </p>
          </div>
        </div>
      </section>

      {/* Competition Rounds */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-serif font-black text-5xl md:text-6xl mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Three Rounds of Glory
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Each round tests different aspects of your technical prowess. Are you ready for the challenge?
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="relative overflow-hidden group glass-card neon-border hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardHeader className="relative z-10 pb-4">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl float-effect">
                    <Zap className="w-8 h-8 text-primary" />
                  </div>
                  <Badge variant="outline" className="text-xs font-bold px-3 py-1 border-primary/50">
                    ROUND 1
                  </Badge>
                </div>
                <CardTitle className="font-serif font-black text-3xl mb-3 text-primary">MIND SPARK</CardTitle>
                <CardDescription className="text-base text-muted-foreground">
                  Mastering aptitude is your key to advancing in the competition.
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-muted-foreground leading-relaxed">
                  Test your logical reasoning, mathematical skills, and problem-solving abilities in this intense
                  aptitude round that separates the warriors from the wannabes.
                </p>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden group glass-card neon-border hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardHeader className="relative z-10 pb-4">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="p-4 bg-gradient-to-br from-accent/20 to-primary/20 rounded-xl float-effect"
                    style={{ animationDelay: "2s" }}
                  >
                    <Eye className="w-8 h-8 text-accent" />
                  </div>
                  <Badge variant="outline" className="text-xs font-bold px-3 py-1 border-accent/50">
                    ROUND 2
                  </Badge>
                </div>
                <CardTitle className="font-serif font-black text-3xl mb-3 text-accent">SHADOWS & SECRETS</CardTitle>
                <CardDescription className="text-base text-muted-foreground">
                  Dive into a world of fun, games, and unexpected challenges.
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-muted-foreground leading-relaxed">
                  Navigate through mysterious puzzles and hidden challenges that will test your creativity,
                  adaptability, and ability to think outside the box.
                </p>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden group glass-card neon-border hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardHeader className="relative z-10 pb-4">
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="p-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl float-effect"
                    style={{ animationDelay: "4s" }}
                  >
                    <Code className="w-8 h-8 text-primary" />
                  </div>
                  <Badge variant="outline" className="text-xs font-bold px-3 py-1 border-primary/50">
                    ROUND 3
                  </Badge>
                </div>
                <CardTitle className="font-serif font-black text-3xl mb-3 text-primary">CODEXCELERATE</CardTitle>
                <CardDescription className="text-base text-muted-foreground">
                  A blind coding round where the only thing that matters is your code.
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-muted-foreground leading-relaxed">
                  Pure coding skills under pressure. No IDE assistance, just you, your programming prowess, and the will
                  to emerge victorious.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-16">
            <div className="inline-block p-6 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full mb-8 float-effect">
              <Trophy className="w-20 h-20 text-primary" />
            </div>
            <h2 className="font-serif font-black text-5xl md:text-6xl mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Exciting Cash Prizes
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Compete for glory and substantial rewards that recognize your technical excellence and warrior spirit.
            </p>
          </div>

          <div className="glass-card neon-border rounded-3xl p-12 transform hover:scale-105 transition-all duration-300">
            <div className="text-8xl mb-6">🏆</div>
            <h3 className="font-serif font-black text-3xl mb-4 text-primary">Cash Prizes Await!</h3>
            <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
              Winners will receive substantial cash rewards for their outstanding performance across all three rounds.
              The ultimate Tech Yoddha will claim the throne!
            </p>
            <Button
              variant="outline"
              size="lg"
              className="premium-button border-2 border-primary text-primary hover:text-primary-foreground px-8 py-4 text-lg font-bold rounded-xl bg-transparent"
              onClick={() => window.open("https://forms.gle/hLYWrY3gWcX685Sx9", "_blank")}
            >
              <Shield className="w-5 h-5 mr-2" />
              Claim Your Victory
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif font-black text-5xl md:text-6xl mb-8 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Ready to Join the Battle?
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Don't miss your chance to prove your technical prowess. Register now and become the ultimate Tech Yoddha!
            <span className="block mt-3 text-accent font-semibold">The battlefield awaits your arrival.</span>
          </p>

          <div className="space-y-6">
            <Button
              size="lg"
              className="premium-button text-2xl px-16 py-10 font-black rounded-2xl transform hover:scale-105 transition-all duration-300"
              onClick={() => window.open("https://forms.gle/hLYWrY3gWcX685Sx9", "_blank")}
            >
              <Trophy className="w-8 h-8 mr-4" />
              REGISTER NOW - ₹50 ONLY
            </Button>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                variant="outline"
                size="lg"
                className="premium-button text-2xl px-16 py-10 font-black rounded-2xl transform hover:scale-105 "
                onClick={() => window.open("https://aisaclub.netlify.app", "_blank")}
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Know More About AISA
              </Button>
            </div>
            <p className="text-sm text-muted-foreground animate-pulse">
              ⚡ Limited seats available • First come, first served • Battle starts soon! ⚡
            </p>
          </div>
        </div>
      </section>

      <footer className="glass-card py-16 px-4 border-t border-primary/20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h3 className="font-serif font-black text-2xl mb-3 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Tech Yoddha 2025
            </h3>
            <p className="text-muted-foreground">Organized by Department of Computer Science & Engineering (AI & ML)</p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm mb-8">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              <span>August 25, 2024</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>10:00 AM</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Auditorium Hall</span>
            </div>
          </div>

          <div className="pt-8 border-t border-primary/20">
            <p className="text-xs text-muted-foreground">© 2025 AISA. All rights reserved. | Powered by AISA</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
