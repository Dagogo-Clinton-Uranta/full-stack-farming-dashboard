// component
import { FaPerson } from 'react-icons/fa6';
import { useSelector } from 'react-redux';



// const icon = (name) => <SvgColor src={`/assets/icons/${name}.png`} sx={{ width: 1, height: 1 }} />;
const icon = (name) => <img src={`/assets/icons2/${name}.png`} sx={{ width: 1, height: 1 }} />;



const agentConfig = [
  {
    title: 'Dashboard',
    path: '/dashboard/home-agent',
    icon: icon('dashboard'),
  },
  {
    title: 'Farmers',
    
    path: `/dashboard/all-farmers-one-agent`,
    icon:<FaPerson/> /*icon('teacher')*/,
  },
 

  {
    title: 'Containers',
     path: '/dashboard/containers',
    //path: '#',
    icon: icon('settings'),
  },

];

export default agentConfig;
