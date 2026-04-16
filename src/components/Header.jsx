import { IoMdNotificationsOutline } from "react-icons/io";

const Header = () => {
  return (
    <div className="flex justify-between px-5 font-bold text-2xl mb-10 mt-4">
      <h1>FamilyFriends</h1>
      <IoMdNotificationsOutline size={30} />
    </div>
  );
};

export default Header;
