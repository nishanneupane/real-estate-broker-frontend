"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LoginForm } from "@/components/auth/login-form";
import { RegisterForm } from "@/components/auth/register-form";
import { useSearchParams } from "next/navigation";

export default function LoginPage() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/dashboard";
  const initialTab = useMemo(() => {
    const tab = searchParams.get("tab");
    return tab === "register" ? "register" : "login";
  }, [searchParams]);
  const [tab, setTab] = useState(initialTab);

  return (
    <Card className="w-full max-w-md border-zinc-200/70 bg-white/80 shadow-[0_30px_90px_-50px_rgba(0,0,0,0.35)] backdrop-blur">
      <CardHeader className="space-y-2">
        <CardTitle className="text-xl">Welcome</CardTitle>
        <p className="text-sm text-zinc-600">
          Sign in to manage your favourites, or create a new account.
        </p>
      </CardHeader>
      <CardContent>
        <Tabs value={tab} onValueChange={setTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="register">Register</TabsTrigger>
          </TabsList>
          <TabsContent value="login" className="mt-6">
            <LoginForm nextPath={next} onSwitch={() => setTab("register")} />
          </TabsContent>
          <TabsContent value="register" className="mt-6">
            <RegisterForm nextPath={next} onSwitch={() => setTab("login")} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
