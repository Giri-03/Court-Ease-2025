import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Calendar, Folder, Gavel } from "lucide-react";

export default function OfficialPage() {
  return (
    <div className="min-h-screen bg-muted/40">
       <header className="bg-background border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold text-primary">Official Dashboard</h1>
          <Button variant="outline">Logout</Button>
        </div>
      </header>
       <main className="container mx-auto p-4 md:p-8">
        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Welcome, Judge!</CardTitle>
              <CardDescription>Overview of your workload and upcoming schedule.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
               <Card className="flex flex-col items-center justify-center p-6 hover:bg-accent cursor-pointer">
                <Gavel className="h-10 w-10 text-secondary mb-2" />
                <p className="font-semibold text-center">Active Cases (5)</p>
              </Card>
               <Card className="flex flex-col items-center justify-center p-6 hover:bg-accent cursor-pointer">
                <Calendar className="h-10 w-10 text-secondary mb-2" />
                <p className="font-semibold text-center">Today's Hearings (2)</p>
              </Card>
               <Card className="flex flex-col items-center justify-center p-6 hover:bg-accent cursor-pointer">
                <Folder className="h-10 w-10 text-secondary mb-2" />
                <p className="font-semibold text-center">Case Backlog (18)</p>
              </Card>
               <Card className="flex flex-col items-center justify-center p-6 hover:bg-accent cursor-pointer">
                <BarChart3 className="h-10 w-10 text-secondary mb-2" />
                <p className="font-semibold text-center">Analytics</p>
              </Card>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Hearings</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                <li className="flex justify-between items-center p-3 rounded-lg border">
                  <div>
                    <p className="font-semibold">Case #12345: Civil Dispute</p>
                    <p className="text-sm text-muted-foreground">Time: 10:00 AM</p>
                  </div>
                  <Button variant="secondary" size="sm">Join Hearing</Button>
                </li>
                <li className="flex justify-between items-center p-3 rounded-lg border">
                  <div>
                    <p className="font-semibold">Case #98765: Criminal Appeal</p>
                    <p className="text-sm text-muted-foreground">Time: 02:30 PM</p>
                  </div>
                  <Button variant="secondary" size="sm">Join Hearing</Button>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
