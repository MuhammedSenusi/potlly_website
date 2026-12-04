import Image from "next/image";

/** A product screenshot in a minimal browser window, with an optional caption. */
export function BrowserFrame({
  src,
  alt,
  width,
  height,
  sizes,
  priority,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-2xl border border-line-strong bg-white shadow-[var(--shadow-card)]">
        <div aria-hidden="true" className="flex h-8 items-center gap-1.5 border-b border-line bg-shell px-3.5">
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </div>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className="h-auto w-full"
        />
      </div>
      {caption ? <figcaption className="mt-3 text-[0.8125rem] text-ink-3">{caption}</figcaption> : null}
    </figure>
  );
}
