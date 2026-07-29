import Image from "next/image";

export default function Home() {
  return (
    <main className="flex h-full min-h-[100dvh] w-full items-center justify-center bg-[#050608] p-0 m-0">
      <Image
        src="/landing-page.png"
        alt="The Breaker Invitational presented by CB Authentics — One weekend. Elite company. One champion."
        width={1024}
        height={683}
        priority
        className="h-auto w-full max-w-[1600px] object-contain lg:max-h-[100dvh]"
        sizes="(max-width: 1600px) 100vw, 1600px"
      />
    </main>
  );
}
