import { Link, NavLink } from "react-router-dom";
import logo from "../image/Logo.png";

export const Nav = () => {
  return (
    <div className="flex w-11/12 justify-between items-center py-5 mx-auto">
      <img  className="w-30 h-17" src={logo} alt="logo" />
      <ul className="flex gap-4 text-xl text-[#F0A500]">
        <li className=" hover:text-white cursor-pointer">
          <Link to="/home"> home </Link>
        </li>
        <li className=" hover:text-white cursor-pointer">
            <NavLink to="/programmes " >programmes</NavLink>
        </li>
        <li className=" hover:text-white cursor-pointer">
          <Link to="/artiste">artiste</Link>
        </li>
        <li className=" hover:text-white cursor-pointer">
          <Link to="/planning">mon planning</Link>
        </li>
        <li className=" hover:text-white cursor-pointer">
          <Link to="/passeport">mon passeport</Link>
        </li>
      </ul>
    </div>
  );
};
