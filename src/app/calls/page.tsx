"use client"

import React from 'react';
import { mockCalls } from '@/app/lib/mock-data';
import { RecentCallsTable } from '@/components/dashboard/RecentCallsTable';
import { Button } from '@/components/ui/button';
import { PlusCircle, Filter, Download, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { AiAssignmentDialog } from '@/components/calls/AiAssignmentDialog';

export default function CallsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight">Service Calls</h1>
          <p className="text-muted-foreground">Manage and track all customer service requests</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="w-4 h-4" />
            Export Reports
          </Button>
          <Button size="sm" className="gap-2">
            <PlusCircle className="w-4 h-4" />
            Create Call
          </Button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 bg-white p-4 rounded-lg shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search calls by ID, customer, or machine..." className="pl-9 h-10" />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button variant="outline" className="gap-2 flex-1 sm:flex-none">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button variant="secondary" className="flex-1 sm:flex-none">Search</Button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <div className="flex gap-4">
            <span className="text-sm font-semibold border-b-2 border-primary pb-1">All Calls (42)</span>
            <span className="text-sm font-medium text-muted-foreground pb-1 hover:text-foreground cursor-pointer transition-colors">Pending (8)</span>
            <span className="text-sm font-medium text-muted-foreground pb-1 hover:text-foreground cursor-pointer transition-colors">In Progress (12)</span>
          </div>
          {mockCalls[0] && <AiAssignmentDialog call={mockCalls[0]} />}
        </div>
        <RecentCallsTable calls={mockCalls} />
      </div>
    </div>
  );
}