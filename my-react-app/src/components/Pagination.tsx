type Props = {
  page: number;
  pages: number;
  onChange: (page: number) => void;
};

export default function Pagination({ page, pages, onChange }: Props) {
  return (
    <div className="flex justify-center gap-4 mt-8">
      <button
        type="button"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className="px-4 py-2 border rounded disabled:opacity-50"
      >
        Prev
      </button>

      <span>
        {page} / {pages}
      </span>
      <button
        type="button"
        disabled={page === pages}
        onClick={() => onChange(page + 1)}
        className="px-4 py-2 border rounded disabled:opacity-50"
      >
        Next
      </button>
     
    </div>
  );
}
