import React from 'react';
import { resumeData } from '../data/resumeData';
import Header from '../components/Header';
import Profile from '../components/Profile';
import Experience from '../components/Experience'; // Ensure this import is active
import Footer from '../components/Footer';

const SoftwareDeveloper = () => {
  // Pulling the specific developer dataset
  const data = resumeData.developer;

  // Safety check: If the data key is missing, show a clear message instead of a blank screen
  if (!data) {
    return (
      <div style={{ padding: '50px', textAlign: 'center' }}>
        <h2>Data for "Developer" not found.</h2>
        <p>Please check your src/data/resumeData.js file.</p>
      </div>
    );
  }

  return (
    <main style={{ backgroundColor: '#fff' }}>
      {/* 1. Header Section */}
      <Header 
        title={data.title} 
      />

      {/* 2. Profile & Achievements Section */}
      <Profile 
        text={data.profile} 
        achievements={data.achievements || []} 
        competencies={data.competencies || []} 
        interests={data.interests || []}
      />

      {/* 3. Employment History Section - Now Uncomented */}
      <Experience 
        history={data.history || []} 
        showProjects={true}
      />
      <Footer />
    </main>
  );
};

export default SoftwareDeveloper;