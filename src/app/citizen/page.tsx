import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FilePlus2, FileText, MessageSquare, Video } from "lucide-react";

export default function CitizenPage() {
  return (
    <div className="min-h-screen bg-muted/40">
      <header className="bg-background border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold text-primary">Citizen Dashboard</h1>
          <Button variant="outline">Logout</Button>
        </div>
      </header>
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Welcome, Citizen!</CardTitle>
              <CardDescription>Here's an overview of your cases and actions you can take.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
               <Card className="flex flex-col items-center justify-center p-6 hover:bg-accent cursor-pointer">
                <FilePlus2 className="h-10 w-10 text-secondary mb-2" />
                <p className="font-semibold text-center">File a New Case</p>
              </Card>
               <Card className="flex flex-col items-center justify-center p-6 hover:bg-accent cursor-pointer">
                <FileText className="h-10 w-10 text-secondary mb-2" />
                <p className="font-semibold text-center">View My Cases</p>
              </Card>
               <Card className="flex flex-col items-center justify-center p-6 hover:bg-accent cursor-pointer">
                <MessageSquare className="h-10 w-10 text-secondary mb-2" />
                <p className="font-semibold text-center">Messages</p>
              </Card>
               <Card className="flex flex-col items-center justify-center p-6 hover:bg-accent cursor-pointer">
                <Video className="h-10 w-10 text-secondary mb-2" />
                <p className="font-semibold text-center">Virtual Hearings</p>
              </Card>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>My Active Cases</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                <li className="flex justify-between items-center p-3 rounded-lg border">
                  <div>
                    <p className="font-semibold">Case #12345: Civil Dispute</p>
                    <p className="text-sm text-muted-foreground">Status: Hearing Scheduled</p>
                  </div>
                  <Button variant="secondary" size="sm">View Details</Button>
                </li>
                <li className="flex justify-between items-center p-3 rounded-lg border">
                  <div>
                    <p className="font-semibold">Case #67890: Property Claim</p>
                    <p className="text-sm text-muted-foreground">Status: Evidence Submitted</p>
                  </div>
                  <Button variant="secondary" size="sm">View Details</Button>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
