'use client';
import { Suspense } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LoginForm } from "@/components/login-form";
import { RegisterForm } from "@/components/register-form";
import { Logo } from "@/components/logo";
import { useSearchParams } from 'next/navigation';

function AuthPageContent() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'citizen';
  const tab = searchParams.get('tab') || 'login';

  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/40 p-4">
      <Tabs defaultValue={tab} className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <Logo />
        </div>
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-headline">Welcome to CourtConnect</CardTitle>
            <CardDescription>
              {tab === 'login' ? 'Sign in to access your dashboard.' : 'Create an account to get started.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Register</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
              <LoginForm role={role as 'citizen' | 'official'} />
            </TabsContent>
            <TabsContent value="register">
              <RegisterForm role={role as 'citizen' | 'official'} />
            </TabsContent>
          </CardContent>
        </Card>
      </Tabs>
    </div>
  );
}


export default function AuthPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AuthPageContent />
    </Suspense>
  )
}
