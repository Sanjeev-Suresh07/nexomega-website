type PagePlaceholderProps = {
  title: string;
  description: string;
};

// Shared shell for pages that are not built yet.
export default function PagePlaceholder({
  title,
  description,
}: PagePlaceholderProps) {
  return (
    <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-4 pt-32">
      <h1 className="text-4xl font-semibold md:text-6xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-mint/80">{description}</p>
    </section>
  );
}
