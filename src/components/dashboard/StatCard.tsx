import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendDirection?: 'up' | 'down';
  description?: string;
}

export function StatCard({ title, value, icon: Icon, trend, trendDirection, description }: StatCardProps) {
  return (
    <Card className="overflow-hidden border-none shadow-sm bg-white hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="bg-primary/5 p-2 rounded-lg">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          {trend && (
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
              trendDirection === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {trend}
            </span>
          )}
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
          <p className="text-3xl font-bold tracking-tight">{value}</p>
          {description && <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{description}</p>}
        </div>
      </CardContent>
    </Card>
  );
}