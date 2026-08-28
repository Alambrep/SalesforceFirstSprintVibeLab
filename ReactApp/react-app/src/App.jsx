import React, { useState } from 'react';
import AccountCard from './components/AccountCard';
import accountsData from './data/Account_Sample_Data.json';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAccounts = accountsData.filter((account) =>
    account.Name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      {/* Nueva barra superior tipo Apple */}
      <nav className="apple-top-bar">
        <div className="top-bar-content">
          <span className="top-bar-title">Account Explorer</span>
        </div>
      </nav>

      <div className="app-container">
        <main className="app-main">
          {/* El buscador */}
          <div className="search-container">
            <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="search"
              className="search-input"
              placeholder="Search Accounts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Grid de cuentas */}
          {filteredAccounts.length > 0 ? (
            <div className="accounts-grid">
              {filteredAccounts.map((account) => (
                <AccountCard key={account.Id} account={account} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No accounts match your search for <strong>"{searchTerm}"</strong>.</p>
            </div>
          )}
        </main>
      </div>
    </>
  );
}

export default App;