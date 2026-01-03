import { useParams } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { GET_CHARACTER } from "../graphql/characters";
import Loader from "../components/Loader";
// import { Helmet } from "react-helmet-async";

interface Episode {
  id: string;
  name: string;
  air_date: string;
}

interface Character {
  id: string;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
  origin: { name: string };
  location: { name: string };
  episode: Episode[];
}

interface GetCharacterData {
  character: Character | null;
}

interface GetCharacterVars {
  id: string;
}

export default function CharacterDetails() {
  const { id } = useParams<{ id: string }>();

  const { data, loading, error } = useQuery<
    GetCharacterData,
    GetCharacterVars
  >(GET_CHARACTER, {
    variables: { id: id! },
    skip: !id,
  });

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="py-6 text-red-500">
        Failed to load character
      </div>
    );
  }

  if (!data || !data.character) {
    return (
      <div className="py-6 text-gray-500">
        No character found
      </div>
    );
  }

  const char = data.character;

  return (
    <div className="py-6">
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={char.image}
          alt={char.name}
          className="w-64 rounded"
        />

        <div className="space-y-1">
          <h1 className="text-3xl font-bold">{char.name}</h1>
          <p>Status: {char.status}</p>
          <p>Species: {char.species}</p>
          <p>Gender: {char.gender}</p>
          <p>Origin: {char.origin.name}</p>
          <p>Location: {char.location.name}</p>
        </div>
      </div>

      <h2 className="text-xl font-semibold mt-10 mb-4">
        Episodes
      </h2>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {char.episode.map((ep) => (
          <div
            key={ep.id}
            className="min-w-[200px] border rounded p-3"
          >
            <p className="font-medium">{ep.name}</p>
            <p className="text-sm text-gray-500">
              {ep.air_date}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}