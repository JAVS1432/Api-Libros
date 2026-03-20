import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import BookForm from "../../components/BookForm";

export default async function EditBookPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const id = Number(resolvedParams.id);
  const [book, categories] = await Promise.all([
    prisma.book.findUnique({ where: { id } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!book) notFound();

  return (
    <div className="flex flex-col items-center min-h-screen bg-slate-900 py-10 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl bg-slate-800/60 border border-slate-700 p-6 rounded-lg">
        <h1 className="text-2xl text-white font-bold mb-3">Editar libro</h1>
        <BookForm categories={categories} initialBook={book} />
      </div>
    </div>
  );
}
