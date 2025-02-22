const Banner = (props: any) => (
  <div className="py-6 w-full relative">
    <div className="relative">
      <img
        src={props.image}
        alt={props.imageAlt}
        className="w-full"
      />
      {/* 半透明黑色蒙版 */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center">
          Research Data Collaboration Web Catalogue
        </h1>
      </div>
    </div>
  </div>
);

export default Banner;