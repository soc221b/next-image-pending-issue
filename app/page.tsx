import Image from "next/image";
import Example from './example.jpg';

export default function Home() {
  return (
    <main style={{ position: "relative", width: "4096px" }}>
      <Image
        src={Example}
        alt="Example Image"
        fill
        style={{ objectFit: "contain" }}
      />
    </main>
  );
}
