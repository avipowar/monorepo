export function formatdate(date: Date, format: string): string {
  return date.toLocaleDateString("en-US");
}

export function slugify(text: string): string {
  return text.toString().toLowerCase().replace(/\s+/g, "-"); // Replace spaces with -
}
