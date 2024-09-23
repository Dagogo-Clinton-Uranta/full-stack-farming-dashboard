// component
import { useSelector } from 'react-redux';



// const icon = (name) => <SvgColor src={`/assets/icons/${name}.png`} sx={{ width: 1, height: 1 }} />;
const icon = (name) => <img src={`/assets/icons2/${name}.png`} sx={{ width: 1, height: 1 }} />;



const navConfig = [
  {
    title: 'Dashboard',
    path: '/dashboard/home',
    icon: icon('dashboard'),
  },
  {
    title: 'Farmers',
    
    path: `/dashboard/products`,
    icon: icon('teacher'),
  },
  {
    title: 'Agents',
    path: '/dashboard/deposits',
    icon: icon('student'),
  },
 
  {
    title: 'Responses',
    path: '/dashboard/responses',
    icon: icon('report'),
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

export default navConfig;
