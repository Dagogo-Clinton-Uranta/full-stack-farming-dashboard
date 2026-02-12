import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Button, CircularProgress, Divider, Grid } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

import { isMobile } from 'react-device-detect';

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

import noFarmerImage from 'src/assets/images/no-image.jpg'

import { saveFarmerInFocus } from 'src/redux/reducers/group.slice';
import { useDispatch } from 'react-redux';
import { makeStyles } from '@mui/styles';
import { fetchFarmerById } from 'src/redux/actions/group.action';

const random = Math.random() * 11;
//console.log('Math random is-->', random);
const noimage =
  Math.random() * 11 < 1
    ? farmer1
    : Math.random() * 11 < 2
    ? farmer2
    : Math.random() * 11 < 3
    ? farmer3
    : Math.random() * 11 < 4
    ? farmer4
    : Math.random() * 11 < 5
    ? farmer5
    : Math.random() * 11 < 6
    ? farmer6
    : Math.random() * 11 < 7
    ? farmer7
    : Math.random() * 11 < 8
    ? farmer8
    : Math.random() * 11 < 9
    ? farmer9
    : Math.random() * 11 < 10
    ? farmer10
    : farmer10;

const useStyles = makeStyles({
  row: {
    backgroundColor: '#F9F9F9',
    marginTop: '3px',
    marginBottom: '3px',
  },
});

const columns = !isMobile
  ? [
     /* {
        field: 'id',
        headerName: 'Id',
        width: 250,
        renderCell: (params) => {
          return (
            <div style={{ fontSize: '1rem', display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: '1rem', display: 'flex', flexDirection: 'column' }}>
                {params.row.id && `${params.row.id}`}
              </div>
            </div>
          );
        },
      },*/
      
      {
        field: 'farmerName',
        headerName: 'Farmer',
        width: 300,
        height: 250,
        renderCell: (params) => {
          return (
            <div
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '2.5rem', width: 280 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '1rem' }}>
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
                  style={{ height: '40px', width: '40px', borderRadius: '50%' }}
                />
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',
                    textAlign: 'left',
                    width: '40px',
                    fontSize: '1rem',
                    position: 'relative',
                    left: '-0rem',
                  }}
                >
                  {params.row.farmerName}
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
                  width: '110px',
                  textAlign: 'center',
                  border: '1px solid #DEDEDE',
                  position: 'relative',
                  left: '2rem',
                  fontSize: '1rem',
                }}
              >
                {'My Farmer'}
              </div>
            </div>
          );
        },
      },
      {
        field: 'locationName',
        headerName: 'Location',
        width: 220,
        height: 450,
        renderCell: (params) => {
          return (
            <div style={{ fontSize: '1rem' }}>
              {params.row.locationName?params.row.locationName &&  params.row.locationName.slice(0, 35) + '...':params.row.location?(params.row.location &&  params.row.location.slice(0, 35)) + (params.row.country && params.row.country.slice(0, 35)) + '...': ''}
            </div>
          );
        },
      },
      {
        field: 'onboardDate', //params.row.onBOardDate is giving issues, so use createdAT
        headerName: 'Date',
        width: 240,
        height: 450,
        renderCell: (params) => {
          return (
            <div style={{ fontSize: '1rem', display: 'flex', flexDirection: 'column' }}>
              {params.row.createdAt? new Date(params.row.createdAt).toDateString():params.row.createdAt && new Date(params.row.createdAt).toDateString() }

              <div style={{ fontSize: '0.6rem', display: 'flex', flexDirection: 'column' }}>
                {params.row.createdAt ?
                  new Date(params.row.createdAt).toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true,
                  })
                  :
                params.row.createdAt &&
                new Date(params.row.createdAt).toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true,
                  })
                }
              </div>
            </div>
          );
        },
      },
      {
        field: 'actions',
        headerName: 'Action',
        width: 130,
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
        field: 'farmerName',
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
                {params.row.farmerName}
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

export default function FarmerStatsLong({ farmers }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const classes = useStyles();

  const handleActionClick = (student) => {
    navigate('/dashboard/edit-student', { state: { student } });
  };

  const handleCellClick = (param, event) => {
    event.defaultMuiPrevented = param.field !== 'actions';
    //console.log('STOPPING PROPAGATIONS!');
    event.stopPropagation();
  };

  const [loading, setLoading] = React.useState(false);

  return (
    <div style={{ height: 900, width: '100%' }}>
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
          rows={farmers}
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
                           /* params.row.index === 0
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