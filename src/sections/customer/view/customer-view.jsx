import { useParams } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';

import { paths } from 'src/routes/paths';

import axios, { endpoints } from 'src/utils/axios';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

export function MenuView() {
  const { loan_account } = useParams();
  const [menuData, setMenuData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(async () => {
    if (!loan_account) return;

    setLoading(true);

    try {
      const sessionKey = 'f8a54a39-251f-458f-ae55-b3a0bc8cd95a';
      const response = await axios.get(
        `${endpoints.customer.GetCustomer}?account_number=${loan_account}`,
        { headers: { 'Session-Key': sessionKey } }
      );

      const results = response.data?.data?.results;
      if (Array.isArray(results) && results.length > 0) {
        setMenuData([results[0]]);
      } else {
        setMenuData([]);
      }
    } catch (error) {
      console.error('Error fetching customer data:', error);
      setMenuData([]);
    } finally {
      setLoading(false);
    }
  }, [loan_account]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Menu View"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Customer', href: paths.dashboard.customer },
          { name: 'View' },
        ]}
      />
      <Card sx={{ marginTop: 4, p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Customer Details
        </Typography>

        {loading ? (
          <Box display="flex" justifyContent="center" py={4}>
            <CircularProgress />
          </Box>
        ) : menuData.length > 0 ? (
          <Grid container spacing={2}>
            <Grid item xs={6}><b>Customer Name:</b></Grid>
            <Grid item xs={6}>{menuData[0].customer_name || 'NA'}</Grid>

            <Grid item xs={6}><b>Loan Account Number:</b></Grid>
            <Grid item xs={6}>{menuData[0].loan_account_number || 'NA'}</Grid>

            <Grid item xs={6}><b>Loan ID:</b></Grid>
            <Grid item xs={6}>{menuData[0].loan_id || 'NA'}</Grid>

            <Grid item xs={6}><b>Mobile Number:</b></Grid>
            <Grid item xs={6}>{menuData[0].mobile_number || 'NA'}</Grid>

            <Grid item xs={6}><b>Customer ID:</b></Grid>
            <Grid item xs={6}>{menuData[0].customer_id || 'NA'}</Grid>

            <Grid item xs={6}><b>Gender:</b></Grid>
            <Grid item xs={6}>{menuData[0].gender || 'NA'}</Grid>

            <Grid item xs={6}><b>Marital Status:</b></Grid>
            <Grid item xs={6}>{menuData[0].marital_status || 'NA'}</Grid>

            <Grid item xs={6}><b>Date of Birth:</b></Grid>
            <Grid item xs={6}>{menuData[0].dob || 'NA'}</Grid>

            <Grid item xs={6}><b>CIBIL Score:</b></Grid>
            <Grid item xs={6}>{menuData[0].cibil_score || 'NA'}</Grid>

            {/* Permanent Address */}
            <Grid item xs={6}><b>Permanent Address:</b></Grid>
            <Grid item xs={6}>{menuData[0].permanent_address || 'NA'}</Grid>

            <Grid item xs={6}><b>Permanent City:</b></Grid>
            <Grid item xs={6}>{menuData[0].permanent_city || 'NA'}</Grid>

            <Grid item xs={6}><b>Permanent Taluka:</b></Grid>
            <Grid item xs={6}>{menuData[0].permanent_taluka || 'NA'}</Grid>

            <Grid item xs={6}><b>Permanent District:</b></Grid>
            <Grid item xs={6}>{menuData[0].permanent_district || 'NA'}</Grid>

            <Grid item xs={6}><b>Permanent State:</b></Grid>
            <Grid item xs={6}>{menuData[0].permanent_state || 'NA'}</Grid>

            <Grid item xs={6}><b>Permanent Country:</b></Grid>
            <Grid item xs={6}>{menuData[0].permanent_country || 'NA'}</Grid>

            <Grid item xs={6}><b>Permanent Zipcode:</b></Grid>
            <Grid item xs={6}>{menuData[0].permanent_zipcode || 'NA'}</Grid>

            {/* Residential Address */}
            <Grid item xs={6}><b>Residential Address:</b></Grid>
            <Grid item xs={6}>{menuData[0].residential_address || 'NA'}</Grid>

            <Grid item xs={6}><b>Residential City:</b></Grid>
            <Grid item xs={6}>{menuData[0].residential_city || 'NA'}</Grid>

            <Grid item xs={6}><b>Residential Taluka:</b></Grid>
            <Grid item xs={6}>{menuData[0].residential_taluka || 'NA'}</Grid>

            <Grid item xs={6}><b>Residential District:</b></Grid>
            <Grid item xs={6}>{menuData[0].residential_district || 'NA'}</Grid>

            <Grid item xs={6}><b>Residential State:</b></Grid>
            <Grid item xs={6}>{menuData[0].residential_state || 'NA'}</Grid>

            <Grid item xs={6}><b>Residential Country:</b></Grid>
            <Grid item xs={6}>{menuData[0].residential_country || 'NA'}</Grid>

            <Grid item xs={6}><b>Residential Zipcode:</b></Grid>
            <Grid item xs={6}>{menuData[0].residential_zipcode || 'NA'}</Grid>

            {/* Loan Details */}
            <Grid item xs={6}><b>Loan Status:</b></Grid>
            <Grid item xs={6}>{menuData[0].loan_status || 'NA'}</Grid>

            <Grid item xs={6}><b>Total Outstanding:</b></Grid>
            <Grid item xs={6}>{menuData[0].total_outstanding || 'NA'}</Grid>

            <Grid item xs={6}><b>Total Overdue:</b></Grid>
            <Grid item xs={6}>{menuData[0].total_overdue || 'NA'}</Grid>

            <Grid item xs={6}><b>Principal Outstanding:</b></Grid>
            <Grid item xs={6}>{menuData[0].principal_outstanding || 'NA'}</Grid>

            <Grid item xs={6}><b>OD Principal Amt:</b></Grid>
            <Grid item xs={6}>{menuData[0].od_principal_amt || 'NA'}</Grid>

            <Grid item xs={6}><b>OD Interest Amt:</b></Grid>
            <Grid item xs={6}>{menuData[0].od_interest_amt || 'NA'}</Grid>

            <Grid item xs={6}><b>Balance Principal:</b></Grid>
            <Grid item xs={6}>{menuData[0].balance_principal || 'NA'}</Grid>

            <Grid item xs={6}><b>Total Received Amount:</b></Grid>
            <Grid item xs={6}>{menuData[0].total_received_amount || 'NA'}</Grid>

            <Grid item xs={6}><b>Excess Amount:</b></Grid>
            <Grid item xs={6}>{menuData[0].excess_amount || 'NA'}</Grid>

            <Grid item xs={6}><b>Closure Date:</b></Grid>
            <Grid item xs={6}>{menuData[0].closure_date || 'NA'}</Grid>

            <Grid item xs={6}><b>Asset Classification:</b></Grid>
            <Grid item xs={6}>{menuData[0].asset_classification || 'NA'}</Grid>

            <Grid item xs={6}><b>DPD:</b></Grid>
            <Grid item xs={6}>{menuData[0].dpd || 'NA'}</Grid>

            {/* Dates */}
            <Grid item xs={6}><b>Sanction Date:</b></Grid>
            <Grid item xs={6}>{menuData[0].sanction_date || 'NA'}</Grid>

            <Grid item xs={6}><b>Interest Start Date:</b></Grid>
            <Grid item xs={6}>{menuData[0].interest_start_date || 'NA'}</Grid>

            <Grid item xs={6}><b>Maturity Date:</b></Grid>
            <Grid item xs={6}>{menuData[0].maturity_date || 'NA'}</Grid>

            <Grid item xs={6}><b>Disbursal Date:</b></Grid>
            <Grid item xs={6}>{menuData[0].disbursal_date || 'NA'}</Grid>

            <Grid item xs={6}><b>Installment Amount:</b></Grid>
            <Grid item xs={6}>{menuData[0].installment_amount || 'NA'}</Grid>

            <Grid item xs={6}><b>Installment Due Date:</b></Grid>
            <Grid item xs={6}>{menuData[0].installment_due_date || 'NA'}</Grid>

            <Grid item xs={6}><b>Loan Expiry Date:</b></Grid>
            <Grid item xs={6}>{menuData[0].loan_expiry_date || 'NA'}</Grid>

            {/* Asset Information */}
            <Grid item xs={6}><b>Scheme Name:</b></Grid>
            <Grid item xs={6}>{menuData[0].scheme_name || 'NA'}</Grid>

            <Grid item xs={6}><b>Asset Model:</b></Grid>
            <Grid item xs={6}>{menuData[0].asset_model || 'NA'}</Grid>

            <Grid item xs={6}><b>Manufacturer:</b></Grid>
            <Grid item xs={6}>{menuData[0].manufacturer || 'NA'}</Grid>

            <Grid item xs={6}><b>Asset Identification No.:</b></Grid>
            <Grid item xs={6}>{menuData[0].asset_identification_no || 'NA'}</Grid>

            <Grid item xs={6}><b>Asset Color:</b></Grid>
            <Grid item xs={6}>{menuData[0].asset_color || 'NA'}</Grid>

            <Grid item xs={6}><b>Asset Serial No.:</b></Grid>
            <Grid item xs={6}>{menuData[0].asset_serial_no || 'NA'}</Grid>

            {/* Branch & CRE Info */}
            <Grid item xs={6}><b>Branch Name:</b></Grid>
            <Grid item xs={6}>{menuData[0].branch_name || 'NA'}</Grid>

            <Grid item xs={6}><b>Branch State:</b></Grid>
            <Grid item xs={6}>{menuData[0].branch_state || 'NA'}</Grid>

            <Grid item xs={6}><b>CRE Name:</b></Grid>
            <Grid item xs={6}>{menuData[0].cre_name || 'NA'}</Grid>

            <Grid item xs={6}><b>CRE Code:</b></Grid>
            <Grid item xs={6}>{menuData[0].cre_code || 'NA'}</Grid>

            <Grid item xs={6}><b>LTV:</b></Grid>
            <Grid item xs={6}>{menuData[0].ltv || 'NA'}</Grid>

            <Grid item xs={6}><b>Repo Flag:</b></Grid>
            <Grid item xs={6}>{menuData[0].repo_flag || 'NA'}</Grid>

            <Grid item xs={6}><b>Storeroom Status Flag:</b></Grid>
            <Grid item xs={6}>{menuData[0].storeroom_status_flag || 'NA'}</Grid>
          </Grid>
        ) : (
          <Typography variant="body1">No data found for this customer ID.</Typography>
        )}
      </Card>
    </DashboardContent>
  );
}
