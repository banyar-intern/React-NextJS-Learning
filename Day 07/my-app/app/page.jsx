import SearchBar from "@/components/SearchBar";
import Image from "next/image";
export default function Home() {
  
  return (
    <div>
      <h1 className="font-extrabold text-2xl">Sever Component</h1>
      <p className="text-[#626262] mb-5">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe dolore
        earum nostrum impedit eligendi obcaecati alias voluptatibus eius est
        harum sunt praesentium eos ad, fuga, laboriosam libero? Natus similique
        tenetur soluta labore recusandae, voluptates dolore fugit pariatur quis
        laboriosam porro quam excepturi ea consectetur perferendis quidem
        accusantium eligendi impedit! Saepe nam consectetur laudantium
        recusandae at consequatur soluta, animi quidem accusantium, accusamus
        impedit unde maiores in, atque architecto reiciendis nostrum vitae
        pariatur. Magnam tempora quia itaque id laborum praesentium ipsa officia
        blanditiis dolorem possimus fugiat ipsam aliquam quos consequatur
        reiciendis eum dolor quo, distinctio nisi deleniti ex voluptas
        perferendis? Recusandae, laboriosam.
      </p>
      <p className="text-[#626262]">
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Autem,
        architecto, qui praesentium consequatur omnis minima possimus soluta est
        provident fuga quam! Aspernatur nostrum assumenda ipsum atque eos eum
        consequatur facilis labore sequi, iste, voluptatibus quaerat. Ratione
        aut eum eligendi aperiam quae animi ullam excepturi sint voluptatum,
        sunt at saepe et fuga, distinctio delectus odit? Adipisci, asperiores
        culpa cum doloribus corrupti ipsam maxime, libero placeat repudiandae
        aspernatur ratione magnam odio molestias accusamus earum perspiciatis
        obcaecati atque voluptatem amet. Tempora, dolore at odit asperiores
        saepe doloribus blanditiis iste labore esse deleniti! At provident
        perspiciatis deserunt quibusdam earum autem, similique illo temporibus
        numquam.
      </p>
      <div className="w-full h-96 rounded-xl my-10 relative overflow-hidden">
        <Image src="/bg.avif" layout="fill" objectFit="cover" alt="gradient" />
      </div>
    </div>
  );
}
