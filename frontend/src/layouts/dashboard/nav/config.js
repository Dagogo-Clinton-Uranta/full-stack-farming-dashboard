// component
import { FaChartBar, FaPerson } from 'react-icons/fa6';
import { useSelector } from 'react-redux';
import { PiShippingContainer } from "react-icons/pi";
import { FaHandHolding, FaWpforms } from "react-icons/fa";
import { FaPowerOff } from "react-icons/fa6";
import { MdDashboard } from "react-icons/md";
import { IoPerson } from "react-icons/io5";
import { MdLogout } from "react-icons/md";
import { AiOutlineForm } from "react-icons/ai";
import { RiAdminFill } from 'react-icons/ri';
import { GiCorn } from 'react-icons/gi';
import { CiShop } from 'react-icons/ci';
import { TbLogs } from "react-icons/tb";



// const icon = (name) => <SvgColor src={`/assets/icons/${name}.png`} sx={{ width: 1, height: 1 }} />;
const icon = (name) => <img src={`/assets/icons2/${name}.png`} sx={{ width: 1, height: 1 }} />;



const navConfig = [
  {
    title: 'Dashboard',
    path: '/dashboard/home',
    icon: /*icon('dashboard')*/<MdDashboard />,
  },
  {
    title: 'Retailers',
    path: '/dashboard/retailers',
    icon: <CiShop /> /*icon('report')*/,
  },
  {
    title: 'Farmers',
    
    path: `/dashboard/farmers`,
    icon:<IoPerson />/*icon('teacher')*/,
  },

  {
    title: 'Requests',
    path: '/dashboard/requests',
    icon: <FaHandHolding />/*icon('report')*/,
  },
  {
    title: 'Admins',
    path: '/dashboard/admins',
    icon: <RiAdminFill /> ,
  },
  {
    title: 'Agents',
    path: '/dashboard/deposits',
    icon: <FaPerson/> /*icon('student')*/,
  },

 
    {
    title: 'Prices',
    path: '/dashboard/products',
    icon: <GiCorn />,
  },

  {
    title: 'Responses',
    path: '/dashboard/responses',
    icon: <FaWpforms /> /*icon('report')*/,
  },
 

  {
    title: 'Forms',
    path: '/dashboard/forms',
    icon: <AiOutlineForm /> /*icon('report')*/,
  },
 
  {
    title: 'Containers',
     path: '/dashboard/containers',
    //path: '#',
    icon:<PiShippingContainer /> /*icon('settings')*/,
  },
  {
    title: 'Market Insights',
     path: '/dashboard/market-insights',
    //path: '#',
    icon:<FaChartBar /> /*icon('settings')*/,
  },
  {
    title: 'Logs',
     path: '/dashboard/logs',
    //path: '#',
    icon:<TbLogs />/*icon('settings')*/,
  },
  {
    title: 'Settings',
     path: '/dashboard/settings',
    //path: '#',
    icon:icon('settings'),
  },

 
];

export default navConfig;
