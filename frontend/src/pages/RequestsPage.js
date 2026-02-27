import { Helmet } from 'react-helmet-async';
import { Grid, Container, TextField, InputAdornment, Box, Select, MenuItem, Button, CircularProgress, Paper } from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate,useParams } from 'react-router-dom';
import { BsFilterLeft } from 'react-icons/bs';

import { useDispatch, useSelector } from 'react-redux';
// @mui
import { useTheme, styled } from '@mui/material/styles';

import noimage from 'src/assets/images/no-image.jpg';
import RequestCard from 'src/components/home/request-card';
import athlete from 'src/assets/images/farmer3.jpeg';

import { FaPlus } from 'react-icons/fa6';
import FakeFormsStatsLong from 'src/components/home/fake-forms-stats-long';
import SearchIcon from '@mui/icons-material/Search';
import { fetchAllRequests } from 'src/redux/actions/group.action';

export default function RequestsPage() {
  const theme = useTheme();
  const { page } = useParams();
    
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { 
     allRequests,
    totalPagesForms,
    currentAgentsToDisplay,
    allFarmers,
  } = useSelector((state) => state.group);
  //console.log("All Farmers---->", allFarmers)
  
   
  const { students } = useSelector((state) => state.student);


  const [selectedClass, setSelectedClass] = useState(/.*/ );
  const [selectedSection, setSelectedSection] = useState(/.*/ );
  const [selectedFilter, setSelectedFilter] = useState('All'); /**not using regular expressions here */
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
  console.log('WHAT IS RESPONSES FROM DB--->', responsesFromDB);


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

    console.log("USER ON REQUESTS PAGE--->",user)

   if(!user){
    navigate('/login')
   }

  },[user])

  

  useEffect(()=>{

   dispatch(fetchAllRequests())
  },[])


  useEffect(() => {
    /*THIS USE EFFECT IS IMPORTANT TO ASSGIN AN ID SO MUI DATA GRID WILL ACCEPT THE DATA */
  let forcedId =  []
  //sort requests in order of createdAt here
  const sortedRequests = [...allRequests].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  ) 

  console.log("ARE THEY IN ORDER OF LATEST ?--->",sortedRequests)
  

   forcedId =  sortedRequests &&  sortedRequests.map((item,index)=>{
 
    const matchingFarmer = allFarmers && allFarmers.filter((farmer)=>((farmer.farmerId === item.farmerId ||farmer._id === item.farmer||farmer._id === item.farmerId ) )) ?allFarmers.filter((farmer)=>( (farmer.farmerId === item.farmerId ||farmer._id === item.farmer||farmer._id === item.farmerId) ))[0]:[]

    console.log("OK SO WHAT IS MATCHING FARMER B4 PUTTING IT IN -->",matchingFarmer);

   
    return {
      ...item,
      id:item._id,
      ...matchingFarmer
    } 

  })

  setResponsesFromDB(forcedId)

  console.log("RESPONSES FROM DB-->",forcedId);
  console.log("RESPONSES FROM DB-->",forcedId);
  
  }, [allRequests])

  
console.log("OK SO WHAT IS RESPONSES FROM DB ---->",responsesFromDB)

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

  const filterOptions = ['All', 'Pending', 'Approved', 'Activated', 'Denied', 'Closed'];
  const normalizedFilter = selectedFilter && selectedFilter !== 'All' ? selectedFilter.toLowerCase() : null
  const filteredResponses = normalizedFilter
    ? responsesFromDB.filter((item) => (item?.status || '').toLowerCase() === normalizedFilter)
    : responsesFromDB

    console.log("WHAT IS FILTERED RESPONSES ===>",filteredResponses)

//    useEffect(()=>{
//
//      setNormalizedFilter(selectedFilter && selectedFilter !== 'All' ? selectedFilter.toLowerCase() : null)
//    
//    },[selectedFilter])
//    
//    
//    useEffect(()=>{
//
//      setFilteredResponses(normalizedFilter
//        ? responsesFromDB.filter((item) => (item?.status || '').toLowerCase() === normalizedFilter)
//        : responsesFromDB)
//    },[normalizedFilter])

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
      <Container style={{scale:"0.9",position:"relative",top:"-5rem",left:"-2rem"}} maxWidth="xl" >
     <Grid container spacing={2} alignItems="center" justifyContent="flex-end" style={{marginTop:"0.3rem",paddingRight:"0rem"}}> 
     {/*<CustomToggleSwitch activeButton={activeButton} setActiveButton={setActiveButton} handleViewStudentsClick={handleViewStudentsClick} handleAddStudentsClick={handleAddStudentsClick}/>*/}
  
     <Grid container spacing={2} alignItems="center" justifyContent="flex-start" style={{display:"flex",alignItems:"flex-start",justifyContent:"flex-start",marginTop:"0.3rem",paddingRight:"0rem"}}> 
       
       <Grid item xs={12} style={{display:"flex",justifyContent:"space-between",alignItems:"center",position:"relative",left:"1rem"}}>
     
     <div style={{display:"flex",flexDirection:"column",justifyContent:"flex-start",alignItems:"flex-start"}}>
     
     <h1 style={{fontWeight:"500",marginBottom:"0rem"}}>Requests</h1>
     <div>Manage product requests from farmers</div>
     
     </div>
     
     
        <Button
        onClick={()=>{/*navigate('/dashboard/add-farmer')*/}}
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
             Add Request
         </Button>
     
     </Grid>
               </Grid>
           <Grid container spacing={2} style={{position:"relative",left:"1rem", marginTop:'2rem'}}>
           {/* First Grid Item */}
           <Grid item xs={12} md={2.32} lg={2.32}>
            <Paper
              sx={{
                p: 0,
                display: 'flex',
                flexDirection: 'column',
                height: 'max-content',
                border: '1px solid #F8F8F8',
                backgroundColor: '#F8F8F8',
                borderRadius: '10px',
              }}
            >
              <RequestCard
                header={'Pending'}
                value={ allRequests ? allRequests.filter((item)=>(item.status.toLowerCase() === 'pending')).length:'0'}  // currentAgentsToDisplay.length{/*"N23,500,000"*/}
                img={athlete}
                additions={'0'} 
              />
            </Paper>
          </Grid>
          


          {/* second Grid Item */}
          <Grid item xs={12} md={2.32} lg={2.32}>
            <Paper
              sx={{
                p: 0,
                display: 'flex',
                flexDirection: 'column',
                height: 'max-content',
                border: '1px solid #F8F8F8',
                backgroundColor: '#F8F8F8',
              
                borderRadius: '10px',
              }}
            >
              <RequestCard header={'Denied'} value={allRequests ? allRequests.filter((item)=>(item.status.toLowerCase() === 'denied')).length:'0'} additions={'0'} img={athlete}  />
            </Paper>
          </Grid>




          {/* third Grid Item */}
          <Grid item xs={12} md={2.32} lg={2.32}>
            <Paper
              sx={{
                p: 0,
                display: 'flex',
                flexDirection: 'column',
                height: 'max-content',
                border: '1px solid #F8F8F8',
                backgroundColor: '#F8F8F8',
                borderRadius: '10px',
              }}
            >
              <RequestCard header={'Approved'} value={ allRequests ? allRequests.filter((item)=>(item.status.toLowerCase() === 'approved')).length:'0'} img={athlete} additions={'0'} />
            </Paper>
          </Grid>



          {/* fourth Grid Item */}
          <Grid item xs={12} md={2.32} lg={2.32}>
            <Paper
              sx={{
                p: 0,
                display: 'flex',
                flexDirection: 'column',
                height: 'max-content',
                border: '1px solid #F8F8F8',
                backgroundColor: '#F8F8F8',
                borderRadius: '10px',
              }}
            >
              <RequestCard header={'Activated'} value={ allRequests ? allRequests.filter((item)=>(item.status.toLowerCase() === 'activated')).length:'0'} img={athlete} additions={'0'} />
            </Paper>
          </Grid>


            {/* fifth Grid Item */}
            <Grid item xs={12} md={2.32} lg={2.32}>
            <Paper
              sx={{
                p: 0,
                display: 'flex',
                flexDirection: 'column',
                height: 'max-content',
                border: '1px solid #F8F8F8',
                backgroundColor: '#F8F8F8',
                borderRadius: '10px',
              }}
            >
              <RequestCard header={'Closed'} value={ allRequests ? allRequests.filter((item)=>(item.status.toLowerCase() === 'closed')).length:'0'} img={athlete} additions={'0'} />
            </Paper>
          </Grid>





        </Grid>
        <br />

        <br />
         <br />
         
          {/*SEARCH BAR AND CATEGORY FILTER COMBINATION */}
      <Grid
      container
      spacing={1}
      alignItems="center"
      style={{
        height: '3.3rem',
        display: 'flex',
        padding: '0 1rem',
        marginBottom:"3rem",
        marginTop:"2rem",
        width:"104%",
      }}
    >
      {/* Search Bar */}
      <Grid item style={{ width: '70%', height: '100%' }}>
        <TextField
          fullWidth
          placeholder="Search Requests..."
          variant="outlined"
          size="small"
          style={{height: '2.8rem'}}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            style: {
              height: '100%',
              paddingLeft:"1rem",
              height: '2.8rem',
            },
          }}
        />
      </Grid>

      {/* Category Select */}
      <Grid item style={{ width: '25%', height: '100%' }}>
        <Select
          fullWidth
          displayEmpty
          value={selectedFilter}
          onChange={(event) => {
            setSelectedFilter(event.target.value)
           

          }
          }
          variant="outlined"
          size="small"
          inputProps={{ 'aria-label': 'Category Select',
          style: {
            
            paddingLeft:"2rem"
          },
           }}
          style={{ height: '100%' }}
        >
          {filterOptions.map((option) => (
            <MenuItem key={option} value={option} sx={{paddingLeft:"1rem"}}>
              {option}
            </MenuItem>
          ))}
        </Select>
      </Grid>
    </Grid>

     {/*SEARCH BAR AND CATEGORY FILTER COMBINATION --- END */}
         <br/>
    

      <Grid item /*xs={6}*/ style={{width:"max-content",display: 'flex',justifyContent:"flex-start", alignItems: 'flex-start', marginTop: "0rem", marginBottom: "0rem",backgroundColor:"#F9F9F9",borderRadius:"2rem",padding:"0.5rem" }}>

         
          </Grid>
     

          </Grid>
          
      



          <Grid item xs={12} md={12} lg={12} >
           <div style={{background: 'white',  padding: '0px',marginTop:"-2.5rem"}}>



        { 
        
       filteredResponses.length > 0 ?  <FakeFormsStatsLong  forms={filteredResponses}/> 
       :
       <center style={{marginTop:"2rem",marginBottom:"2rem"}}>
          No result for {selectedFilter}.
       </center>

          }
           </div>
           </Grid>
 
    
      </Container>





    }


    </>
  );
}

// import { Helmet } from 'react-helmet-async';
// import { Grid, Container, Typography, FormControl, Box, Select, MenuItem, Button, CircularProgress, Paper, TextField, InputAdornment } from '@mui/material';
// import { useEffect, useState } from 'react';
// import { useNavigate,useParams } from 'react-router-dom';

// import { useDispatch, useSelector } from 'react-redux';
// // @mui
// import { useTheme, styled } from '@mui/material/styles';
// import SearchIcon from '@mui/icons-material/Search';
// import athlete from 'src/assets/images/farmer3.jpeg';
// import { FaPlus } from 'react-icons/fa6';
// import FormsStatsLong from 'src/components/home/forms-stats-long';
// import FakeFormsStatsLong from 'src/components/home/fake-forms-stats-long';
// import DashboardCard from 'src/components/home/dashboard-card';
// import RequestCard from 'src/components/home/request-card';
// import { BsFilterLeft } from 'react-icons/bs';


// export default function RequestPage() {
//   const theme = useTheme();
//   const { page } = useParams();
    
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { user } = useSelector((state) => state.auth);
//   const { 
//      allRequests,
//     totalPagesForms,
//     currentAgentsToDisplay,
    
//   } = useSelector((state) => state.group);
//   console.log("All agents-->", currentAgentsToDisplay)
  
   
//   const { students } = useSelector((state) => state.student);

//   const [selectedAgent, setSelectedAgent] = useState(/.*/ );
//   const [loadingPage,setLoadingPage] = useState(false)

//   useEffect(()=>{
// setTimeout(()=>{
//   setLoadingPage(true)
//   }
//    ,1500)
//   },[])

//   console.log("SELECTED AGENT IS NOW==>",selectedAgent) 

//  /* const forcedId =  []
//   currentResponsesToDisplay.forEach((item,index)=>{
  
//     forcedId.push({
//       ...item,
//       id:item.id ? item.id: item._id ? item._id: item.OriginalResponseId ? item.OriginalResponseId:item.name ? item.name: Math.random()
//     })
      
//   })
//   console.log('FORCED ID IS-->',forcedId)*/

//   const[responsesFromDB,setResponsesFromDB] = useState([])

//   const farmer1 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724863974/farmer8_l3ewpm.png"
//   const farmer2 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724863990/farmer2_icjojq.png"
//   const farmer3 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724863997/farmer5_ip0m4q.png"
//   const farmer4 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724863998/farmer7_zsvpiv.png"
//   const farmer5 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724863996/farmer3_ngfl1i.png"
//   const farmer6 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724866493/farmer1_ijfjvu.png"
//   const farmer7 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724866568/farmer10_bnpjqc.png"
//   const farmer8 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724866571/farmer9_l6pqj5.png"
//   const farmer9 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724866573/farmer4_mp8ffo.png"
//   const farmer10 = "https://res.cloudinary.com/deoprtt98/image/upload/v1724866573/farmer6_fnwxhj.png"



 
//   useEffect(()=>{

//     console.log("USER ON REQUESTS PAGE--->",user)

//    if(!user){
//     navigate('/login')
//    }

//   },[user])




//   useEffect(() => {
//     /*THIS USE EFFECT IS IMPORTANT TO ASSGIN AN ID SO MUI DATA GRID WILL ACCEPT THE DATA */
//   const forcedId =  []
//   allRequests &&  allRequests.filter((item)=>(item.retailer_id === user._id)).forEach((item,index)=>{
//     forcedId.push({
//       ...item,
//       id:item._id,
//       riskScore: parseFloat((Math.random() * (9 - 3) + 3).toFixed(1)), // e.g. 5.7
//       total: (Math.random() * (50000 - 5000) + 5000).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ','),
//       items:3
//     })
//   })

//   setResponsesFromDB(forcedId)

//   console.log("WHAT WE ARE PRESENTING FOR REQUESTS-->",allRequests);
//   console.log("ALL REQUESTS-->",allRequests);

//   }, [allRequests])

//   const [selectedOption, setSelectedOption] = useState('');
//   const [activeButton, setActiveButton] = useState('viewStudents');

//   const handleSelectChange = (event) => {
//     setSelectedOption(event.target.value);
//   };

//   const handleViewStudentsClick = () => {
//     setActiveButton('viewStudents');
 
//   };

//   const handleAddStudentsClick = () => {
//     setActiveButton('addStudents');
//   };

//   return (
//     <>

//      <Helmet>
//         <title> UfarmX </title>
//       </Helmet>

// {totalPagesForms < 0 ||  !loadingPage?
//      <center style={{display:"flex",justifyContent:"center",alignItems:"center",height:"90vh"}}>
//       <CircularProgress/>
//      </center>
//   :
//       <Container style={{scale:"0.9",position:"relative",top:"-5rem",left:"-2rem"}} maxWidth="xl" >
//      <Grid container spacing={2} alignItems="center" justifyContent="flex-end" style={{marginTop:"0.3rem",paddingRight:"0rem"}}> 
//      {/*<CustomToggleSwitch activeButton={activeButton} setActiveButton={setActiveButton} handleViewStudentsClick={handleViewStudentsClick} handleAddStudentsClick={handleAddStudentsClick}/>*/}
  
//      <Grid container spacing={2} alignItems="center" justifyContent="flex-start" style={{display:"flex",alignItems:"flex-start",justifyContent:"flex-start",marginTop:"0.3rem",paddingRight:"0rem"}}> 
       
//        <Grid item xs={12} style={{display:"flex",justifyContent:"space-between",alignItems:"center",position:"relative",left:"1rem"}}>
     
//      <div style={{display:"flex",flexDirection:"column",justifyContent:"flex-start",alignItems:"flex-start"}}>
     
//      <h1 style={{fontWeight:"500",marginBottom:"0rem"}}>Requests</h1>
//      <div>Manage product requests from farmers</div>
//      <br/>
//      <br/>
//      </div>
     
//        {
//         <Button
//         onClick={()=>{}}
//               variant={'contained'}
//               style={{
//                 minHeight: '50px',
//                 maxWidth: '170px',
//                 backgroundColor: '#0A6054',
                
//                 color: 'white',
//                 border: '1px solid black',
//                 fontWeight:"400",
//                 fontSize:"1.1rem",
//                 borderRadius: '5px',
//                 marginRight: '12px',
//               }}
              
//             >
//              <FaPlus   style={{marginRight:"0.1rem"}}/>
//              Add Request
//          </Button>
//           }
     
//      </Grid>
//                </Grid>
   

//                <Grid container spacing={2} style={{position:"relative",left:"1rem"}}>
//           {/* First Grid Item */}
//           <Grid item xs={12} md={3.92} lg={3.92}>
//             <Paper
//               sx={{
//                 p: 0,
//                 display: 'flex',
//                 flexDirection: 'column',
//                 height: 'max-content',
//                 border: '1px solid #F8F8F8',
//                 backgroundColor: '#F8F8F8',
//                 borderRadius: '10px',
//               }}
//             >
//               <RequestCard
//                 header={'Pending'}
//                 value={ '0'} // currentAgentsToDisplay.length{/*"N23,500,000"*/}
//                 img={athlete}
//                 additions={'0'} 
//               />
//             </Paper>
//           </Grid>
          

//           {/* Second Grid Item */}
//           <Grid item xs={12} md={3.92} lg={3.92}>
//             <Paper
//               sx={{
//                 p: 0,
//                 display: 'flex',
//                 flexDirection: 'column',
//                 height: 'max-content',
//                 border: '1px solid #F8F8F8',
//                 backgroundColor: '#F8F8F8',
//                 borderRadius: '10px',
//               }}
//             >
//               <RequestCard header={'Responded'} value={ '0'} img={athlete} additions={'0'} />
//             </Paper>
//           </Grid>

        

//           {/* third Grid Item */}
//           <Grid item xs={12} md={3.92} lg={3.92}>
//             <Paper
//               sx={{
//                 p: 0,
//                 display: 'flex',
//                 flexDirection: 'column',
//                 height: 'max-content',
//                 border: '1px solid #F8F8F8',
//                 backgroundColor: '#F8F8F8',
              
//                 borderRadius: '10px',
//               }}
//             >
//               <RequestCard header={'Rejected'} value={'0'} additions={'0'} img={athlete}  />
//             </Paper>
//           </Grid>
//         </Grid>
//         <br />

//         <br />
//          <br />
         

             
//       {/*SEARCH BAR AND CATEGORY FILTER COMBINATION */}
//       <Grid
//       container
//       spacing={1}
//       alignItems="center"
//       style={{
//         height: '3.3rem',
//         display: 'flex',
//         padding: '0 1rem',
//         marginBottom:"3rem",
//         marginTop:"2rem",
//         width:"104%",
//       }}
//     >
//       {/* Search Bar */}
//       <Grid item style={{ width: '70%', height: '100%' }}>
//         <TextField
//           fullWidth
//           placeholder="Search Requests..."
//           variant="outlined"
//           size="small"
//           style={{height: '2.8rem'}}
//           InputProps={{
//             startAdornment: (
//               <InputAdornment position="start">
//                 <SearchIcon />
//               </InputAdornment>
//             ),
//             style: {
//               height: '100%',
//               paddingLeft:"1rem",
//               height: '2.8rem',
//             },
//           }}
//         />
//       </Grid>

//       {/* Category Select */}
//       <Grid item style={{ width: '25%', height: '100%' }}>
//         <Select
//           fullWidth
//           displayEmpty
//           defaultValue=""
//           variant="outlined"
//           size="small"
//           inputProps={{ 'aria-label': 'Category Select',
//           style: {
            
//             paddingLeft:"0.3rem"
//           },
//            }}
//           style={{ height: '100%' }}
//         >
//           <MenuItem value="">All Categories</MenuItem>
//           <MenuItem value="Seeds">Seeds</MenuItem>
//           <MenuItem value="Fertilizers">Fertilizers</MenuItem>
//           <MenuItem value="Equipment">Equipment</MenuItem>
//           <MenuItem value="Pesticides">Pesticides</MenuItem>
//         </Select>
//       </Grid>

//       {/* Filter Emoji */}
//       <Grid item style={{ width: '5%', height: '100%' }}>
//         <Box
//           display="flex"
//           alignItems="center"
//           justifyContent="center"
//           sx={{
//             height: '100%',
//             backgroundColor: '#FFFFFF',
//             borderRadius: '5px',
//             cursor: 'pointer',
//             border: '1px solid #ccc',
//           }}
//         >
//           <span role="img" aria-label="filter">
//             <BsFilterLeft style={{fontSize:"1.5rem"}}/>
//           </span>
          
//         </Box>
//       </Grid>
//     </Grid>

//     {/*SEARCH BAR AND CATEGORY FILTER COMBINATION --- END */}
//          <br/>
    

//       <Grid item /*xs={6}*/ style={{width:"max-content",display: 'flex',justifyContent:"flex-start", alignItems: 'flex-start', marginTop: "0rem", marginBottom: "0rem",backgroundColor:"#F9F9F9",borderRadius:"2rem",padding:"0.5rem" }}>  
//           </Grid>
     

//           </Grid>
          
//           <Grid item xs={12} md={12} lg={12} >
//            <div style={{background: 'white',  padding: '0px',marginTop:"-2.5rem"}}>
//         { 
        
//        responsesFromDB.length > 0 ?  <FakeFormsStatsLong  forms={responsesFromDB}/> 
//        :
//        <center style={{marginTop:"2rem",marginBottom:"2rem"}}>
//           No Requests to display.
//        </center>

//           }
//            </div>
//            </Grid>
 
//            {/*<PaginateResponses style={{position:"relative"}} pages={totalPagesResponses} page={page} isAdmin={true} allResponses={allResponses} filteredResponses={filteredResponses}/>*/}

// {/* OLD FARMER DISPLAY

//            <Grid container spacing={2}>
// <Grid item xs={8} md={12} lg={12}>
//   <div style={{background: 'white',  padding: '10px',display:"flex",flexDirection:"column",gap:"1rem"}}>
   

// {  
// currentFarmersToDisplay && currentFarmersToDisplay.map((item,index)=>(

//    <PitchCard pic={item.photo != null && item.photo != undefined && item.photo.trim() != ''?item.photo:
//    index===0?redboy:index===1?greenboy:index===2?athlete:index===3?amfootball:index===4?redboy:index===5?greenboy:index===6?athlete:index===7?amfootball:index===8?redboy:index===9?greenboy:amfootball}
 
//     data={item}
//     collection={item.name?(item.name).toUpperCase(): item.firstName && item.lastName? (item.firstName + " " + item.lastName).toUpperCase():" "}
//      name={'Dakar, Senegal'}
//       uni={ item.produce?item.produce:item.what_crop_are_you_farming?item.what_crop_are_you_farming:item.farmingCrop?item.farmingCrop:" "}
//       />

//   ))

// }   
  


//     </div>

 

// </Grid>


// </Grid>

// <Paginate style={{position:"relative"}} pages={totalPagesFarmers} page={page} isAdmin={true}/>


// */}









//       </Container>





//     }


//     </>
//   );
// }
