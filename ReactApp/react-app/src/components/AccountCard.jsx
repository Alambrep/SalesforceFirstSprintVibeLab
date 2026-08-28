import React from 'react';
import './AccountCard.css';

const AccountCard = ({ account }) => {
  return (
    <div className="account-card">
      <h3 className="account-name">{account.Name}</h3>
      <div className="account-details">
        <p><span>Industry</span> <strong>{account.Industry || 'N/A'}</strong></p>
        <p><span>Phone</span> <strong>{account.Phone || 'N/A'}</strong></p>
      </div>
    </div>
  );
};

export default AccountCard;