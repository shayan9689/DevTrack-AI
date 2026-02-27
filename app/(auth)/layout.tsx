import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden p-4 sm:p-6">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/auth-bg.png')" }}
      />
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/55" aria-hidden />
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        <Image
          src="/logo.png"
          alt="DevTrack AI"
          width={120}
          height={120}
          className="mb-6 rounded-2xl object-contain drop-shadow-lg"
          priority
        />
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
