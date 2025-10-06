import Subheading from "../Subheading";

export default function Footer() {
    return(
        <footer className="border-t-2 border-pink-200 pb-6 md:mx-8 text-pink-900 font-[montserrat]">
            <Subheading title={"Contact me"} />
            <p className="px-8">Email: mlii0246@student.monash.edu</p>
            <div className="px-8 md:text-center mt-10">
                <p>This website was created by &copy;Man-Ting Li</p>
            </div>
        </footer>
    )
}