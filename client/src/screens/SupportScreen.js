import React, { useState, useEffect } from 'react';
import { Form, Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import Message from '../components/Message';
import Loader from '../components/Loader';
import FormContainer from '../components/FormContainer';
import { createSupportTicket } from '../actions/supportActions';
import { SUPPORT_TICKET_CREATE_RESET } from '../constants/supportConstants';
import { useNavigate } from 'react-router-dom';

const SupportScreen = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const supportCreateTicket = useSelector((state) => state.supportCreateTicket);
  const {
    loading: loadingCreate,
    error: errorCreate,
    success: successCreate,
  } = supportCreateTicket;

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
    }

    if (successCreate) {
      dispatch({ type: SUPPORT_TICKET_CREATE_RESET });
      setTitle('');
      setDescription('');
      navigate('/support/tickets');
    }
  }, [dispatch, navigate, userInfo, successCreate]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(
      createSupportTicket({
        title,
        description,
      })
    );
  };

  return (
    <FormContainer>
      <h1>Customer Support</h1>
      {errorCreate && <Message variant="danger">{errorCreate}</Message>}
      {loadingCreate && <Loader />}
      <Form onSubmit={submitHandler}>
        <Form.Group controlId="title" className="my-3">
          <Form.Label>Subject</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter subject"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          ></Form.Control>
        </Form.Group>

        <Form.Group controlId="description" className="my-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={5}
            placeholder="Describe your issue in detail"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></Form.Control>
        </Form.Group>

        <Button type="submit" variant="primary" className="mt-3">
          Submit Ticket
        </Button>
      </Form>
    </FormContainer>
  );
};

export default SupportScreen;
