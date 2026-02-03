import { Navigate, useRoutes } from 'react-router-dom';
// layouts
import DashboardLayout from './layouts/dashboard';
import SimpleLayout from './layouts/simple';

//SUPERADMIN PAGES
import LoginPage from './pages/LoginPage';
import Page404 from './pages/Page404';
import HomePage from './pages/HomePage';

import RegisterPage from './pages/RegisterPage';



import FarmersPage from './pages/FarmersPage';




import LogoutPage from './pages/LogoutPage';

import CropProfilePage from './pages/CropProfilePage';
import FarmerProfilePage from './pages/FarmerProfilePage';
import ContainersPage from './pages/ContainersPage';
import ContainerProfilePage from './pages/ContainerProfilePage';
import AgentProfilePage from './pages/AgentProfilePage';
import AddDepositPage from './pages/AddDepositPage';
import ResponsesPage from './pages/ResponsesPage';
import ViewResponsePage from './pages/ViewResponsesPage';
import AddFarmerPage from './pages/AddFarmerPage';
import AddAgentPage from './pages/AddAgentPage';


//AGENT PAGES
import HomePageAgent from './pages/HomePageAgent';
import LoginPageAgent from './pages/LoginPageAgent';
import AllFarmersOneAgentPage from './pages/AllFarmersOneAgentPage';
import LoginPageFarmer from './pages/LoginPageFarmer';
import HomePageFarmer from './pages/HomePageFarmer';
import FarmerProductsPage from './pages/FarmerProductsPage';
import DepositsPage from './pages/DepositFarmerPage';

import ViewFormsPage from './pages/ViewFormsPage';
import FormsPage from './pages/FormsPage';
import ResponsesPageRegMgr from './pages/ResponsesPageRegMgr';
import ContainersPageRegMgr from './pages/ContainersPageRegMgr';
import HomePageRegMgr from './pages/HomePageRegMgr';
import FarmersPageRegMgr from './pages/FarmersPageRegMgr';

import FormsPageRegMgr from './pages/FormsPageRegMgr';
import FillFormsPage from './pages/FillFormsPage';
import FarmerIntakeFillFormsPage from './pages/FarmerIntakeFillFormsPage';
import AdminsPage from './pages/AdminsPage';
import ProductsPage from './pages/ProductsPage';
import FarmersProductsPage from './pages/FarmersProductsPage';
import AddAdminPage from './pages/AddAdminPage';
import AddSuperAdminPage from './pages/AddSuperAdminPage';
import FarmerFollowUpFillFormsPage from './pages/FarmerFollowUpFillFormsPage';
import FarmerInputFillFormsPage from './pages/FarmerInputFillFormsPage';
import FarmerProduceFillFormsPage from './pages/FarmerProduceFillFormsPage';
import FarmerInputUpdatePage from './pages/FarmerInputUpdatePage';
import FarmerCreditAnalysisFormsPage from './pages/FarmeCreditAnalysisFormsPage';
import FarmerRepaymentFormsPage from './pages/FarmerRepaymentFormsPage';

import AddNewProductPage from './pages/AddNewProductPage';
import FarmerHarvestCycleFormsPage from './pages/FarmerHarvestCycleFormsPage';
import MarketInsightsPage from './pages/MarketInsightsPage';
import HarvestInputFormPage from './pages/HarvestFormPage';
import CreditScorePage from './pages/CreditScorePage';
import RequestsPage from './pages/RequestsPage';
import RetailersPage from './pages/RetailersPage';
import FarmerRequestPage from './pages/FarmerRequestPage';
import ViewRetailersPage from './pages/ViewRetailersPage';
import AddRetailerPage from './pages/AddRetailerPage';
import ViewRetailersPage2 from './pages/ViewRetailersPage2';
import EditFarmerPage from './pages/EditFarmerPage';
import DepositPageRegMgr from './pages/DepositPageRegMgr';
import DepositFarmerPage from './pages/DepositFarmerPage';
import DepositPage from './pages/DepositPage';
import ViewSuperAdminPage from './pages/ViewSuperAdminPage';
import SettingsPage from './pages/SettingsPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import FarmerCreditAnalysisFormsTwoPage from './pages/FarmeCreditAnalysisFormsTwoPage';
import FarmerGenerateCreditScoreForm from './components/FarmerGenerateCreditScoreForm/FarmerGenerateCreditScoreForm';
import AddNewRetailerPage from './pages/AddNewRetailerPage';
import ViewRetailersPage3 from './pages/ViewRetailersPage3';
import FarmerLoanDetailView from './pages/FarmerLoanDetailView';
import RetailersPage2 from './pages/RetailersPage2';
import LogsPage from './pages/LogsPage';
import RetailerResetPasswordFormPage from './pages/RetailerResetPasswordFormPage';

export default function Router() {
  const routes = useRoutes([
    {
      path: '/dashboard',
      element: <DashboardLayout />,
      children: [
        { element: <Navigate to="/" />, index: true },
        { path: 'home', element: <HomePage /> },
        { path: 'home-regmgr', element: <HomePageRegMgr /> },
        { path: 'home-agent', element: <HomePageAgent /> },
        { path: 'home-farmer', element: <HomePageFarmer /> },
       
        { path: 'credit-score', element: <CreditScorePage /> },
        { path: 'deposits', element: <DepositPage /> },
        { path: 'deposits-regmgr', element: <DepositPageRegMgr /> },
        { path: 'deposits-farmer', element: <DepositFarmerPage /> },
        { path: 'add-deposit', element: <AddDepositPage /> },
        { path: 'add-farmer', element:  <FarmerIntakeFillFormsPage /> },
        { path: 'add-agent', element: <AddAgentPage /> },
        { path: 'add-retailer', element: <AddRetailerPage /> },
        { path: 'new-add-new-retailer', element: <AddNewRetailerPage /> },
        { path: 'add-admin', element: <AddAdminPage /> },
        { path: 'add-superadmin', element: <AddSuperAdminPage /> },
        { path: 'admin-profile', element: <ViewSuperAdminPage /> },
        { path: 'logs', element: <LogsPage /> },
        
        { path: 'crop-profile', element: <CropProfilePage /> },
        { path: 'farmer-profile', element: <FarmerProfilePage /> },
        { path: 'farmer-products', element: <FarmersProductsPage /> },
        {/* path: 'agent-profile', element: <AgentProfilePage /> */},

        { path: 'agent-profile',element: <AgentProfilePage /> ,


        children: [
          {path: ':page',  element: <AgentProfilePage /> }
        ]
  },

  { path: 'farmer-settings', element: <SettingsPage /> },

  { path: 'settings', element: <SettingsPage /> },
  { path: 'farmers-products', element: <FarmersProductsPage /> },

       

        { path: 'requests', element: <RequestsPage /> },
        { path: 'farmer-request', element: <FarmerRequestPage/> },
       { path: 'retailers', element: <RetailersPage2 /> },
        // { path: 'retailers', element: <RetailersPage /> },

        { path: 'market-insights', element: <MarketInsightsPage /> },  
        
        { path: 'containers', element: <ContainersPage /> },
        { path: 'containers-regmgr', element: <ContainersPageRegMgr /> },

        { path: 'container-profile', element: <ContainerProfilePage /> },

        { path: 'admins',element: <AdminsPage /> },

        { path: 'products',element: <ProductsPage />} ,


        { path: 'farmers',element: <FarmersPage /> ,

        


            children: [
              {path: ':page',  element: <FarmersPage /> }
            ]
      },

      { path: 'products-regmgr',element: <FarmersPageRegMgr /> },



       

      { path: 'all-farmers-one-agent',element: <AllFarmersOneAgentPage /> ,


      children: [
        {path: ':page',  element: <AllFarmersOneAgentPage /> }
      ]
},
     { path: 'forms',element: <FormsPage /> },

     { path: 'forms-regmgr',element: <FormsPageRegMgr /> },

      { path: 'responses',element: <ResponsesPage /> ,


      children: [
        {path: ':page',  element: <ResponsesPage /> }
      ]
   },
   { path: 'responses-regmgr',element: <ResponsesPageRegMgr /> },
   { path: 'view-response', element: <ViewResponsePage /> },
   { path: 'edit-farmer', element: <EditFarmerPage /> },
   { path: 'view-retailer', element: <ViewRetailersPage /> },
   { path: 'view-retailer-2', element: <ViewRetailersPage2 /> },
   /*{ path: 'view-retailer-3', element: <ViewRetailersPage3 /> },*/
   { path: 'view-retailer-loan', element: <FarmerLoanDetailView /> },
   { path: 'view-form', element: <ViewFormsPage /> },
   { path: 'fill-form', element: <FillFormsPage /> },
   { path: 'farmer-follow-up-fill-form', element: <FarmerFollowUpFillFormsPage /> },
   { path: 'farmer-input-fill-form', element: <FarmerInputFillFormsPage /> },
   { path: 'harvest-input-fill-form', element: <HarvestInputFormPage /> },
   { path: 'farmer-harvest-cycle-form', element: <FarmerHarvestCycleFormsPage /> },

   { path: 'farmer-credit-analysis-form-2', element: <FarmerCreditAnalysisFormsTwoPage /> },

   { path: 'retailer-reset-password-form', element: <RetailerResetPasswordFormPage /> },


   { path: 'farmer-repayment-form', element: <FarmerRepaymentFormsPage /> },

   { path: 'farmer-credit-analysis-form', element: <FarmerCreditAnalysisFormsPage /> },
   { path: 'farmer-produce-fill-form', element: <FarmerProduceFillFormsPage /> },
   { path: 'farmer-input-update', element: <FarmerInputUpdatePage /> },
   { path: 'farmers-intake-fill-form', element: <FarmerIntakeFillFormsPage /> },
   { path: 'generate-credit-score-form', element: <FarmerGenerateCreditScoreForm /> },

   

   { path: 'add-new-product', element: <AddNewProductPage /> },
 
      ],
    },
    {
      path: 'forgot-password',
      element: <ForgotPasswordPage />,
    },
    {
      path: 'login',
      element: <LoginPage />,
    },
    {
      path: 'login-agent',
      element: <LoginPageAgent />,
    },
    {
      path: 'login-farmer',
      element: <LoginPageFarmer />,
    },
    {
      path: 'logout',
      element: <LogoutPage />,
    },
  
    {
      path: 'register',
      element: <RegisterPage />,
    },
    {/*
      path: '/',
      index: true, 
      element: <WelcomePage />,
  */},
    {
      element: <SimpleLayout />,
      children: [
        { element: <Navigate to="/login" />, index: true },
        { element: <Navigate to="/dashboard/home" />, index: true },
        { path: '404', element: <Page404 /> },
        { path: '*', element: <Navigate to="/404" /> },
      ],
    },
    {
      path: '*',
      element: <Navigate to="/404" replace />,
    },
  ]);

  return routes;
}
