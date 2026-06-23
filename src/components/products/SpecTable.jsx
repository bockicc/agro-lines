export default function SpecTable({ specs }) {
  if (!specs?.length) return null;

  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-200">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-brand-blue-100">
            {specs[0].map((header) => (
              <th
                key={header}
                className="px-4 py-3 text-left font-semibold text-brand-blue-900 whitespace-nowrap"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {specs.slice(1).map((row, i) => (
            <tr
              key={i}
              className="border-t border-neutral-200 hover:bg-neutral-50 transition-colors"
            >
              {row.map((cell, j) => (
                <td
                  key={j}
                  className="px-4 py-3 text-neutral-700 tabular-nums"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
