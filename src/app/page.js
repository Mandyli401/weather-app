"use client";

import { useState } from "react"
import Header from "./components/Header";
import Subheading from "./components/Subheading";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Text from "./components/Text";
import { Parallax } from "react-scroll-parallax";
import SimpleParallax from "simple-parallax-js/";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false)
  
  const handleClick = () =>{
    setIsOpen(!isOpen)
  }

  const images = [
    { imgsrc: "/assets/album 1.jpg", title: "Man’s Best Friend" },
    { imgsrc: "/assets/album 2.jpg", title: "Manchild" },
    { imgsrc: "/assets/Album 3.webp", title: "Short n' Sweet" },
  ];

  const imageList = [
  { src: "/assets/p1.webp", alt: "Career 1" },
  { src: "/assets/p2.webp", alt: "Career 2" },
  { src: "/assets/p3.jpg", alt: "Career 3" },
  { src: "/assets/11_November_2024-Feature1_main.jpg", alt: "Career 4" },
  ];

  const about =
    "Sabrina Annlynn Carpenter (born May 11, 1999) is an American singer, songwriter, and actress. She first gained prominence starring on the Disney Channel series Girl Meets World (2014–2017). She signed with the Disney-owned Hollywood Records and achieved limited success with studio albums Eyes Wide Open (2015), Evolution (2016), Singular: Act I (2018), and Singular: Act II (2019).";
  const career =
    "Sabrina Carpenter cites Madonna, Britney Spears, Mariah Carey, Aguilera, Rihanna, Swift, Lorde, Beyoncé, Aretha Franklin, Whitney Houston, and Etta James as influences, highlighting Aguilera’s “Beautiful” and Swift’s performances as inspirations.";


  return (
    <>
      <div className="m-6">
        <Header title={"Sabrina Carpenter"} />
      </div>
      <main className="mx-auto lg:px-8  bg-pink-100">
        <section
          className="
            rounded-3xl
            flex flex-col items-center gap-6
            md:grid md:grid-cols-3 md:p-8
            lg:gap-12 lg:items-center lg:px-10 lg:py-12">
          <Parallax speed={-5}>
            <div className="flex justify-center items-center md:col-span-1 lg:col-span-1">
              <Card imgsrc={images[0].imgsrc} title={images[0].title} />
            </div>
          </Parallax>
            <div className="flex flex-col gap-6 justify-center md:col-span-1 lg:col-span-1">
              <Parallax speed={1}><Card imgsrc={images[1].imgsrc} title={images[1].title} /></Parallax>
              <Parallax speed={-2}><Card imgsrc={images[2].imgsrc} title={images[2].title} /></Parallax>
            </div>
            <Parallax speed={1}>
              <div className="m-4 flex flex-col justify-center md:col-span-1 lg:col-span-1">
                <Subheading title={"About"} />
                <Text bodytext={about} />
              </div>
            </Parallax>
        </section>
      </main>
      <div className="mx-8 mt-6 text-center md:mx-auto">
        <Subheading title={"Career"} />
        <Text bodytext={career} />
        <div className="mb-10 mx-auto px-12 grid grid-cols-1 sm:grid-cols-2 gap-4 md:w-[800px] lg:w-[900px]">
          {imageList.map((img, index) => (
            <SimpleParallax key={index} className="rounded-xl object-cover w-full h-auto">
              <Image
                src={img.src}
                alt={img.alt}
                width={1024}
                height={1920}
              />
            </SimpleParallax>
          ))}
        </div>
        <div>
          <Link href="/artistry">
            <button className="bg-pink-100 text-pink-400 px-6 py-3 rounded-lg mb-8
                    shadow-md transition duration-100 ease-in-out font-[montserrat]
                    transform hover:scale-105 hover:bg-pink-900">
                    Read more
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
