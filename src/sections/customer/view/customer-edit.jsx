import { useState } from 'react';
import { useParams } from 'react-router-dom';

import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

export function MenuEditView() {
  const { id } = useParams(); // Get ID from URL params
  const [menuData, setMenuData] = useState([]);

//   const fetchData = useCallback(async () => {
//     if (!id) return; 
//     try {
//       const response = await axios.get(`/api/ems/customer_getbyId/${id}`);
//       const customer = response.data.customer; 
//       if (customer) {
//         setMenuData([customer]); 
//       } else {
//         setMenuData([]); 
//       }
//     } catch (error) {
//       console.error('Error fetching customer data:', error);
//       setMenuData([]); 
//     }
//   }, [id]);  

//   useEffect(() => {
//     fetchData(); 
//   }, [fetchData]);

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Menu Edit"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Customer', href: paths.dashboard.customer },
          { name: 'Edit' },
        ]}
      />
      <Card sx={{ marginTop: 4, p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Customer Edit
        </Typography>
      </Card>
    </DashboardContent>
  );
}
