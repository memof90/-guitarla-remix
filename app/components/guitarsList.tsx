import type {
  GuitarProps,
  Guitars,
} from "~/interfaces/guitar.interface";
import Guitar from "./guitar";

const GuitarList = ({ guitar }: Guitars ) => {
  return (
    <>
      <h2 className="heading">About us Collection daily</h2>

      {guitar?.length && (
        <div className="guitarras-grid">
          {guitar?.map((guitar: GuitarProps) => (
            <Guitar key={guitar.id} guitar={guitar} />
          ))}
        </div>
      )}
    </>
  );
};

export default GuitarList;
