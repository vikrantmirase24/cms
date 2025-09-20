import { useState,useEffect } from 'react';

import Grid from '@mui/material/Unstable_Grid2';
import { Box, Card, Stack, Typography, CircularProgress } from '@mui/material';

import axios, { endpoints } from 'src/utils/axios';

import { DashboardContent } from 'src/layouts/dashboard';

export function OverviewAppView() {
  const [customerCount, setCustomerCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCustomerCount = async () => {
      try {
        setIsLoading(true);
        const sessionKey = 'f8a54a39-251f-458f-ae55-b3a0bc8cd95a';
        const response = await axios.get(endpoints.customer.Count, {
          headers: { 'Session-Key': sessionKey },
        });

        setCustomerCount(response.data.data.total_customers || 0);
      } catch (error) {
        console.error('Error fetching customer count:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCustomerCount();
  }, []);

  return (
    <DashboardContent maxWidth="xl">
      <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" mb={2}>
        <Typography variant="h5" fontWeight="bold">
          Welcome Back, User
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid xs={12} md={4}>
          <Card sx={{ borderRadius: 2, p: 3, width: 1 }}>
            <Box sx={{ mb: 1.5, typography: 'subtitle2', opacity: 0.48 }}>Total Customers</Box>
            {isLoading ? (
              <Stack direction="row" alignItems="center" spacing={1}>
                <CircularProgress size={20} />
                <Typography variant="body2">Loading...</Typography>
              </Stack>
            ) : (
              <Box sx={{ typography: 'h4' }}>{customerCount}</Box>
            )}
          </Card>
        </Grid>
      </Grid>
    </DashboardContent>
  );
}
