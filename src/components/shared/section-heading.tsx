interface Props {
  title: string;
  description?: string;
}

export default function SectionHeading({ title, description }: Props) {
  return (
    <div className="flex flex-col max-w-xl w-full mb-8">
      <h2 className="text-2xl md:text-3xl xl:text-4xl font-semibold mb-2">
        {title}
      </h2>
      {description && <p className="text-muted-foreground">{description}</p>}
    </div>
  );
}
