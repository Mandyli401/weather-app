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

    const artistry =
    "Sabrina Carpenter's artistry encompasses her songwriting, which blends pop with personal storytelling to connect with her audience, and her carefully constructed public persona.";

    const Musical =
    "Her music has evolved to incorporate personal storytelling and a blend of pop with witty and flirty elements, exemplified in her viral Nonsense Outros.";

    const personalTexts = [
    "Visual Identity: Carpenter cultivates a distinctive persona through her fashion, including staples like baby blue, miniskirts, and platform boots, creating a recognizable brand.",
    "Social Media: Engagement She actively uses social media platforms to share glimpses of her personal life and artwork, fostering a connection and engaging with her fan base.",
    "Artwork & Themes: Her approach to artistry extends to defending her album artwork, as seen with the cover for Man's Best Friend, which she described as representing control and imperfection.",
    ];

    const images = [
    { imgsrc: "/assets/Artisty 2.avif", title: "Musical & Lyrical" },
    ];

    const imageList = [
    { src: "/assets/Sabrina-Carpenter-album-backlash.jpg", alt: "Career 1" },
    ];

    return (
        <>
            <div className="m-6">
                <Header title={"Artistry"} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 items-center bg-pink-100 px-6 py-10">
                <div className="md:m-8">
                <Subheading title={"Relatable Storytelling Evolution of Sound"} />
                <Text bodytext={artistry} />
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
                <Subheading title={"Musical & Lyrical"} />
                <Text bodytext={Musical} />
                <div className="flex justify-center">
                    <Parallax speed={8}>
                    <Card imgsrc={images[0].imgsrc} title={images[0].title} />
                    </Parallax>
                </div>
            </div>
            <div className="grid w-full p-4">
                <div className="w-full max-w-[700px] text-left ml-auto">
                <Subheading title={"Personal & Visual"} />
                {personalTexts.map((text, index) => (
                    <Text key={index} bodytext={text} />
                ))}
                </div>
            </div>
            <div className="grid grid-cols-2">
                <div className="ml-8 text-left">
                    <Link href="/">
                        <button className="bg-pink-100 text-pink-400 px-6 py-3 rounded-lg mb-8 md:m-8
                                shadow-md transition duration-100 ease-in-out font-[montserrat]
                                transform hover:scale-105 hover:bg-pink-900">
                                Back
                        </button>
                    </Link>
                </div>
                <div className="mr-8 text-right">
                    <Link href="/Musicalstyles">
                        <button className="bg-pink-100 text-pink-400 px-6 py-3 rounded-lg mb-8 md:m-8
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