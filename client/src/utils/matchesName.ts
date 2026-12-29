const simplify = (text: string) =>
    text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ς/g, "σ");

export const matchesName = (firstname: string, lastname: string, search: string) => {
    const term = simplify(search.trim());
    return simplify(`${firstname} ${lastname}`).includes(term)
        || simplify(`${lastname} ${firstname}`).includes(term);
}