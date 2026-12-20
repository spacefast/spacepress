export const templates = ['blank', 'starter', 'blog', 'marketing', 'portfolio'];
/** The templates built from page sections: their schema and seed come from seed.json. */
export const sectionTemplates = new Set(['marketing', 'portfolio']);

export function selectedTemplates(names = []) {
  for (const name of names) {
    if (!templates.includes(name)) throw new Error(`Unknown template "${name}". Choose from ${templates.join(', ')}.`);
  }
  return names.length ? names : templates;
}
