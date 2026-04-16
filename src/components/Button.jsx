import { IoMdSearch } from "react-icons/io";

const Button_search = () => {
  return (
    <div>
      <form className="flex items-center gap-4 mx-4 mb-4">
        <button type="submit" className="flex items-center justify-center min-w-14 min-h-14 rounded-full bg-red-300">
          <IoMdSearch className="text-white text-2xl" />
        </button>

        <div className="w-full flex justify-center">
          <input type="search" name="query" placeholder="search breeds" className="w-full max-w-md px-6 py-4 rounded-full border border-gray-300 bg-gray-100 text-gray-500 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300" />
        </div>
      </form>
    </div>
  );
};

export default Button_search;
