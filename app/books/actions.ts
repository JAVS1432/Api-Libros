"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function insertarCategoria(formData: FormData) {
  try {
    const name = (formData.get("name") as string)?.trim();
    if (!name) throw new Error("Nombre requerido");

    await prisma.category.create({ data: { name } });
    revalidatePath("/books");
    return { success: true };
  } catch (error) {
    console.error("Error insertando categoría", error);
    return { success: false, error: "No se pudo crear categoría" };
  }
}

export async function insertarLibro(formData: FormData) {
  try {
    const title = (formData.get("title") as string)?.trim();
    const author = (formData.get("author") as string)?.trim();
    const isbn = (formData.get("isbn") as string)?.trim();
    const categoryId = Number(formData.get("categoryId"));

    if (!title || !author || !isbn) throw new Error("Campos requeridos");

    await prisma.book.create({
      data: {
        title,
        author,
        isbn,
        categoryId: Number.isNaN(categoryId) ? null : categoryId,
      },
    });

    revalidatePath("/books");
    return { success: true };
  } catch (error) {
    console.error("Error insertando libro", error);
    return { success: false, error: "No se pudo crear libro" };
  }
}

export async function actualizarLibro(id: number, formData: FormData) {
  try {
    const title = (formData.get("title") as string)?.trim();
    const author = (formData.get("author") as string)?.trim();
    const isbn = (formData.get("isbn") as string)?.trim();
    const categoryId = Number(formData.get("categoryId"));

    if (!title || !author || !isbn) throw new Error("Campos requeridos");

    await prisma.book.update({
      where: { id },
      data: {
        title,
        author,
        isbn,
        categoryId: Number.isNaN(categoryId) ? null : categoryId,
      },
    });

    revalidatePath("/books");
    return { success: true };
  } catch (error) {
    console.error("Error actualizando libro", error);
    return { success: false, error: "No se pudo actualizar libro" };
  }
}

export async function borrarLibro(id: number) {
  try {
    await prisma.book.delete({ where: { id } });
    revalidatePath("/books");
    return { success: true };
  } catch (error) {
    console.error("Error borrando libro", error);
    return { success: false, error: "No se pudo borrar libro" };
  }
}
