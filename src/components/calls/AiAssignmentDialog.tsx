"use client"

import React, { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Sparkles, CheckCircle2, Loader2, MapPin, User, Star } from "lucide-react";
import { intelligentTechnicianAssignment, IntelligentTechnicianAssignmentOutput } from '@/ai/flows/intelligent-technician-assignment-flow';
import { ServiceCall } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

export function AiAssignmentDialog({ call }: { call: ServiceCall }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IntelligentTechnicianAssignmentOutput | null>(null);

  const runAssignment = async () => {
    setLoading(true);
    try {
      // Use the pre-built flow
      const recommendation = await intelligentTechnicianAssignment({
        customerLocation: "Downtown Tech Hub, Anytown", // Placeholder for actual customer data
        printerBrand: "HP", // Extracted from call or machine data
        printerModel: "LaserJet Enterprise M506",
        problemDescription: call.problemDescription,
        priorityLevel: call.priority,
      });
      setResult(recommendation);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 border-primary text-primary hover:bg-primary/5">
          <Sparkles className="w-4 h-4" />
          Auto Dispatch
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Intelligent Dispatch Engine
          </DialogTitle>
          <DialogDescription>
            Analyzing technician availability, skill match, and proximity for Call {call.callNumber}.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-4">
          {!result && !loading && (
            <div className="text-center p-8 bg-muted/30 rounded-lg border border-dashed">
              <p className="text-sm text-muted-foreground mb-4">Click below to find the best match based on machine skills and location.</p>
              <Button onClick={runAssignment}>Start Analysis</Button>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center p-12 space-y-4">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
              <p className="text-sm font-medium">Evaluating technicians...</p>
            </div>
          )}

          {result && (
            <div className="space-y-4 animate-in fade-in zoom-in-95">
              <div className="p-3 bg-primary/5 rounded-lg text-xs italic border border-primary/10">
                "{result.summary}"
              </div>
              
              <div className="space-y-3">
                {result.recommendedTechnicians.map((tech, idx) => (
                  <div 
                    key={tech.id} 
                    className={`p-4 rounded-xl border-2 transition-all cursor-pointer hover:border-primary/50 ${idx === 0 ? 'border-primary bg-primary/5 shadow-sm' : 'border-border'}`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-primary" />
                        <span className="font-bold">{tech.name}</span>
                        {idx === 0 && (
                          <Badge className="bg-primary text-[10px] h-4">BEST MATCH</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        <span className="text-xs font-semibold">4.9</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">{tech.reasoning}</p>
                    <div className="flex gap-4">
                      <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        2.4 KM AWAY
                      </div>
                      <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        EST. 15 MIN
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          {result && (
            <Button className="w-full gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Assign & Notify
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}