import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Avatar, Button, CircularProgress, Divider, Grid } from '@mui/material';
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
        field: 'createdAt',
        headerName: 'Onboard Date',
        width: 190,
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
      field: 'fullName',
      headerName: 'Agent Name',
      width: 280,
      height: 250,
      renderCell: (params) => {
        const fullName = `${params.row.fName} ${params.row.lName}`;
        return (
          <div
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '2.5rem', width: 280 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '1rem'}}>
              <img src={params.row.image} style={{display:"none", height: '60px !important', width: '40px !important ', borderRadius: '0% !important'}} />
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
                fontsize: '1rem',
              }}
            >
              {'Agent'}
            </div>
          </div>
        );
      },
    },
      {
        field: 'id',
        headerName: 'Id',
        width: 150,
        renderCell: (params) => {
          return (
            <div style={{ fontsize: '1rem', display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontsize: '1rem', display: 'flex', flexDirection: 'column' }}>
                {params.row.id && `${params.row.agentId  }`}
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
          return <div style={{ fontsize: '1rem' }}>{params.row.phone && params.row.phone}</div>;
        },
      },
      {
        field: 'status',
        headerName: 'Status',
        width: 140,
        height: 250,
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
  const sortedAgents = React.useMemo(() => {
    const list = Array.isArray(farmers) ? [...farmers] : [];
    return list.sort((a, b) => {
      const aDate = new Date(a?.createdAt || a?.updatedAt || 0).getTime();
      const bDate = new Date(b?.createdAt || b?.updatedAt || 0).getTime();
      return bDate - aDate;
    });
  }, [farmers]);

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
          rows={sortedAgents}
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
                        style={{ cursor: 'pointer', color: '#0A6054', fontsize: '1rem' }}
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
                      width: 550,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start' }}>
                      <div>{/*THE NUMBERS SHOULD GO HERE */}</div>{' '}
                      <img src={params.row.image} style={{ height: '60px', width: '60px', borderRadius: '50%' }} />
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
                      {params.row.fullName}
                    </span>
                  </div>
                ),
              };
            }else if (col.field === 'status') {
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
                      {params.row.isActive ? 'Active' : 'Inactive' || 'No Status'} 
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