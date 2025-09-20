import axios from 'axios';

import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

const axiosInstance = axios.create({ baseURL: CONFIG.serverUrl });

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject((error.response && error.response.data) || 'Something went wrong!')
);

export default axiosInstance;

// ----------------------------------------------------------------------

export const fetcher = async (args) => {
  try {
    const [url, config] = Array.isArray(args) ? args : [args];

    const res = await axiosInstance.get(url, { ...config });

    return res.data;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};

// ----------------------------------------------------------------------

export const endpoints = {
  auth: {
    me: '/api/v1/auth/checkLogin',
    signIn: '/api/auth_system/login/',
    getAllPortal:'/api/v1/auth/get-portals',
    twoStep:'/api/v1/auth/two-step',
    reSendOtp:'/api/v1/auth/re-send-otp',
    forgotPassword:'/api/v1/auth/forgot-password',
    resetPassword: (token) =>`api/v1/auth/reset-password/${token}`,
    validToken: (token) => `/api/v1/auth/validate-token/${token}`,
  },
  customer:{
    AllCustomer:'/api/cms/customers/',
    Count:'/api/cms/customers/count/',
    Search:'/api/cms/customers/search/',
    GetCustomer:'/api/cms/customers/getBy-account-number/'
  }
};
