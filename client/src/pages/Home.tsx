import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, Download, FlaskConical, Heart, Map, Play, Sparkles, Star, Users } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { validateAccessCode } from "@/lib/codeGenerator";
import Layout from "@/components/Layout";

export default function Home() {
  
  // Função para logar o visitante
  const logVisitor = async (visitorEmail = "") => {
    // 1. Verificação client-side para evitar logs em cada refresh
    if (localStorage.getItem("visitorLogged")) {
      return;
    }

    try {
      const response = await fetch("/.netlify/functions/log-visitor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: visitorEmail }),
      });

      if (response.ok) {
        // 2. Define a flag no localStorage se o backend aceitar (ou ignorar um IP duplicado)
        localStorage.setItem("visitorLogged", "true");
        console.log("Visitante logado com sucesso ou já existente.");
      }
    } catch (error) {
      console.error("Erro ao logar visitante:", error);
    }
  };

  // Efeito para logar o visitante no carregamento da página
  useEffect(() => {
    logVisitor();
  }, []);

  // Efeito para logar o visitante ao rolar a página (para atender ao pedido "quando abaixar aparecer")
  useEffect(() => {
    const handleScroll = () => {
      // Verifica se já foi logado e se o usuário rolou pelo menos 100px
      if (!localStorage.getItem("visitorLogged") && window.scrollY > 100) {
        logVisitor();
        window.removeEventListener("scroll", handleScroll); // Remove o listener após o log
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const [email, setEmail] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      if (email && accessCode) {
        if (validateAccessCode(accessCode)) {
          setIsLoggedIn(true);
          // Loga o visitante novamente com o e-mail, caso não tenha sido logado antes ou para atualizar o log
          logVisitor(email);
          toast.success("Access Granted!", {
            description: "Your download is ready."
          });
        } else {
          toast.error("Invalid Access Code", {
            description: "The code you entered is incorrect."
          });
        }
      } else {
        toast.error("Authentication Failed", {
          description: "Please fill in all fields."
        });
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleDownload = () => {
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = "https://www.dropbox.com/scl/fi/nqxqlm3fshv1w6qmg0fnc/Potion-Permit.rar?rlkey=bqudocs5x3gb9t00b65fignx6&st=72t3pp0o&dl=1";
    document.body.appendChild(iframe);
    
    toast.success("Download Started!", {
      description: "Potion-Permit.rar is being downloaded."
    });
    
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 60000);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section id="overview" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-primary/5 to-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero_bg.png" 
            alt="Alchemist Workshop" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
        </div>

        <div className="container relative z-10 px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in fade-in slide-in-from-left-10 duration-1000">
              <div className="inline-block">
                <span className="bg-primary/10 text-primary border border-primary/30 px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wider">
                  ✨ Open-Ended Alchemy RPG
                </span>
              </div>
              
              <h1 className="text-6xl lg:text-7xl font-display font-bold text-foreground leading-tight">
                Potion<br />
                <span className="text-primary">Permit</span>
              </h1>
              
              <p className="text-xl text-foreground/70 leading-relaxed max-w-xl">
                Moonbury's residents need healing, and you're the best chemist around. Diagnose symptoms, gather ingredients, brew potions, and cure ailments in this charming simulation RPG.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      size="lg" 
                      className="text-lg px-10 py-7 bg-primary hover:bg-primary/90 shadow-xl hover:shadow-2xl rounded-xl font-semibold gap-2"
                    >
                      <Download className="h-6 w-6" />
                      Download Now
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md bg-white">
                    <DialogHeader>
                      <DialogTitle className="text-2xl text-center">Access Code</DialogTitle>
                      <DialogDescription className="text-center">
                        Enter your credentials to unlock the download.
                      </DialogDescription>
                    </DialogHeader>
                    
                    {!isLoggedIn ? (
                      <form onSubmit={handleLogin} className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="email" className="font-semibold">Email</Label>
                          <Input 
                            id="email" 
                            type="email" 
                            placeholder="your@email.com" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="rounded-lg"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="code" className="font-semibold">Access Code</Label>
                          <Input 
                            id="code" 
                            type="text" 
                            placeholder="Enter your code" 
                            value={accessCode}
                            onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                            className="rounded-lg font-mono"
                            required
                          />
                        </div>
                        <Button type="submit" className="w-full modern-btn" disabled={isLoading}>
                          {isLoading ? <Sparkles className="mr-2 h-4 w-4 animate-spin" /> : <Check className="mr-2 h-4 w-4" />}
                          {isLoading ? "Verifying..." : "Verify"}
                        </Button>
                      </form>
                    ) : (
                      <div className="py-6 text-center space-y-6">
                        <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto border-2 border-green-500">
                          <Check className="h-8 w-8 text-green-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-green-700">Authorized!</h3>
                          <p className="text-foreground/60 mt-2">
                            Click below to start your download.
                          </p>
                        </div>
                        <Button onClick={handleDownload} className="w-full modern-btn bg-green-600 hover:bg-green-700">
                          <Download className="mr-2 h-5 w-5" />
                          Start Download
                        </Button>
                      </div>
                    )}
                  </DialogContent>
                </Dialog>
                
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg border-2 border-primary/30 hover:border-primary rounded-xl"
                  onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <Play className="h-5 w-5 mr-2" />
                  Learn More
                </Button>
              </div>

              <div className="flex gap-8 pt-8 text-sm">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-accent fill-accent" />
                  <span className="font-semibold">Highly Positive</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="font-semibold">500K+ Players</span>
                </div>
              </div>
            </div>

            <div className="hidden lg:block relative animate-in fade-in slide-in-from-right-10 duration-1000 delay-300">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl" />
              <img 
                src="/images/gameplay/screenshot4.jpg" 
                alt="Gameplay" 
                className="relative rounded-3xl shadow-2xl border border-white/50 w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold uppercase tracking-wider text-sm">Features</span>
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-foreground mt-2">
              What Makes It Special
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Diagnose & Cure",
                desc: "Listen to your patients' symptoms and figure out what ails them.",
                icon: "🩺"
              },
              {
                title: "Gather Ingredients",
                desc: "Explore the world to find plants, minerals, and other materials.",
                icon: "🌿"
              },
              {
                title: "Brew Potions",
                desc: "Mix ingredients in your cauldron to prepare medicine, vitamins, and more.",
                icon: "🧪"
              },
              {
                title: "Build Relationships",
                desc: "Your patients' health improves and they open up to you. You may even find love.",
                icon: "💕"
              },
              {
                title: "Upgrade Tools",
                desc: "Enhance your cauldron and equipment to concoct more advanced remedies.",
                icon: "⚙️"
              },
              {
                title: "Expand Town",
                desc: "Improve public buildings and expand explorable areas around Moonbury.",
                icon: "🏘️"
              }
            ].map((feature, idx) => (
              <div key={idx} className="modern-card group">
                <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-foreground/60 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Section */}
      <section id="media" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold uppercase tracking-wider text-sm">Media</span>
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-foreground mt-2">
              Gallery & Trailer
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-border/20">
                <iframe 
                  width="100%" 
                  height="100%" 
                  src="https://www.youtube.com/embed/2xh4mT1XACo" 
                  title="Potion Permit Gameplay" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                  className="rounded-3xl"
                />
              </div>
            </div>

            <div className="space-y-4">
              <img src="/images/gameplay/screenshot1.jpg" alt="Screenshot 1" className="w-full rounded-2xl shadow-lg border border-border/20" />
              <img src="/images/gameplay/screenshot2.jpg" alt="Screenshot 2" className="w-full rounded-2xl shadow-lg border border-border/20" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            Ready to become Moonbury's best alchemist?
          </h2>
          <p className="text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
            Get your early access code and start your journey today.
          </p>
          <Dialog>
            <DialogTrigger asChild>
              <Button 
                size="lg" 
                className="text-lg px-10 py-7 bg-white text-primary hover:bg-white/90 shadow-xl hover:shadow-2xl rounded-xl font-semibold gap-2"
              >
                <Download className="h-6 w-6" />
                Get Started
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-white">
              <DialogHeader>
                <DialogTitle className="text-2xl text-center">Access Code</DialogTitle>
                <DialogDescription className="text-center">
                  Enter your credentials to unlock the download.
                </DialogDescription>
              </DialogHeader>
              
              {!isLoggedIn ? (
                <form onSubmit={handleLogin} className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="email2" className="font-semibold">Email</Label>
                    <Input 
                      id="email2" 
                      type="email" 
                      placeholder="your@email.com" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="rounded-lg"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="code2" className="font-semibold">Access Code</Label>
                    <Input 
                      id="code2" 
                      type="text" 
                      placeholder="Enter your code" 
                      value={accessCode}
                      onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                      className="rounded-lg font-mono"
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full modern-btn" disabled={isLoading}>
                    {isLoading ? <Sparkles className="mr-2 h-4 w-4 animate-spin" /> : <Check className="mr-2 h-4 w-4" />}
                    {isLoading ? "Verifying..." : "Verify"}
                  </Button>
                </form>
              ) : (
                <div className="py-6 text-center space-y-6">
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto border-2 border-green-500">
                    <Check className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-green-700">Authorized!</h3>
                    <p className="text-foreground/60 mt-2">
                      Click below to start your download.
                    </p>
                  </div>
                  <Button onClick={handleDownload} className="w-full modern-btn bg-green-600 hover:bg-green-700">
                    <Download className="mr-2 h-5 w-5" />
                    Start Download
                  </Button>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </section>
    </Layout>
  );
}
