export const seo = ({ title, description, image }: { title: string; description?: string; image?: string }) => {
  const tags = [
    { title },
    { name: "description", content: description },
    { name: "og:title", content: title },
    ...(image ? [{ name: "og:image", content: image }] : []),
  ];
  return tags;
};
