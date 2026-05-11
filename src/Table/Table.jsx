import React, { useState } from "react"
import { Search, RefreshCw, Download, MoreVertical, Circle } from "lucide-react"
import { useStore } from "@/config/config"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue,} from "@/components/ui/select"

import TransactionDialog from "./useForm"

export function TableActions() {
  const { data, deleteUser } = useStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredData = data.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.url.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || item.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  })

  return (
    <div className="p-6 space-y-6 bg-slate-50/50 min-h-screen">
      <div className="flex flex-col space-y-4">        
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input 
              placeholder="Search for...." 
              className="pl-10 bg-white border-slate-200"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[130px] bg-white border-slate-200 text-slate-600">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="done">Done</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <TransactionDialog />
          </div>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="premium-table">
          <thead>
            <tr>
              <th className="w-[50px] text-center">
                <Checkbox />
              </th>
              <th>Name</th>
              <th>Card</th>
              <th>Assigned to</th>
              <th>Last Transaction</th>
              <th>Status</th>
              <th>End date</th>
              <th>Total Used</th>
              <th className="w-[50px]"></th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item) => (
              <tr key={item.id}>
                <td className="text-center">
                  <Checkbox />
                </td>
                <td>
                  <div className="flex items-center gap-3">
                    <div className={`user-avatar bg-${item.name.split(' ')[0].toLowerCase()}`}>
                      {item.name[0]}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-primary-bold">{item.name}</span>
                      <span className="text-secondary-muted">{item.url}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="flex flex-col">
                    <span className="text-primary-bold">{item.card_type}</span>
                    <span className="text-secondary-muted">{item.card_number}</span>
                  </div>
                </td>
                <td>
                  <div className="flex flex-col">
                    <span className="text-primary-bold">{item.assigned_to.name}</span>
                    <span className="text-secondary-muted">{item.assigned_to.email}</span>
                  </div>
                </td>
                <td>
                  <div className="flex flex-col">
                    <span className="text-primary-bold">{item.last_transaction.date}</span>
                    <span className="text-secondary-muted">${item.last_transaction.amount.toFixed(2)}</span>
                  </div>
                </td>
                <td>
                  <div className={`status-indicator ${item.status === 'Done' ? 'status-done' : 'status-pending'}`}>
                    <Circle className={`h-2 w-2 dot-${item.status.toLowerCase()}`} />
                    <span>{item.status}</span>
                  </div>
                </td>

                <td>
                  <span className="text-slate-600 font-medium">{item.end_date}</span>
                </td>
                <td>
                  <span className="font-bold text-slate-900">${item.total_used.toFixed(2)}</span>
                </td>
                <td>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Info</DropdownMenuItem>
                      <TransactionDialog 
                        initialData={item}
                        trigger={
                          <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                            Edit
                          </DropdownMenuItem>
                        }
                      />
                      <DropdownMenuSeparator />
                      <DropdownMenuItem 
                        className="text-red-600 focus:text-red-600 focus:bg-red-50 cursor-pointer"
                        onClick={() => deleteUser(item.id)}
                      >
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}