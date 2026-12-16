"use client";
import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { type GooglePlace } from "../../api/google-place";

// Google の規約で必要な表示（情報の出典、写真の撮影者、Google マップへのリンク）
export function GoogleCredit({ place }: { place: GooglePlace }) {
  const { t } = useTranslation();
  const { photo } = place;
  const authors = photo?.authors.filter((author) => author.name) ?? [];

  return (
    <p className="mx-3 py-1 text-xs text-black/70 break-words">
      {authors.length > 0 && (
        <>
          {t("photoBy")}:{" "}
          {authors.map((author, index) => (
            <Fragment key={index}>
              {index > 0 && ", "}
              <ExternalLink href={author.url}>{author.name}</ExternalLink>
            </Fragment>
          ))}
          {" ・ "}
        </>
      )}
      <ExternalLink href={photo?.maps_url ?? place.maps_url}>
        <span translate="no">Google Maps</span>
      </ExternalLink>
    </p>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href?: string | null;
  children: React.ReactNode;
}) {
  if (!href) return <>{children}</>;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline"
    >
      {children}
    </a>
  );
}

export default GoogleCredit;
