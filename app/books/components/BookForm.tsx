"use client";

import { Book, Category } from "@/lib/interfaces";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { actualizarLibro, insertarLibro } from "../actions";

export default function BookForm({
  categories,
  initialBook,
}: {
  categories: Category[];
  initialBook?: Book;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const isEditing = !!initialBook;

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      let result;
      if (isEditing) {
        result = await actualizarLibro(initialBook!.id, formData);
      } else {
        result = await insertarLibro(formData);
      }
      if (result.success) {
        router.push("/books");
      } else {
        alert(result.error);
      }
    });
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-slate-200">Título</label>
          <input id="title" name="title" required defaultValue={initialBook?.title ?? ""} className="mt-1 w-full rounded border border-slate-600 bg-slate-900 p-2 text-white" />
        </div>
        <div>
          <label htmlFor="author" className="block text-sm font-medium text-slate-200">Autor</label>
          <input id="author" name="author" required defaultValue={initialBook?.author ?? ""} className="mt-1 w-full rounded border border-slate-600 bg-slate-900 p-2 text-white" />
        </div>
        <div>
          <label htmlFor="isbn" className="block text-sm font-medium text-slate-200">ISBN</label>
          <input id="isbn" name="isbn" required defaultValue={initialBook?.isbn ?? ""} className="mt-1 w-full rounded border border-slate-600 bg-slate-900 p-2 text-white" />
        </div>
        <div>
          <label htmlFor="categoryId" className="block text-sm font-medium text-slate-200">Categoría</label>
          <select id="categoryId" name="categoryId" defaultValue={initialBook?.categoryId ?? ""} className="mt-1 w-full rounded border border-slate-600 bg-slate-900 p-2 text-white">
            <option value="">Sin categoría</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex gap-2 items-center">
        <button type="submit" disabled={isPending} className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-60">
          {isEditing ? "Guardar cambios" : "Crear libro"}
        </button>
      </div>
    </form>
  );
}
