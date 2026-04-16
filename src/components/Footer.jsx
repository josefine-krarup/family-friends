import { FaRegStar } from "react-icons/fa";
import { FaHouse } from "react-icons/fa6";
import { IoIosText } from "react-icons/io";
import { IoMdPerson } from "react-icons/io";

const Footer = () => {
  return (
    <div className="fixed bottom-0 left-0 w-full flex justify-center">
      <div className="w-[95%] max-w-md bg-white/80 backdrop-blur-lg rounded-3xl shadow-lg flex justify-around items-center py-6">
        <FaHouse className="text-gray-400 text-xl" />
        <FaRegStar className="text-gray-400 text-xl" />
        <IoIosText className="text-gray-400 text-xl" />
        <IoMdPerson className="text-gray-400 text-xl" />
      </div>
    </div>
  );
};

export default Footer;
