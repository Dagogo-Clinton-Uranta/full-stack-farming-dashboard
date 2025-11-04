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


export default function RetailerDetailsCard({data,type,image,agentId,agentAddedId,farmerId,farmerName,farmName,phoneNumber,email,city,index,setAiForm,aiForm}) {
  const { user } = useSelector((state) => state.auth);
  console.log("data in RETAILER DETAILS CARD-->",data)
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
  <Grid container alignItems="center" style={{ padding: '10px', backgroundColor: "transparent" }} /*onClick={() => { setAiForm(false) } }*/ >

    {aiForm &&
      <AiSolutionsForm setAiForm={setAiForm} />
    }

    <Grid xs={12} sm={12} container alignItems="center" sx={{
      borderRadius: "1rem",
      display: "flex",
      gap: { xs: "1.5rem", sm: "5rem" },
      width: "105%",
      
      alignItems: "center",
      flexDirection: { xs: "column", sm: "row" }
    }}>
       
      <Grid xs={12} sm={6} sx={{
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        width: "100%",
        alignItems: "center",
        justifyContent: "flex-start",
        backgroundColor: "#FFF",
        height:"24.5rem",
        gap:"0rem",
        
        borderRadius: "1rem",
        padding: { xs: "1.5rem 1rem", sm: "0" }
      }}>
        <Grid item xs={12} sm={12} sx={{
          textAlign: 'center',
          height: { xs: "auto", sm: "10.5rem" },
          display: "flex",
          justifyContent: { xs: "center", sm: "center" },
          alignItems:"center",
          position: "relative",
          bottom: { xs: "0", sm: "0.3rem" },
          left: { xs: "0", sm: "-1rem" }
        }}>
          <img src={image && image}
            onError={({ currentTarget }) => {
              currentTarget.onerror = null; 
              currentTarget.src = index === 0 ? farmer1 : index === 1 ? farmer2 : index === 2 ? farmer3 : index === 3 ? farmer4 : index === 4 ? farmer5 : index === 5 ? farmer6 : index === 6 ? farmer7 : index === 7 ? farmer8 : index === 8 ? farmer9 : index === 9 ? farmer10 : farmer10;
            }} 
            style={{ 
              position: "relative",
              top: { xs: "0", sm: "1.3rem" },
              marginLeft: { xs: "0", sm: "2rem" },
              marginBottom: { xs: "1.5rem", sm: "1rem" },
              height: "12rem",
              width: "12rem",
              borderRadius: "50%" 
            }} alt="farmer image"
          />
        </Grid>

        <Grid xs={12} sm={12} sx={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          alignItems: "center",
          justifyContent: "flex-start",
          backgroundColor: "#FFF",
           
          position:"relative",
          left:"-2rem",
          padding: { xs: "0 0.5rem", sm: "0" }
        }}>
          <div style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            alignItems: "flex-start",
            justifyContent: "center",
            gap: "1rem",
            position: "relative"
          }}>
            <div style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
              textAlign: "left",
              color: "lightgray",
              
              gap:"1rem",
              fontSize:"1.1rem",
              width: "100%"
            }}>
              <Typography variant="h4" sx={{ 
                fontFamily: "Poppins", 
                fontWeight: "500", 
                color: "black",
                fontSize: { xs: "1.8rem", sm: "2rem" }
              }}> 
                {data && data.name?data.name:""}
              </Typography>

              <div style={{ 
                fontSize: "0.8rem", 
                color: "#000000", 
                position: "relative", 
                top: "-0.2rem", 
                marginBottom: "0.5rem" 
              }}>
                Onboard Date: <b>{data && data.createdAt && !isNaN(new Date(data.createdAt).getTime()) ? new Date(data.createdAt).toDateString() : data && data.createdAt && !isNaN(new Date(data.createdAt).getTime()) ? new Date(data.createdAt).toDateString() : "Sept 23rd, 2025"}</b> 7:16PM
              </div>

              {agentAddedId &&
                <div> 
                  {agentAddedId}
                </div>
              }
      
              {type === "one" &&
                <div>
                  {data && data.companyName? data.companyName:"Sample Retailers"}
                </div>
              }
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <FaIdCard style={{ fontSize: "1.1rem", cursor: "pointer" }}/>
                <span style={{ wordBreak: "break-all" }}>
                  {agentId}&nbsp;&nbsp;{data && data.gps ? data.gps:"14.4831° , 20.9592°"}
                </span>
              </div>

              {type === "one" &&
                <div style={{ 
                  display: "flex", 
                  gap: "0rem", 
                  marginTop: "0rem", 
                  marginBottom: "0rem", 
                  justifyContent: "flex-start"
                }}>
                  <FaMapMarker style={{ fontSize: "1.1rem", position: "relative", top: "0.3rem", cursor: "pointer" }}/>
                  &nbsp;&nbsp;
                  <div style={{ maxWidth: "16rem", wordBreak: "break-word" }}>
                    {data && data.address ? data.address : "79 BarrackRoad, Orile Iganmu, lagos"}
                  </div>
                </div>
              }

              <div>
                <FaEnvelope className="iconHover" style={{ fontSize: "1.1rem", cursor: "pointer" }} />
                &nbsp;&nbsp;- {data && data.email? data.email:"sample@retailers.com"}
              </div>
            </div>

            {type !== "one" &&
              <Button
                variant={'contained'}
                style={{
                  minHeight: '30px',
                  minWidth: '120px',
                  backgroundColor: '#2DA840',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '5px',
                  marginRight: '4px',
                }}
                onClick={() => {}}
              >
                Contact
              </Button>
            }
          </div>
        </Grid>

        
      </Grid>

      <Grid item xs={12} sm={5} style={{ textAlign: 'center', height: "24.5rem", display: "flex", justifyContent: "center", background: "white", borderRadius: "1rem", marginTop: { xs: "1rem", sm: "0" } }}>
       {/*
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%", flexDirection: "column" }}> 
          <Box sx={{ width: "80%", textAlign: "center", fontSize: { xs: "0.8rem", sm: "1.1rem", md: "1.1rem" } }}>Products </Box>
          <Box sx={{ width: "50%", textAlign: "center", fontSize: { xs: "0.8rem", sm: "1.1rem", md: "1.6rem" }, fontWeight: "1rem", color: "#000000" }}>
            {data && data.farmSize ? data.farmSize : 0}
          </Box>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "flex-start", width: "100%", flexDirection: "column" }}> 
          <Box sx={{ width: "30%", textAlign: "center", fontSize: { xs: "0.8rem", sm: "1.1rem", md: "1.1rem" } }}>Requests</Box>
          <Box sx={{ width: "50%", textAlign: "center", fontSize: { xs: "0.8rem", sm: "1.1rem", md: "1.6rem" }, fontWeight: "1rem", color: "#000000" }}> 1 </Box>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%", flexDirection: "column" }}> 
          <Box sx={{ width: "50%", textAlign: "center", fontSize: { xs: "0.8rem", sm: "1.1rem", md: "1.1rem" } }}>Defaults </Box>
          <Box sx={{ width: "50%", textAlign: "center", fontSize: { xs: "0.8rem", sm: "1.1rem", md: "1.6rem" }, fontWeight: "1rem", color: "#000000" }}>
            {data && data.lastHarvest ? data.lastHarvest : 2}
          </Box>
        </Box>
        */}


<Grid item xs={12} sm={12} sx={{textAlign: 'center', height: "10rem", display: "flex", justifyContent: "center", alignItems: "flex-start", gap: "1rem", flexDirection: "row", fontSize: "1rem", paddingLeft: "3rem",position:{xs:"relative",sm:"relative"},top:{sm:"1rem",xs:"0rem"},left:{sm:"-1.5rem",xs:"0rem"} }}>
          {data && !data.gps ?
            <div
              style={{
                textDecoration: 'none',
                overflow: 'hidden',
                minWidth: '100%',
                width: '800px',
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
                minWidth: '100%',
                width: '800px',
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
                  src={`https://www.google.com/maps/embed/v1/place?q=${data && data.gps.split(',')[0]},${data && data.gps.split(',')[1]}&zoom=11&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8`}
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
                    src={`https://www.google.com/maps/embed/v1/streetview?location=${data && data.gps.split(',')[0]},${data && data.gps.split(',')[1]}&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8`}
                    allowFullScreen
                  ></iframe>
                </Box>
              </Modal>
            </div>
          }
        </Grid>




      </Grid>
    </Grid>

    <br/>
    <br/>

   

    <br />
  </Grid>
</>
  );
}
