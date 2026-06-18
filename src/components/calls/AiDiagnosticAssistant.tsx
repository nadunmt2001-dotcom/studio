"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, Lightbulb, Wrench, Package } from "lucide-react";
import { technicianDiagnosticAssistant, TechnicianDiagnosticAssistantOutput } from '@/ai/flows/technician-diagnostic-assistant';
import { Badge } from '@/components/ui/badge';

export function AiDiagnosticAssistant({ serialNumber, problemDescription }: { serialNumber: string, problemDescription: string }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TechnicianDiagnosticAssistantOutput | null>(null);

  const runDiagnosis = async () => {
    setLoading(true);
    try {
      const diagnosis = await technicianDiagnosticAssistant({
        serialNumber,
        problemDescription
      });
      setResult(diagnosis);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-primary/20 bg-primary/5 shadow-none overflow-hidden">
      <CardHeader className="bg-primary/10 border-b border-primary/10">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2 text-primary">
            <Sparkles className="w-5 h-5" />
            Technician Knowledge Assistant
          </CardTitle>
          {!result && !loading && (
            <Button size="sm" onClick={runDiagnosis} className="gap-2">
              Analyze Problem
            </Button>
          )}
        </div>
        <CardDescription className="text-primary/70">
          GenAI-powered suggestions based on service logs for SN: {serialNumber}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        {loading && (
          <div className="flex flex-col items-center justify-center p-12 space-y-4">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
            <p className="text-sm font-medium text-primary/70">Reviewing technical manuals & past logs...</p>
          </div>
        )}

        {result && (
          <div className="divide-y divide-primary/10 animate-in fade-in slide-in-from-top-2">
            <div className="p-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary/60 flex items-center gap-2">
                <Lightbulb className="w-3 h-3" />
                Diagnostic Suggestions
              </h4>
              <ul className="space-y-2">
                {result.diagnosticSuggestions.map((s, i) => (
                  <li key={i} className="flex gap-2 text-sm text-foreground/80">
                    <span className="text-primary font-bold">{i + 1}.</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-primary/60 flex items-center gap-2">
                <Package className="w-3 h-3" />
                Recommended Spare Parts
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.recommendedSpareParts.map((p, i) => (
                  <Badge key={i} variant="secondary" className="bg-white border-primary/20 text-primary">
                    {p}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div className="p-3 bg-primary/10 flex justify-center">
              <Button variant="ghost" size="sm" onClick={() => setResult(null)} className="text-[10px] text-primary h-6 hover:bg-white/50">
                Clear Analysis
              </Button>
            </div>
          </div>
        )}

        {!result && !loading && (
          <div className="p-12 text-center">
            <Sparkles className="w-12 h-12 text-primary/10 mx-auto mb-4" />
            <p className="text-sm text-muted-foreground max-w-[250px] mx-auto">
              Tap 'Analyze Problem' to get real-time diagnostic guidance from QuestFlow AI.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}