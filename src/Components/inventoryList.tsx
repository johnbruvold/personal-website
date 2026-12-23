interface Item {
  itemName: string;
  attribuites: Record<string, string>;
  description: string;
  image: string;
  /** "silhouette" for light logos on transparent; default is black line art */
  imageStyle?: "lineart" | "silhouette";
}
interface Props {
  items: Item[];
  selected: Item;
  onSelectItem: (item: Item) => void;
}
function InventoryList({ items, selected, onSelectItem }: Props) {
  return (
    <ul className="pip-scroll flex flex-col gap-0.5 overflow-y-auto pr-2" role="listbox">
      {items.map((item) => {
        const active = item.itemName === selected.itemName;
        return (
          <li
            key={item.itemName}
            role="option"
            aria-selected={active}
            tabIndex={-1}
            className={`flex cursor-pointer items-center gap-3 px-3 py-1.5 text-lg uppercase tracking-wide transition-colors duration-75 md:text-xl ${
              active
                ? "bg-pip text-screen [text-shadow:none] shadow-[0_0_14px_rgb(255_182_66/0.55)]"
                : "hover:bg-pip-faint"
            }`}
            onMouseEnter={() => onSelectItem(item)}
            onClick={() => onSelectItem(item)}
          >
            <span
              className={`inline-block size-2.5 shrink-0 ${
                active ? "bg-screen" : "border border-pip-dim"
              }`}
            />
            <span className="leading-tight">{item.itemName}</span>
          </li>
        );
      })}
    </ul>
  );
}
export default InventoryList;
export type { Item };
