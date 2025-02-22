const Banner = (props: any) => (
  <div className="py-6 w-full relative">
    <div className="relative">
      <img
        src={props.image}
        alt={props.imageAlt}
        className="w-full"
      />
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
    </div>
  </div>
);

export default Banner;