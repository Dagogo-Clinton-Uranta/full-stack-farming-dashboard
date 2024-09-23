// component
import { useSelector } from 'react-redux';



// const icon = (name) => <SvgColor src={`/assets/icons/${name}.png`} sx={{ width: 1, height: 1 }} />;
const icon = (name) => <img src={`/assets/icons2/${name}.png`} sx={{ width: 1, height: 1 }} />;



const agentConfig = [
  {
    title: 'Dashboard',
    path: '/dashboard/home',
    icon: icon('dashboard'),
  },
  {
    title: 'Farmers',
    
    path: `/dashboard/all-farmers-one-agent`,
    icon: icon('teacher'),
  },
 
 
 
 
  {
    title: 'Containers',
     path: '/dashboard/containers',
    //path: '#',
    icon: icon('settings'),
  },

  {
    title: 'Logout',
   path: '/logout',
   
    icon: icon('logout'),
  },
];

export default agentConfig;
