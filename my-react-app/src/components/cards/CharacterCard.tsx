import { Link } from "react-router-dom";

type Props = {
  character: {
    id: string;
    name: string;
    status: string;
    origin: { name: string };
    image: string;
  };
};

export default function CharacterCard({ character }: Props) {
  return (
    <Link
      to={`/characters/${character.id}`}
      className="border rounded-lg overflow-hidden hover:shadow-md transition"
    >
      <img
        src={character.image}
        alt={character.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-3">
        <h2 className="font-semibold">{character.name}</h2>
        <p className="text-sm text-gray-500">
          {character.origin.name}
        </p>
        <p className="text-sm">
          Status: {character.status}
        </p>
      </div>
    </Link>
  );
}
