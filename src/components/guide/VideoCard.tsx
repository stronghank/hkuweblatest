interface VideoCardProps {
  title: string;
  subtitle: string;
  description: string;
  videoUrl: string;
  duration: string;
  updated: string;
}

const VideoCard: React.FC<VideoCardProps> = ({
  title,
  subtitle,
  description,
  videoUrl,
  duration,
  updated,
}) => {
  return (
    <div className="overflow-hidden rounded-lg shadow-md bg-white">
      <div className="px-8 py-4 bg-gradient-to-r from-teal-500 to-teal-600 ">
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-sm opacity-80">{subtitle}</p>
      </div>
      <div className="p-6">
        <div className="aspect-w-16 aspect-h-9 bg-gray-100 rounded-lg overflow-hidden">
          <video controls className="w-full h-full object-cover">
            <source src={videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <p className="mt-4 text-sm text-gray-600">{description}</p>
        <div className="mt-4 flex items-center">
          <span className="text-xs text-gray-500 mr-4">
            Duration: {duration}
          </span>
          <span className="text-xs bg-teal-100 text-teal-800 px-2 py-1 rounded">
            Updated: {updated}
          </span>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
