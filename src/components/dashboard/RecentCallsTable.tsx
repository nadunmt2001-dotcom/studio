import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ServiceCall } from "@/lib/types";
import { format } from "date-fns";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const statusColors: Record<string, string> = {
  Assigned: "bg-blue-100 text-blue-700 border-blue-200",
  Travelling: "bg-purple-100 text-purple-700 border-purple-200",
  "On Site": "bg-amber-100 text-amber-700 border-amber-200",
  Completed: "bg-emerald-100 text-emerald-700 border-emerald-200",
};

const priorityColors: Record<string, string> = {
  Low: "text-blue-500",
  Medium: "text-amber-500",
  High: "text-orange-500",
  Critical: "text-destructive font-bold animate-pulse",
};

export function RecentCallsTable({ calls }: { calls: ServiceCall[] }) {
  return (
    <div className="rounded-md border bg-white">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/30">
            <TableHead className="w-[120px]">Call ID</TableHead>
            <TableHead>Problem</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {calls.map((call) => (
            <TableRow key={call.id} className="hover:bg-muted/10">
              <TableCell className="font-mono text-xs font-semibold">{call.callNumber}</TableCell>
              <TableCell>
                <div className="flex flex-col">
                  <span className="text-sm font-medium line-clamp-1">{call.problemDescription}</span>
                  <span className="text-[10px] text-muted-foreground uppercase">{call.category}</span>
                </div>
              </TableCell>
              <TableCell>
                <span className={`text-xs font-semibold ${priorityColors[call.priority]}`}>
                  {call.priority}
                </span>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={`font-normal ${statusColors[call.status]}`}>
                  {call.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}