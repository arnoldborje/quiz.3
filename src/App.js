// src/App.js

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ListView from './components/HomePage/ListView';
import DetailView from './components/DetailPage/DetailView';
import UserList from './components/UserListPage/UserList';
import ProfilePage from './components/ProfilePage/ProfilePage';

const App = () => {
  return (
    <Router>
      <div className="App">
        <h1>Service Platform</h1>

        <Routes>
          <Route path="/" element={<ListView />} />
          <Route path="/service/:id" element={<DetailView />} />
          <Route path="/users" element={<UserList />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
