import { prisma } from "@/lib/prisma";
import { PageForm } from "@/components/admin/pages/page-form";
import { notFound } from "next/navigation";

interface EditPagePageProps {
  params: {
    id: string;
  };
}

export default async function EditPagePage({ params }: EditPagePageProps) {
  const page = await prisma.pageContent.findUnique({
    where: {
      id: params.id,
    },
  });

  if (!page) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Edit Page</h1>
      <PageForm initialData={page} />
    </div>
  );
}
