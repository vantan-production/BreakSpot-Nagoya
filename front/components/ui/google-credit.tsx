"use client";
import { useTranslation } from "react-i18next";
import { type GooglePlace } from "../../api/google-place";

// Google の規約で必要な表示（情報の出典、写真の撮影者、Google マップへのリンク）
export function GoogleCredit({ place }: { place: GooglePlace }) {
  const { t } = useTranslation();
  const { photo } = place;

  return (
    <p className="mx-3 py-1 text-xs text-black/70 break-words">
      {photo?.author && (
        <>
          {t("photoBy")}:{" "}
          <ExternalLink href={photo.author_url}>{photo.author}</ExternalLink>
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
