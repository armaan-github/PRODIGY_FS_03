import axios from 'axios';
import {
  SUPPORT_CREATE_TICKET_REQUEST,
  SUPPORT_CREATE_TICKET_SUCCESS,
  SUPPORT_CREATE_TICKET_FAIL,
  SUPPORT_TICKET_DETAILS_REQUEST,
  SUPPORT_TICKET_DETAILS_SUCCESS,
  SUPPORT_TICKET_DETAILS_FAIL,
  SUPPORT_MY_TICKETS_REQUEST,
  SUPPORT_MY_TICKETS_SUCCESS,
  SUPPORT_MY_TICKETS_FAIL,
  SUPPORT_UPDATE_TICKET_REQUEST,
  SUPPORT_UPDATE_TICKET_SUCCESS,
  SUPPORT_UPDATE_TICKET_FAIL,
  SUPPORT_ADD_MESSAGE_REQUEST,
  SUPPORT_ADD_MESSAGE_SUCCESS,
  SUPPORT_ADD_MESSAGE_FAIL,
} from '../constants/supportConstants';
import { logout } from './userActions';

// Create a new support ticket
export const createSupportTicket = (ticket) => async (dispatch, getState) => {
  try {
    dispatch({
      type: SUPPORT_CREATE_TICKET_REQUEST,
    });

    const {
      userLogin: { userInfo },
    } = getState();

    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userInfo.token}`,
      },
    };

    const { data } = await axios.post('/api/support', ticket, config);

    dispatch({
      type: SUPPORT_CREATE_TICKET_SUCCESS,
      payload: data,
    });
  } catch (error) {
    const message =
      error.response && error.response.data.message
        ? error.response.data.message
        : error.message;
    
    if (message === 'Not authorized, token failed') {
      dispatch(logout());
    }

    dispatch({
      type: SUPPORT_CREATE_TICKET_FAIL,
      payload: message,
    });
  }
};

// Get support ticket details
export const getSupportTicketDetails = (id) => async (dispatch, getState) => {
  try {
    dispatch({
      type: SUPPORT_TICKET_DETAILS_REQUEST,
    });

    const {
      userLogin: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    };

    const { data } = await axios.get(`/api/support/${id}`, config);

    dispatch({
      type: SUPPORT_TICKET_DETAILS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    const message =
      error.response && error.response.data.message
        ? error.response.data.message
        : error.message;
    
    if (message === 'Not authorized, token failed') {
      dispatch(logout());
    }

    dispatch({
      type: SUPPORT_TICKET_DETAILS_FAIL,
      payload: message,
    });
  }
};

// Get list of user's support tickets
export const listMyTickets = () => async (dispatch, getState) => {
  try {
    dispatch({
      type: SUPPORT_MY_TICKETS_REQUEST,
    });

    const {
      userLogin: { userInfo },
    } = getState();

    const config = {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    };

    const { data } = await axios.get('/api/support/mytickets', config);

    dispatch({
      type: SUPPORT_MY_TICKETS_SUCCESS,
      payload: data,
    });
  } catch (error) {
    const message =
      error.response && error.response.data.message
        ? error.response.data.message
        : error.message;
    
    if (message === 'Not authorized, token failed') {
      dispatch(logout());
    }

    dispatch({
      type: SUPPORT_MY_TICKETS_FAIL,
      payload: message,
    });
  }
};

// Update a support ticket (e.g., changing status)
export const updateSupportTicket = (ticket) => async (dispatch, getState) => {
  try {
    dispatch({
      type: SUPPORT_UPDATE_TICKET_REQUEST,
    });

    const {
      userLogin: { userInfo },
    } = getState();

    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userInfo.token}`,
      },
    };

    const { data } = await axios.put(`/api/support/${ticket._id}`, ticket, config);

    dispatch({
      type: SUPPORT_UPDATE_TICKET_SUCCESS,
      payload: data,
    });
  } catch (error) {
    const message =
      error.response && error.response.data.message
        ? error.response.data.message
        : error.message;
    
    if (message === 'Not authorized, token failed') {
      dispatch(logout());
    }

    dispatch({
      type: SUPPORT_UPDATE_TICKET_FAIL,
      payload: message,
    });
  }
};

// Add a message to an existing ticket
export const addSupportMessage = ({ ticketId, message }) => async (dispatch, getState) => {
  try {
    dispatch({
      type: SUPPORT_ADD_MESSAGE_REQUEST,
    });

    const {
      userLogin: { userInfo },
    } = getState();

    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${userInfo.token}`,
      },
    };

    const { data } = await axios.post(
      `/api/support/${ticketId}/messages`,
      { message },
      config
    );

    dispatch({
      type: SUPPORT_ADD_MESSAGE_SUCCESS,
      payload: data,
    });
  } catch (error) {
    const message =
      error.response && error.response.data.message
        ? error.response.data.message
        : error.message;
    
    if (message === 'Not authorized, token failed') {
      dispatch(logout());
    }

    dispatch({
      type: SUPPORT_ADD_MESSAGE_FAIL,
      payload: message,
    });
  }
};
