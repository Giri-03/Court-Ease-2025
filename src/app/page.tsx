import LandingHeader from "@/components/landing-header";
import LandingFooter from "@/components/landing-footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { 
  LayoutDashboard, 
  FileLock, 
  CalendarDays, 
  MessageSquare, 
  BarChart2, 
  FileText, 
  Clock, 
  UploadCloud, 
  BookOpen,
  ShieldCheck,
  Globe
} from "lucide-react";
import { Logo } from "@/components/logo";

const officialsFeatures = [
  { icon: <LayoutDashboard className="h-8 w-8 text-secondary" />, text: "Dashboard for managing cases efficiently" },
  { icon: <FileLock className="h-8 w-8 text-secondary" />, text: "Secure access to digital case files & evidence" },
  { icon: <CalendarDays className="h-8 w-8 text-secondary" />, text: "Court scheduling & calendar integration" },
  { icon: <MessageSquare className="h-8 w-8 text-secondary" />, text: "Direct communication with citizens through platform" },
  { icon: <BarChart2 className="h-8 w-8 text-secondary" />, text: "Analytics & reporting tools" },
];

const citizensFeatures = [
  { icon: <FileText className="h-8 w-8 text-secondary" />, text: "Easy online case filing & tracking" },
  { icon: <Clock className="h-8 w-8 text-secondary" />, text: "Real-time updates on court proceedings" },
  { icon: <UploadCloud className="h-8 w-8 text-secondary" />, text: "Document uploads & secure storage" },
  { icon: <MessageSquare className="h-8 w-8 text-secondary" />, text: "Direct communication with legal officials" },
  { icon: <BookOpen className="h-8 w-8 text-secondary" />, text: "Legal resources & guidance section" },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <LandingHeader />
      <main className="flex-grow">
        <section className="text-center py-20 px-4">
          <h1 className="text-5xl font-bold font-headline tracking-tight text-primary">Justice Made Accessible with CourtConnect</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            A modern platform connecting citizens and officials for transparent, fast, and fair justice.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link href="/login?role=citizen" passHref>
              <Button size="lg" className="w-full sm:w-auto border-2 border-transparent hover:border-secondary">Login as Citizen</Button>
            </Link>
            <Link href="/login?role=official" passHref>
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">Login as Official</Button>
            </Link>
          </div>
          <p className="mt-6">
            <Link href="/login" className="text-primary hover:text-secondary hover:underline">
              Not registered? Please Register.
            </Link>
          </p>
        </section>

        <section className="py-20 px-4 bg-muted/40">
          <div className="container mx-auto grid md:grid-cols-2 gap-8">
            <Card className="bg-primary text-primary-foreground shadow-xl">
              <CardHeader>
                <CardTitle className="text-3xl font-headline text-center">For Officials</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {officialsFeatures.map((feature, index) => (
                    <li key={index} className="flex items-center gap-4">
                      {feature.icon}
                      <span className="text-base">{feature.text}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-3xl font-headline text-center">For Citizens</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {citizensFeatures.map((feature, index) => (
                    <li key={index} className="flex items-center gap-4">
                      {feature.icon}
                      <span className="text-base text-primary">{feature.text}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="py-20 px-4">
          <div className="container mx-auto flex justify-center items-center gap-8 sm:gap-16 text-center flex-wrap">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 text-secondary" />
              <span className="font-semibold text-lg">Secure & Encrypted</span>
            </div>
            <div className="flex items-center gap-3">
              <Logo />
              <span className="font-semibold text-lg">Trusted by Courts & Lawyers</span>
            </div>
            <div className="flex items-center gap-3">
              <Globe className="h-8 w-8 text-secondary" />
              <span className="font-semibold text-lg">24/7 Access Anywhere</span>
            </div>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
