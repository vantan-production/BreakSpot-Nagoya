import Image from "next/image";

type Props = {
  src?: string;
  alt: string;
  className?: string;
};

// 親要素いっぱいに店舗写真を表示する（親に relative と大きさの指定が必要）。
// 写真が登録されていない店舗は、ロゴを薄く表示する。
export function ShopImage({ src, alt, className = "" }: Props) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`absolute inset-0 flex items-center justify-center bg-white ${className}`}
      >
        <img
          src="/break-spot-nagoya.png"
          alt=""
          className="w-3/5 max-w-20 opacity-60"
        />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="180px"
      className={`object-cover ${className}`}
    />
  );
}

export default ShopImage;
