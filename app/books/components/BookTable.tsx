import Link from "next/link";
import { Book } from "@/lib/interfaces";
import DeleteButton from "./DeleteButton";

export default function BookTable({ books }: { books: (Book & { categoryName: string | null })[] }) {
  return (
    <div className="bg-slate-800/50 rounded-lg overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-slate-700 text-slate-200">
          <tr>
            <th className="px-4 py-2">Título</th>
            <th className="px-4 py-2">Autor</th>
            <th className="px-4 py-2">ISBN</th>
            <th className="px-4 py-2">Categoría</th>
            <th className="px-4 py-2 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700">
          {books.map((book) => (
            <tr key={book.id} className="hover:bg-slate-700/30">
              <td className="px-4 py-2 text-slate-200">{book.title}</td>
              <td className="px-4 py-2 text-slate-200">{book.author}</td>
              <td className="px-4 py-2 text-slate-200">{book.isbn}</td>
              <td className="px-4 py-2 text-slate-200">{book.categoryName ?? <span className="italic text-slate-400">Sin categoría</span>}</td>
              <td className="px-4 py-2 text-right flex justify-end gap-2">
                <Link href={`/books/${book.id}/edit`} className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700">Editar</Link>
                <DeleteButton id={book.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
