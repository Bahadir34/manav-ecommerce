import { FC } from "react";
import { FaLeaf } from "react-icons/fa";
interface Prop {
  isOrganic: boolean;
}

const OrganicBadge: FC<Prop> = ({ isOrganic }) => {
  return (
    isOrganic && (
      <div className="absolute top-2 left-2 bg-green-600 text-white text-xs py-1 px-2 rounded-full flex items-center gap-2">
        <FaLeaf />
        <span>Organik</span>
      </div>
    )
  );
};

export default OrganicBadge;
