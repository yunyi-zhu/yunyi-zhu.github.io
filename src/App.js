import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './styles/styles.scss';
import MainPage from './pages/Index';
// import ProjectsPage from './pages/projects-page';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
    </Routes>
  );
};

export default App;
