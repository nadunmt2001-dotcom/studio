
"use client"

import React from 'react';
import { mockCustomers } from '@/app/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Plus, 
  LayoutGrid, 
  Pencil, 
  Trash2,
  Search
} from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function CustomersPage() {
  const totalCustomers = mockCustomers.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Manage Customers</h1>
          <p className="text-sm text-muted-foreground">{totalCustomers} total customers found</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 gap-2 rounded-xl px-6 h-12">
          <Plus className="w-5 h-5" />
          Add New Customer
        </Button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow className="hover:bg-transparent border-b border-slate-100">
              <TableHead className="text-[11px] font-bold uppercase tracking-widest text-slate-400 py-6 px-6">Name</TableHead>
              <TableHead className="text-[11px] font-bold uppercase tracking-widest text-slate-400 py-6 px-4">Type</TableHead>
              <TableHead className="text-[11px] font-bold uppercase tracking-widest text-slate-400 py-6 px-4">Contact</TableHead>
              <TableHead className="text-[11px] font-bold uppercase tracking-widest text-slate-400 py-6 px-4">Address</TableHead>
              <TableHead className="text-[11px] font-bold uppercase tracking-widest text-slate-400 py-6 px-6 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockCustomers.map((customer) => (
              <TableRow key={customer.id} className="hover:bg-slate-50/50 border-b border-slate-50 transition-colors">
                <TableCell className="py-6 px-6">
                  <span className="font-bold text-slate-700">{customer.companyName}</span>
                </TableCell>
                <TableCell className="py-6 px-4">
                  <Badge 
                    variant="secondary" 
                    className="bg-blue-50 text-blue-600 border-none px-3 py-1 text-[10px] font-bold uppercase"
                  >
                    {customer.type}
                  </Badge>
                </TableCell>
                <TableCell className="py-6 px-4">
                  <span className="text-sm text-slate-600 font-medium">{customer.phone}</span>
                </TableCell>
                <TableCell className="py-6 px-4 max-w-[300px]">
                  <span className="text-sm text-slate-500 line-clamp-1">{customer.address}</span>
                </TableCell>
                <TableCell className="py-6 px-6 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <Button 
                      variant="default" 
                      size="sm" 
                      className="bg-[#1e293b] hover:bg-slate-800 text-white rounded-lg h-9 px-4 gap-2 text-[11px] font-bold uppercase tracking-wider shadow-sm"
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      View Jobs
                    </Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-blue-600 hover:text-blue-700 hover:bg-blue-50">
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-9 w-9 text-rose-500 hover:text-rose-600 hover:bg-rose-50">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
