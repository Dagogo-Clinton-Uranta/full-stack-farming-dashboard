import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Grid, Typography, Button, Card, Chip,
  Divider, List, ListItem, ListItemIcon, ListItemText, Paper
} from '@mui/material';
import {
  ArrowBack,
  LocalPhoneOutlined,
  PlaceOutlined,
  AccessTime,
  CheckCircleOutline
} from '@mui/icons-material';

import {
  fetchAllRequests,
  fetchRequestsForOneRetailer,
  fetchRetailerProductsForOneRetailer
} from 'src/redux/actions/group.action';
import { useSelector } from 'react-redux';

const DetailMetric = ({ label, value, color = 'inherit' }) => (
  <Box>
    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.5 }}>
      {label}
    </Typography>
    <Typography variant="h5" sx={{ fontWeight: 700, color: color === 'success' ? '#12B76A' : color === 'warning' ? '#F79009' : 'inherit' }}>
      {value}
    </Typography>
  </Box>
);




const ScheduleItem = ({ paymentNumber, dueDate, amount, status }) => (
  <Paper variant="outlined" sx={{ p: 2, mb: 1.5, borderRadius: 2 }}>
    <Grid container alignItems="center" justifyContent="space-between">
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Box sx={{ bgcolor: '#F2F4F7', p: 1, borderRadius: 1.5, display: 'flex' }}>
          <AccessTime sx={{ color: '#667085', fontSize: 20 }} />
        </Box>
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            Payment {paymentNumber}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Due: {dueDate}
          </Typography>
        </Box>
      </Box>
      <Box sx={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: 2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
          ₦ {amount}
        </Typography>
        <Chip label={status} size="small" sx={{ bgcolor: '#F2F4F7', color: '#344054', fontWeight: 500, height: 24 }} />
      </Box>
    </Grid>
  </Paper>
);

export default function FarmerLoanDetailView() {
  const navigate = useNavigate();

  
  const {
    allRequests,
    allFarmers,
    allLoans,
    loanInFocus,
    allRetailerFarmers
    } = useSelector((state) => state.group);


    console.log("SO WHAT IS ALL RETAILER FARMERS --->",allRetailerFarmers)

    

 const [allLoansForThisFarmer,setAllLoansForThisFarmer] =useState(allLoans.filter((loan)=>(loan.farmerId === loanInFocus.farmerId))? allLoans.filter((loan)=>(loan.farmerId === loanInFocus.farmerId)):0)
 const [ourCurrentRetailerFarmer,setOurCurrentRetailerFarmer] = useState(allRetailerFarmers.filter((retailerFarmer)=>(retailerFarmer.farmerId === loanInFocus.farmerId))? allRetailerFarmers.filter((retailerFarmer)=>(retailerFarmer.farmerId === loanInFocus.farmerId))[0]:{})
 
 
 const totalMoneyInLoansForThisFarmer = allLoansForThisFarmer?.reduce(
  (sum, loan) => sum + Number(loan.totalAmount || 0),
  0
);






useEffect(()=>{

setAllLoansForThisFarmer(allLoans.filter((loan)=>(loan.farmerId === loanInFocus.farmerId))? allLoans.filter((loan)=>(loan.farmerId === loanInFocus.farmerId)):0)



setOurCurrentRetailerFarmer(allRetailerFarmers.filter((retailerFarmer)=>(retailerFarmer.farmerId === loanInFocus.farmerId))? allRetailerFarmers.filter((retailerFarmer)=>(retailerFarmer.farmerId === loanInFocus.farmerId))[0]:{})
}
,[allLoans,loanInFocus])
  
  return (
    <Container maxWidth="xl" sx={{ py: 4, bgcolor: '#FDFDFD' }}>
      <Helmet><title>Loan Details </title></Helmet>

      <Button 
        startIcon={<ArrowBack />} 
        onClick={() => navigate(-1)}
        sx={{ color: '#667085', textTransform: 'none', mb: 3 }}
      >
        Back
      </Button>

      {/* Profile & Financial Summary Card */}
      <Card variant="outlined" sx={{ p: 4, borderRadius: 3, mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>{loanInFocus && loanInFocus.farmerName}</Typography>
              <Chip label="Good Standing" size="small" sx={{ bgcolor: '#ECFDF3', color: '#027A48', fontWeight: 600 }} />
            </Box>
            <Box sx={{ display: 'flex', gap: 3 }}>
              <Typography variant="body2" color="text.secondary">ID: {ourCurrentRetailerFarmer && ourCurrentRetailerFarmer.farmerId && ourCurrentRetailerFarmer.farmerId}</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <LocalPhoneOutlined sx={{ fontSize: 16, color: '#667085' }} />
                <Typography variant="body2" color="text.secondary">{ourCurrentRetailerFarmer && ourCurrentRetailerFarmer.phoneNumber && ourCurrentRetailerFarmer.phoneNumber}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <PlaceOutlined sx={{ fontSize: 16, color: '#667085' }} />
                <Typography variant="body2" color="text.secondary">{ourCurrentRetailerFarmer && ourCurrentRetailerFarmer.locationName && ourCurrentRetailerFarmer.locationName}</Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={3}><DetailMetric label="Loans from Retailer" value={allLoansForThisFarmer?allLoansForThisFarmer.length:0} /></Grid>
          <Grid item xs={3}><DetailMetric label="Total Disbursed" value={allLoansForThisFarmer?`₦ ${totalMoneyInLoansForThisFarmer.toLocaleString()}`:"₦ 0"} /></Grid>
          <Grid item xs={3}><DetailMetric label="Total Repaid" value="₦ 0" color="success" /></Grid>
          <Grid item xs={3}><DetailMetric label="Outstanding" value="₦50,000" color="warning" /></Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        {/* Loan History Section */}
        <Typography variant="subtitle1" sx={{ mb: 2 }}>Loan History (1)</Typography>
        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: '#F9FAFB', border: 'transparent', borderWidth: 0 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>CR001</Typography>
                <Chip label="Pending" size="small" sx={{ height: 20, fontSize: '0.65rem' }} />
              </Box>
              <Typography variant="caption" color="text.secondary">Seeds & Fertilizer • Maize</Typography>
            </Box>
          </Box>
          <Grid container spacing={2}>
            <Grid item xs={3}>
              <Typography variant="caption" color="text.secondary">Loan Amount</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>₦ 50,000</Typography>
            </Grid>
            <Grid item xs={3}>
              <Typography variant="caption" color="text.secondary">Expected Repayment</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>₦ 30,000</Typography>
            </Grid>
            <Grid item xs={3}>
              <Typography variant="caption" color="text.secondary">Disbursed</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>Jan 15, 2025</Typography>
            </Grid>
            <Grid item xs={3}>
              <Typography variant="caption" color="text.secondary">Due Date</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>Apr 18, 2025</Typography>
            </Grid>
          </Grid>
        </Paper>
      </Card>

      {/* Bottom Row: Schedule & Timeline */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Card variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Payment Schedule</Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 3 }}>
              Upcoming payment dates and amounts
            </Typography>
            <Box sx={{ maxHeight: 400, overflowY: 'auto', pr: 1 }}>
              <ScheduleItem paymentNumber="1" dueDate="Jan 22, 2026" amount="1,484" status="Pending" />
              <ScheduleItem paymentNumber="1" dueDate="Feb 22, 2026" amount="1,484" status="Pending" />
              <ScheduleItem paymentNumber="1" dueDate="Mar 22, 2026" amount="1,484" status="Pending" />
            </Box>
          </Card>
        </Grid>
        <Grid item xs={12} md={7}>
          <Card variant="outlined" sx={{ p: 3, borderRadius: 3, height: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Activity Timeline</Typography>
              <Typography variant="caption" color="text.secondary">2 activities</Typography>
            </Box>
            <List>
              <ListItem alignItems="flex-start" sx={{ px: 0 }}>
                <ListItemIcon sx={{ minWidth: 40 }}>
                  <CheckCircleOutline sx={{ color: '#12B76A' }} />
                </ListItemIcon>
                <ListItemText
                  primary={<Typography variant="subtitle2" sx={{ fontWeight: 700 }}>Disbursement</Typography>}
                  secondary="Disbursed ₦75,000 to Adebayo Okoye"
                />
                <Typography variant="caption" color="text.secondary">Feb 12, 2025</Typography>
              </ListItem>
            </List>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}