"use client";

import { useAuth } from "@/contexts/AuthContext";
import { Button } from "./ui/button";
import Link from "next/link";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function AuthButton() {
  const { user, session } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  if (session) {
    return (
      <div className="flex items-center gap-4">
        <Link href="/auth/profile">
          <Avatar className="h-8 w-8">
            <AvatarFallback>{user?.email?.[0].toUpperCase()}</AvatarFallback>
          </Avatar>
        </Link>
        <Button variant="outline" size="sm" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <Link href="/auth/login">
        <Button variant="outline" size="sm">Login</Button>
      </Link>
      <Link href="/auth/register">
        <Button size="sm">Register</Button>
      </Link>
    </div>
  );
}