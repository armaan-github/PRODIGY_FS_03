import React from 'react';
import { Button } from 'react-bootstrap';

// This is a mock component for PayPalButton while we wait to install the real dependency
const PayPalButton = ({ amount, onSuccess }) => {
  const mockPaymentHandler = () => {
    onSuccess({
      id: 'MOCK_PAYMENT_' + Math.random().toString(36).substring(2, 11),
      status: 'COMPLETED',
      update_time: new Date().toISOString(),
      payer: { email_address: 'mock_payer@example.com' }
    });
  };

  return (
    <div className="mock-paypal-button">
      <p>PayPal Button Mock (amount: ${amount})</p>
      <Button 
        onClick={mockPaymentHandler}
        variant="warning"
        className="w-100"
      >
        Pay with PayPal
      </Button>
      <p className="mt-2 text-muted small">
        Note: This is a mock PayPal button for development. 
        Install react-paypal-button-v2 for production.
      </p>
    </div>
  );
};

export default PayPalButton;
