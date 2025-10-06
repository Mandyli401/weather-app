export default function Card({ imgsrc, title }) {
  return (
    <div className="text-center font-[montserrat]">
        <div className="m-6 w-50 h-66 sm:w-56 sm:h-80 md:w-56 md:h-80 lg:w-76 lg:h-100 rounded-xl overflow-hidden mx-auto bg-white shadow-md">
          <img 
            className="w-full h-full object-cover"
            src={imgsrc} 
            alt={title}
          />
        </div>
      <p className="text-sm text-pink-800">{title}</p>
    </div>
  );
}
