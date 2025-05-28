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
import { MdShowChart } from 'react-icons/md';
import { ArrowDownward, ArrowUpward } from '@mui/icons-material';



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
  setActiveButton('Fertilizers');
  };

  const handleEquipmentClick = () => {
    setActiveButton('Fertilizers');
    };

    const handleServicesClick = () => {
      setActiveButton('Fertilizers');
      };
  

  const { myGroups, isLoading,
    currentFarmersToDisplay,currentAgentsToDisplay,
    totalPagesFarmers,allFarmers,filteredFarmers,
    currentDepositsToDisplay,tablesSet,farmerInFocus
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
      
        <Grid container spacing={3} style={{width:"113%",marginTop:"1rem"}}>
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
         
 <Grid item xs={12} md={7} lg={7}>
                 <Paper
             elevation={3}
             sx={{
               borderRadius: '1.5rem',
               backgroundColor: '#F3F3F3',
               boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
               p: 3,
               height:"25rem"
             }}
           >
             <Box sx={{ width: '100%' ,fontFamily:"Poppins"}}>
               <Typography variant="h4" fontWeight={700} color="#141B34" style={{fontFamily:"Poppins"}}>
                 Your Credit Score
               </Typography>
               <Typography variant="body2" sx={{ fontFamily:"Poppins" ,fontSize: '12px', color: '#5F5F5F', mt: 0.5 ,}}>
                 Based on your performance
               </Typography>




                               <Box display="flex" mt={4} gap={3}>
                  {/* Left Box - Flex 1 */}
                  <Box flex={1} display="flex" flexDirection="column" alignItems="center" sx={{position:"relative",top:"-1rem"}}>
                    <Typography variant="h3" fontWeight={700} color="#141B34" style={{fontFamily:"Poppins",
                       color: farmerInFocus && farmerInFocus.riskScore?
                          
                       (farmerInFocus.riskScore< 4?
                       "#DF2007"
                       :
                     farmerInFocus.riskScore >=4 && farmerInFocus.riskScore <7?
                      "#ED9E0B"
                      :
                     "#0A9C36"
                        )
                       :
                       '#0A9C36',
                    }}>
                     { farmerInFocus && farmerInFocus.riskScore?farmerInFocus.riskScore:"7.5"}
                    </Typography>
                    <Typography sx={{ color: '#5F5F5F', fontSize: '14px', mb: 1,fontFamily:"Poppins" }}>out of 10</Typography>
                    <Button
                      variant="contained"
                      sx={{
                        fontFamily:"Poppins",
                        backgroundColor: farmerInFocus && farmerInFocus.riskScore?
                          
                        (farmerInFocus.riskScore< 4?
                        "#DF2007"
                        :
                      farmerInFocus.riskScore >=4 && farmerInFocus.riskScore <7?
                       "#ED9E0B"
                       :
                      "#0A9C36"
                         )
                        :
                        '#0A9C36',
                        borderRadius: '2rem',
                        color: 'white',
                        textTransform: 'none',
                        paddingX: 3,
                        fontWeight: 400,
                        fontSize: '0.875rem',
                        '&:hover': {
                          backgroundColor: '#db8e04',
                        },
                      }}
                    >
                      {
                     farmerInFocus && farmerInFocus.riskScore?
                    ( farmerInFocus.riskScore< 4?
                      "Poor"
                      :
                    farmerInFocus.riskScore >=4 && farmerInFocus.riskScore <7?
                     "Good"
                     :
                    "Excellent"
                     
                    )
                     : 
                     "Good"
                      }
                    </Button>
                  </Box>
                
                  {/* Right Box - Flex 7 */}
                  <Box flex={7}>
                    {/* Labels above progress bar */}
                    <Box display="flex" justifyContent="space-between" mb={0.5}>
                     {/* <Typography sx={{ fontSize: '12px', color: '#5F5F5F',fontFamily:"Poppins" }}>
                        Poor (300 - 579)
                    </Typography>*/}
                      {/*<Typography sx={{ fontSize: '12px', color: '#5F5F5F',fontFamily:"Poppins" }}>
                        Excellent (7 - 9.8)
                      </Typography>*/}
                    </Box>
                
                    {/* Progress bar */}
                    <Box
                      sx={{
                        height: 10,
                        width: '100%',
                        backgroundColor: '#E3DDDD',
                        borderRadius: 5,
                        overflow: 'hidden',
                        mb: 1,
                      }}
                    >
                      <Box
                        sx={{
                          width: farmerInFocus && farmerInFocus.riskScore?
                          
                          (farmerInFocus.riskScore< 4?
                          "20%"
                          :
                        farmerInFocus.riskScore >=4 && farmerInFocus.riskScore <7?
                         "50%"
                         :
                        "85%"
                           )
                          :
                          '#0A9C36',
                          height: '100%',
                          backgroundColor: farmerInFocus && farmerInFocus.riskScore?
                          
                          (farmerInFocus.riskScore< 4?
                          "#DF2007"
                          :
                        farmerInFocus.riskScore >=4 && farmerInFocus.riskScore <7?
                         "#ED9E0B"
                         :
                        "#0A9C36"
                           )
                          :
                          '#0A9C36',
                        }}
                      />
                    </Box>
                
                    {/* Text below progress bar */}
                    <Box display="flex" alignItems="center">

                     {farmerInFocus && farmerInFocus.riskScore> 4 &&
                      <ArrowUpward fontSize="small" sx={{ color: farmerInFocus && farmerInFocus.riskScore?
                          
                          (farmerInFocus.riskScore< 4?
                          "#DF2007"
                          :
                          farmerInFocus.riskScore >=4 && farmerInFocus.riskScore <7?
                         "#ED9E0B"
                         :
                        "#0A9C36"
                           )
                          :
                          '#0A9C36', mr: 0.5 }} />
                          }


                  {farmerInFocus && farmerInFocus.riskScore<= 4 &&
                      <ArrowDownward fontSize="small" sx={{ color: farmerInFocus && farmerInFocus.riskScore?
                          
                          (farmerInFocus.riskScore< 4?
                          "#DF2007"
                          :
                        farmerInFocus.riskScore >=4 && farmerInFocus.riskScore <7?
                         "#DF2007"
                         :
                        "#DF2007"
                           )
                          :
                          '#DF2007', mr: 0.5 }} />
                          }


                      <Typography sx={{ color: farmerInFocus && farmerInFocus.riskScore?
                          
                          (farmerInFocus.riskScore< 4?
                          "#DF2007"
                          :
                        farmerInFocus.riskScore >=4 && farmerInFocus.riskScore <7?
                         "#ED9E0B"
                         :
                        "#0A9C36"
                           )
                          :
                          '#0A9C36', fontSize: '14px',fontFamily:"Poppins" }}>
                       
                       
                       {farmerInFocus &&  farmerInFocus.riskScore< 4?
                       "0.2 point(s) this month"
                       :
                       "1.1 point(s) this month"
                         }

                      </Typography>
                    </Box>
                  </Box>
                </Box>
       
                     <Box
                      sx={{
                        backgroundColor: 'white',
                        width: '100%',
                        textAlign: 'right',
                        mt: 4,
                        pl: 2,
                        pr: 2,
                        pt: 2,
                        pb: 2,
                        borderRadius: '1rem',
                        boxShadow: '0px 1px 5px rgba(0, 0, 0, 0.05)',
                      }}
                    >
                      <Box display="flex" alignItems="center" justifyContent="flex-start" sx={{ mb: 1 }}>
                        <Box display="flex" alignItems="center">
                          <Box sx={{ mr: 1 }}>
                          <MdShowChart />
                          </Box>
                          <Typography variant="h6" fontWeight={500} color="#141B34" fontFamily="Poppins">
                           { 
                           
                            farmerInFocus && farmerInFocus.riskScore?
                          
                          (farmerInFocus.riskScore< 4?
                          "Small Setback"
                          :
                        farmerInFocus.riskScore >=4 && farmerInFocus.riskScore <7?
                         "Good Progress"
                         :
                        "Good Progress"
                           )
                          :
                          'Good Progress'}
                          </Typography>
                        </Box>
                      </Box>
                    
                      <Typography
                        variant="body2"
                        sx={{
                          fontFamily: 'Poppins',
                          fontSize: '14px',
                          color: '#5F5F5F',
                          textAlign: 'left',
                        }}
                      >


                     { farmerInFocus && farmerInFocus.riskScore?
                          
                          (farmerInFocus.riskScore< 4?
                          "Your credit score has decreased by 0.2 points this month. Don't be discouraged—continue making timely payments and improving farm performance to get back on track."
                          :
                        farmerInFocus.riskScore >=4 && farmerInFocus.riskScore <7?
                         "Your credit score has improved by 1.1 point(s) this month. Keep up the good work with consistent payments and farm performance"
                         :
                        " Your credit score has improved by 1.1 point(s) this month. Keep up the good work with consistent payments and farm performance."
                           )
                          :
                          ' Your credit score has improved by 1.1 point(s) this month. Keep up the good work with consistent payments and farm performance.'
                          }

                       
                      </Typography>
                    </Box>
             </Box>
           </Paper>
          </Grid>

         
        


          <Grid item xs={12} md={4} lg={4}>
                 <Paper
             elevation={3}
             sx={{
               borderRadius: '1.5rem',
               backgroundColor: '#F3F3F3',
               boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
               p: 3,
               height:"25rem"
             }}
           >
             <Box sx={{ width: '100%' ,fontFamily:"Poppins"}}>
               <Typography variant="h4" fontWeight={700} color="#141B34" style={{fontFamily:"Poppins"}}>
                 Credit Benefits
               </Typography>
               <Typography variant="body2" sx={{ fontSize: '12px', color: '#5F5F5F', mt: 0.5 }} style={{fontFamily:"Poppins"}}>
                 Latest events affecting your score
               </Typography>
       
               <Box mt={3} display="flex" flexDirection="column" gap={2} style={{fontFamily:"Poppins"}}>
                 {[{title:'Equipment Loans',detail:'up to N500,000'}, {title:'Seasonal Credit',detail:'6.5% APR'}, {title:'Vendor Credit',detail:'30-day terms'}, {title:'Premium Rates',detail:'Need 7.5+ Credit Score'}].map((label, index) => (
                   <Box key={index} display="flex" alignItems="flex-start" style={{fontFamily:"Poppins"}}>
                     
                     <IoCheckmarkCircleOutline  style={{ color: '#0A9C36', marginRight:"8px",marginTop:"0px",fontSize:"25px" }} />

                     <Box>
                       <Typography sx={{ fontWeight: 600, color: '#141B34', lineHeight: 1.2 }} style={{fontFamily:"Poppins"}}>
                         {label.title}
                       </Typography>
                       <Typography sx={{ fontWeight: 300, color: '#5F5F5F', fontSize: '14px', mt: '2px' }} style={{fontFamily:"Poppins"}}>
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
        <br />

        <br />

        <Grid item /*xs={6}*/ style={{flexDirection:"column" ,width:"max-content",display: 'flex',justifyContent:"space-between", alignItems: 'flex-start', marginTop: "1.5rem", marginBottom: "2rem",backgroundColor:'transparent'/*"#F9F9F9"*/,borderRadius:"2rem",padding:"0.5rem",width:"98%",position:"relative",left:"0%" }}>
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


    <Grid container spacing={1} sx={{marginBottom:"1.5rem",position:"relative",left:"0rem"}}>
    <Grid item xs={12} md={5.5} lg={5.5} >
    <Paper
             elevation={3}
             sx={{
               borderRadius: '1.5rem',
               backgroundColor: '#F3F3F3',
               boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
               p: 3,
               height:"25rem"
               
               
             }}
           >
             <Box sx={{ width: '100%' ,fontFamily:"Poppins"}}>
               <Typography variant="h4" fontWeight={700} color="#141B34" style={{fontFamily:"Poppins"}}>
                 Score Breakdown
               </Typography>
               <Typography variant="body2" sx={{ fontSize: '12px', color: '#5F5F5F', mt: 0.5 }} style={{fontFamily:"Poppins"}}>
                 Key Factors affecting your credit score
               </Typography>
       
               <Box mt={3} display="flex" flexDirection="column" gap={2}>
                 {[{title:'Previous Yield Input',detail:'High Impact'}, {title:'Real Time Pricing Advantage',detail:'High Impact'}, {title:'Future Pricing Outlook',detail:'Medium Impact'}].map((label, index) => (
                   <Box style={{fontFamily:"Poppins"}} key={index} display="flex" alignItems="flex-start" justifyContent="space-between">
                  <Box style={{fontFamily:"Poppins"}} key={index} display="flex" alignItems="flex-start">
                     
                     <IoCheckmarkCircleOutline  style={{ color: '#0A9C36', marginRight:"8px",marginTop:"0px",fontSize:"25px" }} />

                     <Box>
                       <Typography sx={{ fontWeight: 600, color: '#141B34', lineHeight: 1.2 }} style={{fontFamily:"Poppins"}}>
                         {label.title}
                       </Typography>
                       <Typography sx={{ fontWeight: 300, color: '#5F5F5F', fontSize: '14px', mt: '2px' }} style={{fontFamily:"Poppins"}}>
                         {label.detail}
                       </Typography>
                     </Box>
                   </Box>

                     <Box sx={{width:"20%"}}>
                            {/* Labels above progress bar */}
                    <Box display="flex" justifyContent="flex-end" mb={0.5}>
                  
                      <Typography sx={{ fontSize: '12px', color: '#5F5F5F',fontFamily:"Poppins" }}>
                        80%
                      </Typography>
                    </Box>
                
                    {/* Progress bar */}
                    <Box
                      sx={{
                        height: 10,
                        width: '100%',
                        backgroundColor: '#E3DDDD',
                        borderRadius: 5,
                        overflow: 'hidden',
                        mb: 1,
                      }}
                    >
                      <Box
                        sx={{
                          borderRadius: 5,
                          width: farmerInFocus && farmerInFocus.riskScore?
                          
                          (farmerInFocus.riskScore< 4?
                          "75%"
                          :
                        farmerInFocus.riskScore >=4 && farmerInFocus.riskScore <7?
                         "75%"
                         :
                        "75%"
                           )
                          :
                          '#0A9C36',
                          height: '100%',
                          backgroundColor: farmerInFocus && farmerInFocus.riskScore?
                          
                          (farmerInFocus.riskScore< 4?
                          "#0A9C36"
                          :
                        farmerInFocus.riskScore >=4 && farmerInFocus.riskScore <7?
                         "#0A9C36"
                         :
                        "#0A9C36"
                           )
                          :
                          '#0A9C36',
                        }}
                      />
                    </Box>
                    </Box>


                  </Box>

                 ))}
               </Box>
             </Box>
           </Paper>
          </Grid>



          <Grid item xs={12} md={5.5} lg={5.5}>
                 <Paper
             elevation={3}
             sx={{
               borderRadius: '1.5rem',
               backgroundColor: '#F3F3F3',
               boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
               p: 3,
               height:"25rem"
               
             }}
           >
             <Box sx={{ width: '100%' ,fontFamily:"Poppins sans-serif"}}>
               <Typography variant="h4" fontWeight={700} color="#141B34" style={{fontFamily:"Poppins"}}>
                 Recent Activity
               </Typography>
               <Typography variant="body2" sx={{ fontSize: '12px', color: '#5F5F5F', mt: 0.5 }} style={{fontFamily:"Poppins"}}>
                 Latest events affecting your score
               </Typography>
       
               <Box mt={3} display="flex" flexDirection="column" gap={2} sx={{width:"max-content"}}>
                 {[{title:'Equipment Loan Payment - N80,000',detail:'2 weeks ago'}, {title:'Premium Maize Harvest - 1,200kg',detail:'1 month ago'}, {title:'Reached Excellent Credit Tier',detail:"2 months ago"}].map((label, index) => (
                   <Box key={index} display="flex" alignItems="flex-start">
                     
                     <IoCheckmarkCircleOutline  style={{ color: '#0A9C36', marginRight:"8px",marginTop:"0px",fontSize:"25px" }} />

                     <Box>
                       <Typography sx={{ fontWeight: 600, color: '#141B34', lineHeight: 1.2 }} style={{fontFamily:"Poppins"}}>
                         {label.title}
                       </Typography>
                       <Typography sx={{ fontWeight: 300, color: '#5F5F5F', fontSize: '14px', mt: '2px' }} style={{fontFamily:"Poppins"}}>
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
