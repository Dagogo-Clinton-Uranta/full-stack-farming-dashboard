import React, { useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Avatar,
  Typography,
  Box,
  Chip,
  Stack,
  Select,
  MenuItem,
  Button,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import RequestInfoCard from "./request-info-card";
import { useDispatch, useSelector } from "react-redux";

import defaultFarmerPic from 'src/assets/images/farmer10.jpeg';
import { useNavigate } from "react-router-dom";
import { updateRequestDetails } from "src/redux/actions/group.action";

export default function RequestInfoTwoCard() {

  const navigate = useNavigate()

  const dispatch = useDispatch()

  const { myGroups, isLoading,farmerInFocus,agentInFocus,currentDepositsToDisplay,requestInFocus } = useSelector((state) => state.group);
  const [aiForm,setAiForm] = useState(false)


  //console.log("REQUEST IN FOCUS IS -->",requestInFocus)

  const [currentRequest,setCurrentRequest] = useState(requestInFocus && requestInFocus)

 

  const updateRequestStatus = (requestObject)=>{
    //console.log("UPDATING THE STATUS  OF THE REQUEST HAS BEGUN -->")
  dispatch(updateRequestDetails(requestObject))

  }

  return (
    <Grid container spacing={2} sx={{ width: "100%",fontFamily:"Poppins" }}>
      {/* Left Box */}
      <Grid item xs={12} md={6}>
        <Card sx={{ borderRadius: 3, height: "100%" }}>
          <CardContent>
            <Box display="flex" alignItems="flex-start" gap={2}>
              {/* Avatar */}
              <Avatar
                src="https://via.placeholder.com/100"
                alt="Amira Khan"
                sx={{ width: 80, height: 80 }}
              />
              <Box flex={1}>
                {/* Header */}
                <Box display="flex" alignItems="center" justifyContent="space-between" gap={1}>
                  <Typography variant="h6" fontWeight="bold">
                    {requestInFocus && requestInFocus.farmerName?requestInFocus.farmerName:"Amira Khan"}
                  </Typography>
                  <Chip
                    label="My Farmer"
                    size="small"
                    sx={{ backgroundColor:"#FFE6BD",color:"#B36034",position:"relative",left:"-1.5rem" }}
                  />


                {/* Location */}
                <Box display="flex" style={{position:"relative"}} alignItems="center" gap={0.5} mt={0.5}>
                  <LocationOnIcon fontSize="small" />
                  <Typography variant="body2">Dakar, Senegal</Typography>
                </Box>

                </Box>


                {/* Rating */}
                <Box display="flex" alignItems="center" gap={1} mt={1}>
                <Typography
                 variant="body1"
                 sx={{ color:"#739D2A", fontWeight: "400" }}
                 >
                 7.0
                 </Typography>
                 
                  <Box
                   sx={{
                   bgcolor: "#E9F4D7",
                   color: "#739D2A",
                   borderRadius: 1,
                   px: 1,
                   fontSize: "0.75rem",
                   }}
                   >
                   Very Good
                   </Box>
                </Box>

                {/* Contact Info */}
                <Stack spacing={0.5} mt={1}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <EmailIcon fontSize="small" />
                    <Typography variant="body2">default@gmail.com</Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={1}>
                    <PhoneIcon fontSize="small" />
                    <Typography variant="body2">773 990 101</Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={1}>
                    <CalendarTodayIcon fontSize="small" />
                    <Typography variant="body2">10 years in Business</Typography>
                  </Box>
                </Stack>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* Right Box */}
      <Grid item xs={12} md={6}>

      <Grid item xs={12} sm={12} style={{ textAlign: 'center',display:"flex" ,justifyContent:"space-evenly",backgroundColor:"white",borderRadius:"1rem",width:"100%",height:"100%",paddingLeft:"0.5rem",paddingRight:"2rem",position:"relative",top:0,left:0,paddingBottom:"2rem"}}>
          
          <Typography variant="h6" fontWeight="bold" style={{position:"absolute",top:"1.4rem",left:"1.5rem"}}>
                Authorization
              </Typography>

     <Box sx={{display:"flex",justifyContent:"center", alignItems:"flex-start",width:"100%",flexDirection:"column",scale:"0.8"}}> 
      
      
        <Box  sx={{width:"max-content",textAlign:"center",fontSize:{xs:"0.8rem",sm:"1.1rem",md:"1.1rem"}}}>Status </Box>  
         <Box  sx={{width:"50%",textAlign:"center",fontSize:{xs:"0.8rem",sm:"1.1rem",md:"1.6rem"},fontWeight:"1rem",color:"#000000"}}>
          {/*data && data.farmSize?data.farmSize.slice(0,3):0*/}{/*data.farmSize && !data.farmSize.includes("hect") && " Hectares"*/}

                 <Select
                 sx={{minWidth:"6rem", paddingLeft: '10px'}}
                 MenuProps={{
                  PaperProps: {
                    sx: {
                      '& .MuiMenuItem-root': {
                        paddingLeft: '10px'
                      }
                    }
                  }
                }}
           labelId="status-label"
           id="status-select"
           //value={status}
           default={'Denied'}
           label="Status"
           //onChange={handleChange}
           onChange={(e)=>{setCurrentRequest({...currentRequest,status:e.target.value})}  }
         >
           <MenuItem value="Approved">Approved</MenuItem>
           <MenuItem value="Pending">Pending</MenuItem>
           <MenuItem value="Denied">Denied</MenuItem>
         </Select>
           </Box> 
       </Box>

       <Box sx={{display:"flex",justifyContent:"center",alignItems:"flex-start",width:"100%",flexDirection:"column",scale:"0.8"}}> 
        <Box  sx={{width:"max-content",textAlign:"center",fontSize:{xs:"0.8rem",sm:"1.1rem",md:"1.1rem"} }}>
          Payment Terms 
          </Box>   
          <Box  sx={{width:"50%",textAlign:"center",fontSize:{xs:"0.8rem",sm:"1.1rem",md:"1.6rem"},fontWeight:"1rem",color:"#000000"}}> 
          <Select sx={{minWidth:"6rem"}}
           labelId="status-label"
           id="status-select"
           //value={status}
           default={' '}
           label="Payment Terms"
           onChange={(e)=>{setCurrentRequest({...currentRequest,paymentTerms:e.target.value})}  }
         >
           <MenuItem value=" ">One Installment</MenuItem>
           <MenuItem value=" ">Two Installments</MenuItem>
           <MenuItem value=" ">Three Installments</MenuItem>
         </Select>
          </Box> 
       </Box>


     
     <Box sx={{display:"flex",justifyContent:"center",alignItems:"center",width:"100%",flexDirection:"column",scale:"0.8",position:"relative", left:"-1.8rem"}}> 
        <Box  sx={{width:"max-content",textAlign:"center",fontSize:{xs:"0.8rem",sm:"1.1rem",md:"1.1rem"}}}>Due Date </Box>   <Box  sx={{width:"50%",textAlign:"center",fontSize:{xs:"0.8rem",sm:"1.1rem",md:"1.6rem"},fontWeight:"1rem",color:"#000000"}}>
          {/*data && data.lastHarvest? data.lastHarvest:2*/}

          <input type="date" id="paymentDueDate" name="paymentDueDate"
          onChange={(e) => {
            const rawValue = e.target.value; // "2025-06-23"
            const dateObj = new Date(rawValue);
        
            // Save as ISO string (UTC format)
            const isoString = dateObj.toISOString(); // "2025-06-23T00:00:00.000Z"
        
            setCurrentRequest({
              ...currentRequest,
              paymentDate: isoString
            });
          }}
          style={{
       minWidth: "5rem",
       paddingTop: "0.5rem",
       paddingBottom: "0.5rem",
       borderRadius: "0.5rem",
       border: "0.1px solid #ccc"
     }}></input>
        </Box> 
       </Box>


       <Button
         variant="contained"
         sx={{
           backgroundColor: '#0A6054',
           position:"absolute",
           width:"6rem",
           top:"8.5rem",
           left:"1rem",
           borderRadius:"0.5rem",
           color: 'white',
           '&:hover': {
             backgroundColor: '#7db62d' // slightly darker for hover effect
           }
         }}
         onClick={()=>{updateRequestStatus(currentRequest)}}
     >
       Submit
     </Button>
     

   
     
     
    </Grid>

       {/* <Card sx={{ borderRadius: 3, height: "100%" }}>
          <CardContent>
            <Grid container spacing={3}>
              
              <Grid item xs={6}>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Farm Details
                </Typography>
                <Stack spacing={1}>
                  <Box display="flex" justifyContent="space-between">
                    <Typography variant="body2">Total Acres</Typography>
                    <Typography variant="body2">15</Typography>
                  </Box>
                  <Box display="flex" justifyContent="space-between">
                    <Typography variant="body2">Owned</Typography>
                    <Typography variant="body2">10</Typography>
                  </Box>
                  <Box display="flex" justifyContent="space-between">
                    <Typography variant="body2">Leased</Typography>
                    <Typography variant="body2">5</Typography>
                  </Box>
                </Stack>
              </Grid>

             
              <Grid item xs={6}>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Crop
                </Typography>
                <Typography variant="body2" gutterBottom>
                  Secondary
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" mb={1}>
                  <Chip    sx={{ backgroundColor: "#E4E7EC",fontWeight: 500}} label="Hay" variant="outlined" />
                  <Chip  sx={{ backgroundColor: "#E4E7EC",fontWeight: 500}}  label="Cover Crop" variant="outlined" />
                </Stack>
                <Typography variant="body2" gutterBottom>
                  Primary Crops
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="nowrap">
                  <Chip  sx={{ backgroundColor: "#E4E7EC",fontWeight: 500}}  label="Corn" variant="outlined" />
                  <Chip  sx={{ backgroundColor: "#E4E7EC",fontWeight: 500}}  label="Soybeans" variant="outlined" />
                  <Chip  sx={{ backgroundColor: "#E4E7EC",fontWeight: 500}}  label="Onions" variant="outlined" />
                </Stack>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
         */}
      </Grid>
    </Grid>
  );
}
