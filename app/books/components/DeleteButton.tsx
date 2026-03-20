"use client";
import { useRouter } from "next/navigation";
import { startTransition } from "react";
import { borrarLibro } from "../actions";

export default function DeleteButton({ id }: { id: number }) {
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("¿Seguro que quieres borrar este libro?")) return;
    startTransition(async () => {
      const result = await borrarLibro(id);
      if (result.success) router.refresh();
      else alert(result.error);
    });
  }

  return (
    <button onClick={handleDelete} className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700">Borrar</button>
  );
}
