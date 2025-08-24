import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Row, Col, ListGroup, Card, Button, Form } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import Message from '../components/Message';
import Loader from '../components/Loader';
import {
  getSupportTicketDetails,
  updateSupportTicket,
  addSupportMessage,
} from '../actions/supportActions';
import {
  SUPPORT_TICKET_UPDATE_STATUS_RESET,
  SUPPORT_TICKET_ADD_MESSAGE_RESET,
} from '../constants/supportConstants';

const SupportTicketScreen = () => {
  const { id } = useParams();
  const ticketId = id;

  const [message, setMessage] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const supportTicketDetails = useSelector((state) => state.supportTicketDetails);
  const { loading, error, ticket } = supportTicketDetails;

  const supportUpdateTicket = useSelector((state) => state.supportUpdateTicket);
  const {
    loading: loadingUpdate,
    error: errorUpdate,
    success: successUpdate,
  } = supportUpdateTicket;

  const supportAddMessage = useSelector((state) => state.supportAddMessage);
  const {
    loading: loadingAddMessage,
    error: errorAddMessage,
    success: successAddMessage,
  } = supportAddMessage;

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
      return;
    }

    if (successUpdate) {
      dispatch({ type: SUPPORT_TICKET_UPDATE_STATUS_RESET });
    }

    if (successAddMessage) {
      setMessage('');
      dispatch({ type: SUPPORT_TICKET_ADD_MESSAGE_RESET });
    }

    dispatch(getSupportTicketDetails(ticketId));
  }, [dispatch, navigate, ticketId, userInfo, successUpdate, successAddMessage]);

  const closeTicketHandler = () => {
    if (window.confirm('Are you sure you want to close this ticket?')) {
      dispatch(updateSupportTicket({ _id: ticketId, status: 'closed' }));
    }
  };

  const reopenTicketHandler = () => {
    dispatch(updateSupportTicket({ _id: ticketId, status: 'open' }));
  };

  const submitMessageHandler = (e) => {
    e.preventDefault();
    dispatch(
      addSupportMessage({
        ticketId,
        message,
      })
    );
  };

  return (
    <>
      <Link className="btn btn-light my-3" to="/support/tickets">
        Go Back
      </Link>
      {loading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{error}</Message>
      ) : ticket ? (
        <>
          <h1>Ticket #{ticket._id}</h1>
          <Row>
            <Col md={8}>
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <h2>{ticket.title}</h2>
                  <p>
                    <strong>Status: </strong>
                    <span
                      className={`badge ${
                        ticket.status === 'open' ? 'bg-success' : 'bg-danger'
                      }`}
                    >
                      {ticket.status}
                    </span>
                  </p>
                  <p>
                    <strong>Created: </strong>
                    {new Date(ticket.createdAt).toLocaleDateString()}
                  </p>
                  <p>
                    <strong>Description: </strong>
                    {ticket.description}
                  </p>
                </ListGroup.Item>

                <ListGroup.Item>
                  <h3>Messages</h3>
                  {ticket.messages.length === 0 && (
                    <Message>No messages yet</Message>
                  )}
                  <ListGroup variant="flush">
                    {ticket.messages.map((msg) => (
                      <ListGroup.Item key={msg._id}>
                        <div className="d-flex justify-content-between">
                          <strong>{msg.isAdmin ? 'Support Staff' : 'You'}</strong>
                          <p className="text-muted">
                            {new Date(msg.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <p>{msg.message}</p>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </ListGroup.Item>

                <ListGroup.Item>
                  {errorAddMessage && (
                    <Message variant="danger">{errorAddMessage}</Message>
                  )}
                  {loadingAddMessage && <Loader />}
                  {ticket.status === 'open' ? (
                    <Form onSubmit={submitMessageHandler}>
                      <Form.Group controlId="message">
                        <Form.Label>Add a message</Form.Label>
                        <Form.Control
                          as="textarea"
                          row="3"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Type your message here"
                        ></Form.Control>
                      </Form.Group>
                      <Button
                        type="submit"
                        variant="primary"
                        className="mt-2"
                        disabled={!message}
                      >
                        Submit
                      </Button>
                    </Form>
                  ) : (
                    <Message>
                      This ticket is closed. You cannot add more messages.
                    </Message>
                  )}
                </ListGroup.Item>
              </ListGroup>
            </Col>
            <Col md={4}>
              <Card>
                <ListGroup variant="flush">
                  <ListGroup.Item>
                    <h2>Ticket Actions</h2>
                  </ListGroup.Item>
                  <ListGroup.Item>
                    {errorUpdate && (
                      <Message variant="danger">{errorUpdate}</Message>
                    )}
                    {loadingUpdate && <Loader />}
                    {ticket.status === 'open' ? (
                      <Button
                        type="button"
                        className="btn-block w-100"
                        variant="danger"
                        onClick={closeTicketHandler}
                      >
                        Close Ticket
                      </Button>
                    ) : (
                      <Button
                        type="button"
                        className="btn-block w-100"
                        variant="success"
                        onClick={reopenTicketHandler}
                      >
                        Reopen Ticket
                      </Button>
                    )}
                  </ListGroup.Item>
                </ListGroup>
              </Card>
            </Col>
          </Row>
        </>
      ) : (
        <Message variant="danger">Ticket not found</Message>
      )}
    </>
  );
};

export default SupportTicketScreen;
