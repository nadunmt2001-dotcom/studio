"use client"

import React from 'react';
import { mockInventory } from '@/app/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { PlusCircle, Search, AlertTriangle, ArrowUpDown } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight text-foreground">
            Asset & Inventory
          </h1>
          <p className="text-muted-foreground">Monitor stock levels and spare parts availability</p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" className="gap-2">
            <PlusCircle className="w-4 h-4" />
            Add Part
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm bg-amber-50">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-amber-700">
              <AlertTriangle className="w-4 h-4" />
              Low Stock Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <p className="text-2xl font-bold text-amber-800">4 Items</p>
            <p className="text-xs text-amber-600">Action required immediately</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-bold text-muted-foreground">Total Value</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <p className="text-2xl font-bold">$12,450.00</p>
            <p className="text-xs text-muted-foreground">In-stock warehouse assets</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardHeader className="p-4 pb-2">
            <CardTitle className="text-sm font-bold text-muted-foreground">Monthly Usage</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <p className="text-2xl font-bold">82 Parts</p>
            <p className="text-xs text-muted-foreground">Used in service calls</p>
          </CardContent>
        </Card>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="p-4 border-b flex flex-col sm:flex-row gap-4 items-center justify-between bg-muted/10">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search parts..." className="pl-9" />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button variant="outline" size="sm" className="gap-2">
              <ArrowUpDown className="w-4 h-4" />
              Sort
            </Button>
          </div>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Part Name</TableHead>
              <TableHead>Part Number</TableHead>
              <TableHead>Stock Level</TableHead>
              <TableHead>Threshold</TableHead>
              <TableHead className="text-right">Unit Price</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockInventory.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.partName}</TableCell>
                <TableCell className="font-mono text-xs">{item.partNumber}</TableCell>
                <TableCell>{item.stockLevel}</TableCell>
                <TableCell>{item.minThreshold}</TableCell>
                <TableCell className="text-right">${item.unitPrice.toFixed(2)}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={item.stockLevel <= item.minThreshold ? "destructive" : "secondary"}>
                    {item.stockLevel <= item.minThreshold ? "Low Stock" : "In Stock"}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}