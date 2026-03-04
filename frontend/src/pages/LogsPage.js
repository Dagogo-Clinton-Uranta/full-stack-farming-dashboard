import { Helmet } from 'react-helmet-async';
import {
  Box,
  Typography,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  fetchAgentsFromPage,
  fetchAllResponsesForOneAgentAdminModule,
  fetchFarmersForOneAgent,
  fetchRetailerById,
  fetchRetailerProductsForOneRetailer,
} from 'src/redux/actions/group.action';
import { saveAdminInFocus, saveAgentInFocus } from 'src/redux/reducers/group.slice';


export default function LogsPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  const { allRetailers,allAdmins,currentAgentsToDisplay } = useSelector((state) => state.group);

  useEffect(() => {
    dispatch(fetchAgentsFromPage(1, '', ''));
  }, [dispatch]);

  const handleRetailerView = (retailer) => {
    const retailerId = retailer?._id || retailer?.retailerId;
    if (!retailerId) return;

    dispatch(fetchRetailerById(retailerId));
    dispatch(fetchRetailerProductsForOneRetailer(retailerId));

    setTimeout(() => {
      navigate('/dashboard/view-retailer-3');
    }, 700);
  };

  const handleAdminView = (admin) => {
    const adminId = admin?._id || admin?.user_id;
    if (!adminId) return;

    dispatch(saveAdminInFocus(admin));
    navigate('/dashboard/admin-profile');
  };

  const handleAgentView = (agent) => {
    const agentUserId = agent?.user_id || agent?.agent_user_id;
    const agentId = agent?._id || agent?.agentId || agentUserId;
    if (!agentId) return;

    dispatch(saveAgentInFocus(agent));

    if (agentUserId) {
      dispatch(fetchFarmersForOneAgent(agentUserId));
      dispatch(fetchAllResponsesForOneAgentAdminModule(agentUserId));
    }

    navigate('/dashboard/agent-profile');
  };
// console.log("ALL RETAILERS LOGS============>>>>>>>>>>", allRetailers);   
console.log("ALL ADMINS LOGS============>>>>>>>>>>", allAdmins);
console.log("ALL AGENTS LOGS============>>>>>>>>>>", currentAgentsToDisplay);   
  const TableHeader = ({ columns }) => (
    <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
      <TableRow>
        {columns.map((col) => (
          <TableCell key={col} sx={{ fontWeight: 'bold', color: '#555' }}>
            {col}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
  return (
    <>
      <Helmet>
        <title> UfarmX </title>
      </Helmet>

      <Box sx={{ p: 4, maxWidth: '1200px', margin: '0 auto' }}>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
          Activity Logs
        </Typography>

        <Tabs value={tabValue} onChange={handleTabChange} sx={{ mb: 3 }}>
          <Tab label="Retailers" />
          <Tab label="Admins" />
          <Tab label="Agents" />
        </Tabs>

        <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #eee', borderRadius: '12px' }}>
          <Table>
            {/* RETAILER TABLE */}
            {tabValue === 0 && (
              <>
                <TableHeader columns={[ 'Timestamp','Retailer ID', 'Name', 'Email', 'Phone']} />
                <TableBody>
                  {allRetailers?.map((retailer) => (
                    <TableRow key={retailer._id} hover>
                      <TableCell>{new Date(retailer.updatedAt || retailer.createdAt).toLocaleString()}</TableCell>
                      <TableCell>{retailer.retailerId && retailer.retailerId}</TableCell>
                      <TableCell>{retailer.companyName ||
                          retailer.businessName ||
                          retailer.firstName + ' ' + retailer.lastName ||
                          ' '}</TableCell>
                      <TableCell>{retailer.email || retailer.companyEmail}</TableCell>
                      <TableCell>{retailer.phoneNumber}</TableCell>
                      {/* <TableCell>
                        <Typography
                          onClick={() => handleRetailerView(retailer)}
                          sx={{ color: '#0A6054', cursor: 'pointer'}}
                        >
                          View
                        </Typography>
                      </TableCell> */}
                    </TableRow>
                  ))}
                </TableBody>
              </>
            )}

            {/* ADMIN TABLE */}
            {tabValue === 1 && (
              <>
                <TableHeader columns={['Timestamp','Admin Name', 'Email','Action']} />
                <TableBody>
                  {allAdmins?.map((admin) => (
                    
                    <TableRow key={admin._id} hover>
                      <TableCell>{new Date(admin.updatedAt || admin.createdAt).toLocaleString()}</TableCell>
                      <TableCell>{admin.firstName + ' ' + admin.lastName}</TableCell>
                      <TableCell>{admin.email || 'No email provided'}</TableCell>
                      <TableCell>
                        <Typography
                          // onClick={() => handleAdminView(admin)}
                          // sx={{ color: '#0A6054', cursor: 'pointer'}}
                        >
                          Pending to Approved
                        </Typography>
                      </TableCell>
                     
                    </TableRow>
                  ))}
                </TableBody>
              </>
            )}

            {/* AGENTS TABLE */}
            {tabValue === 2 && (
              <>
                <TableHeader columns={[ 'Timestamp','Agent ID', 'Name', 'Email', 'Phone']} />
                <TableBody>
                  {currentAgentsToDisplay?.map((agent) => (
                    <TableRow key={agent._id} hover>
                      <TableCell>{new Date(agent.updatedAt || agent.createdAt).toLocaleString()}</TableCell>
                      <TableCell>{agent.agentId || agent._id}</TableCell>
                      <TableCell>{`${agent.firstName || ''} ${agent.lastName || ''}`.trim()}</TableCell>
                      <TableCell>{agent.email || 'No email provided'}</TableCell>
                      <TableCell>{agent.phoneNumber}</TableCell>
                      {/* <TableCell>
                        <Typography
                          onClick={() => handleAgentView(agent)}
                          sx={{ color: '#0A6054', cursor: 'pointer'}}
                        >
                          View
                        </Typography>
                      </TableCell>
                      */}
                    </TableRow>
                  ))}
                </TableBody>
              </>
            )}
          </Table>
        </TableContainer>
      </Box>
    </>
  );
}
