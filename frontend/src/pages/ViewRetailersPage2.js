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
import jeansfarmer from 'src/assets/images/farmer3.jpeg';

import { FaPlus } from 'react-icons/fa6';
import FakeFormsStatsLong from 'src/components/home/fake-forms-stats-long';
import SearchIcon from '@mui/icons-material/Search';
import RetailerDetailsCard from 'src/components/home/retailer-details-card';
import RetailerRequestsStatsLong from 'src/components/home/retailer-requests-stats-long';
import RetailerProductsStatsLong from 'src/components/home/retailer-products-stats-long';
import { fetchAllRequests, fetchRequestsForOneRetailer, fetchRetailerProductsForOneRetailer } from 'src/redux/actions/group.action';
import { saveAllRequestsForOneRetailer } from 'src/redux/reducers/group.slice';
import RetailerAdditionalInfoCard from 'src/components/home/retailer-additional-info-card';

export default function ViewRetailersPage2() {
  const theme = useTheme();
  const { page } = useParams();
    
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { 
     allRequests,
     allFarmers,
     allRetailerFarmers,
     retailerInFocus,
    totalPagesForms,
    currentAgentsToDisplay,
     allRetailerProducts,
     allRequestsForOneRetailer,
     allProductsForOneRetailer,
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
  console.log("wWHAT IS RETAILER PRODUCTS ANYWAY==>",allProductsForOneRetailer) 

 /* const forcedId =  []
  currentResponsesToDisplay.forEach((item,index)=>{
  
    forcedId.push({
      ...item,
      id:item.id ? item.id: item._id ? item._id: item.OriginalResponseId ? item.OriginalResponseId:item.name ? item.name: Math.random()
    })
      
  })
  console.log('FORCED ID IS-->',forcedId)*/

  const[responsesFromDB,setResponsesFromDB] = useState([])
  const[retailerProductsFromDB,setRetailerProductsFromDB] = useState([])
  const[retailerRequestsFromDB,setRetailerRequestsFromDB] = useState([])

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


  console.log("WHAT'S OUR RETAILER IN FOCUS --->",retailerInFocus)
 
  useEffect(()=>{

    console.log("USER ON REQUESTS PAGE--->",user)

   if(!user){
    navigate('/login')
   }

  },[user])


  useEffect(()=>{

    

   dispatch(fetchRequestsForOneRetailer(retailerInFocus && retailerInFocus._id))

   dispatch(fetchRetailerProductsForOneRetailer(retailerInFocus && retailerInFocus._id))

  },[])


  useEffect(() => {
    /*THIS USE EFFECT IS IMPORTANT TO ASSGIN AN ID SO MUI DATA GRID WILL ACCEPT THE DATA */
  const forcedId =  []
  allRequestsForOneRetailer &&  allRequestsForOneRetailer.forEach((item,index)=>{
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
      id:item._id,
      riskScore:allRetailerFarmers.filter((farmer)=>(farmer.farmerId === item.farmerId)) && allRetailerFarmers.filter((farmer)=>(farmer.farmerId === item.farmerId))[0]?allRetailerFarmers.filter((farmer)=>(farmer.farmerId === item.farmerId))[0].riskScore:"7.5"
    })
  })

  setResponsesFromDB(forcedId)




  }, [allRequestsForOneRetailer])

console.log("ALL REQUESTS FOR ONE RETAILER--->",allRequestsForOneRetailer)

  useEffect(() => {
    /*THIS USE EFFECT IS IMPORTANT TO ASSGIN AN ID SO MUI DATA GRID WILL ACCEPT THE DATA */
  const forcedId =  []
  allProductsForOneRetailer &&  allProductsForOneRetailer.forEach((item,index)=>{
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

  setRetailerProductsFromDB(forcedId)

  console.log("RETAILER PRODUCTS FOR ONE RETAILER--->", forcedId)


  }, [allRetailerProducts])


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
      <Container style={{scale:"0.9",position:"relative",top:"-5rem",left:"-2rem"}} maxWidth="xl" >
    
     <Grid container spacing={2} alignItems="center" justifyContent="flex-end" style={{marginTop:"0.3rem",paddingRight:"0rem"}}> 
     
  
           <Grid container spacing={2} style={{position:"relative",left:"1rem", marginTop:'2rem'}}>
          
           <div style={{ background: 'transparent ', padding: '10px',width:"100%" }}>
              <RetailerDetailsCard data ={retailerInFocus && retailerInFocus} headerOne={'Statistics'} headerTwo={'Agent'} value={''} type={'one'}  farmName={'Jenkins Farm'} farmerName={"Djibril Cisse"} city={"Dakar, Senegal"} email={"djibril@ufarmx.com"} phoneNumber={"+221 555-123-1000"}  image={jeansfarmer}/>
            </div>
           </Grid>
        

        
        <Grid container spacing={2} style={{position:"relative",left:"1rem", marginTop:'0rem'}}>
          
          <div style={{ background: 'transparent ', padding: '10px',width:"100%" }}>
             
             <RetailerAdditionalInfoCard data={retailerInFocus && retailerInFocus} headerOne={'Statistics'} headerTwo={'Profile'} value={''} type={'one'} image={retailerInFocus && retailerInFocus.photo?retailerInFocus.photo:retailerInFocus &&retailerInFocus.take_a_picture ?retailerInFocus.take_a_picture:retailerInFocus && retailerInFocus.image ?retailerInFocus.image:""} index={retailerInFocus && retailerInFocus.index} farmName={''/*'Jenkins Farm'*/} farmerName={retailerInFocus && retailerInFocus.farmerName?retailerInFocus.farmerName:retailerInFocus && retailerInFocus.firstName && retailerInFocus.lastName?retailerInFocus.firstName + " " + retailerInFocus.lastName:"Joe Thomas"} city={retailerInFocus && retailerInFocus.location?retailerInFocus.location:"Dakar, Senegal"} email={"default@gmail.com"} agentId={retailerInFocus && retailerInFocus.agentAddedId} farmerId={retailerInFocus && retailerInFocus.farmerId} phoneNumber={retailerInFocus && retailerInFocus.phone_number?retailerInFocus.phone_number:"+221 555-380-1000"} />
           </div>
          </Grid>

        <br /> 
         <br />
         
          {/*SEARCH BAR AND CATEGORY FILTER COMBINATION */}
      <Grid
      container
      spacing={1}
      alignItems="center"
      style={{
        height: '3.3rem',
        display: 'none'/*'flex'*/,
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
          defaultValue=""
          variant="outlined"
          size="small"
          inputProps={{ 'aria-label': 'Category Select',
          style: {
            
            paddingLeft:"0.3rem"
          },
           }}
          style={{ height: '100%' }}
        >
          <MenuItem value="">All Categories</MenuItem>
          <MenuItem value="Seeds">Seeds</MenuItem>
          <MenuItem value="Fertilizers">Fertilizers</MenuItem>
          <MenuItem value="Equipment">Equipment</MenuItem>
          <MenuItem value="Pesticides">Pesticides</MenuItem>
        </Select>
      </Grid>
    </Grid>

     {/*SEARCH BAR AND CATEGORY FILTER COMBINATION --- END */}
         <br/>
    

      <Grid item /*xs={6}*/ style={{width:"max-content",display: 'flex',justifyContent:"flex-start", alignItems: 'flex-start', marginTop: "0rem", marginBottom: "0rem",backgroundColor:"#F9F9F9",borderRadius:"2rem",padding:"0.5rem" }}>

         
          </Grid>
     

          </Grid>
          
      



          <Grid item xs={12} md={12} lg={12} >


<div style={{display:"flex",flexDirection:"column",justifyContent:"flex-start",alignItems:"flex-start"}}>

<h2 style={{fontWeight:"500",marginBottom:"0rem",position:"relative",left:"0.6rem"}}>Requests</h2>
{/*<div>List of Super Admins</div>*/}

</div>


           <div style={{background: 'white',  padding: '0px',marginTop:"2rem"}}>



        { 
        
       responsesFromDB.length > 0 ?  <RetailerRequestsStatsLong  forms={responsesFromDB}/> 
       :
       <center style={{marginTop:"2rem",marginBottom:"2rem"}}>
          No  requests from this retailer.
       </center>

          }
           </div>
           </Grid>



          <Grid item xs={12} md={12} lg={12} sx={{marginTop:"2rem"}} >
           <div style={{background: 'white',  padding: '0px'}}>

       <div style={{display:"flex",flexDirection:"column",justifyContent:"flex-start",alignItems:"flex-start",position:"relative",left:"0.6rem"}}>
           <h2 style={{fontWeight:"500",marginBottom:"0rem"}}>Products</h2>
         {/*<div>List of Super Admins</div>*/}

      </div>



        { 
        
       retailerProductsFromDB.length > 0 ?  <RetailerProductsStatsLong  forms={retailerProductsFromDB}/> 
       :
       <center style={{marginTop:"2rem",marginBottom:"2rem"}}>
          No products produced by this retailer.
       </center>

          }
           </div>
           </Grid>
 
    
      </Container>





    }


    </>
  );
}

