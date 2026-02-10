import React from 'react';
import { resumeData } from '../data/resumeData';
import Header from '../components/Header';
import Profile from '../components/Profile';
import Experience from '../components/Experience';
import Footer from '../components/Footer';

const SolutionArchitect = () => {
  // Points to the 'architect' object in your resumeData.js
  const data = resumeData.architect;

  if (!data) {
    return (
      <div style={{ padding: '50px', textAlign: 'center' }}>
        <h2>Architect Data Not Found</h2>
        <p>Check the "architect" key in resumeData.js</p>
      </div>
    );
  }

  return (
    <main style={{ backgroundColor: '#fff' }}>
      <Header title={data.title} />
      <Profile 
        text={data.profile} 
        achievements={data.achievements || []} 
        competencies={data.competencies || []} 
        interests={data.interests || []}
      />
      <Experience history={data.history || []}
      showProjects={true} />
      <Footer />
    </main>
  );
};

export default SolutionArchitect;