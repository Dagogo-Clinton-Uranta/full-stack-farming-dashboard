import { Helmet } from 'react-helmet-async';
import { Grid, Container, Typography, FormControl, Box, Select, MenuItem, Button, CircularProgress } from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate,useParams } from 'react-router-dom';

import { useDispatch, useSelector } from 'react-redux';
import { fetchMyGroups,fetchFarmersFromPage, filterFarmersByCrop, filterFarmersByLocation,filterResponsesByForm, filterFarmersByCropType, sectionResponsesFromPage,sortResponsesByDate, filterResponsesByAgent } from 'src/redux/actions/group.action';
import { fetchUserData } from 'src/redux/actions/auth.action';

import merge from 'lodash/merge';
// @mui
import { useTheme, styled } from '@mui/material/styles';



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
import FormsStatsLong from 'src/components/home/forms-stats-long';
import FakeFormsStatsLong from 'src/components/home/fake-forms-stats-long';
import RetailerStatsLong from 'src/components/home/retailers-stats-long';


export default function RetailersPage() {
  const theme = useTheme();
  const { page } = useParams();
    
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { 
    myGroups,
     isLoading,
     currentResponsesToDisplay,
     currentFormsToDisplay,
     allForms,
     allRequests,
     allRetailers,
    totalPagesResponses,
    totalPagesForms,
    allResponses,
    currentAgentsToDisplay,
    filteredResponses,
    currentLocationFilter,
    currentCropFilter,
    currentCropTypeFilter
    
  } = useSelector((state) => state.group);
  console.log("All agents-->", currentAgentsToDisplay)
  
   
  const { students } = useSelector((state) => state.student);


  const [selectedClass, setSelectedClass] = useState(/.*/ );
  const [selectedSection, setSelectedSection] = useState(/.*/ );
  const [selectedFilter, setSelectedFilter] = useState(''); /**not using regular expressions here */
  const [selectedForm, setSelectedForm] = useState(/.*/ );
  const [selectedAgent, setSelectedAgent] = useState(/.*/ );
  const [loadingPage,setLoadingPage] = useState(false)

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



 
  useEffect(()=>{

    console.log("USER ON REtailers PAGE--->",user)

   if(!user){
    navigate('/login')
   }

  },[user])




  useEffect(() => {
    /*THIS USE EFFECT IS IMPORTANT TO ASSGIN AN ID SO MUI DATA GRID WILL ACCEPT THE DATA */
  const forcedId =  []
  allRetailers &&  allRetailers.forEach((item,index)=>{
   /*   console.log("Names are ", item);
    if(item.title === "Farmer Credit Analysis") {
      forcedId.push({
        ...item,
        title:"Kareem Balikis",
        id:item.id ? item.id: item._id ? item._id: item.OriginalResponseId ? item.OriginalResponseId:item.name ? item.name: Math.random()
      })


      forcedId.push({
        ...item,
        title:"Sikir Adeta",
        id: Math.random()

    }*/
    forcedId.push({
      ...item,
      id:item._id
    })
  })

  setResponsesFromDB(forcedId)

  console.log("WHAT WE ARE PRESENTING FOR RETAILERS-->",allRetailers);
  console.log("ALL Retailers-->",allRetailers);

  }, [allRetailers])


//useEffect(()=>{
//  /**THIS USE EFFECT IS FOR INITIAL LOAD, USUALLY AFTER LOGIN, WITHOUT HAVING SELECTED A PAGE */
//  if(!page){
//
//      dispatch(sectionResponsesFromPage(1,allResponses,filteredResponses))
//
//  }else{
//   
//    dispatch(sectionResponsesFromPage(page,allResponses,filteredResponses))
//  
//   
//  }
//
//},[page,selectedForm,selectedAgent,selectedFilter,filteredResponses])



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

{totalPagesForms < 0 ||  !loadingPage?
     <center style={{display:"flex",justifyContent:"center",alignItems:"center",height:"90vh"}}>
      <CircularProgress/>
     </center>
  :
      <Container style={{scale:"0.9",position:"relative",top:"-3rem",left:"-2rem"}} maxWidth="xl" >
     <Grid container spacing={2} alignItems="center" justifyContent="flex-end" style={{marginTop:"0.3rem",paddingRight:"0rem"}}> 
     {/*<CustomToggleSwitch activeButton={activeButton} setActiveButton={setActiveButton} handleViewStudentsClick={handleViewStudentsClick} handleAddStudentsClick={handleAddStudentsClick}/>*/}
  
     <Grid container spacing={2} alignItems="center" justifyContent="flex-start" style={{display:"flex",alignItems:"flex-start",justifyContent:"flex-start",marginTop:"0.3rem",paddingRight:"0rem"}}> 
       
       <Grid item xs={12} style={{display:"flex",justifyContent:"space-between",alignItems:"center",position:"relative",left:"1rem"}}>
     
     <div style={{display:"flex",flexDirection:"column",justifyContent:"flex-start",alignItems:"flex-start"}}>
     
     <h1 style={{fontWeight:"500",marginBottom:"0rem"}}>Retailers</h1>
     <div>View and manage all retailers</div>
     
     </div>
     
     
        <Button
        onClick={()=>{navigate('/dashboard/new-add-new-retailer')}}
        // onClick={()=>{navigate('/dashboard/add-retailer')}}
              variant={'contained'}
              style={{
                minHeight: '50px',
                maxWidth: '170px',
                backgroundColor: '#0A6054',
                // backgroundColor: '#FFFFFF',
     
                color: 'white',
                border: '1px solid black',
                fontWeight:"400",
                fontSize:"1.1rem",
                borderRadius: '5px',
                marginRight: '12px',
              }}
              
            >
             <FaPlus   style={{marginRight:"0.1rem"}}/>
             New Retailer
         </Button>
     
     </Grid>
     
     
               </Grid>
        
         

         <Grid container spacing={2} alignItems="center" justifyContent="flex-end" style={{display:"flex",alignItems:"flex-end",justifyContent:"flex-end",paddingRight:"0rem",position:"relative",left:"1rem"}}> 
         
         <Grid item  style={{width:"max-content",display: 'flex',justifyContent:"flex-start", alignItems: 'flex-start', marginTop: "1.5rem", marginBottom: "2rem",borderRadius:"2rem",padding:"0.5rem" }}>
        
             <Box sx={{ width: '100%', marginTop: '0%'}}>
               <SmallCustomSearchBar   title={"Search Retailers"} />
             </Box>
          </Grid>

         
            <Grid item  style={{width:"max-content",display: 'flex',justifyContent:"flex-start", alignItems: 'flex-start', marginTop: "1.5rem", marginBottom: "2rem",backgroundColor:"#F9F9F9",borderRadius:"2rem",padding:"0.5rem" }}>
            

              <Box sx={{ width: '100%'}}>
           
                <Button
                  variant={'contained'}
                  style={{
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
                  }}
                  
                >
                 <CiFilter  style={{marginRight:"0.5rem"}}/>
                 Filters
                </Button>
  
              </Box>
  
           
            </Grid>



         </Grid>
         <br/>
    

      <Grid item /*xs={6}*/ style={{width:"max-content",display: 'flex',justifyContent:"flex-start", alignItems: 'flex-start', marginTop: "0rem", marginBottom: "0rem",backgroundColor:"#F9F9F9",borderRadius:"2rem",padding:"0.5rem" }}>

         
          </Grid>
     

          </Grid>
          
      



          <Grid item xs={12} md={12} lg={12} >
           <div style={{ padding: '0px',}}>

          {/* <Grid sx={{display: 'flex', flexDirection: 'row', gap: '1rem', padding:' 1rem', }}>
            <div 
              style={{
                borderRadius: 20, 
                padding: '2rem', 
                width: '18rem', 
                height: '10rem',
                display: 'flex',
                flexDirection: 'column', 
                justifyContent: 'space-between',
                border: '1.5px solid #E0E0E0',  
              }}
            >
                <Typography variant="subtitle1" sx={{  }}>
                  Total Retailers
                </Typography>
                
                <Grid container direction="column">
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                      {allRetailers.length}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      Registered
                    </Typography>
                </Grid>
            </div>
            <div 
              style={{
                borderRadius: 20, 
                padding: '2rem', 
                width: '18rem', 
                height: '10rem',
                display: 'flex',
                flexDirection: 'column', 
                justifyContent: 'space-between',
                border: '1.5px solid #E0E0E0',  
              }}
            >
                <Typography variant="subtitle1" sx={{  }}>
                  Active Retailers
                </Typography>
                
                <Grid container direction="column">
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                      {allRetailers?.active?.length || 0}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      0%
                    </Typography>
                </Grid>
            </div>
            <div 
              style={{
                borderRadius: 20, 
                padding: '2rem', 
                width: '18rem', 
                height: '10rem',
                display: 'flex',
                flexDirection: 'column', 
                justifyContent: 'space-between',
                border: '1.5px solid #E0E0E0',  
              }}
            >
                <Typography variant="subtitle1" sx={{  }}>
                  Loans Generated
                </Typography>
                
                <Grid container direction="column">
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                      {allRetailers.length}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      Registered
                    </Typography>
                </Grid>
            </div>
            <div 
              style={{
                borderRadius: 20, 
                padding: '2rem', 
                width: '18rem', 
                height: '10rem',
                display: 'flex',
                flexDirection: 'column', 
                justifyContent: 'space-between',
                border: '1.5px solid #E0E0E0',  
              }}
            >
                <Typography variant="subtitle1" sx={{  }}>
                  Total Retailers
                </Typography>
                
                <Grid container direction="column">
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                      {allRetailers.length}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      Registered
                    </Typography>
                </Grid>
            </div>
            <div 
              style={{
                borderRadius: 20, 
                padding: '2rem', 
                width: '18rem', 
                height: '10rem',
                display: 'flex',
                flexDirection: 'column', 
                justifyContent: 'space-between',
                border: '1.5px solid #E0E0E0',  
              }}
            >
                <Typography variant="subtitle1" sx={{  }}>
                  Total Retailers
                </Typography>
                
                <Grid container direction="column">
                    <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                      {allRetailers.length}
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.8 }}>
                      Registered
                    </Typography>
                </Grid>
            </div>
          </Grid> */}

        { 
        
       responsesFromDB.length > 0 ?  
      //  <></>
       <RetailerStatsLong  forms={responsesFromDB}/> 
       :
       <center style={{marginTop:"2rem",marginBottom:"2rem"}}>
          No Retailers yet.
       </center>

          }
           </div>
           </Grid>
 
           









      </Container>





    }


    </>
  );
}
