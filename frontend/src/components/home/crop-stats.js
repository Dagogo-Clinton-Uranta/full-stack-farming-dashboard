import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Button, Divider, Grid } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

import redboy from 'src/assets/images/corn.jpeg';
import greenboy from 'src/assets/images/potato.jpeg';
import athlete from 'src/assets/images/plantain.jpeg';
import amfootball from 'src/assets/images/amfootball.jpeg'


const columns = [
  /*{
    field: 'id',
    headerName: '#', 
    width: 250,
    renderCell: (params) => {
    },
  },*/
  {
    field: 'cropName', 
    headerName: '#Crop Name',
    width: 300,
    renderCell: (params) => {
      //const fullName = `${params.row.fName} ${params.row.lName}`;
      return <div style={{fontSize:"1rem",display:"flex",alignItems:"center",justifyContent:"flex-start",gap:"1.5rem",width:"60%"}}>
        
        <div style={{fontSize:"1rem",display:"flex",alignItems:"center",justifyContent:"flex-start"}}><div>{/*THE NUMBERS SHPULD GO HERE */}</div> <img src={params.row.image/*params.row.id === '0S91dTHhu7t0Zc6645Gb'?redboy:params.row.id === '75LPiOJKwtndeC67o5d3'?greenboy:params.row.id === '8Gnbs3WPwJ7ZzzvHgORs'?athlete:amfootball*/} style ={{height:"40px",width:"50px",borderRadius:"8px"}}/></div>
      
       <span style={{fontSize:"1rem",display:"flex",alignItems:"center",justifyContent:"flex-start",textAlign:"left"}}>{params.row.cropName}</span>

      </div>;
    },
  },
  { field: 'cropType', headerName: 'Crop Type', width: 300, renderCell: (params) => {
    return <div style={{fontSize:"1rem"}} >{params.row.cropType}</div>;
  },  },
  { field: 'lastHarvest', headerName: 'Last Harvest',  width: 300, renderCell: (params) => {
    return <div style={{fontSize:"1rem"}}>{params.row.lastHarvest}</div>;
  }, },
  { field: 'harvestDate', headerName: 'Harvest Date', width: 350, renderCell: (params) => {
    return <div style={{fontSize:"1rem"}}>{params.row.harvestDate && params.row.harvestDate }</div>;
  }, },
  {
    field: 'actions',
    headerName: '',
    width: 150,
  },
];

export default function CropStats({ crops }) {
  const navigate = useNavigate();
  const handleActionClick = (student) => {
    navigate('/dashboard/edit-student', { state: { student } });
  };


  const handleCellClick = (param, event) => {
    event.defaultMuiPrevented = param.field !== "actions"
    console.log("STOPPING PROPAGATIONS!")
    event.stopPropagation()
   
  

  
    
    };

  return (
    <div style={{ height: crops.length > 3 ?400:300, width: '100%'}}>
      <DataGrid
      onCellClick={handleCellClick}
        rows={crops}
        columns={columns.map((col) => {
          if (col.field === 'actions') {
            return {
              ...col,
              renderCell: (params) => (
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Button
                    onClick={() => {navigate('/dashboard/crop-profile')} }
                    variant="contained"
                    style={{ minWidth: '80px', backgroundColor: "#2DA840", marginRight: '20px' }}
                  >
                   View
                  </Button>
                  {/* <Button
                    onClick={() => handleAddResult(params?.row)}
                    variant="contained"
                    style={{ minWidth: '85px', backgroundColor: "#000000" }}
                  >
                    Add Result
                  </Button> */}
                </div>
              ),
            };
          }
          return col;
        })}
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 5 },
          },
        }}
        pageSizeOptions={[5, 10]}
        checkboxSelection
      />
    </div>
  );
}