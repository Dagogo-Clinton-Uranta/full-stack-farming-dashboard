import { Helmet } from 'react-helmet-async';
// @mui
import { styled } from '@mui/material/styles';
import { Link, Container, Typography, Divider, Stack, Button } from '@mui/material';
// hooks
import useResponsive from '../hooks/useResponsive';

import IMG from '../assets/images/loginbg.jpeg';
import BONLOGO from '../assets/images/logo.png';
import LoginForm from 'src/components/login/LoginForm';
import { useNavigate } from 'react-router-dom';
import { FaArrowCircleLeft } from "react-icons/fa";
import { fetchAllAdmins } from 'src/redux/actions/group.action';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

// ----------------------------------------------------------------------

const StyledRoot = styled('div')(({ theme }) => ({
  backgroundColor: 'white',
  [theme.breakpoints.up('md')]: {
    display: 'flex',
  },
}));

const StyledSection = styled('div')(({ theme }) => ({
  width: '100%',
  maxWidth: 980,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  boxShadow: theme.customShadows.card,
  backgroundColor: theme.palette.background.default,
  backgroundImage: `url(${IMG})`,
  backgroundSize: '100% 100%', 
  objectFit: 'cover',
  backgroundPosition: 'center',
}));


const StyledContent = styled('div')(({ theme }) => ({
  maxWidth: 480,
  margin: 'auto',
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  flexDirection: 'column',
  padding: theme.spacing(12, 0),
  //scale:"1.2"
}));

// ----------------------------------------------------------------------

export default function LoginPage() {
  const mdUp = useResponsive('up', 'md');
  const navigate = useNavigate()
  const dispatch = useDispatch()

  useEffect(()=>{

    dispatch(fetchAllAdmins())
  },[])

  const cardSorter = (arrayOfCards) => {

     //we make a copy of the array so as not to mutate the original array
      const  copyOfArray = [...arrayOfCards]
  
     //we try to sort the array to show 2,3,5,6,8, Jack , Queen , King  
        
     
  //since it is an combination of numbers and letters, but we know order 
  //as it is order in card game, we can have a correct order array
  //then we sort any input by comparing it to correct order
     const correctOrder = [1,2,3,4,5,6,7,8,9,10,"Jack","Queen","King"]
     
       const sortedArray = copyOfArray.sort((a,b)=>(
        correctOrder.indexOf(a) - correctOrder.indexOf(b)
       ))



      console.log(sortedArray)

       return sortedArray
  }

  cardSorter([  "Queen",2,3,"King",5,6,8,"Queen", "Jack" ,"Jack" , "King"])

  return (
    <>
      <Helmet>
        <title> UfarmX</title>
      </Helmet>

      <StyledRoot style={{ flexDirection: 'row-reverse' }}>
        {/*mdUp && ( //THE PICTURE USED TO BE HERE, SO COMMENT IT OUT IF YOU NEED
           <StyledSection style={{ border: '0px solid green', flex: 2 }}>
       </StyledSection>
        )*/}

        <Container maxWidth="sm" style={{ border: '0px solid red', flex: 2 }}>
          
        {/*<div  onClick ={()=>{navigate('/')}} style={{fontSize:"2rem",color:"white",fontWeight:"900",color:"#21712E",position:"absolute",top:"1rem",left:"1rem",cursor:"pointer"}}>
        <FaArrowCircleLeft/>*/}

         {/*<div style={{ display: 'flex', justifyContent: 'center', marginBottom: '50px' }}>
          <img src={BONLOGO} width="160" height="160" />
      </div>*/}
       
      {/*</div>*/}
          
          
          
          <StyledContent>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '50px',position:"relative" }}>
           {<img style={{position:"absolute",top:"-8rem"}} src={BONLOGO} width="240" height="75" />}
          </div>
           
            {/*<Typography variant="h4" gutterBottom>
              Super Admin
            </Typography>*/}
           
           
            <LoginForm />

            {/* <center>
            <Typography variant="body2" sx={{ mt: 2,scale:"1.2" }}>
              Don’t have an account yet? {''}
              <Link href='/register' variant="subtitle2"> <span style={{ color:"blue",textDecoration:"underline" }} >Register Here.</span> </Link>
            </Typography>
          </center> */}


            {/* <Divider sx={{ my: 3 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                OR
              </Typography>
            </Divider> */}
          </StyledContent>
        </Container>
      </StyledRoot>
    </>
  );
}
