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

import { saveAdminInFocus, saveFarmerInFocus } from 'src/redux/reducers/group.slice';
import { useDispatch } from 'react-redux';
import { makeStyles } from '@mui/styles';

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
      /*{
        field: 'id',
        headerName: 'Id',
        width: 250,
        renderCell: (params) => {
          return (
            <div style={{ fontsize: '1rem', display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontsize: '1rem', display: 'flex', flexDirection: 'column' }}>
                {params.row.id && `${params.row.id}`}
              </div>
            </div>
          );
        },
      },*/

      {
        field: 'firstName',
        headerName: 'Admin',
        width: 300,
        height: 250,
        renderCell: (params) => {
          return (
            <div
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '2.5rem', width: 280 }}
            >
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
                {params.row.firstName + ' ' + params.row.lastName}
              </span>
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
                  fontsize: '1rem',
                }}
              >
                {'Admin'}
              </div>
            </div>
          );
        },
      },
      {
        field: 'location',
        headerName: 'Location',
        width: 220,
        height: 450,
        renderCell: (params) => {
          return <div style={{ fontsize: '1rem' }}>{params.row.location && params.row.location}</div>;
        },
      },
      {
        field: 'createdAt',
        headerName: 'Onboard Date',
        width: 220,
        height: 450,
        renderCell: (params) => {
          return (
            <div style={{ fontsize: '1rem', display: 'flex', flexDirection: 'column' }}>
              {params.row.createdAt && new Date(params.row.createdAt).toDateString()}

              <div style={{ fontSize: '0.6rem', display: 'flex', flexDirection: 'column' }}>
                {params.row.createdAt &&
                  new Date(params.row.createdAt).toLocaleTimeString('en-US', {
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
        field: 'status',
        headerName: 'Status',
        width: 220,
        height: 450,
        renderCell: (params) => {
          return (
            <div
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '2.5rem', width: 220 }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  width: '40px',
                  // fontSize: '0.5rem',
                }}
              >
                {params.row.isActive ? 'Active' : 'Inactive'}
              </div>
            </div>
          );
        },
      },
      {
        field: 'actions',
        headerName: 'Action',
        width: 140,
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

export default function AdminStatsLong({ farmers }) {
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
    <div style={{ height: 550, width: '100%' }}>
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
                          setLoading(true);
                          dispatch(saveAdminInFocus(params.row));

                          setTimeout(() => {
                            navigate('/dashboard/admin-profile');
                          }, 600);

                          setTimeout(() => {
                            setLoading(false);
                          }, 1000);
                        }}
                        style={{ cursor: 'pointer', color: '#0A6054', fontsize: '1rem' }}
                      >
                        View
                      </span>
                    </div>
                  </div>
                ),
              };
            } else if (col.field === 'firstName') {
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
                      {params.row.firstName + ' ' + params.row.lastName}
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
