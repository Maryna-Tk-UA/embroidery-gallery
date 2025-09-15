export type Category = "Мілітарі" | "Квіти" | "Хрестик" | "Геометрія" | "Для дітей" | "Україна" | "Брендування" | "Рушник" | "Вишиванка"

export interface Pattern {
    id: number;
    title: string;
    description?: string;
    size?: string;
    category: Category;
    colors?: number;
    preview: string;
    full: string;
}