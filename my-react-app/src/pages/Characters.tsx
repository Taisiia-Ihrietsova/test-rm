import { useQuery } from "@apollo/client/react";
import { useSearchParams } from "react-router-dom";
import { GET_CHARACTERS } from "../graphql/characters";
import CharacterCard from "../components/cards/CharacterCard";
import Loader from "../components/Loader";
import Pagination from "../components/Pagination";

interface CharacterListItem {
  id: string;
  name: string;
  status: string;
  origin: {
    name: string;
  };
  image: string;
}

interface CharactersInfo {
  pages: number;
}

interface GetCharactersData {
  characters: {
    info: CharactersInfo;
    results: CharacterListItem[];
  };
}

interface GetCharactersVars {
  page: number;
}

export default function Characters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page") ?? 1);

  const { data, loading, error } = useQuery<
    GetCharactersData,
    GetCharactersVars
  >(GET_CHARACTERS, {
    variables: { page },
  });

  if (loading) return <Loader />;

  if (error) {
    return (
      <p className="py-6 text-red-500">
        Error loading characters
      </p>
    );
  }

  if (!data?.characters.results.length) {
    return (
      <p className="py-6 text-gray-500">
        No characters found
      </p>
    );
  }

  return (
    <div className="py-6">
      <h1 className="text-2xl font-bold mb-6">
        Characters
      </h1>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {data.characters.results.map((char) => (
          <CharacterCard
            key={char.id}
            character={char}
          />
        ))}
      </div>

      <Pagination
        page={page}
        pages={data.characters.info.pages}
        onChange={(newPage) => {
          setSearchParams({ page: String(newPage) });
        }}
      />
    </div>
  );
}
