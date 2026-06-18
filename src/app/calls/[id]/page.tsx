"use client"

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { mockCalls, mockCustomers } from '@/app/lib/mock-data';
import { useRole } from '@/components/providers/RoleProvider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { 
  ChevronRight, 
  MapPin, 
  Clock, 
  Printer, 
  AlertCircle, 
  CheckCircle2, 
  FileText,
  MessageSquare,
  Image as ImageIcon,
  PenTool,
  ArrowLeft
} from 'lucide-react';
import { AiDiagnosticAssistant } from '@/components/calls/AiDiagnosticAssistant';
import Link from 'next/link';
import { CallStatus } from '@/lib/types';

const statusFlow: CallStatus[] = [
  'Assigned', 'Accepted', 'Travelling', 'On Site', 'Diagnosis Complete', 
  'Waiting Approval', 'Repair In Progress', 'Completed'
];

export default function CallDetailPage() {
  const { id } = useParams();
  const { role } = useRole();
  const call = mockCalls.find(c => c.id === id) || mockCalls[0];
  const customer = mockCustomers.find(c => c.id === call.customerId);
  const [status, setStatus] = useState<CallStatus>(call.status);

  const nextStatus = () => {
    const currentIndex = statusFlow.indexOf(status);
    if (currentIndex < statusFlow.length - 1) {
      setStatus(statusFlow[currentIndex + 1]);
    }
  };

  const isTechnician = role === 'Technician';

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/calls">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-headline font-bold tracking-tight">{call.callNumber}</h1>
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">{status}</Badge>
          </div>
          <p className="text-sm text-muted-foreground flex items-center gap-4">
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Due: {new Date(call.dueDate).toLocaleDateString()}</span>
            <span className="flex items-center gap-1 font-bold text-primary"><AlertCircle className="w-3 h-3" /> Priority: {call.priority}</span>
          </p>
        </div>
        {isTechnician && (
          <Button size="lg" className="shadow-lg shadow-primary/20" onClick={nextStatus}>
            Proceed to {statusFlow[statusFlow.indexOf(status) + 1] || 'Closure'}
            <ChevronRight className="ml-2 w-4 h-4" />
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Job Overview Card */}
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Issue Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm bg-muted/30 p-4 rounded-lg leading-relaxed border italic">
                "{call.problemDescription}"
              </p>
              
              <div className="grid grid-cols-2 gap-8 py-2">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Machine Brand</p>
                  <p className="text-sm font-semibold flex items-center gap-2">
                    <Printer className="w-4 h-4 text-primary" /> HP LaserJet Enterprise
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Serial Number</p>
                  <p className="text-sm font-mono bg-muted px-2 py-0.5 rounded w-fit">CNB1L23456</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Life Cycle Steps */}
          <Card className="border-none shadow-sm overflow-x-auto">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Workflow Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative flex items-center justify-between w-full min-w-[600px] py-4">
                <div className="absolute h-0.5 bg-muted inset-x-0 top-1/2 -translate-y-1/2 z-0" />
                {statusFlow.map((s, idx) => {
                  const currentIdx = statusFlow.indexOf(status);
                  const isDone = idx < currentIdx;
                  const isCurrent = idx === currentIdx;
                  return (
                    <div key={s} className="relative z-10 flex flex-col items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                        isDone ? 'bg-emerald-500 border-emerald-500' : 
                        isCurrent ? 'bg-white border-primary ring-4 ring-primary/10' : 
                        'bg-white border-muted'
                      }`}>
                        {isDone ? <CheckCircle2 className="w-5 h-5 text-white" /> : <div className={`w-2 h-2 rounded-full ${isCurrent ? 'bg-primary' : 'bg-muted'}`} />}
                      </div>
                      <span className={`text-[10px] font-bold uppercase text-center max-w-[80px] ${isCurrent ? 'text-primary' : 'text-muted-foreground'}`}>
                        {s}
                      </span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* AI Knowledge Hub */}
          <AiDiagnosticAssistant 
            serialNumber="CNB1L23456" 
            problemDescription={call.problemDescription} 
          />

          {/* Technician Action Buttons - For Mobile/Field use */}
          {isTechnician && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Button variant="outline" className="flex-col gap-2 h-20 bg-white hover:bg-muted/50">
                <ImageIcon className="w-5 h-5 text-primary" />
                <span className="text-[10px] font-bold">ADD PHOTOS</span>
              </Button>
              <Button variant="outline" className="flex-col gap-2 h-20 bg-white hover:bg-muted/50">
                <FileText className="w-5 h-5 text-primary" />
                <span className="text-[10px] font-bold">QUOTATION</span>
              </Button>
              <Button variant="outline" className="flex-col gap-2 h-20 bg-white hover:bg-muted/50">
                <MessageSquare className="w-5 h-5 text-primary" />
                <span className="text-[10px] font-bold">NOTES</span>
              </Button>
              <Button variant="outline" className="flex-col gap-2 h-20 bg-white hover:bg-muted/50">
                <PenTool className="w-5 h-5 text-primary" />
                <span className="text-[10px] font-bold">SIGNATURE</span>
              </Button>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {/* Customer Info Card */}
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Client Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {customer?.companyName.charAt(0)}
                </div>
                <div>
                  <p className="font-bold">{customer?.companyName}</p>
                  <p className="text-xs text-muted-foreground">{customer?.name} (POC)</p>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                  <p className="text-sm text-muted-foreground">{customer?.address}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                    SLA ACTIVE
                  </Badge>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    PREMIUM PLAN
                  </Badge>
                </div>
              </div>

              <Button variant="secondary" className="w-full">Call Customer</Button>
            </CardContent>
          </Card>

          {/* Assignment Control */}
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Technician</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <img 
                  src="https://picsum.photos/seed/tech1/100/100" 
                  className="w-10 h-10 rounded-full object-cover grayscale" 
                  alt="Technician"
                  data-ai-hint="technician profile photo"
                />
                <div>
                  <p className="font-bold">Alice Smith</p>
                  <p className="text-[10px] uppercase font-bold text-primary">Senior Field Engineer</p>
                </div>
              </div>
              <Separator />
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="p-2 bg-muted/50 rounded-lg">
                  <p className="text-[10px] font-bold text-muted-foreground">TASKS</p>
                  <p className="text-lg font-bold">3</p>
                </div>
                <div className="p-2 bg-muted/50 rounded-lg">
                  <p className="text-[10px] font-bold text-muted-foreground">SCORE</p>
                  <p className="text-lg font-bold">4.9</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}