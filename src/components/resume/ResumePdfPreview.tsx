"use client";

import { useSyncExternalStore } from "react";

interface ResumePdfPreviewProps {
  src: string;
  title: string;
}

const subscribe = () => () => {};

export function ResumePdfPreview({ src, title }: ResumePdfPreviewProps) {
  const isHydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  if (!isHydrated) {
    return (
      <div className="flex h-[24rem] w-full flex-col items-center justify-center gap-3 bg-muted/30 p-6 text-center text-sm text-muted-foreground">
        <p>Preparing interactive PDF preview...</p>
        <a className="font-semibold text-accent underline underline-offset-4" href={src}>
          Open the resume PDF directly
        </a>
      </div>
    );
  }

  return (
    <iframe
      src={`${src}#view=FitH&toolbar=1`}
      title={title}
      loading="lazy"
      className="h-[75vh] min-h-[42rem] w-full bg-white"
    />
  );
}
