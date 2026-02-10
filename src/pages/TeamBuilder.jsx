import React from 'react';
import { resumeData } from '../data/resumeData';
import Header from '../components/Header';
import Profile from '../components/Profile';
import Experience from '../components/Experience';
import Footer from '../components/Footer';

const TeamBuilder = () => {
  // Points to the 'teambuilder' object in your resumeData.js
  const data = resumeData.teambuilder;

  if (!data) {
    return (
      <div style={{ padding: '50px', textAlign: 'center' }}>
        <h2>Team Builder Data Not Found</h2>
        <p>Check the "teambuilder" key in resumeData.js</p>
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
      showProjects={false} />
      <Footer />
    </main>
  );
};

export default TeamBuilder;