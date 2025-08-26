import { InquiriesTable } from "@/components/admin/inquiries/inquiries-table";

export default function InquiriesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Inquiries</h1>
      <InquiriesTable />
    </div>
  );
}
