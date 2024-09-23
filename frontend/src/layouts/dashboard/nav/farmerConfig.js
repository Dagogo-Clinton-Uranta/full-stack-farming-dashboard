// component
import { useSelector } from 'react-redux';



// const icon = (name) => <SvgColor src={`/assets/icons/${name}.png`} sx={{ width: 1, height: 1 }} />;
const icon = (name) => <img src={`/assets/icons2/${name}.png`} sx={{ width: 1, height: 1 }} />;



const agentConfig = [
  {
    title: 'Dashboard',
    path: '/dashboard/home-farmer',
    icon: icon('dashboard'),
  },
  {
    title: 'Products',
    
    path: `/dashboard/farmer-products`,
    icon: icon('teacher'),
  },


  {
    title: 'Deposits',
    
    path: `/dashboard/deposits-farmer`,
    icon: icon('student'),
  },
 
 
 
 
  {
    title: 'Settings',
     path: '/dashboard/farmer-settings',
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
