import { useParams, Link } from "react-router-dom";
import placeholder from "../assets/rick-and-morty.png";
import Loader from "../components/Loader";
import { GET_EPISODE } from "../graphql/episodes";
import { useQuery } from "@apollo/client/react";


export default function EpisodeDetails() {
  const { id } = useParams();

  const { data, loading, error } = useQuery(GET_EPISODE, {
    variables: { id },
  });

  if (loading) return <Loader />;
  if (error) return <p>Error</p>;

  const ep = (data as any).episode;

  return (
    <div className="py-6">
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={placeholder}
          alt={ep.name}
          className="w-full md:w-72 rounded object-cover"
        />

        <div className="flex-1">
          <h1 className="text-3xl font-bold">{ep.name}</h1>
          <p className="mt-2 text-gray-600">
            Air date: <span className="font-medium">{ep.air_date}</span>
          </p>
          <p className="text-gray-600">
            Code: <span className="font-medium">{ep.episode}</span>
          </p>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="border rounded p-3">
              <p className="text-xs text-gray-500">Episode title</p>
              <p className="font-medium">{ep.name}</p>
            </div>
            <div className="border rounded p-3">
              <p className="text-xs text-gray-500">Release date</p>
              <p className="font-medium">{ep.air_date}</p>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-semibold mt-10 mb-4">Characters</h2>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {ep.characters.map((ch: any) => (
          <Link
            key={ch.id}
            to={`/characters/${ch.id}`}
            className="min-w-[180px] border rounded-lg overflow-hidden hover:shadow-md transition"
          >
            <img
              src={ch.image}
              alt={ch.name}
              className="w-full h-32 object-cover"
            />
            <div className="p-3">
              <p className="font-medium">{ch.name}</p>
              <p className="text-sm text-gray-500">{ch.status}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
