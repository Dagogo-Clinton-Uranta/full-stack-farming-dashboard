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
        headerName: 'Agent',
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
        field: 'createdAt',
        headerName: 'Date',
        width: 120,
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
        headerName: 'Name',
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
        field: 'phone',
        headerName: 'Phone',
        width: 150,
        height: 450,
        renderCell: (params) => {
          return <div style={{ fontSize: '0.7rem' }}>{params.row.phone && params.row.phone}</div>;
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
              {params.row.status || 'Active'}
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