import { exhibitions } from "@/content/site";

export function ExhibitionTable() {
  return (
    <div className="table" role="table" aria-label="Exhibitions">
      <div className="table__row table__row--head" role="row">
        <span role="columnheader">Year</span>
        <span role="columnheader">Venue</span>
        <span role="columnheader">Exhibition</span>
      </div>
      {exhibitions.map((e) => (
        <div className="table__row" role="row" key={`${e.year}-${e.title}`}>
          <span role="cell">{e.year}</span>
          <span role="cell">{e.venue}</span>
          <span role="cell">
            {e.title}
            {e.note && <em>{e.note}</em>}
          </span>
        </div>
      ))}
    </div>
  );
}
