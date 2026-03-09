import { Helmet } from 'react-helmet-async';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Card,
  Avatar,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Divider,
  Link,
  CircularProgress,
} from '@mui/material';
import { ArrowBack, LocalPhoneOutlined, EmailOutlined, CheckCircle, VisibilityOutlined } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { BsFilterLeft } from 'react-icons/bs';

import { useDispatch, useSelector } from 'react-redux';
// @mui
import { useTheme, styled } from '@mui/material/styles';

import noimage from 'src/assets/images/no-image.jpg';
import RequestCard from 'src/components/home/request-card';
import jeansfarmer from 'src/assets/images/farmer3.jpeg';

import { FaPlus } from 'react-icons/fa6';
import FakeFormsStatsLong from 'src/components/home/fake-forms-stats-long';
import SearchIcon from '@mui/icons-material/Search';
import RetailerDetailsCard from 'src/components/home/retailer-details-card';
import RetailerRequestsStatsLong from 'src/components/home/retailer-requests-stats-long';
import RetailerProductsStatsLong from 'src/components/home/retailer-products-stats-long';
import {
  fetchAllRequests,
  fetchProductsForLoanInFocus,
  fetchProductsForRequestInFocus,
  fetchRequestsForOneRetailer,
  fetchRetailerProductsForOneRetailer,
} from 'src/redux/actions/group.action';
import { saveAllRequestsForOneRetailer, saveLoanInFocus } from 'src/redux/reducers/group.slice';
import RetailerAdditionalInfoCard from 'src/components/home/retailer-additional-info-card';

import retailerNoImage from 'src/assets/images/no-image.jpg'

const MetricCard = ({ title, value, subtext, color = 'inherit' }) => (
  <Card variant="outlined" sx={{ p: 2.5, borderRadius: 3, height: '100%' }}>
    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
      {title}
    </Typography>
    <Typography variant="h4" sx={{ fontWeight: 700, my: 0.5, color: color === 'success' ? '#027A48' : 'inherit' }}>
      {value}
    </Typography>
    <Typography variant="caption" color="text.secondary">
      {subtext}
    </Typography>
  </Card>
);

const KYBItem = ({ label, verified }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
    <Typography variant="body2" color="text.primary">
      {label}
    </Typography>
    {verified && <CheckCircle sx={{ color: '#12B76A', fontSize: 18 }} />}
  </Box>
);

export default function ViewRetailersPage3() {
  const theme = useTheme();
  const { page } = useParams();

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const {
    allRequests,
    allFarmers,
    allLoans,
    allRetailerFarmers,
    retailerInFocus,
    totalPagesForms,
    currentAgentsToDisplay,
    allRetailerProducts,
    allRequestsForOneRetailer,
    allProductsForOneRetailer,
  } = useSelector((state) => state.group);
  console.log('All agents-->', currentAgentsToDisplay);

  const { students } = useSelector((state) => state.student);

  // Mock data for the table based on the design
  const loans = [
    {
      id: 'CR001',
      farmer: 'John Kamau',
      amount: '₦ 50,000',
      purpose: 'Seeds & Fertilizer',
      crop: 'Maize',
      date: 'Jan 15, 2025',
      status: 'Pending',
    },
    {
      id: 'CR004',
      farmer: 'Sarah Njeri',
      amount: '₦ 45,000',
      purpose: 'Fertilizer',
      crop: 'Beans',
      date: 'Jan 20, 2025',
      status: 'Disbursed',
    },
    {
      id: 'CR005',
      farmer: 'James Mwangi',
      amount: '₦ 60,000',
      purpose: 'Seeds & Pesticides',
      crop: 'Coffee',
      date: 'Dec 15, 2024',
      status: 'Disbursed',
    },
    {
      id: 'CR010',
      farmer: 'Sarah Njeri',
      amount: '₦ 45,000',
      purpose: 'Fertilizer Top-up',
      crop: 'Maize',
      date: 'Feb 1, 2025',
      status: 'Disbursed',
    },
  ];

  const [productCategories,setProductCategories] = useState([])
  const [selectedAgent, setSelectedAgent] = useState(/.*/);
  const [loadingPage, setLoadingPage] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setLoadingPage(true);
    }, 1500);
  }, []);

  console.log('SELECTED AGENT IS NOW==>', selectedAgent);
  console.log('wWHAT IS RETAILER PRODUCTS ANYWAY==>', allProductsForOneRetailer);

  const [responsesFromDB, setResponsesFromDB] = useState([]);
  const [retailerProductsFromDB, setRetailerProductsFromDB] = useState([]);

  const [loansByThisRetailer,setLoansByThisRetailer]  = useState(allLoans?.filter((item) => (item.retailerId === (retailerInFocus && retailerInFocus._id ) ))?allLoans?.filter((item) => (item.retailerId === retailerInFocus && retailerInFocus._id)):[])
  const [productsForloansByThisRetailer,setProductsForloansByThisRetailer] = useState([])



  useEffect(()=>{
    setLoansByThisRetailer(
      allLoans?.filter((item) => (item.retailerId === (retailerInFocus && retailerInFocus._id )))?allLoans?.filter((item) => (item.retailerId === (retailerInFocus && retailerInFocus._id ))):[]
    )
  },[allLoans])




  useEffect(() => {
    const run = async () => {
      if (loansByThisRetailer?.length) {
        for (const loan of loansByThisRetailer) {
          const returnedProductsArray = await fetchProductsForLoanInFocus(loan.requestId) // we used to fetch with products array, but now we use requestId --> await fetchProductsForLoanInFocus(loan.productsForRequest)
         
          console.log("OKAY WHAT IS RETURNED PRODUCTS ARRAY--->",returnedProductsArray)

          setProductsForloansByThisRetailer((prev) => [
            ...prev,
            returnedProductsArray,
          ]);
        }
      }
    };
  
    run();
  }, [loansByThisRetailer]);

  
  
 
  useEffect(() => {
    if (!allProductsForOneRetailer || !allProductsForOneRetailer.length) {
      setProductCategories([]);
      return;
    }
  
    const categoriesFound = [];
  
    // Loop through main array
    allProductsForOneRetailer.forEach((product) => {
    
        if (product?.category) {
          categoriesFound.push(product.category);
        }
    
    });
  
    // Create a unique set of categories
    const uniqueCategories = Array.from(new Set(categoriesFound));
  
    setProductCategories(uniqueCategories);
  
  }, [allProductsForOneRetailer]);




  
  console.log("PRODUCT CATEGORIES THIS RETAILERS===>", allProductsForOneRetailer)

   
   //console.log("PRODUCTS GOTTEN BACK FOR REQUEST IN FOCUS--->",productsForRequestInFocus)
   
   



  console.log("WHAT'S OUR RETAILER IN FOCUS --->", retailerInFocus);

  useEffect(() => {
    console.log('USER ON REQUESTS PAGE--->', user);

    if (!user) {
      navigate('/login');
    }
  }, [user]);

  useEffect(() => {
    dispatch(fetchRequestsForOneRetailer(retailerInFocus && retailerInFocus._id));

    dispatch(fetchRetailerProductsForOneRetailer(retailerInFocus && retailerInFocus._id));
  }, []);

  useEffect(() => {
    /*THIS USE EFFECT IS IMPORTANT TO ASSGIN AN ID SO MUI DATA GRID WILL ACCEPT THE DATA */
    const forcedId = [];
    allRequestsForOneRetailer &&
      allRequestsForOneRetailer.forEach((item, index) => {
        forcedId.push({
          ...item,
          id: item._id,
          riskScore:
            allRetailerFarmers?.filter((farmer) => farmer.farmerId === item.farmerId) &&
            allRetailerFarmers?.filter((farmer) => farmer.farmerId === item.farmerId)[0]
              ? allRetailerFarmers?.filter((farmer) => farmer.farmerId === item.farmerId)[0].riskScore
              : '7.5',
        });
      });

    setResponsesFromDB(forcedId);
  }, [allRequestsForOneRetailer]);

  console.log('ALL REQUESTS FOR ONE RETAILER--->', allRequestsForOneRetailer);

  useEffect(() => {
    /*THIS USE EFFECT IS IMPORTANT TO ASSGIN AN ID SO MUI DATA GRID WILL ACCEPT THE DATA */
    const forcedId = [];
    allProductsForOneRetailer &&
      allProductsForOneRetailer.forEach((item, index) => {
        forcedId.push({
          ...item,
          id: item._id,
        });
      });

    setRetailerProductsFromDB(forcedId);

    console.log('RETAILER PRODUCTS FOR ONE RETAILER--->', forcedId);
  }, [allRetailerProducts]);

  return (
    <>
      <Helmet>
        <title> UfarmX </title>
      </Helmet>

      {totalPagesForms < 0 || !loadingPage ? (
        <center style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '90vh' }}>
          <CircularProgress />
        </center>
      ) : (
        <Container maxWidth="xl" sx={{ py: 4 }}>
          {/* <Helmet><title>Retailer Profile | UfarmX</title></Helmet> */}

          {/* Top Navigation */}
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate(-1)}
            sx={{ color: '#667085', textTransform: 'none', mb: 3 }}
          >
            Back to All Retailers
          </Button>

          {/* Profile Header */}
          <Card variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
            <Grid container alignItems="center" spacing={2}>
              <Grid item>
                <Avatar sx={{ bgcolor: '#0A6054', width: 56, height: 56, borderRadius: 50 }} src={retailerInFocus && retailerInFocus.photoUrl?retailerInFocus.photoUrl:retailerNoImage}/>
                 {/* <Box component="img"  sx={{ width: 28 }} />
                </Avatar>*/}
              </Grid>
              <Grid item xs>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    {retailerInFocus && retailerInFocus.companyName ||
                     retailerInFocus &&  retailerInFocus.businessName ||
                     (retailerInFocus &&  retailerInFocus.firstName) + ' ' + (retailerInFocus &&  retailerInFocus.lastName)}
                  </Typography>
                  <Chip label="Active" size="small" sx={{ bgcolor: '#ECFDF3', color: '#027A48', fontWeight: 600 }} />
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {retailerInFocus && retailerInFocus.companyAddress &&  retailerInFocus.companyAddress.split(',').length && retailerInFocus.companyAddress.split(',').slice(-2).join(',') || 'Lagos, Ng'}
                </Typography>
                <Box sx={{ display: 'flex', gap: 3, mt: 1 }}>
                  <Typography variant="caption" color="text.secondary">
                    Retailer ID: <b>{retailerInFocus.retailerId && retailerInFocus.retailerId}</b>
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Partner Since:{' '}
                    <b>
                      {retailerInFocus.createdAt || retailerInFocus.updatedAt
                        ? new Date(retailerInFocus.createdAt || retailerInFocus.updatedAt||new Date() ).toLocaleDateString('en-GB', {
                            month: 'short',
                            year: 'numeric',
                          })
                        : 'NIL'}
                    </b>{' '}
                  </Typography>
                </Box>
              </Grid>
              <Grid item>
                <Box sx={{ textAlign: 'right', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, }}>
                    <LocalPhoneOutlined fontSize="small" sx={{ color: '#667085' }} />
                    <Typography variant="body2">{retailerInFocus?.phoneNumber || '+234 901 234 5678'}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <EmailOutlined fontSize="small" sx={{ color: '#667085' }} />
                    <Typography variant="body2">{retailerInFocus?.companyEmail || 'contact@greenvalley.com'}</Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Card>

          {/* Metrics Row */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} md={3}>
              <MetricCard title="Total Loans Generated" value={loansByThisRetailer?loansByThisRetailer.length:0  } subtext="Lifetime" />
            </Grid>
            <Grid item xs={12} md={3}>
              <MetricCard title="Total Disbursed" value={`₦${retailerInFocus?.totalDisbursed?.toLocaleString()  || 0}`} subtext="All time" />
            </Grid>
            <Grid item xs={12} md={3}>
              <MetricCard title="Total Collected" value={`₦${retailerInFocus?.totalCollected?.toLocaleString() || 0}`} subtext="84% collection rate" color="success" />
            </Grid>
            <Grid item xs={12} md={3}>
              <MetricCard title="Default Rate" value="0%" subtext="Healthy" color="success" />
            </Grid>
          </Grid>

          {/* Info Sections Row */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined" sx={{ p: 3, borderRadius: 3, height: '100%' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    KYB
                  </Typography>
                  <Link href="#" sx={{ color: '#0A6054', fontSize: '0.875rem', fontWeight: 600 }}>
                    View All
                  </Link>
                </Box>
                <Grid container>
                  <Grid item xs={6}>
                    <KYBItem label="Personal Information" verified />
                    <KYBItem label="GPS Proof of Address" verified />
                  </Grid>
                  <Grid item xs={6}>
                    <KYBItem label="Company Registration" verified />
                  </Grid>
                </Grid>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card variant="outlined" sx={{ p: 3, borderRadius: 3, height: '100%' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Products & Services
                  </Typography>
                  <Link href="#" sx={{ color: '#0A6054', fontSize: '0.875rem', fontWeight: 600 }}>
                    View Products
                  </Link>
                </Box>
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1.5 }}>
                  Products Offered
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  {productCategories.length>0  && productCategories.map((tag) => (
                    <Chip key={tag} label={tag} variant="outlined" size="small" sx={{ borderRadius: 1.5 }} />
                  ))}
                </Box>
              </Card>
            </Grid>
          </Grid>

          {/* Loans Table */}
          <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 3 }}>
            <Box sx={{ p: 2.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                All Loans Issued
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {loansByThisRetailer && loansByThisRetailer.length > 0? loansByThisRetailer.length:0} total loan(s)
              </Typography>
            </Box>
            <Table>
              <TableHead sx={{ bgcolor: '#F9FAFB' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, color: '#667085' }}>Loan ID</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#667085' }}>Farmer</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#667085' }}>Amount</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#667085' }}>Purpose</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#667085' }}>Product</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#667085' }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: '#667085' }}>Status</TableCell>
                </TableRow>
              </TableHead>

             
              {
              loansByThisRetailer && loansByThisRetailer.length?
              <TableBody>
                {loansByThisRetailer   && loansByThisRetailer.map((row,index) => (
                  <TableRow key={row.id} onClick={()=>{dispatch(saveLoanInFocus(row));setTimeout(function(){ navigate('/dashboard/view-retailer-loan') }, 1500) }}

                     sx={{cursor: 'pointer'}}
                    >
                    <TableCell sx={{ fontWeight: 600 }}>{row.loanNumber && row.loanNumber.slice(0,6)||row.disbursementReference && row.disbursementReference.slice(0,9)}</TableCell>
                    <TableCell>{row.farmerName && row.farmerName||allFarmers && allFarmers.filter((item)=>(item._id === row.farmerId)).length>0 && (allFarmers.filter((item)=>(item._id === row.farmerId))[0].name ||allFarmers.filter((item)=>(item._id === row.farmerId))[0].firstName ) }</TableCell>
                    <TableCell sx={{ fontWeight: 600 }}>{row.totalAmount && row.totalAmount||row.disbursedAmount && row.disbursedAmount }</TableCell>
                    <TableCell>{productsForloansByThisRetailer && productsForloansByThisRetailer[index] && productsForloansByThisRetailer[index][0] && productsForloansByThisRetailer[index][0].category}</TableCell>
                    <TableCell>{productsForloansByThisRetailer && productsForloansByThisRetailer[index] && productsForloansByThisRetailer[index][0] && productsForloansByThisRetailer[index][0].name}</TableCell>
                    <TableCell>{row.createdAt && new Date(row.createdAt).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Chip
                        label={row.status && row.status}
                        size="small"
                        sx={{
                          bgcolor: row.status === 'Pending' ? '#F2F4F7' : '#EFF8FF',
                          color: row.status === 'Pending' ? '#344054' : '#175CD3',
                          fontWeight: 500,
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              
              :
              <TableBody>
               <TableRow style={{display:"flex",justifyContent:"center",alignItems:"center",position:"relative",top:"1rem",left:"20rem",paddingTop:"3rem",paddingBottom:"3rem"}}>
                <center>
                No Loans Issued By This Retailer.
                </center>
               </TableRow>

              </TableBody>

              }
            </Table>
          </TableContainer>
        </Container>
      )}
    </>
  );
}
