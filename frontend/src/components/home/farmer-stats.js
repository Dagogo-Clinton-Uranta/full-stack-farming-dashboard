import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Button, CircularProgress, Divider, Grid } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

import redboy from 'src/assets/images/jeansfarmer.jpeg';
import greenboy from 'src/assets/images/farmer2.jpeg';
import athlete from 'src/assets/images/farmer3.jpeg';
import amfootball from 'src/assets/images/farmer4.jpeg';
import { BrowserView, MobileView, isBrowser, isMobile } from 'react-device-detect';

import noFarmerImage from 'src/assets/images/no-image.jpg';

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


import { saveFarmerInFocus } from 'src/redux/reducers/group.slice';
import { useDispatch } from 'react-redux';
import { makeStyles } from '@mui/styles';
import { fetchFarmerById } from 'src/redux/actions/group.action';


const useStyles = makeStyles({
  row: {
  backgroundColor: '#F9F9F9',
  marginTop:"3px",
  marginBottom:"3px",
  },
  });

const columns = !isMobile?[
  /*{
    field: 'id',
    headerName: '#', 
    width: 250,
    renderCell: (params) => {
    },
  },*/
  {
    field: 'farmerName', 
    headerName: 'Farmer Name',
    width: 350,
    height:250,
    renderCell: (params) => {
      
      //const fullName = `${params.row.fName} ${params.row.lName}`;
      return <div style={{display:"flex",alignItems:"center",justifyContent:"flex-start",gap:"2.5rem",width:220}}>
        
        <div style={{display:"flex",alignItems:"center",justifyContent:"flex-start"}}><div>{/*THE NUMBERS SHOULD GO HERE */}</div>
         
         {/*<img src={params.row.image} style ={{height:"50px",width:"60px",borderRadius:"16px"}}/>*/}
         

        {/* <img src={noimage} 
        alt='farmer photo'
       loading='lazy'
      onLoad={({ currentTarget }) => {
          currentTarget.onerror = null; 
          currentTarget.src=`${params.row.image}`;
       }} 
       

        onError={({ currentTarget }) => {
          currentTarget.onerror = null; 
          currentTarget.src=noimage;
       }} 

      style ={{height:"50px",width:"60px",borderRadius:"16px"}}/>*/}

         </div>
      
       <span style={{display:"flex",alignItems:"center",justifyContent:"flex-start",textAlign:"left",width:"40px",fontSize:"1rem"}}>{params.row.farmerName}</span>

      </div>;
    },
  },
 
  { field: 'location', headerName: 'Location',  width: 380,height:450, renderCell: (params) => {
    return <div sx={{fontSize:"1.2rem",display:"none"}}> {params.row.locationName ? params.row.locationName.slice(0,35)+"...":params.row.location ? params.row.location.slice(0,35)+"..." :"n/a"}</div>;
  }, },

  
  { field: 'onboardDate', headerName: 'Onboard Date', width: 140,height:450, renderCell: (params) => {
    return <div sx={{fontSize:"1rem",display:"none"}}>{params.row.onboardDate && params.row.onboardDate }</div>;
  }, },
  {
    field: 'actions',
    headerName: '',
    width: 242,
    height:250,
  },
]

: 

[
  /*{
    field: 'id',
    headerName: '#', 
    width: 250,
    renderCell: (params) => {
    },
  },*/
  {
    field: 'farmerName', 
    headerName: 'Farmer Name',
    width: 230,
    height:250,
    renderCell: (params) => {
   
      return <div style={{display:"flex",alignItems:"center",justifyContent:"flex-start",gap:"2.5rem",width:220}}>
        
        <div style={{display:"flex",alignItems:"center",justifyContent:"flex-start"}}><div>{/*THE NUMBERS SHOULD GO HERE */}</div>
 
         </div>
      
       <span style={{display:"flex",alignItems:"center",justifyContent:"flex-start",textAlign:"left",width:"40px",fontSize:"1rem"}}>{params.row.farmerName}</span>

      </div>;
    },
  },
 
  {
    field: 'actions',
    headerName: '',
    width: 242,
    height:250,
  },
]





;

export default function FarmerStats({ farmers }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const classes = useStyles();
  const sortedFarmers = React.useMemo(() => {
    const list = Array.isArray(farmers) ? [...farmers] : [];
    return list.sort((a, b) => {
      const aDate = new Date(a?.onboardDate || a?.createdAt || a?.updatedAt || 0).getTime();
      const bDate = new Date(b?.onboardDate || b?.createdAt || b?.updatedAt || 0).getTime();
      return bDate - aDate;
    });
  }, [farmers]);

  const handleActionClick = (student) => {
    navigate('/dashboard/edit-student', { state: { student } });
  };


  const handleCellClick = (param, event) => {
    event.defaultMuiPrevented = param.field !== "actions"
 
      //console.log("STOPPING PROPAGATIONS!")
    event.stopPropagation()

  };


  return (
    <div style={{ height: 650, width: '100%' }}>
    {!classes.row ? (
      <CircularProgress />
    ) : (
      <DataGrid
        sx={{
          '& .MuiDataGrid-row': {
            // marginTop:"3px",
            // marginBottom:"3px",

            color: 'black',
            borderColor: 'transparent',
          },
          '& .MuiDataGrid-cell:focus': {
            outline: 'none', // Removes the blue focus outline
          },
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: '#F5F5F5', // 👈 header background
            fontSize: '0.9rem',
          },

          '& .MuiDataGrid-virtualScroller': {
            overflowY: 'hidden',
          },
          '& .MuiDataGrid-root': {
            scrollbarWidth: 'none',
          },
          '& .MuiDataGrid-root::-webkit-scrollbar': {
            display: 'none',
          },
          '& .MuiDataGrid-columnHeaderCheckbox, & .MuiDataGrid-cellCheckbox': {
            width: '40px', // reduce default space (default ~56px)
            maxWidth: '40px',
            minWidth: '40px',
          },
        }}
        //getRowClassName={(params) =>(classes.row)}
        onCellClick={handleCellClick}
        rows={sortedFarmers}
        rowHeight={80}
        disableSelectionOnClick
        columns={columns.map((col, index) => {
          if (col.field === 'actions') {
            return {
              ...col,
              renderCell: (params) => (
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '5rem' }}>
                 
                  <div sx={{ display: 'flex', gap: '0.5rem' }}>
                  

                    <span
                      onClick={() => {
                        //dispatch(saveFarmerInFocus(params.row))
                        dispatch(fetchFarmerById(params.row)).then(() => {
                          setTimeout(() => {
                            navigate('/dashboard/farmer-profile');
                          }, 600);
                        });
                      }}
                      style={{ cursor: 'pointer', color: '#0A6054', fontSize: '1rem' }}
                    >
                      View
                    </span>
                  </div>
                </div>
              ),
            };
          } else if (col.field === 'farmerName') {
            return {
              ...col,
              renderCell: (params) => (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    gap: '2.5rem',
                    width: 450,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start' }}>
                    <div>{/*THE NUMBERS SHOULD GO HERE */}</div>
                    {/*<img src={params.row.photo} style ={{height:"50px",width:"60px",borderRadius:"16px"}}/>*/}

                    <img
                      src={params.row.photo}
                      alt="farmer photo"
                      loading="lazy"
                      onError={({ currentTarget }) => {
                        currentTarget.onerror = null;
                        currentTarget.src = noFarmerImage
                          /*params.row.index === 0
                            ? farmer1
                            : params.row.index === 1
                            ? farmer2
                            : params.row.index === 2
                            ? farmer3
                            : params.row.index === 3
                            ? farmer4
                            : params.row.index === 4
                            ? farmer5
                            : params.row.index === 5
                            ? farmer6
                            : params.row.index === 6
                            ? farmer7
                            : params.row.index === 7
                            ? farmer8
                            : params.row.index === 8
                            ? farmer9
                            : params.row.index === 9
                            ? farmer10
                            : farmer10;*/
                      }}
                      style={{ height: '50px', width: '50px', borderRadius: '50%' }}
                    />
                  </div>

                  <span
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'flex-start',
                      textAlign: 'left',
                      width: '40px',
                      fontSize: '1rem',
                    }}
                  >
                    {params.row.farmerName}
                  </span>
                </div>
              ),
            };
          }
          return col;
        })}
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 10 },
          },
        }}
        pageSizeOptions={[10]}
        checkboxSelection={true}
      />
    )}
  </div>
  );
}
