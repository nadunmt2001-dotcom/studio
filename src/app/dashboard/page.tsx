"use client"

import React from 'react';
import { useRole } from '@/components/providers/RoleProvider';
import { StatCard } from '@/components/dashboard/StatCard';
import { 
  Wrench, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  DollarSign, 
  TrendingUp,
  FileSearch
} from 'lucide-react';
import { mockCalls } from '@/app/lib/mock-data';
import { RecentCallsTable } from '@/components/dashboard/RecentCallsTable';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent, 
  ChartConfig 
} from "@/components/ui/chart";
import { 
  Bar, 
  BarChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  CartesianGrid 
} from "recharts";

const chartData = [
  { month: "Jan", calls: 120, revenue: 15000 },
  { month: "Feb", calls: 150, revenue: 18000 },
  { month: "Mar", calls: 180, revenue: 22000 },
  { month: "Apr", calls: 140, revenue: 17500 },
  { month: "May", calls: 210, revenue: 26000 },
  { month: "Jun", calls: 190, revenue: 24500 },
];

const chartConfig = {
  calls: {
    label: "Total Calls",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export default function DashboardPage() {
  const { role } = useRole();

  const isAdminOrManager = role === 'Admin' || role === 'Manager';
  const isTechnician = role === 'Technician';

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-headline font-bold tracking-tight text-foreground">
          {role} Dashboard
        </h1>
        <p className="text-muted-foreground">Welcome back. Here's what's happening today.</p>
      </div>

      {/* Primary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {isAdminOrManager ? (
          <>
            <StatCard title="Total Calls" value="482" icon={Wrench} trend="+12%" trendDirection="up" description="Current Month" />
            <StatCard title="Open Calls" value="38" icon={Clock} trend="-4%" trendDirection="down" />
            <StatCard title="Revenue" value="$42,500" icon={DollarSign} trend="+18%" trendDirection="up" />
            <StatCard title="Completion Rate" value="94.2%" icon={CheckCircle2} description="SLA Target 95%" />
          </>
        ) : isTechnician ? (
          <>
            <StatCard title="Assigned Jobs" value="5" icon={Wrench} description="Next: Technical Site visit" />
            <StatCard title="Today's Jobs" value="3" icon={Clock} />
            <StatCard title="Completed" value="142" icon={CheckCircle2} trend="+12" trendDirection="up" description="This Month" />
            <StatCard title="Pending Quotes" value="2" icon={AlertCircle} trendDirection="down" />
          </>
        ) : (
          <>
            <StatCard title="Calls for Dispatch" value="12" icon={AlertCircle} />
            <StatCard title="Technicians Active" value="8/10" icon={Users} />
            <StatCard title="Pending Quotes" value="5" icon={FileSearch} />
            <StatCard title="Avg Response" value="45m" icon={Clock} trend="-2m" trendDirection="down" />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Column */}
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-headline font-bold">Service Statistics</CardTitle>
            <CardDescription>Service calls performance over the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart data={chartData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.3} />
                <XAxis 
                  dataKey="month" 
                  stroke="#888888" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#888888" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `${value}`}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar 
                  dataKey="calls" 
                  fill="var(--color-calls)" 
                  radius={[4, 4, 0, 0]} 
                  barSize={32}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Action/Detail Column */}
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-headline font-bold">Recent Activity</CardTitle>
            <CardDescription>Live updates from the field</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { text: "Bob Johnson completed CALL-2024-002", time: "5m ago", type: "success" },
              { text: "New service call received from TechCorp", time: "12m ago", type: "info" },
              { text: "Quotation pending for Machine #8821", time: "45m ago", type: "warning" },
              { text: "Technician Alice is travelling to Site A", time: "1h ago", type: "info" },
            ].map((activity, i) => (
              <div key={i} className="flex gap-4 items-start pb-4 border-b last:border-0">
                <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
                  activity.type === 'success' ? 'bg-green-500' : 
                  activity.type === 'warning' ? 'bg-amber-500' : 'bg-primary'
                }`} />
                <div className="space-y-1">
                  <p className="text-sm leading-tight">{activity.text}</p>
                  <p className="text-[10px] text-muted-foreground uppercase font-semibold">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Full Width Recent Calls */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-headline font-bold">Recent Service Calls</h2>
          <p className="text-sm text-primary font-medium cursor-pointer hover:underline">View All</p>
        </div>
        <RecentCallsTable calls={mockCalls} />
      </div>
    </div>
  );
}