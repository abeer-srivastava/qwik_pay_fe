"use client";

import Headings from "./Heading";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState } from "react";

function Appbar() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b bg-white shadow-sm">
      {/* Logo / App Name */}
      <div className="text-2xl font-bold">
        <Headings>QwikPay</Headings>
      </div>

      {/* Navigation / Actions */}
      <nav className="flex items-center gap-4">
        {/* Show login button if not logged in */}
        {!user ? (
          <Button variant="outline" onClick={() => setUser({ name: "Abeer", email: "abeer@example.com" })}>
            Login
          </Button>
        ) : (
          <div className="flex items-center gap-2">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="hidden sm:inline text-sm text-gray-700">{user.name}</span>
            <Button variant="ghost" size="sm" onClick={() => setUser(null)}>
              Logout
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Appbar;
