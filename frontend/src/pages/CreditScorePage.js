import { Helmet } from 'react-helmet-async';
import { Grid, Container, Typography, Paper, Button, MenuItem, FormControl, Select, Box, CircularProgress } from '@mui/material';
import { useEffect, useState } from 'react';
import { fCurrency, fNumber } from '../utils/formatNumber';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import EmptyRowCard from 'src/components/home/empty-row-card';
import SearchIcon from '@mui/icons-material/Search';
import { fetchUserData } from 'src/redux/actions/auth.action';
// @mui
import { useTheme, styled } from '@mui/material/styles';
import { fetchMyTransactions } from 'src/redux/actions/transaction.action';
import HomeCoolersCard from 'src/components/home/home-coolers-card';
import CustomSearchBar from 'src/components/global/CustomSearchBar';
import DashboardCard from 'src/components/home/dashboard-card';

import TeacherImg from '../assets/images/dashboard/teacher.png';
import StudentImg from '../assets/images/dashboard/student.png';


import { FaArrowDown, FaArrowDownLong, FaArrowUp, FaArrowUpLong, FaCartShopping } from 'react-icons/fa6';
import { GoPlusCircle } from 'react-icons/go';

import CheckCircleIcon from '@mui/icons-material/CheckCircle';




import CustomToggleSwitchVendors from 'src/components/buttons/CustomToggleSwitchVendors';
import { IoCheckmarkCircleOutline } from 'react-icons/io5';



const CHART_HEIGHT = 392;
const LEGEND_HEIGHT = 72;

const CHART_DATA = [50, 50];

export default function CreditScorePage() {
  const theme = useTheme();


  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { loggedInFarmer } = useSelector((state) => state.group);
 
 // useEffect(()=>{
//
 //  if(!user || user && !user.user_id){
 //   navigate('/login')
 //  }
//
 // },[user])

 
  const[farmersFromDB,setFarmersFromDB] = useState([
   // {
   // img:tomato, crop:"Tomato",  id:"0", depositDate:"May 18, 2025",qualityGrade:"Grade A",status:"In Storage",quantity:"500 Kg"
   // },
   // {
   //     img:maize, crop:"Maize",  id:"1",  depositDate:"May 18, 2025",qualityGrade:"Grade A",status:"In Storage",quantity:"250 Kg"
   // },
   //  {
   //     img:cucumber,  crop:"Cucumber", id:"2", depositDate:"May 18, 2025",qualityGrade:"Grade B",status:"In Storage",quantity:"500 Kg"
   // },
   // {
   //     img:carrot,  crop:"Carrot", id:"3", depositDate:"May 20, 2025",qualityGrade:"Grade B",status:"In Storage",quantity:"250 Kg"
   // },
   // {
   //     img:bellpepper,  crop:"Bell Pepper", id:"4", depositDate:"May 21, 2025",qualityGrade:"Grade A",status:"In Storage",quantity:"500 Kg"
   // },
   // {
   //     img:potato,   crop:"Potato",id:"5", depositDate:"May 22, 2025",qualityGrade:"Grade A",status:"In Storage",quantity:"255 Kg"
   // },
   // {
   //     img:lemon,  crop:"Lemon",  id:"6",depositDate:"May 23, 2025",qualityGrade:"Grade B",status:"In Storage",quantity:"150 Kg"
   // },
   // {
   //     img:avocado,  crop:"Avocado", id:"7", depositDate:"May 24, 2025",qualityGrade:"Grade B",status:"In Storage",quantity:"100 Kg"
   // },
  ])
  const[loading,setLoading] = useState([])

  const[updatedCropDeposits,setUpdatedCropDeposits] = useState([])
  
  const[farmersAddedPerMonth,setFarmersAddedPerMonth] = useState([])
  const[allLandSize,setAllLandSize] = useState(0)
  const[totalLandForCurrentMonth,setTotalLandForCurrentMonth] = useState([])
  const[ loadedFarmersPerMonth,setLoadedFarmersPerMonth]= useState(false)

  const[agentsAddedPerMonth,setAgentsAddedPerMonth] = useState([])

  const [activeButton, setActiveButton] = useState('Fertilizers');

  const handleFertilizersClick = () => {
  setActiveButton('Fertilizers');
  };
  
  const handleSeedsClick = () => {
  setActiveButton('Seeds');
  };

  const handleEquipmentClick = () => {
    setActiveButton('Equipment');
    };

    const handleServicesClick = () => {
      setActiveButton('Services');
      };
  

  const { myGroups, isLoading,
    currentFarmersToDisplay,currentAgentsToDisplay,
    totalPagesFarmers,allFarmers,filteredFarmers,
    currentDepositsToDisplay,tablesSet
   } = useSelector((state) => state.group);
  //const { students } = useSelector((state) => state.student);


 // useEffect(() => {
 //
 //  if(!tablesSet){
 //   window.location.reload()
 //  }
 // }, [])

 

  useEffect(() => {
 
   
    //dispatch(saveTablesSet(true))
  }, [])




  useEffect(()=>{


  function calculateTotalLand(allFarmers) {
    let totalLand = 0;
  
    allFarmers && allFarmers.forEach(item => {
      // Check if 'farm_size' or 'farmsize' exists in the object
      let farmSizeValue = item.farm_size || item.farmsize||item.size_of_farm ;
  
      if (farmSizeValue) {
        // Extract the number from the string, ignoring the non-numeric parts
        let numericValue = parseFloat(farmSizeValue.match(/[0-9]*\.?[0-9]+/)); 
        if (!isNaN(numericValue)) {
          totalLand += numericValue;
        }
      }
    });
  
    return totalLand;
  }


  const totalLand = calculateTotalLand(allFarmers);
  setAllLandSize(totalLand)

},[allFarmers])



  const students = [
    {id:"0S91dTHhu7t0Zc6645Gb" ,class:"Sophomore",paymentStatus:"Clark University",fName:"Norman ",lName:"Steven",amount:"$9,700"},
    {id:"75LPiOJKwtndeC67o5d3",class:"Senior",paymentStatus:"Morehouse College",fName:"Grace ",lName:"Kenneth",amount:"$8,000"},
    {id:"8Gnbs3WPwJ7ZzzvHgORs",class:"Freshman",paymentStatus:"Mercer University",fName:"Chris ",lName:"Stones",amount:"$7,700"},
    {id:"amfootball",class:"Junior",paymentStatus:"Bradley University",fName:"Kennedy ",lName:"Fisher",amount:"$6,500"}
  ]



  const crops = [
    {id:"0S91dTHhu7t0Zc6645Gb", cropName:"Corn",cropType:"Cash Crops",lastHarvest:"20",harvestDate:"01-01-2024"},
    {id:"75LPiOJKwtndeC67o5d3",cropName:"Potato",cropType:"Cash Crops",lastHarvest:"50",harvestDate:"01-01-2024"},
    {id:"8Gnbs3WPwJ7ZzzvHgORs",cropName:"Plantain",cropType:"Cash Crops",lastHarvest:"30",harvestDate:"01-01-2024"},
   
  ]



  const farmers = [
    {id:"0S91dTHhu7t0Zc6645Gb", farmerName:"John Jenkins",cropType:"Cash Crops",location:"Dakar Senegal", lastHarvest:"20",onboardDate:"01-01-2024"},
    {id:"75LPiOJKwtndeC67o5d3",farmerName:"Didier Deschamps",cropType:"Cash Crops",location:"Dakar Senegal",lastHarvest:"50",onboardDate:"01-01-2024"},
    {id:"8Gnbs3WPwJ7ZzzvHgORs",farmerName:"Kayode Moses",cropType:"Cash Crops",location:"Oyo Nigeria",lastHarvest:"30",onboardDate:"01-01-2024"},
   
  ]






  const cropDeposits = [
    {id:"0S91dTHhu7t0Zc6645Gb" ,cropName:"Corn",companyName:"Container #1",depositDate:"01-01-2024",lName:"Steven",earnings:"$90"},
    {id:"75LPiOJKwtndeC67o5d3",cropName:"Potato",companyName:"Container #2",depositDate:"01-01-2024",lName:"Kenneth",earnings:"$80"},
    {id:"8Gnbs3WPwJ7ZzzvHgORs",cropName:"Plantain",companyName:"Container #3",depositDate:"01-01-2024",lName:"Stones",earnings:"$70"},
    
  ]



  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('');





  return (
    <>

      <Helmet>
        <title> UfarmX </title>
      </Helmet>

      <Container maxWidth="xl" style={{scale:"0.9",position:"relative",top:"-3rem",left:"-2rem"}}>
        
        {/* <SearchBox style={{ width: '100%' }} /> */}


   <Grid item xs={12} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"2rem",width:"100%"}}>

     <div style={{display:"flex",flexDirection:"row",justifyContent:"space-between",alignItems:"center",width:"100%"}}>
     
     <h1 style={{fontWeight:"500",marginBottom:"0rem"}}>Credit Score</h1>
     {/*<div>{new Date().toDateString()}</div>*/}

     <div style={{display:"flex",gap:"20px",justifyContent:"flex-start"}}>
     {/*<Button
          variant="contained"
          style={{ minHeight: '60px', width:'175px', backgroundColor: '#0A6054',borderRadius:"10px" ,fontSize:"18px",fontWeight:"300"}}
        >
            <FaArrowUpLong style={{marginRight:"10px",fontSize:"18px"}}/> 
          Deposit
        </Button>*/}


        <Button
          variant="contained"
          style={{ minHeight: '60px', width:'175px', backgroundColor: '#0A6054',borderRadius:"10px",fontSize:"18px",fontWeight:"300"}}
        >
          
         {/*<FaCartShopping style={{marginRight:"10px",fontSize:"22px"}}/>*/}  View Credit Score
        </Button>
    </div>
     
     </div>

    </Grid> 
      
        <Grid container spacing={3}>
         {/* <Grid item xs={12} md={12} lg={6}>
            <div style={{ background:'white', padding: '10px',position:"relative",left:"-2rem" }}>
           

       <CampaignCard headerOne={'Statistics'} headerTwo={'Profile'} value={''} type={'one'} image={noimage} farmName={'Super Admin'} farmerName={"Joe Thomas"} city={"Dakar, Senegal"} email={"default@gmail.com"} phoneNumber={"+221 555-380-1000"} />
            </div>
          </Grid> */}

         {/* <Grid item xs={8} md={12} lg={6}>
            <div style={{ background: 'white', padding: '10px',position:"relative",left:"0rem" }}>
              <ScrollingCampaignCard scrollItems={currentAgentsToDisplay} headerOne={'Statistics'} headerTwo={'Agents'} value={''} type={'two'}  farmName={'Jenkins Farm'} farmerName={"Djibril Cisse"} city={"Dakar, Senegal"} email={"default@ufarmx.com"} phoneNumber={"+221 555-123-1000"}  image={redboy}/>
            </div>
          </Grid> */}


          {/*
          <Grid container spacing={2} style={{marginTop:"2rem"}}>
          <div style={{ background: '#F8F8F8', padding: '10px',width:"100%" }}>
              <AdditionalInfoCard headerOne={'Statistics'} headerTwo={'Agent'} value={''} type={'two'}  farmName={'Jenkins Farm'} farmerName={"Djibril Cisse"} city={"Dakar, Senegal"} email={"djibril@ufarmx.com"} phoneNumber={"+221 555-123-1000"}  image={redboy}/>
            </div>
          </Grid>
            */}
 <Grid container spacing={2} sx={{marginBottom:"1.5rem"}}>
         
         

         
        


          <Grid item xs={12} md={5} lg={5}>
                 <Paper
             elevation={3}
             sx={{
               borderRadius: '1.5rem',
               backgroundColor: 'white',
               boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
               p: 3,
             }}
           >
             <Box sx={{ width: '50%' ,fontFamily:"Poppins"}}>
               <Typography variant="h6" fontWeight={700} color="#141B34">
                 Recent Activity
               </Typography>
               <Typography variant="body2" sx={{ fontSize: '12px', color: '#5F5F5F', mt: 0.5 }}>
                 Latest events affecting your score
               </Typography>
       
               <Box mt={3} display="flex" flexDirection="column" gap={2}>
                 {['Equipment Loans', 'Crop Insurance', 'Fertilizer Subsidy', 'Soil Health Program'].map((label, index) => (
                   <Box key={index} display="flex" alignItems="flex-start">
                     
                     <IoCheckmarkCircleOutline  style={{ color: '#000', marginRight:"8px",marginTop:"0px",fontSize:"25px" }} />

                     <Box>
                       <Typography sx={{ fontWeight: 600, color: '#141B34', lineHeight: 1.2 }}>
                         {label}
                       </Typography>
                       <Typography sx={{ fontWeight: 300, color: '#5F5F5F', fontSize: '14px', mt: '2px' }}>
                         Up to $50,000
                       </Typography>
                     </Box>
                   </Box>
                 ))}
               </Box>
             </Box>
           </Paper>
          </Grid>

        
        </Grid> 
        <br />

        <br />

        <Grid item /*xs={6}*/ style={{flexDirection:"column" ,width:"max-content",display: 'flex',justifyContent:"space-between", alignItems: 'flex-start', marginTop: "1.5rem", marginBottom: "2rem",backgroundColor:'transparent'/*"#F9F9F9"*/,borderRadius:"2rem",padding:"0.5rem",width:"98%",position:"relative",left:"3%" }}>
           {/* <Box sx={{ width: '100%' }}>
              <Button
                variant={'contained'}
                style={{
                  minHeight: '50px',
                  minWidth: '180px',
                  backgroundColor: '#2DA840',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '20px',
                  marginRight: '4px',
                }}
                // onClick={handleOne}
              >
               Crops
              </Button>
              &nbsp; &nbsp;

              <Button
                variant={'contained'}
                style={{
                  minHeight: '50px',
                  minWidth: '180px',
                  backgroundColor: '#21712E',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '20px',
                  marginRight: '4px',
                }}
                // onClick={handleOne}
              >
               Deposits
              </Button>

              </Box>*/}


             

              <CustomSearchBar  title="Search products"/>

             <span style={{marginTop:"10px",marginLeft:"-10px"}}>  <CustomToggleSwitchVendors activeButton={activeButton} setActiveButton={setActiveButton} handleFertilizersClick={handleFertilizersClick} handleSeedsClick={handleSeedsClick}  handleEquipmentClick={handleEquipmentClick}  handleServicesClick={handleServicesClick} /></span>
          </Grid>


    <Grid container spacing={1} sx={{marginBottom:"1.5rem",position:"relative",left:"4rem"}}>
    <Grid item xs={12} md={6} lg={6}>
    <Paper
             elevation={3}
             sx={{
               borderRadius: '1.5rem',
               backgroundColor: 'white',
               boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
               p: 3,
               
             }}
           >
             <Box sx={{ width: '50%' ,fontFamily:"Poppins"}}>
               <Typography variant="h6" fontWeight={700} color="#141B34">
                 Score Breakdown
               </Typography>
               <Typography variant="body2" sx={{ fontSize: '12px', color: '#5F5F5F', mt: 0.5 }}>
                 Key Factors affecting your credit score
               </Typography>
       
               <Box mt={3} display="flex" flexDirection="column" gap={2}>
                 {[{title:'Payment History',detail:'High Impact'}, {title:'Farm Performance',detail:'High Impact'}, {title:'Financial Stability',detail:'Medium Impact'}].map((label, index) => (
                   <Box key={index} display="flex" alignItems="flex-start">
                     
                     <IoCheckmarkCircleOutline  style={{ color: '#000', marginRight:"8px",marginTop:"0px",fontSize:"25px" }} />

                     <Box>
                       <Typography sx={{ fontWeight: 600, color: '#141B34', lineHeight: 1.2 }}>
                         {label.title}
                       </Typography>
                       <Typography sx={{ fontWeight: 300, color: '#5F5F5F', fontSize: '14px', mt: '2px' }}>
                         {label.detail}
                       </Typography>
                     </Box>
                   </Box>
                 ))}
               </Box>
             </Box>
           </Paper>
          </Grid>



          <Grid item xs={12} md={6} lg={6}>
                 <Paper
             elevation={3}
             sx={{
               borderRadius: '1.5rem',
               backgroundColor: 'white',
               boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
               p: 3,
               
             }}
           >
             <Box sx={{ width: '50%' ,fontFamily:"Poppins sans-serif"}}>
               <Typography variant="h6" fontWeight={700} color="#141B34">
                 Recent Activity
               </Typography>
               <Typography variant="body2" sx={{ fontSize: '12px', color: '#5F5F5F', mt: 0.5 }}>
                 Latest events affecting your score
               </Typography>
       
               <Box mt={3} display="flex" flexDirection="column" gap={2}>
                 {[{title:'Payment Made',detail:'Fertilizer loan payment - $320'}, {title:'Deposit Recorded',detail:'Maize harvest - 500kg'}, {title:'Credit Inquiry',detail:'Equipment loan application'}].map((label, index) => (
                   <Box key={index} display="flex" alignItems="flex-start">
                     
                     <IoCheckmarkCircleOutline  style={{ color: '#000', marginRight:"8px",marginTop:"0px",fontSize:"25px" }} />

                     <Box>
                       <Typography sx={{ fontWeight: 600, color: '#141B34', lineHeight: 1.2 }}>
                         {label.title}
                       </Typography>
                       <Typography sx={{ fontWeight: 300, color: '#5F5F5F', fontSize: '14px', mt: '2px' }}>
                         {label.detail}
                       </Typography>
                     </Box>
                   </Box>
                 ))}
               </Box>
             </Box>
           </Paper>
          </Grid>

        
        </Grid> 



          
        
        </Grid>
      </Container>
    </>
  );
}
