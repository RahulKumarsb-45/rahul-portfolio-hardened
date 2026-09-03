"use client";

import Image from "next/image";
import { ExternalLink, Maximize2 } from "lucide-react";
import { useState } from "react";
import type { Certification } from "@/data/certifications";
import CertificateLightbox from "./CertificateLightbox";

export default function CertificateCard({
  certificate,
}: {
  certificate: Certification;
}) {
  const [preview, setPreview] = useState<string | null>(null);
  const isPdf = certificate.fileType === "pdf";

  return (
    <>
      <article className="overflow-hidden rounded-2xl border border-ink/10 bg-white">
        {isPdf ? (
          <a
            href={certificate.image}
            target="_blank"
            rel="noreferrer"
            className="relative block aspect-[16/10] overflow-hidden bg-ink"
          >
            <div className="flex h-full items-center justify-center text-paper">
              <span className="rounded-full border border-paper/30 px-4 py-2 text-xs uppercase tracking-[0.18em]">
                Open PDF
              </span>
            </div>
          </a>
        ) : (
          <button
            type="button"
            className="relative block aspect-[16/10] w-full overflow-hidden"
            onClick={() => setPreview(certificate.image)}
            aria-label={`Preview ${certificate.title}`}
          >
            <Image
              src={certificate.image}
              alt={`Preview of the ${certificate.title} certificate`}
              fill
              className="object-cover transition duration-500 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </button>
        )}

        <div className="p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-accent">
            {certificate.year}
          </p>
          <h3 className="mt-3 text-xl font-semibold">{certificate.title}</h3>
          <p className="mt-1 text-sm text-muted">{certificate.issuer}</p>
          <p className="mt-4 text-sm leading-6 text-muted">
            {certificate.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {isPdf ? (
              <a
                href={certificate.image}
                target="_blank"
                rel="noreferrer"
                className="button button-outline"
              >
                Open PDF <ExternalLink size={14} />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setPreview(certificate.image)}
                className="button button-outline"
              >
                View Certificate <Maximize2 size={14} />
              </button>
            )}

            {certificate.verificationUrl !== "#" ? (
              <a
                href={certificate.verificationUrl}
                target="_blank"
                rel="noreferrer"
                className="button button-outline"
              >
                Verify <ExternalLink size={14} />
              </a>
            ) : null}
          </div>
        </div>
      </article>

      <CertificateLightbox
        image={preview}
        title={certificate.title}
        onClose={() => setPreview(null)}
      />
    </>
  );
}