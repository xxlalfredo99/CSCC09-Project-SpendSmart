import React, { useState } from 'react';
import styles from '../styles/App.module.css';
import { PageProvider } from '../context/PageContext';
import MainContent from '../MainContent';

function App() {

  return (
    <PageProvider>
      <div className={styles.appContainer}>
        <MainContent />
      </div>
    </PageProvider>
  );

}

export default App;