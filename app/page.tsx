"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TreePine, Users, Map, Shield, BarChart3, Leaf, Award, Target, Phone, Mail, MapPin } from "lucide-react"
import { useAuth } from "@/components/auth-provider"

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState("")
  const [credentials, setCredentials] = useState({ username: "", password: "" })
  const [activeSection, setActiveSection] = useState("home")
  const [registerData, setRegisterData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    name: "",
    email: "",
    role: "",
    organization: "",
    jurisdiction: "",
    employeeId: "",
  })
  const [message, setMessage] = useState({ type: "", text: "" })

  const { login, register } = useAuth()

  const handleLogin = async () => {
    if (credentials.username && credentials.password) {
      const success = await login(credentials.username, credentials.password)
      if (success) {
        window.location.href = `/dashboard`
      } else {
        setMessage({ type: "error", text: "Invalid credentials. Please try again." })
      }
    }
  }

  const handleRegister = async () => {
    const result = await register(registerData)
    setMessage({
      type: result.success ? "success" : "error",
      text: result.message,
    })

    if (result.success) {
      setRegisterData({
        username: "",
        password: "",
        confirmPassword: "",
        name: "",
        email: "",
        role: "",
        organization: "",
        jurisdiction: "",
        employeeId: "",
      })
    }
  }

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      const navbarHeight = 80 // Account for navbar height
      const elementPosition = element.offsetTop - navbarHeight
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      })
    }
  }

  const roles = [
    { value: "ministry", label: "Ministry Official", icon: Shield, color: "bg-emerald-100 text-emerald-800" },
    { value: "district", label: "District Officer", icon: Users, color: "bg-green-100 text-green-800" },
    { value: "ngo", label: "NGO / Field Officer", icon: TreePine, color: "bg-lime-100 text-lime-800" },
    { value: "admin", label: "System Administrator", icon: BarChart3, color: "bg-teal-100 text-teal-800" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "services", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen">
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/images/forest-background.jpg')`,
        }}
      />
      <div className="fixed inset-0 bg-black/40" />

      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary rounded-lg">
                <TreePine className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-white">FRA Portal</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              {[
                { id: "home", label: "Home" },
                { id: "about", label: "About" },
                { id: "services", label: "Services" },
                { id: "contact", label: "Contact" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-white hover:text-primary transition-colors ${
                    activeSection === item.id ? "text-primary font-semibold" : ""
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <Button onClick={() => scrollToSection("home")} className="bg-primary hover:bg-primary/90">
              Login
            </Button>
          </div>
        </div>
      </nav>

      <section id="home" className="min-h-screen flex items-center justify-center p-4 pt-20 relative z-10">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div className="space-y-6">
              <div className="flex items-center space-x-2 text-white/80">
                <Award className="h-5 w-5" />
                <span className="text-sm">From 2000+ successful implementations</span>
              </div>

              <h1 className="text-6xl font-bold text-white leading-tight">
                Protecting forests,
                <br />
                <span className="text-primary">empowering communities</span>
              </h1>

              <p className="text-xl text-white/90 leading-relaxed max-w-lg">
                Comprehensive digital platform for managing Forest Rights Act claims, verification processes, and
                decision support systems across India.
              </p>
            </div>

            <div className="flex items-center space-x-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Get Started
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black bg-transparent"
              >
                Learn More
              </Button>
            </div>
          </div>

          <Card className="w-full max-w-md mx-auto bg-white/90 backdrop-blur-sm border-0 shadow-2xl animate-slide-in-right">
            <CardHeader className="space-y-4">
              <div className="text-center">
                <CardTitle className="text-2xl font-bold">FRA Portal Access</CardTitle>
                <CardDescription>Sign in or create your account</CardDescription>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Login</TabsTrigger>
                  <TabsTrigger value="register">Register</TabsTrigger>
                </TabsList>

                <TabsContent value="login" className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="username">Username / Employee ID</Label>
                      <Input
                        id="username"
                        type="text"
                        placeholder="Enter your username"
                        value={credentials.username}
                        onChange={(e) => setCredentials((prev) => ({ ...prev, username: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        value={credentials.password}
                        onChange={(e) => setCredentials((prev) => ({ ...prev, password: e.target.value }))}
                      />
                    </div>
                  </div>

                  <Button
                    onClick={handleLogin}
                    className="w-full"
                    disabled={!credentials.username || !credentials.password}
                  >
                    Sign In to Portal
                  </Button>

                  <div className="text-center space-y-2">
                    <p className="text-xs text-muted-foreground">Demo Credentials:</p>
                    <div className="text-xs space-y-1">
                      <p>
                        <strong>Username:</strong> demo | <strong>Password:</strong> demo123
                      </p>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="register" className="space-y-6">
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="reg-name">Full Name</Label>
                        <Input
                          id="reg-name"
                          placeholder="Your full name"
                          value={registerData.name}
                          onChange={(e) => setRegisterData((prev) => ({ ...prev, name: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reg-username">Username</Label>
                        <Input
                          id="reg-username"
                          placeholder="Choose username"
                          value={registerData.username}
                          onChange={(e) => setRegisterData((prev) => ({ ...prev, username: e.target.value }))}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reg-email">Email</Label>
                      <Input
                        id="reg-email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={registerData.email}
                        onChange={(e) => setRegisterData((prev) => ({ ...prev, email: e.target.value }))}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="reg-role">Role</Label>
                      <Select
                        value={registerData.role}
                        onValueChange={(value) => setRegisterData((prev) => ({ ...prev, role: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent>
                          {roles.map((role) => (
                            <SelectItem key={role.value} value={role.value}>
                              <div className="flex items-center space-x-2">
                                <role.icon className="h-4 w-4" />
                                <span>{role.label}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="reg-organization">Organization</Label>
                        <Input
                          id="reg-organization"
                          placeholder="Your organization"
                          value={registerData.organization}
                          onChange={(e) => setRegisterData((prev) => ({ ...prev, organization: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reg-employee-id">Employee ID</Label>
                        <Input
                          id="reg-employee-id"
                          placeholder="Employee ID"
                          value={registerData.employeeId}
                          onChange={(e) => setRegisterData((prev) => ({ ...prev, employeeId: e.target.value }))}
                        />
                      </div>
                    </div>

                    {registerData.role === "district" && (
                      <div className="space-y-2">
                        <Label htmlFor="reg-jurisdiction">Jurisdiction</Label>
                        <Input
                          id="reg-jurisdiction"
                          placeholder="State - District"
                          value={registerData.jurisdiction}
                          onChange={(e) => setRegisterData((prev) => ({ ...prev, jurisdiction: e.target.value }))}
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="reg-password">Password</Label>
                        <Input
                          id="reg-password"
                          type="password"
                          placeholder="Create password"
                          value={registerData.password}
                          onChange={(e) => setRegisterData((prev) => ({ ...prev, password: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="reg-confirm-password">Confirm Password</Label>
                        <Input
                          id="reg-confirm-password"
                          type="password"
                          placeholder="Confirm password"
                          value={registerData.confirmPassword}
                          onChange={(e) => setRegisterData((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                        />
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={handleRegister}
                    className="w-full"
                    disabled={
                      !registerData.name ||
                      !registerData.username ||
                      !registerData.email ||
                      !registerData.role ||
                      !registerData.password ||
                      !registerData.confirmPassword
                    }
                  >
                    Create Account
                  </Button>
                </TabsContent>
              </Tabs>

              {message.text && (
                <div
                  className={`text-sm text-center p-2 rounded ${
                    message.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                  }`}
                >
                  {message.text}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="about" className="min-h-screen flex items-center justify-center p-4 relative z-10">
        <div className="w-full max-w-6xl">
          <div className="text-center mb-16 block">
            <h2 className="text-5xl font-bold text-white mb-6">About FRA Portal</h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Transforming forest governance through digital innovation and community empowerment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: TreePine,
                title: "Forest Conservation",
                description:
                  "Protecting India's forest heritage through systematic rights management and sustainable practices.",
              },
              {
                icon: Users,
                title: "Community Empowerment",
                description:
                  "Empowering forest-dwelling communities with rightful access to forest resources and livelihood opportunities.",
              },
              {
                icon: Shield,
                title: "Legal Compliance",
                description:
                  "Ensuring full compliance with Forest Rights Act 2006 and related environmental regulations.",
              },
              {
                icon: Map,
                title: "Digital Mapping",
                description: "Advanced GIS technology for accurate forest area mapping and resource management.",
              },
              {
                icon: BarChart3,
                title: "Data Analytics",
                description:
                  "Comprehensive analytics and reporting for informed decision-making and policy development.",
              },
              {
                icon: Target,
                title: "Efficient Processing",
                description: "Streamlined claim processing with AI-powered verification and automated workflows.",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="block bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all duration-300"
              >
                <CardContent className="p-6 text-center">
                  <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-white/80">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="min-h-screen flex items-center justify-center p-4 relative z-10">
        <div className="w-full max-w-6xl">
          <div className="text-center mb-16 block">
            <h2 className="text-5xl font-bold text-white mb-6">Our Services</h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Comprehensive solutions for forest rights management and community development
            </p>
          </div>

           
            <div className="space-y-8 grid lg:grid-cols-2 gap-12 items-center">
              {[
                {
                  title: "Claims Management",
                  description:
                    "End-to-end digital processing of forest rights claims with automated verification and approval workflows.",
                  features: ["Digital document upload", "AI-powered verification", "Real-time status tracking"],
                },
                {
                  title: "Interactive Atlas",
                  description: "Advanced GIS mapping system for forest area visualization and resource management.",
                  features: ["Satellite imagery integration", "Boundary demarcation", "Resource mapping"],
                },
                {
                  title: "Decision Support System",
                  description: "AI-driven analytics and recommendations for policy makers and field officers.",
                  features: ["Predictive analytics", "Policy recommendations", "Impact assessment"],
                },
              ].map((service, index) => (
                <Card key={index} className=" block bg-white/10 backdrop-blur-sm border-white/20 text-white">
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-semibold mb-3 text-primary">{service.title}</h3>
                    <p className="text-white/90 mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center space-x-2">
                          <Leaf className="h-4 w-4 text-primary" />
                          <span className="text-sm text-white/80">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader>
                <CardTitle className="text-2xl text-center">Contact Our Experts</CardTitle>
                <CardDescription className="text-white/80 text-center">
                  Get personalized assistance for your FRA implementation needs
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    placeholder="First Name"
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                  />
                  <Input
                    placeholder="Last Name"
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                  />
                </div>
                <Input
                  placeholder="Email Address"
                  type="email"
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                />
                <Input
                  placeholder="Organization"
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                />
                <Select>
                  <SelectTrigger className="bg-white/20 border-white/30 text-white">
                    <SelectValue placeholder="Inquiry Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="technical">Technical Support</SelectItem>
                    <SelectItem value="training">Training Request</SelectItem>
                    <SelectItem value="general">General Inquiry</SelectItem>
                    <SelectItem value="partnership">Partnership</SelectItem>
                  </SelectContent>
                </Select>
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full p-3 bg-white/20 border border-white/30 rounded-md text-white placeholder:text-white/60 resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button className="w-full bg-primary hover:bg-primary/90">Send Message</Button>
              </CardContent>
            </Card> */}
          </div>
         
      </section>

      <section id="contact" className="min-h-screen flex items-center justify-center p-4 relative z-10">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-16 block">
            <h2 className="text-5xl font-bold text-white mb-6">Contact Us</h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Get in touch with our team for support, training, or technical assistance
            </p>
          </div>

          <div className="grid lg:grid-cols-1 gap-12">
            <Card className="block bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader>
                <CardTitle className="text-2xl">Send us a Message</CardTitle>
                <CardDescription className="text-white/80">
                  Fill out the form and we'll get back to you within 24 hours
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  <Input
                    placeholder="First Name"
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                  />
                  <Input
                    placeholder="Last Name"
                    className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                  />
                </div>
                <Input
                  placeholder="Email Address"
                  type="email"
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                />
                <Input
                  placeholder="Organization"
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
                />
                <Select>
                  <SelectTrigger className="bg-white/20 border-white/30 text-white">
                    <SelectValue placeholder="Inquiry Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="technical">Technical Support</SelectItem>
                    <SelectItem value="training">Training Request</SelectItem>
                    <SelectItem value="general">General Inquiry</SelectItem>
                    <SelectItem value="partnership">Partnership</SelectItem>
                  </SelectContent>
                </Select>
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full p-3 bg-white/20 border border-white/30 rounded-md text-white placeholder:text-white/60 resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button className="w-full bg-primary hover:bg-primary/90">Send Message</Button>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <Card className="block bg-white/10 backdrop-blur-sm border-white/20 text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">Phone</p>
                        <p className="text-white/80">+91 11 2436 0000</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-white/80">support@fraportal.gov.in</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">Address</p>
                        <p className="text-white/80">
                          Ministry of Tribal Affairs
                          <br />
                          Shastri Bhawan, New Delhi - 110001
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="block bg-white/10 backdrop-blur-sm border-white/20 text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Office Hours</h3>
                  <div className="space-y-2 text-white/80">
                    <p>
                      <strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM
                    </p>
                    <p>
                      <strong>Saturday:</strong> 10:00 AM - 2:00 PM
                    </p>
                    <p>
                      <strong>Sunday:</strong> Closed
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="block bg-white/10 backdrop-blur-sm border-white/20 text-white">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Emergency Support</h3>
                  <p className="text-white/80 mb-3">For urgent technical issues or system outages:</p>
                  <p className="font-medium text-primary">24/7 Helpline: +91 11 2436 1111</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
