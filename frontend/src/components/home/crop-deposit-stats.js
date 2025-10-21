import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Button, CircularProgress, Divider, Grid } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { makeStyles } from '@mui/styles';

import { isMobile } from 'react-device-detect';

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

const useStyles = makeStyles({
  row: {
    backgroundColor: '#F9F9F9',
    marginTop: '3px',
    marginBottom: '3px',
  },
});

const columns = !isMobile
  ? [
      {
        field: 'id',
        headerName: 'Crop',
        width: 70,
        renderCell: (params) => {
          return (
            <div style={{ fontSize: '0.7rem', display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: '0.7rem', display: 'flex', flexDirection: 'column' }}>
                {params.row.id && `#${params.row.id.slice(0, 5)}`}
              </div>
            </div>
          );
        },
      },
      {
        field: 'depositDate',
        headerName: 'Date',
        width: 120,
        height: 450,
        renderCell: (params) => {
          return (
            <div style={{ fontSize: '0.7rem', display: 'flex', flexDirection: 'column' }}>
              {params.row.depositDate && new Date(params.row.depositDate).toDateString()}

              <div style={{ fontSize: '0.6rem', display: 'flex', flexDirection: 'column' }}>
                {params.row.depositDate &&
                  new Date(params.row.depositDate).toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true,
                  })}
              </div>
            </div>
          );
        },
      },
      {
        field: 'cropName',
        headerName: 'Name',
        width: 250,
        height: 250,
        renderCell: (params) => {
          return (
            <div
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '2.5rem', width: 280 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '1rem' }}>
                <img 
                  src={params.row.photo ? params.row.photo : params.row.index === 0 ? farmer1 : params.row.index === 1 ? farmer2 : params.row.index === 2 ? farmer3 : params.row.index === 3 ? farmer4 : params.row.index === 4 ? farmer5 : farmer6} 
                  style={{ height: '40px', width: '40px', borderRadius: '50%' }} 
                />
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',
                    textAlign: 'left',
                    width: '40px',
                    fontSize: '0.7rem',
                    position: 'relative',
                    left: '-0rem',
                  }}
                >
                  {params.row.cropName}
                </span>
              </div>
              <div
                style={{
                  backgroundColor: '#FFE6BD',
                  borderRadius: '20px',
                  color: '#B36034',
                  padding: '1px',
                  paddingLeft: '12px',
                  paddingRight: '12px',
                  width: '50px',
                  textAlign: 'center',
                  border: '1px solid #DEDEDE',
                  position: 'relative',
                  left: '2rem',
                  fontSize: '0.7rem',
                }}
              >
                {'Crop'}
              </div>
            </div>
          );
        },
      },
      {
        field: 'riskScore',
        headerName: '',
        width: 120,
        height: 450,
        renderCell: (params) => {
          return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0rem' }}>
              <div
                style={{
                  borderRadius: '20px',
                  color: params.row.riskScore
                    ? params.row.riskScore < 4
                      ? '#DF2007'
                      : params.row.riskScore >= 4 && params.row.riskScore < 7
                      ? '#ED9E0B'
                      : '#0A9C36'
                    : '#0A9C36',
                  padding: '1px',
                  paddingLeft: '1px',
                  paddingRight: '1px',
                  width: 'max-content',
                  textAlign: 'center',
                }}
              >
                {params.row.riskScore && params.row.riskScore.toFixed(1)}
              </div>

              {/**the corresponding button  -START*/}

              <Button
                variant="contained"
                sx={{
                  scale: '0.9',
                  position: 'relative',
                  left: '0.5rem',
                  fontFamily: 'Poppins',
                  boxShadow: 'none', // prevent elevation
                  paddingX: 0.3,
                  paddingY: 0.3,

                  backgroundColor:
                    params.row && params.row.riskScore
                      ? params.row.riskScore < 4
                        ? '#DF200733'
                        : params.row.riskScore >= 4 && params.row.riskScore < 7
                        ? '#ED9E0B33'
                        : '#0A9C3633'
                      : '#0A9C3633',
                  borderRadius: '2rem',
                  color: 'white',
                  textTransform: 'none',

                  fontWeight: 400,
                  fontSize: '0.85rem',
                  '&:hover': {
                    backgroundColor:
                      params.row && params.row.riskScore
                        ? params.row.riskScore < 4
                          ? '#DF200733'
                          : params.row.riskScore >= 4 && params.row.riskScore < 7
                          ? '#ED9E0B33'
                          : '#0A9C3633'
                        : '#0A9C3633', // prevent background color change
                    color: 'inherit', // prevent text color change
                    cursor: 'default', // optional: don't show pointer cursor
                  },
                }}
              >
                {params.row && params.row.riskScore ? (
                  params.row.riskScore < 4 ? (
                    <span
                      style={{
                        opacity: 1,
                        color:
                          params.row && params.row.riskScore
                            ? params.row.riskScore < 4
                              ? '#DF2007'
                              : params.row.riskScore >= 4 && params.row.riskScore < 7
                              ? '#ED9E0B'
                              : '#0A9C36'
                            : '#0A9C36',
                      }}
                    >
                      Poor
                    </span>
                  ) : params.row.riskScore >= 4 && params.row.riskScore < 7 ? (
                    <span
                      style={{
                        opacity: 1,
                        color:
                          params.row && params.row.riskScore
                            ? params.row.riskScore < 4
                              ? '#DF2007'
                              : params.row.riskScore >= 4 && params.row.riskScore < 7
                              ? '#ED9E0B'
                              : '#0A9C36'
                            : '#0A9C36',
                      }}
                    >
                      Good
                    </span>
                  ) : (
                    <span
                      style={{
                        opacity: 1,
                        color:
                          params.row && params.row.riskScore
                            ? params.row.riskScore < 4
                              ? '#DF2007'
                              : params.row.riskScore >= 4 && params.row.riskScore < 7
                              ? '#ED9E0B'
                              : '#0A9C36'
                            : '#0A9C36',
                      }}
                    >
                      Excellent
                    </span>
                  )
                ) : (
                  <span
                    style={{
                      opacity: 1,
                      color:
                        params.row && params.row.riskScore
                          ? params.row.riskScore < 4
                            ? '#DF2007'
                            : params.row.riskScore >= 4 && params.row.riskScore < 7
                            ? '#ED9E0B'
                            : '#0A9C36'
                          : '#0A9C36',
                    }}
                  >
                    Good
                  </span>
                )}
              </Button>

              {/**the corresponding risk score button - END */}
            </div>
          );
        },
      },
      {
        field: 'earnings',
        headerName: 'Quantity',
        width: 110,
        height: 450,
        renderCell: (params) => {
          return <div style={{ fontSize: '0.7rem' }}>{params.row.earnings}</div>;
        },
      },
      {
        field: 'status',
        headerName: 'Status',
        width: 110,
        height: 450,
        renderCell: (params) => {
          return (
            <div
              style={{
                backgroundColor:
                  params.row.status === 'Approved'
                    ? '#B4DAC5'
                    : params.row.status === 'Rejected'
                    ? '#F9B8C5'
                    : '#E4E7EC',
                borderRadius: '20px',
                color:
                  params.row.status === 'Approved' ? '#0B7D3E' : params.row.status === 'Rejected' ? '#D8173D' : 'black',
                padding: '1px',
                paddingLeft: '4px',
                paddingRight: '4px',
                width: '90px',
                textAlign: 'center',
                border: '1px solid #DEDEDE',
                fontSize: '0.7rem',
              }}
            >
              {params.row.status || 'Deposited'}
            </div>
          );
        },
      },
      {
        field: 'total',
        headerName: 'Total',
        width: 90,
        height: 450,
        renderCell: (params) => {
          return <div style={{ fontSize: '0.7rem' }}>₦{params.row.total || '48,602'}</div>;
        },
      },
      {
        field: 'actions',
        headerName: 'Action',
        width: 110,
        height: 250,
      },
    ]
  : [
      {
        field: 'id',
        headerName: '#',
        width: 250,
        renderCell: (params) => {},
      },
      {
        field: 'cropName',
        headerName: 'Name',
        width: 120,
        height: 250,
        renderCell: (params) => {
          return (
            <div
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '2.5rem', width: 450 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start' }}>
                <div>{/*THE NUMBERS SHOULD GO HERE */}</div>
              </div>

              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  width: '40px',
                  fontSize: '0.5rem',
                }}
              >
                {params.row.cropName}
              </span>
            </div>
          );
        },
      },

      {
        field: 'actions',
        headerName: '',
        width: 150,
        height: 250,
      },
    ];

export default function CropDepositStats({ cropDeposits }) {
  const navigate = useNavigate();
  const classes = useStyles();
  
  const handleActionClick = (student) => {
    navigate('/dashboard/edit-student', { state: { student } });
  };

  return (
    <div style={{ height: 650, width: '100%' }}>
      {!classes.row ? (
        <CircularProgress />
      ) : (
        <DataGrid
          sx={{
            '& .MuiDataGrid-row': {
              color: 'black',
              borderColor: 'transparent',
            },
            '& .MuiDataGrid-cell:focus': {
              outline: 'none',
            },
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: '#F5F5F5',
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
              width: '40px',
              maxWidth: '40px',
              minWidth: '40px',
            },
          }}
          rows={cropDeposits}
          rowHeight={80}
          disableSelectionOnClick
          columns={columns.map((col, index) => {
            if (col.field === 'actions') {
              return {
                ...col,
                renderCell: (params) => (
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '5rem' }}>
                   
                    <div sx={{ display: 'flex', gap: '0.5rem' }}>
                    

                      <span style={{ cursor: 'pointer', color: '#0A6054', fontSize: '0.7rem' }}>
                        View
                      </span>
                    </div>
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