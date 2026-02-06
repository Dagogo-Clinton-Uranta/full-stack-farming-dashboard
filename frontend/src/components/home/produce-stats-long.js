import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Button, CircularProgress, Divider, Grid, TextField } from '@mui/material';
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

import { saveCurrentCropFilter, saveFarmerInFocus, saveProductInFocus } from 'src/redux/reducers/group.slice';
import { useDispatch } from 'react-redux';
import { makeStyles } from '@mui/styles';
import { FaTrash } from 'react-icons/fa';
import { deleteFarmerSingleInput, deleteSingleProduct } from 'src/redux/actions/group.action';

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
      // {
      //   field: 'id',
      //   headerName: 'Produce',
      //   width: 250,
      //   renderCell: (params) => {
      //     return (
      //       <div style={{ fontsize: '1rem', display: 'flex', flexDirection: 'column' }}>
      //         <div style={{ fontsize: '1rem', display: 'flex', flexDirection: 'column' }}>
      //           {params.row.id && `${params.row.id}`}
      //         </div>
      //       </div>
      //     );
      //   },
      // },
      {
        field: 'createdAt',
        headerName: 'Date',
        width: 160,
        height: 450,
        renderCell: (params) => {
          return (
            <div style={{ fontsize: '1rem', display: 'flex', flexDirection: 'column' }}>
              {params.row.updatedAt && new Date(params.row.updatedAt).toDateString()}

              <div style={{ fontSize: '0.6rem', display: 'flex', flexDirection: 'column' }}>
                {params.row.updatedAt &&
                  new Date(params.row.updatedAt).toLocaleTimeString('en-US', {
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
        field: 'image',
        headerName: 'Crops',
        width: 250,
        height: 250,
        renderCell: (params) => {
          return (
            <div
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '2.5rem', width: 280 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '1rem' }}>
                <img src={params.row.image && params.row.image} style={{ height: '40px', width: '40px', borderRadius: '50%' }} />
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',
                    textAlign: 'left',
                    width: '40px',
                    fontsize: '1rem',
                    position: 'relative',
                    left: '-0rem',
                  }}
                >
                  {params.row.name}
                </span>
              </div>
            </div>
          );
        },
      },
      {
        field: 'type',
        headerName: 'Type',
        width: 130,
        height: 450,
        renderCell: (params) => {
          return <div style={{ fontsize: '1rem' }}>{params.row.type && params.row.type}</div>;
        },
      },

      {
        field: 'quantity',
        headerName: 'Quantity',
        width: 130,
        height: 450,
        renderCell: (params) => {
          return <div style={{ fontsize: '1rem' }}>{params.row.unitQuantity && params.row.unitQuantity}</div>;
        },
      },
      {
        field: 'harvestcycle',
        headerName: 'Harvest Cycle',
        width: 130,
        height: 450,
        renderCell: (params) => {
          return <div style={{ fontsize: '1rem' }}>{params.row.harvestcycle && params.row.harvestcycle}</div>;
        },
      },
      {
        field: 'localPrice',
        headerName: 'Price',
        width: 130,
        height: 450,
        renderCell: (params) => {
          return <div style={{ fontsize: '1rem' }}>₦{params.row.localPrice}</div>;
        },
      },
      {
        field: 'actions',
        headerName: 'Action',
        width: 110,
        height: 250,
      },
      {
        field: 'delete',
        headerName: '',
        width: 70,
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
        field: 'name',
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
                {params.row.name}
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

export default function ProduceStatsLong({ farmers }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const classes = useStyles();

  const [priceChange, setPriceChange] = React.useState('');

  const handleActionClick = (student) => {
    navigate('/dashboard/edit-student', { state: { student } });
  };

  const handleCellClick = (param, event) => {
    event.defaultMuiPrevented = param.field !== 'actions';
    //console.log('STOPPING PROPAGATIONS!');
    event.stopPropagation();
  };

  const handleInputDelete = (productId) => {
    //console.log("PRODUCT ID TO DELETE IS -->",productId)
    dispatch(deleteSingleProduct(productId));
  };

  const [loading, setLoading] = React.useState(false);

  return (
    <div style={{ height: 950, width: '100%' }}>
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
          rows={[...(farmers || [])].sort((a, b) => {
            const aDate = new Date(a?.updatedAt || a?.createdAt || 0).getTime();
            const bDate = new Date(b?.updatedAt || b?.createdAt || 0).getTime();
            return bDate - aDate;
          })}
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
                          setLoading(true);
                          dispatch(saveProductInFocus(params.row));
                          //dispatch(saveCurrentCropFilter(params.row.produce))
                          setTimeout(() => {
                            navigate('/dashboard/farmer-products');
                          }, 1300);

                          setTimeout(() => {
                            setLoading(false);
                          }, 1200);
                        }}
                        style={{ cursor: 'pointer', color: '#0A6054', fontsize: '1rem' }}
                      >
                        View
                      </span>
                    </div>
                  </div>
                ),
              };
            } else if (col.field === 'name') {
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
                    </div>

                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-start',
                        textAlign: 'left',
                        width: '40px',
                        fontsize: '1rem',
                      }}
                    >
                      {params.row.name}
                    </span>
                  </div>
                ),
              };
            } else if (col.field === 'delete') {
              return {
                ...col,
                renderCell: (params) => (
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span
                      onClick={() => {
                        handleInputDelete(params.row._id /*,inputs,farmerInFocus._id*/);
                      }}
                      style={{ cursor: 'pointer', color: 'green', textDecoration: 'underline', fontSize: '1.2rem' }}
                    >
                      <FaTrash />
                    </span>
                  </div>
                ),
              };
            } else if (col.field === 'price') {
              return {
                ...col,
                renderCell: (params, index) => (
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <TextField
                      value={params.row.price}
                      onChange={(e) => {
                        setPriceChange(e.target.value);
                        if (params.row.index === index) {
                          params.row.price = e.target.value;
                        }
                      }}
                      inputProps={{
                        style: { border: '0px', outline: 'none', padding: '8px' }, // Removes border from input field
                      }}
                      sx={{
                        cursor: 'pointer',
                        color: '#90C434',
                        textDecoration: '#90C434',
                        border: '0px', // Ensures no border on the outer TextField
                        '& .MuiOutlinedInput-root': {
                          '& fieldset': {
                            border: '0px', // Removes border for outlined variant
                          },
                          '&:hover fieldset': {
                            border: '0px', // Removes border on hover
                          },
                          '&.Mui-focused fieldset': {
                            border: '0px', // Ensures no border when focused
                          },
                        },
                      }}
                    />
                  </div>
                ),
              };
            }
            return col;
          })}
          initialState={{
            sorting: {
              sortModel: [{ field: 'updatedAt', sort: 'desc' }],
            },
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
