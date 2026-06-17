import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CollegeList from './pages/CollegeList';
import CollegeDetail from './pages/CollegeDetail';
import Compare from './pages/Compare';
import './styles/global.css';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"                   element={<Home />} />
        <Route path="/colleges"           element={<CollegeList />} />
        <Route path="/colleges/:slug"     element={<CollegeDetail />} />
        <Route path="/compare"            element={<Compare />} />
        <Route path="*"                   element={<div style={{padding:'4rem',textAlign:'center'}}><h2>404 – Page not found</h2></div>} />
      </Routes>
    </BrowserRouter>
  );
}
