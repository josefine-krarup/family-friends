import Image from "next/image";
import { FaRegStar } from "react-icons/fa";
import Link from "next/link";

const Card = ({ id, breedGroup, origin, image }) => {
  return (
    <div className="w-57 bg-gray-100 rounded-3xl shadow-md overflow-hidden m-4">
      <div className="relative">
        <Link href={`/detailview/${id}`}>
          <Image src={image} alt="Cat" width={300} height={200} className="w-full h-48 object-cover" />
        </Link>
        <div className="absolute top-3 right-3 bg-white/40 backdrop-blur-md p-2 rounded-full">
          <FaRegStar />
        </div>
      </div>

      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800">{breedGroup}</h2>
        <p className="text-gray-400 text-sm">{origin}</p>
      </div>
    </div>
  );
};

export default Card;
