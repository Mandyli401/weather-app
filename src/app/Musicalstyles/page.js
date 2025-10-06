"use client";

import { useState } from "react"
import Header from '../components/Header/';
import Subheading from '../components/Subheading';
import Text from '../components/Text';
import Image from 'next/image';
import Card from '../components/Card/index';
import Link from 'next/link';
import { Parallax } from "react-scroll-parallax";

export default function Artistry() {
    const [isOpen, setIsOpen] = useState(false)
    
    const handleClick = () =>{
        setIsOpen(!isOpen)
    }

    const Musicalstyle =
    "Carpenter is known for experimenting with a wide range of genres, often blending them within a single project. ";

    const Influences =
    "R&B, Synth-Rock, Folk-Pop & Country, Disco & Nu-Disco";

    const keyCharacteristics = [
    "Post-Singular Era: Her music after Singular: Act I introduced trap, hip-hop, and dance-pop influences.",
    "Short n' Sweet Variety: Her 2024 album, Short n' Sweet, exemplifies her genre-hopping by featuring disco, country, 2000s pop, and bluegrass.",
    "Distinctive Lyrical Voice: Despite her diverse musical palette, Carpenter's (lyrical perspective) remains a unifying element, with themes that tell her personal stories.",
    ];

    const images = [
    { imgsrc: "/assets/influence2.webp", title: "Espresso" },
    ];

    const imageList = [
    { src: "/assets/influences.jpg", alt: "Post-Singular Era" },
    ];

    return (
        <>
            <div className="m-6">
                <Header title={"Musical styles"} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 items-center bg-pink-100 px-6 py-10">
                <div className="md:m-8">
                <Subheading title={"Genre-Bending Post-Singular Era"} />
                <Text bodytext={Musicalstyle} />
                </div>
                <div className="px-4 w-full mx-auto flex justify-center">
                {imageList.map((img, index) => (
                    <div key={index} className="w-full sm:max-w-[400px] md:max-w-[600px]">
                    <Image
                        src={img.src}
                        alt={img.alt}
                        width={1024}
                        height={1920}
                        style={{ borderRadius: '1.5rem' }}
                    />
                    </div>
                ))}
                </div>
            </div>
            <div className="mx-8 pt-6 text-center max-w-prose md:mx-auto">
                <Subheading title={"Influences"} />
                <Text bodytext={Influences} />
                <div className="flex justify-center">
                    <Parallax speed={8}>
                    <Card imgsrc={images[0].imgsrc} title={images[0].title} />
                    </Parallax>
                </div>
            </div>
            <div className="grid w-full p-4">
                <div className="w-full max-w-[700px] text-left ml-auto">
                <Subheading title={"Key Characteristics"} />
                {keyCharacteristics.map((text, index) => (
                    <Text key={index} bodytext={text} />
                ))}
                </div>
            </div>
            <div className="text-center">
                <Link href="/artistry">
                    <button className="bg-pink-100 text-pink-400 px-6 py-3 rounded-lg mb-8 md:m-8
                            shadow-md transition duration-100 ease-in-out font-[montserrat]
                            transform hover:scale-105 hover:bg-pink-900">
                            Back
                    </button>
                </Link>
            </div>
        </>
    );
}