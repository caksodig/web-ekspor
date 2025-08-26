"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";

interface Inquiry {
  id: string;
  nama: string;
  email: string;
  pesan: string;
  status: "NEW" | "IN_PROGRESS" | "COMPLETED";
  createdAt: string;
}

export function InquiriesTable() {
  const queryClient = useQueryClient();

  const { data: inquiries, isLoading } = useQuery<Inquiry[]>({
    queryKey: ["inquiries"],
    queryFn: async () => {
      const { data } = await axios.get("/api/inquiries");
      return data;
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      await axios.put(`/api/inquiries`, { id, status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inquiries"] });
      toast.success("Status updated successfully");
    },
    onError: () => {
      toast.error("Error updating status");
    },
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Message</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {inquiries?.map((inquiry) => (
            <TableRow key={inquiry.id}>
              <TableCell>
                {new Date(inquiry.createdAt).toLocaleDateString()}
              </TableCell>
              <TableCell>{inquiry.nama}</TableCell>
              <TableCell>{inquiry.email}</TableCell>
              <TableCell className="max-w-[300px] truncate">
                {inquiry.pesan}
              </TableCell>
              <TableCell>
                <Select
                  defaultValue={inquiry.status}
                  onValueChange={(value) =>
                    updateMutation.mutate({ id: inquiry.id, status: value })
                  }
                >
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="NEW">New</SelectItem>
                    <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                    <SelectItem value="COMPLETED">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
