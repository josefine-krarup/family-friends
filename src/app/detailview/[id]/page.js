import Image from "next/image";
import { FaRegStar } from "react-icons/fa";

const DetailView = async ({ params }) => {
  const { id } = await params;

  const response = await fetch(`https://api.thedogapi.com/v1/breeds/${id}`, {
    headers: {
      "x-api-key": process.env.API_KEY,
    },
  });
  const breed = await response.json();

  return (
    <div>
      <Image src={breed.image.url} alt="The dog" width={300} height={200} className="w-full p-4 object-cover rounded-4xl" />
      <h1 className="text-gray-900 text-3xl font-semibold mt-4 mb-4 ml-6">{breed.name}</h1>
      <div className="flex gap-4 p-4 ">
        <p className="px-6 py-2 rounded-full bg-blue-200 text-blue-800 font-medium">Confident</p>
        <p className="px-6 py-2 rounded-full bg-red-200 text-red-800 font-medium">Alert</p>
        <p className="px-6 py-2 rounded-full bg-green-200 text-green-800 font-medium">Playful</p>
        <p className="px-6 py-2 rounded-full bg-yellow-200 text-yellow-800 font-medium">Loyal</p>
      </div>
      <div>
        <h3 className="text-gray-400 mb-1 ml-4 mr-4">Breed description</h3>
        <p className="mb-4 ml-4 mr-4">{breed.description}</p>
      </div>
      <div>
        <h3 className="text-gray-400 mb-1 ml-4 mr-4">Breed history</h3>
        <p className="mb-4 ml-4 mr-4">{breed.history}</p>
      </div>
    </div>
  );
};

export default DetailView;
