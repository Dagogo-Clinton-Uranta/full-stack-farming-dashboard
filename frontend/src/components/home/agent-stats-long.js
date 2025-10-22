import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Button, CircularProgress, Divider, Grid } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

import { isMobile } from 'react-device-detect';

import { saveFarmerInFocus, saveAgentInFocus } from 'src/redux/reducers/group.slice';
import { fetchAllResponsesForOneAgent, fetchAllResponsesForOneAgentAdminModule, fetchFarmersForOneAgent } from 'src/redux/actions/group.action';
import { useDispatch } from 'react-redux';
import { makeStyles } from '@mui/styles';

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
        headerName: 'Id',
        width: 250,
        renderCell: (params) => {
          return (
            <div style={{ fontSize: '0.7rem', display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: '0.7rem', display: 'flex', flexDirection: 'column' }}>
                {params.row.id && `${params.row.id}`}
              </div>
            </div>
          );
        },
      },
      {
        field: 'createdAt',
        headerName: 'Onboard Date',
        width: 140,
        height: 450,
        renderCell: (params) => {
          return (
            <div style={{ fontSize: '0.7rem', display: 'flex', flexDirection: 'column' }}>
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
        field: 'fullName',
        headerName: 'Agent',
        width: 250,
        height: 250,
        renderCell: (params) => {
          const fullName = `${params.row.fName} ${params.row.lName}`;
          return (
            <div
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '2.5rem', width: 280 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '1rem' }}>
                <img src={params.row.image} style={{ height: '40px', width: '40px', borderRadius: '50%' }} />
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
                  {params.row.fullName}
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
                  fontSize: '0.7rem',
                }}
              >
                {'Agent'}
              </div>
            </div>
          );
        },
      },
      {
        field: 'phone',
        headerName: 'Phone',
        width: 150,
        height: 450,
        renderCell: (params) => {
          return <div style={{ fontSize: '0.7rem' }}>{params.row.phone && params.row.phone}</div>;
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
        field: 'fullName',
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
                {params.row.fullName}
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

export default function AgentStatsLong({ farmers }) {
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
                        onClick={async () => {
                          setLoading(params.row.index);
                          dispatch(saveAgentInFocus(params.row));
                          //console.log("AGENT BEING PASSED IN -->,",params.row)
                          dispatch(fetchFarmersForOneAgent(params.row.user_id)).then(() => {
                            //double nesting, refactor later
                            dispatch(fetchAllResponsesForOneAgentAdminModule(params.row.user_id)).then(() => {
                              setTimeout(() => {
                                navigate('/dashboard/agent-profile');
                              }, 2000);
                            });
                          });
                          setTimeout(() => {
                            setLoading(false);
                          }, 6000);
                        }}
                        style={{ cursor: 'pointer', color: '#0A6054', fontSize: '0.7rem' }}
                      >
                        View
                      </span>
                    </div>
                  </div>
                ),
              };
            } else if (col.field === 'fullName') {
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
                      <div>{/*THE NUMBERS SHOULD GO HERE */}</div>{' '}
                      <img src={params.row.image} style={{ height: '50px', width: '65px', borderRadius: '50%' }} />
                    </div>

                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-start',
                        textAlign: 'left',
                        width: '40px',
                        fontSize: '0.7rem',
                      }}
                    >
                      {params.row.fullName}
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