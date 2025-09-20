import axios, { endpoints } from 'src/utils/axios';

import { setSession, setCookies } from './utils';

/** **************************************
 * Sign in
 *************************************** */
export const signInWithPassword = async ({ username, password, portal_id }) => {
  try {
    const params = {
      username,
      password,
      portal_id,
      agent_browser: navigator.userAgent,
      ip_address: '106.213.87.10',
    };
    const res = await axios.post(endpoints.auth.signIn, params);
    const { accessToken, refreshToken, user } = res.data;

    await setSession(accessToken, refreshToken, user);

    return { accessToken, refreshToken, user };
  } catch (error) {
    console.error('Error during sign in:', error);
    throw error;
  }
};

/** **************************************
 * 2FA
 *************************************** */
export const confirmOtpSignUp = async ({ userId, portalId, otpCode }) => {
  try {
    const params = { user_id: userId, portal_id: portalId, otp_code: otpCode };
    const result = await axios.post(endpoints.auth.twoStep, params);
    if (!result) {
      throw new Error("Otp invalid");
    }
    const { accessToken, status, user } = result.data;
    if (accessToken && status === 'success' && user.two_setup === true) {
      setCookies(accessToken, portalId);
    }
  } catch (error) {
    console.error('Error during sign in:', error);
    throw error;
  }
};
/** **************************************
 * reSend otp
 *************************************** */
export const resendSignUpCode = async ({ userId }) => {
  try {
    const params = { user_id: userId };
    console.log(params);
    const result = await axios.post(endpoints.auth.reSendOtp, params);
    if (!result) {
      throw new Error("Otp invalid");
    }
  } catch (error) {
    console.error('Error during otp send:', error);
    throw error;
  }
};
/** **************************************
 * Sign out
 *************************************** */
export const signOut = async () => {
  try {
    // await setSession(null);
    await setCookies(null, null);
  } catch (error) {
    console.error('Error during sign out:', error);
    throw error;
  }
};
/** **************************************
 * forgot Password
 *************************************** */
export const forgotPassword = async ({ userName }) => {
  const { data, error } = await axios.post(endpoints.auth.forgotPassword, { username: userName });
  // console.log(data)
  if (error) {
    console.error('sss:', error);
    throw error;
  }
  return { data, error };
};
/** **************************************
 * reset Password
 *************************************** */
export const resetPassword = async ({ resetToken, newPassword }) => {
  console.log('Sending data:', { resetToken, newPassword });
  try {
    const response = await axios.post(endpoints.auth.resetPassword(resetToken), {
      resetToken,
      newPassword,
    });
    console.log('Response:', response);
    return response.data;
  } catch (error) {
    console.error('Error resetting password:', error);
    throw error;
  }
};
/** **************************************
 * reset Password valid Token
 *************************************** */
export const validToken = async (token) => {
  try {
    const { data } = await axios.get(endpoints.auth.validToken(token));
    return data;
  } catch (error) {
    console.error('Error validating token:', error.response?.data || error.message);
    throw error;
  }
};
