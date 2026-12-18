interface Props {
  title: string;
  description?: string;
}

export default function SiteHeading({ title, description }: Props) {
  return (
    <div className="flex flex-col max-w-xl w-full mb-8">
      <h2 className="text-3xl md:text-4xl xl:text-5xl font-semibold mb-4">
        {title}
      </h2>
      {description && <p className="text-muted-foreground">{description}</p>}
    </div>
  );
}
