


export interface Course {
    id: string;
    name: string;
}

export interface Student {
    id: string;
    name: string;
    matricula: string;
    grado: string;
    cursos: string[];
}

export interface Category {
    id: number;
    name: string;
}

export interface Book {
    id: number;
    title: string;
    author: string;
    isbn: string;
    categoryId: number | null;
}

