"use client";

import Appbar from "@/components/Appbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDownLeft, PlusCircle } from "lucide-react";
import Link from "next/link";

function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Appbar */}
      <Appbar />

      {/* Main content */}
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Summary Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Wallet Balance</CardTitle>
            </CardHeader>
            <CardContent className="text-2xl font-bold">₹12,540.00</CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Payments Sent</CardTitle>
            </CardHeader>
            <CardContent className="text-2xl font-bold">₹8,320.00</CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Payments Received</CardTitle>
            </CardHeader>
            <CardContent className="text-2xl font-bold">₹15,470.00</CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-4">
          <Button className="flex items-center gap-2">
            <ArrowUpRight size={18} /><Link href="/send-money">Send Money</Link> 
          </Button>
          <Button variant="secondary" className="flex items-center gap-2">
            <PlusCircle size={18} /> Add Funds
          </Button>
        </div>

      </main>
    </div>
  );
}

export default Dashboard;
