import { prisma } from "@/lib/prisma";
import BookForm from "./components/BookForm";
import BookTable from "./components/BookTable";
import { insertarCategoria } from "./actions";

export default async function BooksPage() {
  const [categories, books] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.book.findMany({ include: { category: true }, orderBy: { createdAt: "desc" } }),
  ]);

  const booksWithCategory = books.map((book) => ({
    ...book,
    categoryName: book.category?.name ?? null,
  }));

  return (
    <div className="flex flex-col items-center min-h-screen bg-slate-900 py-10 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-white text-3xl font-bold">CRUD Libros y Categorías</h1>
            <p className="text-slate-300 mt-1">Muestra cómo agregar categorías y luego crear/editar libros con categoría.</p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="bg-slate-800/60 border border-slate-700 p-4 rounded-lg">
            <h2 className="text-white text-xl font-semibold mb-2">Agregar categoría</h2>
            <form action={insertarCategoria} className="flex gap-2">
              <input name="name" placeholder="Nombre de categoría" required className="flex-1 rounded border border-slate-600 bg-slate-900 p-2 text-white" />
              <button type="submit" className="rounded bg-green-600 px-3 py-2 text-white hover:bg-green-700">Agregar</button>
            </form>
            <div className="mt-3 text-slate-200 text-sm">
              {categories.length === 0 ? "Aún no hay categorías" : categories.map((c) => <div key={c.id} className="py-1">• {c.name}</div>)}
            </div>
          </div>
          <div className="bg-slate-800/60 border border-slate-700 p-4 rounded-lg">
            <h2 className="text-white text-xl font-semibold mb-2">Insertar libro</h2>
            <BookForm categories={categories} />
          </div>
        </div>

        <div className="bg-slate-800/60 border border-slate-700 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-white text-xl font-semibold">Libros registrados</h2>
            <span className="text-slate-300 text-sm">Total: {booksWithCategory.length}</span>
          </div>
          <BookTable books={booksWithCategory} />
        </div>
      </div>
    </div>
  );
}
