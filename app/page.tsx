import Image from "next/image";
import Example from './example.jpg';

export default function Home() {
  return (
    <Image
      src={Example}
      alt="Example Image"
      sizes="100vw"
    />
  );
}
