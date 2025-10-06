"use client"

import { Geist, Geist_Mono } from "next/font/google";
import { Montserrat } from 'next/font/google'
import { Archivo_Black } from "next/font/google";
import { ParallaxProvider } from "react-scroll-parallax";
import "./globals.css";
import Nav from "./components/Card/nav";
import Footer from "./components/Footer";

const archivoBlack = Archivo_Black({
  subsets: ['latin'],
  weight: '400', // Archivo Black only comes in 400
  variable: '--font-archivo-black',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '600', '700'], // Add any weights you need
  variable: '--font-montserrat',
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={` ${geistSans.variable} ${geistMono.variable} ${archivoBlack.variable} ${montserrat.variable} antialiased`}
      >
        <Nav/>
        <ParallaxProvider>
          {children}
        </ParallaxProvider>
        <Footer/>
      </body>
    </html>
  );
}
