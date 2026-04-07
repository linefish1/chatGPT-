import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Assistant from './pages/Assistant';
import Timeline from './pages/Timeline';
import Library from './pages/Library';
import Profile from './pages/Profile';
import Insights from './pages/Insights';
import Settings from './pages/Settings';
import EmailGenerator from './pages/EmailGenerator';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/assistant" element={<Assistant />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/library" element={<Library />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/email-generator" element={<EmailGenerator />} />
        </Routes>
      </Layout>
    </Router>
  );
}
