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
  
    // If it's already a number, assume it's an age in years
    if (typeof ageValue === "number") return ageValue;
  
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
     
      <br />

      <Grid container sx={{ display: "flex", alignItems: "flex-start", justifyContent: "flex-start", flexDirection: {xs:"column",sm:"row"},position:"relative" }}>
        
        <Grid item xs={12} sm={7.5} sx={{ textAlign: 'center', height: "36rem", display: "flex", justifyContent: "center", alignItems: "center", gap: "1.5rem", width: "100%", fontSize: "1rem", paddingLeft: "1rem",flexDirection: {xs:"column",sm:"row"}  }}>
          {/**1ST COLUMN  */}
          <Box sx={{ scale: "1", display: "flex", width: {sm:"47%",xs:"90%"}, flexDirection: "column", alignItems: "center", justifyContent: "flex-start", gap: "1.5rem" }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}> 
              <Box sx={{ width: "50%", textAlign: "left",fontSize: { xs: "0.7rem", sm: "1rem" } }}>Age</Box>
              <Box sx={{ width: "50%", textAlign: "left",fontSize: { xs: "0.7rem", sm: "1rem" } }}>{data && data.age && normalizeAge(data.age)}</Box>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}> 
              <Box sx={{ width: "50%", textAlign: "left",fontSize: { xs: "0.7rem", sm: "1rem" }  }}>Gender</Box>
              <Box sx={{ width: "50%", textAlign: "left",fontSize: { xs: "0.7rem", sm: "1rem" }  }}>{data && data.gender ? data.gender : "Male"}</Box>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}> 
              <Box sx={{ width: "50%", textAlign: "left",fontSize: { xs: "0.7rem", sm: "1rem" }  }}>Phone</Box>  
              <Box sx={{ width: "50%", maxWidth: "50%", textAlign: "left", wordBreak: "break-all",fontSize: { xs: "0.7rem", sm: "1rem" }  }}>
                {data && data.phone && !data.phone.includes('/') ?
                  data && data.phone
                  :
                  data.phone && data.phone.includes('/') ? data.phone.split('/').map((item, index) => (
                    <span key={index} style={{ marginRight: "0rem" }}> {item}{index !== data.phone.split('/').length ? ',' : '.'} </span>
                  ))
                  :
                  data && data.phoneNumber ?
                    data.phoneNumber
                    :
                    "+221772109382"
                }
              </Box>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}> 
              <Box sx={{ width: "50%", textAlign: "left",fontSize: { xs: "0.7rem", sm: "1rem" }  }}>Wife </Box>
              <Box sx={{ width: "50%", textAlign: "left" ,fontSize: { xs: "0.7rem", sm: "1rem" } }}>2</Box>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}> 
              <Box sx={{ width: "50%", textAlign: "left",fontSize: { xs: "0.7rem", sm: "1rem" }  }}>Children </Box>
              <Box sx={{ width: "50%", textAlign: "left" ,fontSize: { xs: "0.7rem", sm: "1rem" } }}>{5} </Box>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}> 
              <Box sx={{ width: "50%", textAlign: "left",fontSize: { xs: "0.7rem", sm: "1rem" }  }}> GPS Stamp:&nbsp;&nbsp;&nbsp;  </Box>
              <Box sx={{ width: "50%", textAlign: "left", wordBreak: "break-all",fontSize: { xs: "0.7rem", sm: "1rem" }  }}>
                {data && data.gps && data.gps.split(',').map((item, index) => (
                  <span key={index} style={{ marginRight: "0rem" }}> {item}{index !== data.gps.split(',').length ? ',' : '.'} </span>
                ))}
              </Box>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" ,gap:"1rem"}}> 
              <Box sx={{ width: "50%", textAlign: "left",fontSize: { xs: "0.7rem", sm: "1rem" }  }}>FarmingType </Box>
              <Box sx={{ width: "50%", textAlign: "left" ,fontSize: { xs: "0.7rem", sm: "1rem" } }}>  {data.organicFarmingInterest ? "Organic" : "Non-Organic"} </Box>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%",gap:"1rem" }}> 
              <Box sx={{ width: "50%", textAlign: "left" ,fontSize: { xs: "0.7rem", sm: "1rem" } }}>Distribution Method </Box>
              <Box sx={{ width: "50%", textAlign: "left" ,fontSize: { xs: "0.7rem", sm: "1rem" } }}>{data.productSoldTo ? data.productSoldTo : "Reseller"}</Box>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}> 
              <Box sx={{ width: "30%", textAlign: "left" ,fontSize: { xs: "0.7rem", sm: "1rem" } }}>Pre. Retailer </Box>
              <Box sx={{ width: "50%", textAlign: "left",fontSize: { xs: "0.7rem", sm: "1rem" }  }}>{data.pre_retailer ? data.pre_retailer : "Fertilizer Seller"}</Box>
            </Box>

            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%" }}> 
              <Box sx={{ width: "50%", textAlign: "left",fontSize: { xs: "0.7rem", sm: "1rem" }  }}>ID Type </Box>
              <Box sx={{ width: "50%", textAlign: "left" ,fontSize: { xs: "0.7rem", sm: "1rem" } }}>-</Box>
            </Box>
          </Box>
      
          {/**2ND COLUMN  */}
          <Box sx={{ display: {xs:"none",sm:"flex"}, width: "1%", height: "32rem", borderLeft: "1px solid lightgrey", position: "relative" }}>
          </Box>

          <Box sx={{ scale: {xs:"1",sm:"1"}, display: "flex",width: {sm:"49%",xs:"90%"}, flexDirection: "column", alignItems: "row", justifyContent: "flex-start", gap: "1.5rem" }}>
             
          <Box sx={{ border: "1px solid black", px: "10px", py: "10px" }}>
            Fertilizers
          </Box>

           <Box sx={{ border: "1px solid black", px: "10px", py: "10px" }}>
             Seeds
           </Box>

           <Box sx={{ border: "1px solid black", px: "10px", py: "10px" }}>
             Pesticides
           </Box>

           <Box sx={{ border: "1px solid black", px: "10px", py: "10px" }}>
             Tools
           </Box>



          </Box>



          <Grid item xs={12} sm={4} sx={{ textAlign: 'center', height: "10rem", display: "flex", justifyContent: "center", alignItems: "flex-start", gap: "1rem", flexDirection: "row", fontSize: "1rem", paddingLeft: "3rem",position:{xs:"relative",sm:"absolute"},top:{sm:"15rem",xs:"0rem"},left:{sm:"41rem",xs:"-2rem"} }}>
          {!data.gps ?
            <div
              style={{
                textDecoration: 'none',
                overflow: 'hidden',
                maxWidth: '100%',
                width: '400px',
                height: '500px',
                borderRadius: "1.3rem",
                borderBottomRadius: "1.3rem"
              }}
            >
              <div
                style={{
                  height: '70%',
                  width: '100%',
                  maxWidth: '100%',
                }}
              >
                <iframe
                  style={{
                    height: '100%',
                    width: '100%',
                    border: 0,
                  }}
                  frameBorder="0"
                  src={`https://www.google.com/maps/embed/v1/place?q=+13.1383064,-14.1242743&zoom=11&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8`}
                  allowFullScreen
                ></iframe>
              </div>
            </div>
            :
            <div
              style={{
                textDecoration: 'none',
                overflow: 'hidden',
                maxWidth: '100%',
                width: '400px',
                height: '500px',
                borderRadius: "1.3rem",
                borderBottomRadius: "1.3rem"
              }}
            >
              <div
                style={{
                  height: '70%',
                  width: '100%',
                  maxWidth: '100%',
                }}
              >
                <iframe
                  style={{
                    height: '100%',
                    width: '100%',
                    border: 0,
                  }}
                  frameBorder="0"
                  src={`https://www.google.com/maps/embed/v1/place?q=${data.gps.split(',')[0]},${data.gps.split(',')[1]}&zoom=11&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8`}
                  allowFullScreen
                ></iframe>
              </div>

              <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
              >
                <Box sx={style}>
                  <iframe
                    style={{
                      height: '100%',
                      width: '100%',
                      border: 0,
                    }}
                    frameBorder="0"
                    src={`https://www.google.com/maps/embed/v1/streetview?location=${data.gps.split(',')[0]},${data.gps.split(',')[1]}&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8`}
                    allowFullScreen
                  ></iframe>
                </Box>
              </Modal>
            </div>
          }
        </Grid>
        </Grid>

        

       <Box 
        sx={{ display: "flex", justifyContent: "flex-end", width: "100%",position:{xs:"absolute",sm:"relative"},top:{xs:"-1.2rem",sm:"0rem"},left:{xs:"1.5rem",sm:"0rem"} }}
        onClick={ () => {
          console.log("WHAT IS THIS GUYS NAME-->",data)
          const username =/* data.name_first__last || data.name;*/ data && data._id //using id now cuz mane is inconsistent
          // //console.log(username);
          dispatch(fetchSpecificResponse(username));
          // dispatch(fetchSpecificResponse(username)) // Put username/Id
          setTimeout(() => {
            navigate("/dashboard/edit-farmer")
          }, 2000);
        } }
       >
        <Box sx={{ justifySelf: "flex-end", marginRight: "10%", marginTop: "-5%", cursor: "pointer" }}>
          <CreateIcon />
        </Box>
    </Box>

      </Grid>
    </Grid>

    <br />
  </Grid>
</>
  );
}
