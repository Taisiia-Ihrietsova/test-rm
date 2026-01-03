import { Link } from "react-router-dom";
import placeholder from "../../assets/rick-and-morty.png";

type Props = {
  episode: {
    id: string;
    name: string;
    air_date: string;
  };
};

export default function EpisodeCard({ episode }: Props) {
  return (
    <Link
      to={`/episodes/${episode.id}`}
      className="border rounded-lg overflow-hidden hover:shadow-md transition"
    >
      <img
        src={placeholder}
        alt={episode.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-3">
        <h2 className="font-semibold">{episode.name}</h2>
        <p className="text-sm text-gray-500">{episode.air_date}</p>
      </div>
    </Link>
  );
}
