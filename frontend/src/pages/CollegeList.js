import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAllColleges, searchColleges } from '../services/api';
import CollegeCard from '../components/CollegeCard';
import './CollegeList.css';

const TYPES = ['All', 'NIT (Central)', 'State University', 'Deemed', 'Private'];

export default function CollegeList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [query, setQuery]       = useState(searchParams.get('q') || '');
  const [typeFilter, setType]   = useState('All');

  const fetchData = async (q, type) => {
    setLoading(true);
    try {
      let data;
      if (q && q.trim().length >= 2) {
        data = await searchColleges(q);
      } else {
        const filters = {};
        if (type && type !== 'All') filters.type = type;
        data = await getAllColleges(filters);
      }
      setColleges(data.data || []);
    } catch {
      setColleges([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const q = searchParams.get('q') || '';
    setQuery(q);
    fetchData(q, typeFilter);
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams(query ? { q: query } : {});
  };

  const handleType = (t) => {
    setType(t);
    setQuery('');
    setSearchParams({});
    fetchData('', t);
  };

  return (
    <div className="college-list-page">
      <div className="container">
        <h1 className="page-title">All Andhra Pradesh Colleges</h1>

        <form className="list-search" onSubmit={handleSearch}>
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search college name..."
          />
          <button type="submit" className="btn btn-primary">Search</button>
        </form>

        <div className="type-filters">
          {TYPES.map(t => (
            <button
              key={t}
              className={`filter-btn ${typeFilter === t ? 'active' : ''}`}
              onClick={() => handleType(t)}
            >{t}</button>
          ))}
        </div>

        {loading ? (
          <div className="loading-spinner"><div className="dot-pulse"><span/><span/><span/></div></div>
        ) : colleges.length === 0 ? (
          <div className="empty-state">No colleges found. Try a different search.</div>
        ) : (
          <>
            <p className="result-count">{colleges.length} college{colleges.length !== 1 ? 's' : ''} found</p>
            <div className="college-grid">
              {colleges.map(c => <CollegeCard key={c.slug} college={c} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
