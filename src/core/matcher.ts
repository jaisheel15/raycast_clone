export function match(query: string, commands: any[]) {
  if (!query) return [];
  return commands.filter(c =>
    c.title.toLowerCase().includes(query.toLowerCase())
  );
}
