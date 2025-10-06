export default function Header({title}) {
    return(
        <header className="mt-24 mb-10 text-center md:mt-26 md:mb-12 lg:mt-30 lg:mb-16">
            <h1 className="text-4xl md:text-6xl font-[Archivo_Black] text-pink-900">{title}</h1>
            <h2 className="p-6 lg:text-4xl font-bold text-pink-900 opacity-20 font-[montserrat]">Singer ＆ Songwriter</h2>
        </header>
    )
}