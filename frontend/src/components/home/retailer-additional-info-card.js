//import * as React from 'react';
import {useState,useEffect} from 'react';
import Typography from '@mui/material/Typography';
// import Title from './title';
import { Box, Button, Divider, Grid, Modal } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { fCurrency } from 'src/utils/formatNumber';
import PieChartOne from './pie-chart-one';
import PieChartTwo from './pie-chart-two';
import redboy from 'src/assets/images/redboy.jpeg';
import fakeMaps from 'src/assets/images/fake-maps.jpeg';

import { fetchSpecificResponse } from 'src/redux/actions/group.action';

// MUI Pencil Icon
import CreateIcon from '@mui/icons-material/Create';

import farmer1 from 'src/assets/images/jeansfarmer.jpeg';
import farmer2 from 'src/assets/images/farmer2.jpeg';
import farmer3 from 'src/assets/images/farmer3.jpeg';
import farmer4 from 'src/assets/images/farmer4.jpeg';
import farmer5 from 'src/assets/images/farmer5.jpeg';
import farmer6 from 'src/assets/images/farmer6.jpeg';
import farmer7 from 'src/assets/images/farmer7.jpeg';
import farmer8 from 'src/assets/images/farmer8.jpeg';
import farmer9 from 'src/assets/images/farmer9.jpeg';
import farmer10 from 'src/assets/images/farmer10.jpeg';
import { FaChevronDown, FaEnvelope, FaIdCard, FaMapMarker, FaMapMarkerAlt } from 'react-icons/fa';
import { MdOutlineMultilineChart, MdOutlineScoreboard } from "react-icons/md";
import { MdSmartphone } from 'react-icons/md';
import axios from 'axios';
import AiSolutionsForm from '../aisolutions/aiSolutionsForm';
import { saveFarmerInFocus, saveTotalPagesAgents } from 'src/redux/reducers/group.slice';
import { IoAnalyticsSharp } from 'react-icons/io5';
import { BsSpeedometer } from 'react-icons/bs';

function preventDefault(event) {
  event.preventDefault();
}

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: "85%",
  height:"85%",

  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};


export default function RetailerAdditionalInfoCard({data,type,image,agentId,agentAddedId,farmerId,farmerName,farmName,phoneNumber,email,city,index,setAiForm,aiForm}) {
  const { user } = useSelector((state) => state.auth);
  console.log("data in farmer ADDITIONAL INFO-->",data)
  const navigate = useNavigate()

  const dispatch = useDispatch()

 
//console.log("IMAGE IN ADDITIONAL CARD IS__>",image)


  const [mapsLocation,setMapsLocation] = useState(' ')
 const [open,setOpen] =useState(false)

 const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  
  function normalizeAge(ageValue) {
    // If it's null, undefined, or empty, return as is
    if (!ageValue) return ageValue;
  
    // If it's already a number, or a string that can be coerced to a number, assume it's an age in years
    if (typeof ageValue === "number" || !isNaN(Number(ageValue)) ) return ageValue;

  
    // If it's a string that contains the word "year", just return it as is
    if (typeof ageValue === "string" && ageValue.toLowerCase().includes("year")) {
      return ageValue;
    }
  
    // If it looks like a date string, try to parse it
    const date = new Date(ageValue);
    if (!isNaN(date.getTime())) {
      const today = new Date();
      let age = today.getFullYear() - date.getFullYear();
      const m = today.getMonth() - date.getMonth();
  
      // Adjust if birthday hasn’t occurred yet this year
      if (m < 0 || (m === 0 && today.getDate() < date.getDate())) {
        age--;
      }
  
      return age;
    }
  }

  useEffect(() => {
 //   const fetchLocationData = async () => {
 //     try {
 //       const response = await axios.get(
 //         `https://nominatim.openstreetmap.org/reverse?format=json&lat=${data.gps.split(',')[0]}&lon=${data.gps.split(',')[1]}&zoom=8&addressdetails=3`
 //       );
 //       const returnData = await response.data;
 //   
 //       //console.log("data from nominatim is --> ",returnData)  
//
 //   if (returnData && returnData.display_name) {
 //     
 //     setMapsLocation(
 //      
 //       returnData.display_name
 //     );
 //   }
 // } catch (error) {
 //   console.error('Error fetching location data from nominatim:', error);
 // }
//};
//
//
 // fetchLocationData();

   //console.log("GPS 0-->",data.gps && data.gps.split(',')[0])
   //console.log("GPS 1-->",data.gps && data.gps.split(',')[1])

  }, []);




  return (
<>
  <Grid container alignItems="center" style={{ padding: '10px', backgroundColor: "transparent" }} onClick={() => { setAiForm(false) }}>

 
    {/* INFORMATION SECTION - KEEP EXACTLY AS ORIGINAL */}
<Grid container sx={{ borderRadius: "1rem", background: "#FFF", color: "black", marginTop: "2rem", padding: "20px" }}>    
    <Grid item xs={6}>
        <Typography color="textPrimary" variant="h6" component="p" style={{ color: '#000000', fontSize: '22.23px', fontWeight: "300" }}>
            Information
        </Typography>
        <Typography color="textPrimary" variant="h6" component="p" style={{ color: '#000000', fontSize: '24.33px' }}>
            <b></b>
        </Typography>
    </Grid>
    <Grid
        item
        xs={6}
        sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            border: '0px solid red',
            minHeight: '25px',
            minWidth: '100px',
        }}
    >
        <Grid item xs={6} sx={{ textAlign: 'right' }}>
        </Grid>
    </Grid>
   <Grid container sx={{ display: "flex", alignItems: "flex-start", justifyContent: "flex-start", flexDirection: {sm:"column",md:"row"}, position:"relative", marginTop: "10px" }}>
        
        <Grid item xs={12} md={7.5} sx={{  textAlign: 'left', height: "auto", display: "flex", justifyContent: "flex-start", alignItems: "flex-start",  gap: "1.5rem",  width: "100%",  fontSize: "1rem", paddingLeft: "0",flexDirection: {xs:"column",md:"row"}}}>           
<Box sx={{ scale: "1", display: "flex", width: {md:"60%",xs:"90%"}, flexDirection: "column", alignItems: "flex-start", justifyContent: "flex-start", gap: "10px" }}>
                <Typography variant="subtitle1" sx={{ fontSize: '1rem', fontWeight: 'bold', color: '#101828', marginBottom: "5px" }}>
                    Personal Details
                </Typography>

                <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}> 
                    <Box sx={{ width: "50%", textAlign: "left", fontSize: { xs: "0.8rem", sm: "1rem" }, fontWeight: 500,color: '#101828' }}>Age</Box>
                    <Box sx={{ width: "50%", textAlign: "left", fontSize: { xs: "0.8rem", sm: "1rem" },  color: '#101828' }}>{data && data.age?normalizeAge(data.age):data.Age &&normalizeAge(data.Age) }</Box>
                </Box>

                <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}> 
                    <Box sx={{ width: "50%", textAlign: "left", fontSize: { xs: "0.7rem", sm: "1rem" }, fontWeight: 500, color: '#101828' }}>Gender</Box>
                    <Box sx={{ width: "50%", textAlign: "left", fontSize: { xs: "0.7rem", sm: "1rem" }, color: '#101828' }}>{data && data.gender ? data.gender : " "}</Box>
                </Box>
                
                <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}> 
                    <Box sx={{ width: "50%", textAlign: "left", fontSize: { xs: "0.7rem", sm: "1rem" }, fontWeight: 500, color: '#101828' }}>Marital Status</Box>
                    <Box sx={{ width: "50%", textAlign: "left", fontSize: { xs: "0.7rem", sm: "1rem" },  color: '#101828' }}>{data?.maritalStatus || " "}</Box>
                </Box>

                <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}> 
                    <Box sx={{ width: "50%", textAlign: "left", fontSize: { xs: "0.8rem", sm: "1rem" }, fontWeight: 500, color: '#101828' }}>Phone Number</Box>  
                    <Box sx={{ width: "50%", maxWidth: "50%", textAlign: "left", wordBreak: "break-all", fontSize: { xs: "0.8rem", sm: "1rem" },  color: '#101828' }}>
                        {data?.phone && data.phone.includes('/') ?
                            data.phone.split('/').map((item, index) => (
                                <span key={index} style={{ marginRight: "0rem" }}> {item}{index !== data.phone.split('/').length - 1 ? ',' : ''} </span>
                            ))
                            :
                            data?.phone || data?.phoneNumber || " "
                        }
                    </Box>
                </Box>
                
                <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}> 
                    <Box sx={{ width: "50%", textAlign: "left", fontSize: { xs: "0.8rem", sm: "1rem" }, fontWeight: 500, color: '#101828' }}>Shop Address</Box>
                    <Box sx={{ width: "50%", textAlign: "left", fontSize: { xs: "0.8rem", sm: "1rem" }, color: '#101828' }}>{data?.shopAddress ||data?.businessAddress ||data?.address || " "}</Box>
                </Box>

                <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}> 
                    <Box sx={{ width: "50%", textAlign: "left", fontSize: { xs: "0.8rem", sm: "1rem" }, fontWeight: 500, color: '#101828' }}> GPS Stamp:</Box>
                    <Box sx={{ width: "50%", textAlign: "left", wordBreak: "break-all", fontSize: { xs: "0.8rem", sm: "1rem" },  color: '#101828' }}>
                        {/* FIX: Use optional chaining to ensure data.gps exists before calling .split() */}
                        {data?.gps?.split(',').map((item, index, arr) => (
                            <span key={index} style={{ marginRight: "0rem" }}> {item}{index !== arr.length - 1 ? ',' : ''} </span>
                        )) || ''}
                    </Box>
                </Box>

            </Box>
        
            <Box 
                sx={{ 
                    scale: {xs:"1",sm:"1"}, 
                    display: "flex", 
                    width: {md:"48%",xs:"90%"}, 
                    flexDirection: "column",
                    alignItems: "flex-start", 
                    justifyContent: "flex-start", 
                    gap: "10px", 
                    marginTop: {xs:"20px", md:"0"}
                }}
            >
                <Typography variant="subtitle1" sx={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#101828', marginBottom: "5px" }}>
                    Products & Services
                </Typography>
                <Typography variant="subtitle1" sx={{ fontSize: '0.7rem',color: '#50545bff', marginBottom: "2px" }}>
                    Products offered
                </Typography>
                
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    <Box sx={{ backgroundColor: '#F9FAFB', borderRadius: "6px", px: "10px", py: "5px", fontSize: '0.6rem',  }}>Fertilizers</Box>
                    <Box sx={{ backgroundColor: '#F9FAFB', borderRadius: "6px", px: "10px", py: "5px", fontSize: '0.6rem',  }}>Seeds</Box>
                    
                    <Box sx={{ backgroundColor: '#F9FAFB', borderRadius: "6px", px: "10px", py: "5px", fontSize: '0.6rem',  }}>
                        Pesticides
                    </Box>
                    <Box sx={{  backgroundColor: '#F9FAFB', borderRadius: "6px", px: "10px", py: "5px", fontSize: '0.6rem', }}>
                        Tools
                    </Box>
                </Box>

            </Box>
        </Grid>

        <Grid 
            item 
            xs={12} 
            md={4.5} 
            sx={{ 
                textAlign: 'center', 
                height: "250px", 
                display: "flex", 
                justifyContent: "center", 
                alignItems: "flex-start", 
                gap: "1rem", 
                flexDirection: "row", 
                paddingLeft: {md:"1rem", xs:"0"}, 
                marginTop: { xs: "20px", md: "0" }
            }}
        >
            <div
                style={{
                    textDecoration: 'none',
                    overflow: 'hidden',
                    width: '100%',
                    height: '100%',
                    borderRadius: "0.75rem",
                }}
            >
                <div
                    style={{
                        height: '100%',
                        width: '100%',
                        maxWidth: '100%',
                        backgroundColor: data?.gps ? 'transparent' : '#E0E0E0', 
                        position: 'relative' 
                    }}
                >
                    {/*<div 
                        style={{ 
                            position: 'absolute', 
                            top: '50%', 
                            left: '50%', 
                            transform: 'translate(-50%, -100%)', 
                            width: '30px', 
                            height: '30px', 
                            borderRadius: '50%',
                            backgroundColor: 'red', 
                            border: '3px solid white',
                            zIndex: 10
                        }}  
                    />*/}
                    
                    {!data?.gps ?
                      <iframe
                      style={{ height: '100%', width: '100%', border: 0 }}
                      frameBorder="0"
                      // FIX: Added optional chaining to ensure split doesn't run on undefined
                      src={`https://www.google.com/maps/embed/v1/place?q=$${data && data.gps?.split(',')[0]},${data &&  data.gps?.split(',')[1]}&zoom=11&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8`}
                      allowFullScreen
                  ></iframe>
                       
                        :
                        <iframe
                        style={{ height: '100%', width: '100%', border: 0 }}
                        frameBorder="0"
                        src={`https://www.google.com/maps/embed/v1/place?q=+13.1383064,-14.1242743&zoom=11&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8`}
                        allowFullScreen
                    ></iframe>
                      
                    }
                </div>

                <Modal
                    open={open}
                    onClose={handleClose}
                    aria-labelledby="modal-modal-title"
                    aria-describedby="modal-modal-description"
                >
                    <Box sx={style}>
                        <iframe
                            style={{ height: '100%', width: '100%', border: 0 }}
                            frameBorder="0"
                            src={`https://www.google.com/maps/embed/v1/streetview?location=$${data && data.gps?.split(',')[0]},${data && data.gps?.split(',')[1]}&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8`}
                            allowFullScreen
                        ></iframe>
                    </Box>
                </Modal>
            </div>
        </Grid>

        
       <Box 
        sx={{ 
            display: "flex", 
            justifyContent: "flex-end", 
            width: "100%", 
            position:{xs:"absolute", md:"absolute"}, 
            top:{xs:"10px", md:"10px"},
            left:{xs:"0", md:"0"}, 
            pointerEvents: 'none' 
        }}
       >
        <Box 
            sx={{ 
                justifySelf: "flex-end", 
                marginRight: "10px", 
                marginTop: "0", 
                cursor: "pointer", 
                pointerEvents: 'auto'
            }}
            onClick={ () => {
                console.log("WHAT IS THIS GUYS NAME-->",data)
                const username = data && data._id
                dispatch(fetchSpecificResponse(username));
                setTimeout(() => {
                    navigate("/dashboard/edit-farmer")
                }, 2000);
            } }
        >
          <CreateIcon sx={{ color: '#667085', fontSize: '1.2rem' }} />
        </Box>
    </Box>

    </Grid>
</Grid>

    <br />
  </Grid>
</>
  );
}
