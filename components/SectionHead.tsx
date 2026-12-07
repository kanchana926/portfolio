type SectionHeadProps = {
  heading: string;
  lead?: string;
};

export default function SectionHead({ heading, lead }: SectionHeadProps) {
  return (
    <div className="mb-10">
      <h2 className="font-heading text-3xl tracking-[-0.02em] text-text md:text-4xl">
        {heading}
      </h2>
      {lead && (
        <p className="mt-3 max-w-[600px] text-[15px] leading-[1.6] text-body">
          {lead}
        </p>
      )}
    </div>
  );
}
