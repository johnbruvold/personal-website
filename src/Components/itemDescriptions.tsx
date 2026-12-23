import type { Item } from "./inventoryList";

const LABELS: Record<string, string> = {
  NAME: "Name",
  YR: "Year",
  WHERE: "Location",
  LOC: "Location",
  START: "Start",
  END: "End",
  POS: "Position",
  WHEN: "Date",
  TYPE: "Type",
  LNK: "Link",
};

interface Props {
  item: Item;
}
function ItemDescription({ item }: Props) {
  const attrs = Object.entries(item.attribuites);
  return (
    <div key={item.itemName} className="boot flex h-full min-h-0 flex-col gap-4">
      <div className="flex shrink-0 justify-center">
        <img
            className={`h-40 w-auto object-contain md:h-[30vh] ${item.imageStyle ?? "lineart"}`}
            src={`/${item.image}`}
            alt=""
          />
      </div>

      {attrs.length > 0 && (
        <dl className="grid shrink-0 grid-cols-1 gap-1 sm:grid-cols-2">
          {attrs.map(([attr, value]) => (
            <div
              key={attr}
              className="flex items-baseline justify-between gap-4 bg-pip-faint px-3 py-1 uppercase"
            >
              <dt className="shrink-0 text-pip-dim">{LABELS[attr] ?? attr}</dt>
              <dd className="min-w-0 text-right break-words">
                {attr === "LNK" ? (
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={value}
                    className="underline decoration-dotted underline-offset-4 hover:bg-pip hover:text-screen hover:[text-shadow:none]"
                  >
                    [ OPEN ▸ ]
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <div className="pip-scroll min-h-0 flex-1 overflow-y-auto border-t border-pip-dim pt-3 pr-2">
        <p className="text-left text-base leading-relaxed md:text-lg">
          {item.description}
          <span className="cursor" />
        </p>
      </div>
    </div>
  );
}
export default ItemDescription;
