import React, { useRef,useState,useEffect,useCallback } from 'react';

import { Box } from '@mui/material';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TextField from '@mui/material/TextField';
import TableBody from '@mui/material/TableBody';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import CircularProgress from '@mui/material/CircularProgress';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';

import axios, { endpoints } from "src/utils/axios";

import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { usePopover, CustomPopover } from 'src/components/custom-popover';
import { useTable, TableHeadCustom, TablePaginationCustom } from 'src/components/table';

const TABLE_HEAD = [
  // { id: 'id', label: 'ID', width: 120 },
  { id: 'loan_account_number', label: 'Loan Account Number', width: 240 },
  { id: 'loan_id', label: 'Loan ID', width: 200 },
  { id: 'customer_name', label: 'Customer Name', width: 220 },
  { id: 'mobile_number', label: 'Mobile Number', width: 200 },
  { id: '', width: 80 },
];

export function MenuListView() {
  const [isLoading, setIsLoading] = useState(false);
  const table = useTable({ defaultRowsPerPage: 5 });
  const [menuData, setMenuData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [searchText, setSearchText] = useState('');
  const hasFetched = useRef(false);

  const fetchData = useCallback(async (page = 1, rowsPerPage = 5) => {
    try {
      setIsLoading(true);
      const sessionKey = 'f8a54a39-251f-458f-ae55-b3a0bc8cd95a';
      const url = `${endpoints.customer.AllCustomer}?page=${page}&page_size=${rowsPerPage}`;

      const response = await axios.get(url, {
        headers: { 'Session-Key': sessionKey },
      });

      const { data } = response;
      const { count, results } = data.data || {};

      setMenuData(results || []);
      setFilteredData(results || []);
      setTotalCount(count || 0);
    } catch (error) {
      console.error('Error fetching customer data:', error?.response?.data || error);
      setMenuData([]);
      setFilteredData([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!hasFetched.current) {
      fetchData(table.page + 1, table.rowsPerPage);
      hasFetched.current = true;
    }
  }, [fetchData, table.page, table.rowsPerPage]);

  const handlePageChange = (event, newPage) => {
    table.onChangePage(event, newPage);
    fetchData(newPage + 1, table.rowsPerPage);
  };

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    table.onChangeRowsPerPage(event);
    fetchData(1, newRowsPerPage);
  };

  const handleSearch = useCallback(
    async (event) => {
      const query = event.target.value;
      setSearchText(query);

      const sessionKey = 'f8a54a39-251f-458f-ae55-b3a0bc8cd95a';

      if (query.length === 0) {
        table.onChangePage(null, 0);
        fetchData(1, table.rowsPerPage);
        return;
      }

      if (query.length < 3) return;

      try {
        setIsLoading(true);
        table.onChangePage(null, 0); // reset pagination to page 0
        const page = 1;

        const url = `${endpoints.customer.Search}?query=${query}&page=${page}&page_size=${table.rowsPerPage}`;
        const res = await axios.get(url, {
          headers: { 'Session-Key': sessionKey },
        });

        const { results, count } = res.data.data || {};
        setFilteredData(results || []);
        setTotalCount(count || 0);
      } catch (err) {
        console.error('Search error:', err?.response?.data || err);
        setFilteredData([]);
        setTotalCount(0);
      } finally {
        setIsLoading(false);
      }
    },
    [fetchData, table]
  );

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Customer List"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Customer', href: paths.dashboard.customer },
          { name: 'List' },
        ]}
      />

      <Card sx={{ marginTop: 4, p: 2 }}>
        <Box sx={{ mb: 2 }}>
          <TextField
            fullWidth
            label="Search"
            variant="outlined"
            value={searchText}
            onChange={handleSearch}
            placeholder="Search by name, mobile, or loan no. (min 3 chars)"
          />
        </Box>

        <Scrollbar>
          <Table>
            <TableHeadCustom headLabel={TABLE_HEAD} />
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={TABLE_HEAD.length} align="center">
                    <Stack direction="row" justifyContent="center" alignItems="center" spacing={2} sx={{ py: 3 }}>
                      <CircularProgress size={24} />
                      <span>Loading...</span>
                    </Stack>
                  </TableCell>
                </TableRow>
              ) : filteredData.length > 0 ? (
                filteredData.map((row) => <MenuTableRow key={row.id} row={row} />)
              ) : (
                <TableRow>
                  <TableCell colSpan={TABLE_HEAD.length} align="center">
                    No data available
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Scrollbar>

        <TablePaginationCustom
          page={table.page}
          count={totalCount}
          rowsPerPage={table.rowsPerPage}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>
    </DashboardContent>
  );
}

export function MenuTableToolbar({ filters }) {
  const popover = usePopover();
  return (
    <>
      <Stack
        spacing={2}
        alignItems={{ xs: 'flex-end', md: 'center' }}
        direction={{ xs: 'column', md: 'row' }}
        sx={{ p: 2.5, pr: { xs: 2.5, md: 1 } }}
      >
        <Stack direction="row" alignItems="center" spacing={2} flexGrow={1} sx={{ width: 1 }}>
          <TextField
            fullWidth
            value={filters.state.name}
            placeholder="Search..."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                </InputAdornment>
              ),
            }}
          />
          <IconButton onClick={popover.onOpen}>
            <Iconify icon="eva:more-vertical-fill" />
          </IconButton>
        </Stack>
      </Stack>
    </>
  );
}

export function MenuTableRow({ row }) {
  const popover = usePopover();
  const confirm = useBoolean();

  return [
    <TableRow key={`${row.id}-row`} hover>
      <TableCell>{row.loan_account}</TableCell>
      <TableCell>{row.loan_id}</TableCell>
      <TableCell>{row.customer_name}</TableCell>
      <TableCell>{row.primary_mobile_number}</TableCell>
      <TableCell>
        <IconButton onClick={popover.onOpen}>
          <Iconify icon="eva:more-vertical-fill" />
        </IconButton>
      </TableCell>
    </TableRow>,

    <CustomPopover
      key={`${row.id}-popover`}
      open={popover.open}
      anchorEl={popover.anchorEl}
      onClose={popover.onClose}
    >
      <MenuList>
        <MenuItem component={RouterLink} to={paths.dashboard.customerview(row.loan_account)}>
          <Iconify icon="solar:eye-bold" />
          View
        </MenuItem>
      </MenuList>
    </CustomPopover>
  ];
}
