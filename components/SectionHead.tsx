type SectionHeadProps = {
  flowTag?: string;
  heading: string;
  lead?: string;
};

export default function SectionHead({ flowTag, heading, lead }: SectionHeadProps) {
  return (
    <div className="mb-10">
      {flowTag && (
        <span className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-[#5aa1d1]">
          {flowTag}
        </span>
      )}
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
