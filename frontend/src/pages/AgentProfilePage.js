import { Helmet } from 'react-helmet-async';
import { Grid, Container, Typography, Paper, Button, MenuItem, FormControl, Select, Box, CircularProgress } from '@mui/material';
import { useEffect, useState } from 'react';
import { fCurrency, fNumber } from '../utils/formatNumber';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import EmptyRowCard from 'src/components/home/empty-row-card';
import SearchIcon from '@mui/icons-material/Search';
import { fetchUserData } from 'src/redux/actions/auth.action';
// @mui
import { useTheme, styled } from '@mui/material/styles';


import SmallCustomSearchBar from 'src/components/global/SmalllCustomSearchBar';
import AdditionalInfoCard from 'src/components/home/additional-info-card';
import CropDepositStats from 'src/components/home/crop-deposit-stats';
import CropStats from 'src/components/home/crop-stats';
import ScrollingCampaignCard from 'src/components/home/scrolling-campaign-card';
import FarmerStats from 'src/components/home/farmer-stats';
import { fetchFarmersFromPage,fetchAgentsFromPage, sectionFarmersFromPageForThisAgent } from 'src/redux/actions/group.action';
import ContainerHomeCard from 'src/components/home/container-agent-card';
import ContainerAgentCard from 'src/components/home/container-agent-card';
import FarmerStatsLong from 'src/components/home/farmer-stats-long';
import PaginateFarmersForThisAgent from 'src/components/buttons/PaginateFarmersForThisAgent';
import ResponsesStatsLong from 'src/components/home/responses-stats-long';

const CHART_HEIGHT = 392;
const LEGEND_HEIGHT = 72;

const CHART_DATA = [50, 50];

export default function AgentProfilePage() {
  const theme = useTheme();

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { page } = useParams();

  const { user } = useSelector((state) => state.auth);


 
  useEffect(()=>{

   if(!user || user && !user.user_id){
    navigate('/login')
   }

  },[user])


  const { agentInFocus } = useSelector((state) => state.group);
  
 
  const[farmersFromDB,setFarmersFromDB] = useState([])
  const[responsesFromDB,setResponsesFromDB] = useState([])

  const[loading,setLoading] = useState(false)


  const { myGroups,
          isLoading,
         currentFarmersForThisAgent,
         currentAgentsToDisplay,
         totalPagesFarmersForThisAgent,
         allResponsesAdmin,
         allFarmersForThisAgent,
         filteredFarmersForThisAgent 
        } = useSelector((state) => state.group);

  //const { students } = useSelector((state) => state.student);


  //useEffect(() => {
  //  if(!agentInFocus||agentInFocus &&  !agentInFocus.firstName){
  //   return navigate("/dashboard/deposits");
  //  }
  // }, [])

  console.log("AGENT PROFILE PAGE,  AGENT IN FOCUS IS-->",agentInFocus)




//  useEffect(() => {
//
//   
//     
//      dispatch(fetchFarmersFromPage(1))
//      dispatch(fetchAgentsFromPage(1))
//     
//
//  }, [])


//useEffect(()=>{
//  /**THIS USE EFFECT IS FOR INITIAL LOAD, USUALLY AFTER LOGIN, WITHOUT HAVING SELECTED A PAGE */
//if(!page){
//  dispatch(sectionFarmersFromPageForThisAgent(1,allFarmersForThisAgent,filteredFarmersForThisAgent))
//}else{
//  dispatch(sectionFarmersFromPageForThisAgent(page,allFarmersForThisAgent,filteredFarmersForThisAgent))
//}
//
//},[page])


  useEffect(()=>{


    let responsesFromDBArray = [


    ]
  
    allResponsesAdmin && allResponsesAdmin.forEach((item,index)=>(
  
     
      responsesFromDBArray.push({...item,

        id:item._id?item._id:item.id?item.id: item.OriginalResponseId?item.OriginalResponseId :Math.random(),
      
      })
    ))

    setResponsesFromDB(responsesFromDBArray)

    if(!responsesFromDBArray){
      setLoading(true)

      setTimeout(()=>{
        setLoading(false)
      },4000)
    }
  
    console.log("responses from DB FOR THIS PARTICULAR AGENT state is now-->",responsesFromDB)
  

  },[allResponsesAdmin])



  useEffect(()=>{


    let farmersFromDBArray = [


    ]
  
    currentFarmersForThisAgent && currentFarmersForThisAgent.forEach((item,index)=>(
  
     
      farmersFromDBArray.push({...item,

        id:item._id?item._id:item.id?item.id: item.OriginalResponseId?item.OriginalResponseId :Math.random(),
      
      })
    ))

    setFarmersFromDB(farmersFromDBArray)

    if(!farmersFromDBArray){
      setLoading(true)

      setTimeout(()=>{
        setLoading(false)
      },4000)
    }
  
    console.log("farmers from DB FOR THIS PARTICULAR AGENT state is now-->",farmersFromDB)
  

  },[currentFarmersForThisAgent])





  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('');


 


  return (
    <>

      <Helmet>
        <title> UfarmX </title>
      </Helmet>

      <Container sx={{ scale: {xs: "1", sm: "0.9"}, position: "relative", top: {md:"1rem", xs: '3rem'}, padding: {xs: "1rem", sm: "0rem"}}} maxWidth="xl">
        
       
  
      
        <Grid container spacing={3}>


        <Grid container spacing={2} sx={{
          background: 'white' /*'#F8F8F8'*/, 
          padding: {xs: '5px', sm: '10px'}
        }}>
       
       {/**here 2 */}
         <Grid container spacing={2} sx={{ padding: {xs: '5px', sm: '10px'}}}>
         <Grid item xs={12} sm={3} sx={{mb: 0}}>
       <p style={{
         fontSize: {xs: "20px", sm: "24px"},
         fontWeight: "600",
         position: "relative",
         top: {xs: "0rem", sm: "-1.2rem"},
         left: {xs: "0rem", sm: "2rem"},
         textAlign: {xs: "center", sm: "left"}
       }}>Responses</p>
        </Grid>
      
      
      
       <Grid item xs={6} sm={2} sx={{mb: 0, display: {xs: "none", sm: "block"}}}>
    <FormControl sx={{ minWidth: 140, background: 'white' }}>
         <Select
           value={selectedClass}
           onChange={(e) => setSelectedClass(e.target.value)}
           displayEmpty
           label=""
           sx={{
             height: 45,
             minWidth: 140,
             p: 1,
           }}
         >
           <MenuItem value="">
             Select Type
           </MenuItem>
       <MenuItem value={'1'}>1</MenuItem>
       <MenuItem value={'2'}>2</MenuItem>
       <MenuItem value={'3'}>3</MenuItem>
       <MenuItem value={'4'}>4</MenuItem>
      
         </Select>
       </FormControl>
     </Grid>
  
    <Grid item xs={6} sm={2} sx={{mb: 0, display: {xs: "none", sm: "block"}}}>
    <FormControl sx={{ minWidth: 140, background: 'white' }}>
         <Select
           value={selectedSection}
           onChange={(e) => setSelectedSection(e.target.value)}
           displayEmpty
           label=""
           sx={{
             height: 45,
             minWidth: 140,
             p: 1,
           }}
         >
           <MenuItem value="">
             Select Class
           </MenuItem>
           <MenuItem value={1}>1</MenuItem>
           <MenuItem value={2}>2</MenuItem>
           <MenuItem value={3}>3</MenuItem>
          
         </Select>
       </FormControl>
     </Grid>
     &nbsp; &nbsp;

     <Box sx={{ 
       width: {xs: "100%", sm: "20%"}, 
       marginTop: {xs: "0.5%", sm: "1.2%"}
     }}>
       <SmallCustomSearchBar title={"Search Crop"} />
     </Box>
     
     <Box sx={{ flexGrow: 1, display: {xs: "block", sm: "block"}}}>
       <Button
         variant="contained"
         sx={{ 
           height: '45px', 
           minWidth: '45px', 
           backgroundColor: '#000000',  
           marginTop: {xs: '0.5%', sm: '9.5%'} 
         }}
       >
         <SearchIcon />
       </Button>
     </Box>

     <Grid item sx={{
       mb: 0, 
       width: {xs: "100%", sm: "auto"},
       marginTop: {xs: "1rem", sm: "0"}
     }}>
    <FormControl sx={{ 
      minWidth: {xs: "100%", sm: 140}, 
      background: 'white' 
    }}>
         <Select
           value={selectedFilter}
           onChange={(e) => setSelectedFilter(e.target.value)}
           displayEmpty
           label=""
           sx={{
             height: 45,
             minWidth: {xs: "100%", sm: 120},
             p: 1,
           }}
         >
           <MenuItem value="">
             Filter By
           </MenuItem>
           <MenuItem value={1}>Option 1</MenuItem>
           <MenuItem value={2}>Option 2</MenuItem>
           <MenuItem value={3}>Option 3</MenuItem>
         </Select>
       </FormControl>
     </Grid>
   </Grid>
   {/*here */}

           <Grid item xs={12} md={12} lg={12}>
           <div style={{
             background: 'white' /*'#F8F8F8'*/,  
             padding: '10px',
             marginTop: {xs: "0rem", sm: "-2.5rem"}
           }}>
        { 

        responsesFromDB && responsesFromDB.length ?
        
          <ResponsesStatsLong  farmers={responsesFromDB}/> 

          :
          
          <center style={{marginTop: {xs: "2rem", sm: "2rem"}}}>
       {
        loading?  
          <CircularProgress/>
          : 
          "No Responses for this agent!"
        }
          </center>
          
          }
           </div>
           </Grid>
           
         </Grid>
        
      
        <br />
        <br />
        <br />


          <Grid container spacing={2} sx={{
            background: 'white' /*'#F8F8F8'*/, 
            padding: {xs: '5px', sm: '10px'},
            marginTop: {xs: "1rem", sm: "0rem"}
          }}>
       
       {/**here 2 */}
         <Grid container spacing={2} sx={{ padding: {xs: '5px', sm: '10px'}}}>
         <Grid item xs={12} sm={3} sx={{mb: 0}}>
       <p style={{
         fontSize: {xs: "20px", sm: "24px"},
         fontWeight: "600",
         position: "relative",
         top: {xs: "0rem", sm: "-1.2rem"},
         left: {xs: "0rem", sm: "2rem"},
         textAlign: {xs: "center", sm: "left"}
       }}>Farmers</p>
        </Grid>
      
      
      
       <Grid item xs={6} sm={2} sx={{mb: 0, display: {xs: "none", sm: "block"}}}>
    <FormControl sx={{ minWidth: 140, background: 'white' }}>
         <Select
           value={selectedClass}
           onChange={(e) => setSelectedClass(e.target.value)}
           displayEmpty
           label=""
           sx={{
             height: 45,
             minWidth: 140,
             p: 1,
           }}
         >
           <MenuItem value="">
             Select Type
           </MenuItem>
       <MenuItem value={'JSS 1'}>1</MenuItem>
       <MenuItem value={'JSS 2'}>2</MenuItem>
       <MenuItem value={'JSS 3'}>3</MenuItem>
       <MenuItem value={'SS 1'}>4</MenuItem>
      
         </Select>
       </FormControl>
     </Grid>
  
    <Grid item xs={6} sm={2} sx={{mb: 0, display: {xs: "none", sm: "block"}}}>
    <FormControl sx={{ minWidth: 140, background: 'white' }}>
         <Select
           value={selectedSection}
           onChange={(e) => setSelectedSection(e.target.value)}
           displayEmpty
           label=""
           sx={{
             height: 45,
             minWidth: 140,
             p: 1,
           }}
         >
           <MenuItem value="">
             Select Class
           </MenuItem>
           <MenuItem value={1}>1</MenuItem>
           <MenuItem value={2}>2</MenuItem>
           <MenuItem value={3}>3</MenuItem>
          
         </Select>
       </FormControl>
     </Grid>
     &nbsp; &nbsp;

     <Box sx={{ 
       width: {xs: "100%", sm: "20%"}, 
       marginTop: {xs: "0.5%", sm: "1.2%"}
     }}>
       <SmallCustomSearchBar title={"Search Crop"} />
     </Box>
     
     <Box sx={{ flexGrow: 1, display: {xs: "block", sm: "block"}}}>
       <Button
         variant="contained"
         sx={{ 
           height: '45px', 
           minWidth: '45px', 
           backgroundColor: '#000000',  
           marginTop: {xs: '0.5%', sm: '9.5%'} 
         }}
       >
         <SearchIcon />
       </Button>
     </Box>

     <Grid item sx={{
       mb: 0, 
       width: {xs: "100%", sm: "auto"},
       marginTop: {xs: "1rem", sm: "0"}
     }}>
    <FormControl sx={{ 
      minWidth: {xs: "100%", sm: 140}, 
      background: 'white' 
    }}>
         <Select
           value={selectedFilter}
           onChange={(e) => setSelectedFilter(e.target.value)}
           displayEmpty
           label=""
           sx={{
             height: 45,
             minWidth: {xs: "100%", sm: 120},
             p: 1,
           }}
         >
           <MenuItem value="">
             Filter By
           </MenuItem>
           <MenuItem value={1}>Option 1</MenuItem>
           <MenuItem value={2}>Option 2</MenuItem>
           <MenuItem value={3}>Option 3</MenuItem>
         </Select>
       </FormControl>
     </Grid>
   </Grid>
   {/*here */}

           <Grid item xs={12} md={12} lg={12}>
           <div style={{
             background: 'white' /*'#F8F8F8'*/,  
             padding: '10px',
             marginTop: {xs: "0rem", sm: "-2.5rem"}
           }}>
        { 

        farmersFromDB && farmersFromDB.length ?
        
          <FarmerStatsLong  farmers={farmersFromDB}/> 

          :
          
          <center style={{marginTop: {xs: "2rem", sm: "2rem"}}}>
       {
        loading?  
          <CircularProgress/>
          : 
          "No Farmers for this agent!"
        }
          </center>
          
          }
           </div>
           </Grid>
           
         </Grid>


        </Grid>
      </Container>
    </>
  );
}
