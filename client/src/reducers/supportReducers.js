import {
  SUPPORT_TICKET_CREATE_REQUEST,
  SUPPORT_TICKET_CREATE_SUCCESS,
  SUPPORT_TICKET_CREATE_FAIL,
  SUPPORT_TICKET_CREATE_RESET,
  SUPPORT_TICKET_LIST_REQUEST,
  SUPPORT_TICKET_LIST_SUCCESS,
  SUPPORT_TICKET_LIST_FAIL,
  SUPPORT_TICKET_LIST_RESET,
  SUPPORT_TICKET_DETAILS_REQUEST,
  SUPPORT_TICKET_DETAILS_SUCCESS,
  SUPPORT_TICKET_DETAILS_FAIL,
  SUPPORT_TICKET_ADD_MESSAGE_REQUEST,
  SUPPORT_TICKET_ADD_MESSAGE_SUCCESS,
  SUPPORT_TICKET_ADD_MESSAGE_FAIL,
  SUPPORT_TICKET_ADD_MESSAGE_RESET,
  SUPPORT_TICKET_UPDATE_STATUS_REQUEST,
  SUPPORT_TICKET_UPDATE_STATUS_SUCCESS,
  SUPPORT_TICKET_UPDATE_STATUS_FAIL,
  SUPPORT_TICKET_UPDATE_STATUS_RESET,
} from '../constants/supportConstants';

export const supportTicketCreateReducer = (state = {}, action) => {
  switch (action.type) {
    case SUPPORT_TICKET_CREATE_REQUEST:
      return {
        loading: true,
      };
    case SUPPORT_TICKET_CREATE_SUCCESS:
      return {
        loading: false,
        success: true,
        ticket: action.payload,
      };
    case SUPPORT_TICKET_CREATE_FAIL:
      return {
        loading: false,
        error: action.payload,
      };
    case SUPPORT_TICKET_CREATE_RESET:
      return {};
    default:
      return state;
  }
};

export const supportTicketListReducer = (state = { tickets: [] }, action) => {
  switch (action.type) {
    case SUPPORT_TICKET_LIST_REQUEST:
      return {
        loading: true,
      };
    case SUPPORT_TICKET_LIST_SUCCESS:
      return {
        loading: false,
        tickets: action.payload,
      };
    case SUPPORT_TICKET_LIST_FAIL:
      return {
        loading: false,
        error: action.payload,
      };
    case SUPPORT_TICKET_LIST_RESET:
      return { tickets: [] };
    default:
      return state;
  }
};

export const supportTicketDetailsReducer = (
  state = { ticket: { messages: [] } },
  action
) => {
  switch (action.type) {
    case SUPPORT_TICKET_DETAILS_REQUEST:
      return {
        ...state,
        loading: true,
      };
    case SUPPORT_TICKET_DETAILS_SUCCESS:
      return {
        loading: false,
        ticket: action.payload,
      };
    case SUPPORT_TICKET_DETAILS_FAIL:
      return {
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export const supportTicketAddMessageReducer = (state = {}, action) => {
  switch (action.type) {
    case SUPPORT_TICKET_ADD_MESSAGE_REQUEST:
      return {
        loading: true,
      };
    case SUPPORT_TICKET_ADD_MESSAGE_SUCCESS:
      return {
        loading: false,
        success: true,
      };
    case SUPPORT_TICKET_ADD_MESSAGE_FAIL:
      return {
        loading: false,
        error: action.payload,
      };
    case SUPPORT_TICKET_ADD_MESSAGE_RESET:
      return {};
    default:
      return state;
  }
};

export const supportTicketUpdateStatusReducer = (state = {}, action) => {
  switch (action.type) {
    case SUPPORT_TICKET_UPDATE_STATUS_REQUEST:
      return {
        loading: true,
      };
    case SUPPORT_TICKET_UPDATE_STATUS_SUCCESS:
      return {
        loading: false,
        success: true,
      };
    case SUPPORT_TICKET_UPDATE_STATUS_FAIL:
      return {
        loading: false,
        error: action.payload,
      };
    case SUPPORT_TICKET_UPDATE_STATUS_RESET:
      return {};
    default:
      return state;
  }
};
