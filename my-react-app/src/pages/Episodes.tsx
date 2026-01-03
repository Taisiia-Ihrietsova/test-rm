import { useSearchParams } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { GET_EPISODES } from "../graphql/episodes";
import EpisodeCard from "../components/cards/EpisodeCard";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";



type Episode = {
  id: string;
  name: string;
  air_date: string;
  episode: string;
};

type EpisodesQueryData = {
  episodes: {
    info: {
      pages: number;
      next: number | null;
      prev: number | null;
    };
    results: Episode[];
  };
};

type EpisodesQueryVars = {
  page: number;
};



export default function Episodes() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page") ?? 1);

  const { data, loading, error } = useQuery<
    EpisodesQueryData,
    EpisodesQueryVars
  >(GET_EPISODES, {
    variables: { page },
  });

  if (loading) return <Loader />;
  if (error || !data) {
    return <p className="text-red-500">Something went wrong</p>;
  }

  return (
    <div className="py-6">
      <h1 className="text-2xl font-bold mb-6">Episodes</h1>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {data.episodes.results.map((episode) => (
          <EpisodeCard key={episode.id} episode={episode} />
        ))}
      </div>

      <Pagination
        page={page}
        pages={data.episodes.info.pages}
        onChange={(newPage) =>
          setSearchParams({ page: String(newPage) })
        }
      />
    </div>
  );
}
