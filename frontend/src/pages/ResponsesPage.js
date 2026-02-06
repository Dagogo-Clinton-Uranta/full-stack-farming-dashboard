import { Helmet } from 'react-helmet-async';
import { Grid, Container, Typography, FormControl, InputLabel, Box, Select, MenuItem, Button, CircularProgress, Paper } from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate,useParams } from 'react-router-dom';

import { useDispatch, useSelector } from 'react-redux';
import { fetchMyGroups,fetchFarmersFromPage, filterFarmersByCrop, filterFarmersByLocation,filterResponsesByForm, filterFarmersByCropType, sectionResponsesFromPage,sortResponsesByDate, filterResponsesByAgent } from 'src/redux/actions/group.action';
import { fetchUserData } from 'src/redux/actions/auth.action';

import merge from 'lodash/merge';
// @mui
import { useTheme, styled } from '@mui/material/styles';

import CustomToggleSwitch from 'src/components/buttons/CustomToogleSwitch';
import CustomSearchBar from 'src/components/global/CustomSearchBar';
import SearchIcon from '@mui/icons-material/Search';
import ViewStudents from 'src/components/students/ViewStudents';
import AddStudent from 'src/components/students/AddStudent';
import { getStudents } from 'src/redux/actions/student.action';
import TeacherImg from '../assets/images/dashboard/teacher.png';

import CampaignCard from 'src/components/listcards/campaign-card';

import redboy from 'src/assets/images/jeansfarmer.jpeg';
import greenboy from 'src/assets/images/farmer2.jpeg';
import athlete from 'src/assets/images/farmer3.jpeg';

import amfootball from 'src/assets/images/farmer4.jpeg'

import PitchCard from 'src/components/listcards/pitch-card';
import Paginate from 'src/components/buttons/Paginate';

import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';


/*import farmer1 from 'src/assets/images/jeansfarmer.jpeg';
import farmer2 from 'src/assets/images/farmer2.jpeg';
import farmer3 from 'src/assets/images/farmer3.jpeg';
import farmer4 from 'src/assets/images/farmer4.jpeg';
import farmer5 from 'src/assets/images/farmer5.jpeg';
import farmer6 from 'src/assets/images/farmer6.jpeg';
import farmer7 from 'src/assets/images/farmer7.jpeg';
import farmer8 from 'src/assets/images/farmer8.jpeg';
import farmer9 from 'src/assets/images/farmer9.jpeg';
import farmer10 from 'src/assets/images/farmer10.jpeg';*/

import noimage from 'src/assets/images/no-image.jpg';




import SmallCustomSearchBar from 'src/components/global/SmalllCustomSearchBar';
import ResponsesStatsLong from 'src/components/home/responses-stats-long';
import PaginateResponses from 'src/components/buttons/PaginateResponses';
import { CiFilter } from 'react-icons/ci';
import { FaPlus } from 'react-icons/fa6';
import DashboardCard from 'src/components/home/dashboard-card';


export default function ResponsesPage() {
  const theme = useTheme();
  const { page } = useParams();
    
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);


  useEffect(()=>{

   if(!user || user && !user.user_id){
    navigate('/login')
   }

  },[user])

  const { 
    myGroups,
     isLoading,
     currentResponsesToDisplay,
    totalPagesResponses,
    allResponses,
    currentAgentsToDisplay,
    filteredResponses,
    currentLocationFilter,
    currentCropFilter,
    currentCropTypeFilter
  } = useSelector((state) => state.group);
 
  
   
  const { students } = useSelector((state) => state.student);


  const [selectedClass, setSelectedClass] = useState(/.*/ );
  const [selectedSection, setSelectedSection] = useState(/.*/ );
  const [selectedFilter, setSelectedFilter] = useState(''); /**not using regular expressions here */
  const [selectedForm, setSelectedForm] = useState('');
  const [selectedAgent, setSelectedAgent] = useState('');
  const [loadingPage,setLoadingPage] = useState(false)

  const[farmersAddedPerMonth,setFarmersAddedPerMonth] = useState([])

  useEffect(()=>{
setTimeout(()=>{
  setLoadingPage(true)
  }
   ,1500)
  },[])

  console.log("SELECTED AGENT IS NOW==>",selectedAgent) 

 /* const forcedId =  []
  currentResponsesToDisplay.forEach((item,index)=>{
  
    forcedId.push({
      ...item,
      id:item.id ? item.id: item._id ? item._id: item.OriginalResponseId ? item.OriginalResponseId:item.name ? item.name: Math.random()
    })
      
  })
  console.log('FORCED ID IS-->',forcedId)*/

  const[responsesFromDB,setResponsesFromDB] = useState([])

  const farmer1 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724863974/farmer8_l3ewpm.png"
  const farmer2 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724863990/farmer2_icjojq.png"
  const farmer3 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724863997/farmer5_ip0m4q.png"
  const farmer4 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724863998/farmer7_zsvpiv.png"
  const farmer5 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724863996/farmer3_ngfl1i.png"
  const farmer6 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724866493/farmer1_ijfjvu.png"
  const farmer7 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724866568/farmer10_bnpjqc.png"
  const farmer8 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724866571/farmer9_l6pqj5.png"
  const farmer9 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724866573/farmer4_mp8ffo.png"
  const farmer10 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724866573/farmer6_fnwxhj.png"



  useEffect(() => {
    /*THIS USE EFFECT IS IMPORTANT TO ASSGIN AN ID SO MUI DATA GRID WILL ACCEPT THE DATA */
  const forcedId =  []
    currentResponsesToDisplay.forEach((item,index)=>{
  
    forcedId.push({
      ...item,
      id:item.id ? item.id: item._id ? item._id: item.OriginalResponseId ? item.OriginalResponseId:item.name ? item.name: Math.random()
    })
      
  })

  setResponsesFromDB(forcedId)

  console.log("WHAT WE ARE PRESENTING FOR RESPONSES",responsesFromDB);

  }, [currentResponsesToDisplay,selectedAgent,selectedFilter,selectedForm,filteredResponses])




  useEffect(()=>{


    const data = currentResponsesToDisplay && currentResponsesToDisplay
    
    // Function to count createdAt dates per month
    function countObjectsByMonth(data) {
      const currentDate = new Date();
      const results = new Array(8).fill(0); // Initialize an array with 8 zeros for 8 months
    
      data.forEach((item) => {
        const createdAtDate = new Date(item.createdAt);
        
        // Loop over the last 8 months (including the current month)
        for (let i = 0; i < 8; i++) {
          let comparisonDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
          
          if (
            createdAtDate.getFullYear() === comparisonDate.getFullYear() &&
            createdAtDate.getMonth() === comparisonDate.getMonth()
          ) {
            results[i]++;
          }
        }
      });
    
      return results;
    }
    
    const counts = countObjectsByMonth(data);
    const countsReverse = counts.reverse()
    
    console.log("FARMERS ADDED PER MONTH IS --->",countsReverse)
    setFarmersAddedPerMonth(countsReverse)
 

  },[currentResponsesToDisplay])


useEffect(()=>{
  /**THIS USE EFFECT IS FOR INITIAL LOAD, USUALLY AFTER LOGIN, WITHOUT HAVING SELECTED A PAGE */
  if(!page){

      dispatch(sectionResponsesFromPage(1,allResponses,filteredResponses))

  }else{
   
    dispatch(sectionResponsesFromPage(page,allResponses,filteredResponses))
  
   
  }

},[page,selectedForm,selectedAgent,selectedFilter,filteredResponses])



  const [selectedOption, setSelectedOption] = useState('');
  const [activeButton, setActiveButton] = useState('viewStudents');

  const handleSelectChange = (event) => {
    setSelectedOption(event.target.value);
  };

  const handleViewStudentsClick = () => {
    setActiveButton('viewStudents');
 
  };

  const handleAddStudentsClick = () => {
    setActiveButton('addStudents');
  };

  return (
    <>

     <Helmet>
        <title> UfarmX </title>
      </Helmet>

{totalPagesResponses < 0 ||  !loadingPage?
     <center style={{display:"flex",justifyContent:"center",alignItems:"center",height:"90vh"}}>
      <CircularProgress/>
     </center>
  :
      <Container sx={{scale:"0.9",position:"relative",top:"-5rem",left:"-2rem", 
        '@media (max-width: 768px)': { scale: "1", position: "relative", top: "0", left: "0", padding: "0.5rem" }
      }} maxWidth="xl" >
     <Grid container spacing={2} alignItems="center" justifyContent="flex-end" sx={{marginTop:"0.3rem",paddingRight:"0rem"}}> 
     {/*<CustomToggleSwitch activeButton={activeButton} setActiveButton={setActiveButton} handleViewStudentsClick={handleViewStudentsClick} handleAddStudentsClick={handleAddStudentsClick}/>*/}
  
     <Grid container spacing={2} alignItems="center" justifyContent="flex-start" sx={{display:"flex",alignItems:"flex-start",justifyContent:"flex-start",marginTop:"0.3rem",paddingRight:"0rem"}}> 
       
       <Grid item xs={12} sx={{display:"flex",justifyContent:"space-between",alignItems:"center",marginLeft:"1.2rem", 
         '@media (max-width: 768px)': { flexDirection: "column", alignItems: "flex-start", gap: "1rem", marginLeft: "0" }
       }}>

         <div style={{display:"flex",flexDirection:"column",justifyContent:"flex-start",alignItems:"flex-start"}}>
       
         <h1 style={{fontWeight:"500",marginBottom:"0rem", 
           '@media (max-width: 768px)': { fontSize: "1.5rem" }
         }}>Responses</h1>
         <div>View and manage all responses</div>
         
         </div>


         {/*   <Button
            onClick={()=>{navigate('/dashboard/add-agent')}}
                  variant={'contained'}
                  style={{
                    minHeight: '50px',
                    maxWidth: '150px',
                    backgroundColor: '#0A6054',
                    // backgroundColor: '#FFFFFF',

                    color: 'white',
                    border: '1px solid black',
                    fontWeight:"400",
                    fontSize:"1rem",
                    borderRadius: '5px',
                    marginRight: '12px',
                  }}
                  
                >
                 <FaPlus   style={{marginRight:"0.1rem"}}/>
                 New Response
                </Button>
               */}
       </Grid>


     
         </Grid>
        

         <Grid container spacing={2}>
          {/* First Grid Item */}
          <Grid item xs={12} md={4} lg={4}>
            <Paper
              sx={{
                p: 0,
                display: 'flex',
                flexDirection: 'column',
                marginTop:"0rem",
                marginLeft:"1rem",
                height: 'max-content',
                //border: '1px solid #F8F8F8',
                backgroundColor:'inherit' /*'#F8F8F8'*/,
                borderRadius: '10px',
                '@media (max-width: 768px)': { marginLeft: "0", width: "100%" }
              }}
            >
              <DashboardCard header={'Total Responses'} value={currentResponsesToDisplay ?currentResponsesToDisplay.length :'0'} img={TeacherImg} additions={farmersAddedPerMonth ?farmersAddedPerMonth[farmersAddedPerMonth.length-1]:'0'} />
            </Paper>
          </Grid>

        </Grid>
        <br />

        <br />
         

         <Grid container spacing={2} alignItems="center" justifyContent="flex-end" sx={{display:"flex",alignItems:"flex-end",justifyContent:"flex-end",position:"relative",left:"0.6rem", 
           '@media (max-width: 768px)': { justifyContent: "flex-start", flexDirection: "column", alignItems: "flex-start", left: "0" }
         }}> 
         
         <Grid item sx={{width:"max-content",display: 'flex',justifyContent:"flex-start", alignItems: 'flex-start', marginTop: "1.5rem", marginBottom: "2rem",borderRadius:"2rem",padding:"0.5rem", 
           '@media (max-width: 768px)': { width: "100%", marginTop: "1rem", marginBottom: "1rem" }
         }}>
        
             <Box sx={{ width: '100%', marginTop: '0%'}}>
               <SmallCustomSearchBar   title={"Search Agents"} />
             </Box>
          </Grid>

         
            <Grid item sx={{width:"max-content",display: 'flex',justifyContent:"flex-start", alignItems: 'flex-start', marginTop: "1.5rem", marginBottom: "2rem",backgroundColor:"#F9F9F9",borderRadius:"2rem",padding:"0.5rem", 
              '@media (max-width: 768px)': { width: "100%", marginTop: "0", marginBottom: "1rem" }
            }}>
            

              <Box sx={{ width: '100%'}}>
           
                <Button
                  variant={'contained'}
                  sx={{
                    minHeight: '50px',
                    minWidth: '140px',
                   // backgroundColor: '#21712E',
                     backgroundColor: '#FFFFFF',

                    color: 'black',
                    border: '1px solid black',
                    fontWeight:"400",
                    fontSize:"1.3rem",
                    borderRadius: '5px',
                    marginRight: '4px',
                    '@media (max-width: 768px)': { minWidth: "100%", width: "100%", marginRight: "0" }
                  }}
                  
                >
                 <CiFilter  style={{marginRight:"0.5rem"}}/>
                 Filters
                </Button>
  
              </Box>
  
           
            </Grid>



         </Grid>
         <br/>
    

      <Grid item /*xs={6}*/ sx={{width:"max-content",display: 'flex',justifyContent:"flex-start", alignItems: 'flex-start', marginTop: "0rem", marginBottom: "0rem",backgroundColor:"#F9F9F9",borderRadius:"2rem",padding:"0.5rem", 
        '@media (max-width: 768px)': { width: "100%" }
      }}>
         {/*   <Box sx={{ width: '100%'}}>
       
         //     <Button
         //     onClick={()=>{navigate('/dashboard/add-agent')}}
         //       variant={'contained'}
         //       style={{
         //         minHeight: '50px',
         //         minWidth: '180px',
         //         backgroundColor: '#2DA840',
         //         color: '#fff',
         //         border: 'none',
         //         borderRadius: '20px',
         //         marginRight: '4px',
         //       }}
         //       onClick={handleOne}
         //     >
         //      Add Agent
         //     </Button>


         //     <Button
         //       variant={'contained'}
         //       style={{
         //         minHeight: '50px',
         //         minWidth: '180px',
         //         backgroundColor: '#21712E',
         //         color: '#fff',
         //         border: 'none',
         //         borderRadius: '20px',
         //         marginRight: '4px',
         //       }}
         //       // onClick={handleOne}
         //     >
         //      Filter
         //     </Button>



            </Box> 
                */}

         
          </Grid>
     

          </Grid>
          
      



          <Grid item xs={12} md={12} lg={12} >
           <div style={{background: 'white',  padding: '0px',marginTop:"-2.5rem", 
             '@media (max-width: 768px)': { marginTop: "0", padding: "0" }
           }}>

           
              
                {/**here 2 */}
                  <Grid container spacing={2} sx={{ padding: '10px', 
                    '@media (max-width: 768px)': { flexDirection: "column", gap: "1rem" }
                  }}>
                  {/*<Grid item xs={3} sx={{mb: 0}}>
                <p style={{fontSize:"24px",fontWeight:"600",position:"relative",top:"-1.2rem",left:"2rem"}}>Farmers</p>
                 </Grid>*/}


                 <Grid xs={12} sm={6} md={2} item sx={{marginBottom: "0rem",marginRight:"1rem", 
                   '@media (max-width: 768px)': { width: "100%", marginRight: "0" }
                 }}>
             <FormControl sx={{ minWidth: 140,width:"80%" ,background: 'white', 
               '@media (max-width: 768px)': { minWidth: "100%", width: "100%" }
             }}>
                  <Select
                    value={selectedForm}                                                           
                onChange={(e) => {
                  const nextValue = e.target.value;
                  const isClear = nextValue === '__ALL__';
                  const formFilter = isClear ? '' : nextValue;
                  setSelectedForm(formFilter);
                  dispatch(
                    filterResponsesByForm(
                      formFilter,
                      allResponses,
                      filteredResponses,
                      page,
                      selectedAgent
                    )
                  );
                }}
                    displayEmpty
                    // label="Select Form"
                    labelId="select-form-label"
                    sx={{
                      height: 45,
                      minWidth: 140,
                      p: 1,
                      '@media (max-width: 768px)': { minWidth: "100%", width: "100%" }
                    }}
                  >
                    <MenuItem value="" disabled>
                      Select Form
                    </MenuItem>
                    <MenuItem value={""}>All Forms</MenuItem>
                    <MenuItem value={"Questionnaire d'Utilisation du Conteneur UFarmX"}>Questionnaire d'Utilisation du Conteneur UFarmX</MenuItem>
                   
                    <MenuItem value={"Formulaire d'Arrivée des Cultures UFarmX"}> Formulaire d'Arrivée des Cultures UFarmX</MenuItem>
                    <MenuItem value={"Velingara"}>Velingara (Français) 2</MenuItem>
                    <MenuItem value={"February Senegal Field Data"}> February Senegal Field Data</MenuItem>
                   
                    <MenuItem value={"Farmer Intake Form"}> Farmer Intake Form (english)</MenuItem>

                    <MenuItem value={"Nigeria Data"}>Nigeria Data</MenuItem>
                  <MenuItem value={"Intake Aug 2024"}>Intake Aug 2024 English</MenuItem>
                    <MenuItem value="__ALL__">Clear Filter</MenuItem>
                   
                   
                   
                  </Select>
                </FormControl>
              </Grid>


              <Grid xs={12} sm={6} md={2} item sx={{marginBottom: "0rem",marginRight:"1rem", 
                '@media (max-width: 768px)': { width: "100%", marginRight: "0" }
              }}>
             <FormControl sx={{ minWidth: 140,width:"80%" ,background: 'white', 
               '@media (max-width: 768px)': { minWidth: "100%", width: "100%" }
             }}>
                  <Select
                    value={selectedAgent}
                onChange={(e) => {
                  const nextValue = e.target.value;
                  const isClear = nextValue === '__ALL__';
                  const agentFilter = isClear ? '' : nextValue;
                  setSelectedAgent(agentFilter);
                  dispatch(
                    filterResponsesByAgent(
                      agentFilter,
                      page,
                      allResponses,
                      filteredResponses,
                      selectedForm
                    )
                  );
                }}
                    displayEmpty
                    sx={{
                      height: 45,
                      minWidth: 140,
                      p: 1,
                      '@media (max-width: 768px)': { minWidth: "100%", width: "100%" }
                    }}
                  >
                    <MenuItem value="" disabled>
                      Select Agent
                    </MenuItem>
                    <MenuItem value={""}>
                     All Agents
                    </MenuItem>
                {
                  currentAgentsToDisplay &&  currentAgentsToDisplay.map( (item,index)=>(  

                    <MenuItem value={item.user_id}>{item.firstName + " " + item.lastName }</MenuItem>
                   
                  ))
                  }
                   
                   
                  </Select>
                </FormControl>
              </Grid>
               
               
               
              {/*  <Grid xs={2} item sx={{mb: 0}}>
             <FormControl sx={{ minWidth: 140, background: 'white' }}>
                  <Select
                    value={selectedClass}
                    onChange={(e) => {setSelectedClass(e.target.value);dispatch(filterFarmersByCropType(e.target.value,allFarmers,filteredFarmers,page,currentLocationFilter,currentCropFilter,currentCropTypeFilter)) }  }
                    displayEmpty
                    label=""
                    sx={{
                      height: 45,
                      minWidth: 140,
                      p: 1,
                    }}
                  >
                    <MenuItem value="">
                      Select Crop Type
                    </MenuItem>
                <MenuItem value={'Cash Crops'}>Cash Crops</MenuItem>
                <MenuItem value={'Forage Crops'}>Forage Crops</MenuItem>
                <MenuItem value={'Fibre Crops'}>Fibre Crops</MenuItem>
                <MenuItem value={'Oil Crops'}>Oil Crops</MenuItem>
                <MenuItem value={'' }>
                      Clear Filter
                    </MenuItem>
               
                  </Select>
                </FormControl>
              </Grid>
              */}
           

           {/*
             <Grid xs={2} item sx={{mb: 0}}>
             <FormControl sx={{ minWidth: 140, background: 'white' }}>
                  <Select
                    value={selectedSection}
                    onChange={(e) => {setSelectedSection(e.target.value) ; dispatch(filterFarmersByCrop(e.target.value,allFarmers,filteredFarmers,page,currentLocationFilter,currentCropFilter,currentCropTypeFilter))  } }
                    displayEmpty
                    label=""
                    sx={{
                      height: 45,
                      minWidth: 140,
                      p: 1,
                    }}
                  >
                    <MenuItem value="">
                      Select Crop
                    </MenuItem>
                    <MenuItem value={'' }>
                      Clear Filter
                    </MenuItem>
                    <MenuItem value={"Maize"}>Maize</MenuItem>
                    <MenuItem value={"Tomat"}>Tomato</MenuItem>
                    <MenuItem value={"Potato"}>Potato</MenuItem>
                    <MenuItem value={"Onions"}>Onions</MenuItem>
                    <MenuItem value={"mouton"}>Sheep</MenuItem>
                    <MenuItem value={"Oignon"}>Onions(French)</MenuItem>
                    <MenuItem value={"Corn"}>Corn</MenuItem>
                    <MenuItem value={"Gombo"}>Gombo</MenuItem>
                    <MenuItem value={"Millet"}>Millet</MenuItem>
                    <MenuItem value={"Okra"}>Okra</MenuItem>
                    <MenuItem value={"Cocoyam"}>Cocoyam</MenuItem>
                    <MenuItem value={"Pepper"}>Pepper</MenuItem>
                    <MenuItem value={"Bergine"}>Aubergine</MenuItem>
                    
                    <MenuItem value={"ulet"}>Chicken</MenuItem>
                    <MenuItem value={"Cabbage"}>Cabbage</MenuItem>
                    <MenuItem value={"vache"}>Cow</MenuItem>
                   
                    <MenuItem value={"âne"}>Donkey </MenuItem>
                    <MenuItem value={"chiévres"}>Goat</MenuItem>
                    <MenuItem value={"cheavel"}>Horse</MenuItem>



                
                   
                  </Select>
                </FormControl>
              </Grid>
                  */}

              &nbsp; &nbsp;
             {/*<div style={{opacity:"0",width: '30%'}}>
              <Box sx={{ width: '20%',marginTop: '1.2%',}}>
                <SmallCustomSearchBar   title={"Search Crop"} />
              </Box>
              
              <Box sx={{ flexGrow: 1}}>
                <Button
                  variant="contained"
                  style={{ height: '45px', minWidth: '45px', backgroundColor: '#000000',  marginTop: '4.2%' }}
                >
                  <SearchIcon />
                </Button>
              </Box>
              </div>
                */}
         
              <Grid xs={12} sm={6} md={2} item sx={{mb: 0, 
                '@media (max-width: 768px)': { width: "100%" }
              }}>
             <FormControl sx={{ minWidth: 140, background: 'white', 
               '@media (max-width: 768px)': { minWidth: "100%", width: "100%" }
             }}>
                  <Select
                    value={selectedFilter}
                    onChange={(e) => {setSelectedFilter(e.target.value); dispatch(sortResponsesByDate(e.target.value,page,allResponses,filteredResponses)) }}
                    displayEmpty
                    
                    label=""
                    sx={{
                      height: 45,
                      minWidth: 120,
                      p: 1,
                      '@media (max-width: 768px)': { minWidth: "100%", width: "100%" }
                    }}
                  >
                    <MenuItem value="">
                      Filter Response Date
                    </MenuItem>
                    <MenuItem value={""}>All Response Date</MenuItem>
                    <MenuItem value={"Ascending"}>Ascending</MenuItem>
                    <MenuItem value={"Descending"}>Descending</MenuItem>
                   
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
            {/*here */}



        { 
        
       responsesFromDB.length > 0 ?  <ResponsesStatsLong  farmers={responsesFromDB}/> 
       :
       <center style={{marginTop:"2rem",marginBottom:"2rem"}}>
          No Responses.
       </center>

          }
           </div>
           </Grid>
 
           {/*<PaginateResponses style={{position:"relative"}} pages={totalPagesResponses} page={page} isAdmin={true} allResponses={allResponses} filteredResponses={filteredResponses}/>*/}

{/* OLD FARMER DISPLAY

           <Grid container spacing={2}>
<Grid item xs={8} md={12} lg={12}>
  <div style={{background: 'white',  padding: '10px',display:"flex",flexDirection:"column",gap:"1rem"}}>
   

{  
currentFarmersToDisplay && currentFarmersToDisplay.map((item,index)=>(

   <PitchCard pic={item.photo != null && item.photo != undefined && item.photo.trim() != ''?item.photo:
   index===0?redboy:index===1?greenboy:index===2?athlete:index===3?amfootball:index===4?redboy:index===5?greenboy:index===6?athlete:index===7?amfootball:index===8?redboy:index===9?greenboy:amfootball}
 
    data={item}
    collection={item.name?(item.name).toUpperCase(): item.firstName && item.lastName? (item.firstName + " " + item.lastName).toUpperCase():" "}
     name={'Dakar, Senegal'}
      uni={ item.produce?item.produce:item.what_crop_are_you_farming?item.what_crop_are_you_farming:item.farmingCrop?item.farmingCrop:" "}
      />

  ))

}   
  


    </div>

 

</Grid>


</Grid>

<Paginate style={{position:"relative"}} pages={totalPagesFarmers} page={page} isAdmin={true}/>


*/}









      </Container>





    }


    </>
  );
}
