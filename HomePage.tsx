import React from 'react';
import HeroSection from './HeroSection';
import PopularServices from './PopularServices';
import RecentProjects from './RecentProjects';
import { Project } from '../types';
import { PageState } from '../App';

interface HomePageProps {
  projects: Project[];
  onNavigate: (view: PageState) => void;
}

const HomePage: React.FC<HomePageProps> = ({ projects, onNavigate }) => {
  // Get the most recent projects that are open
  const recentOpenProjects = projects.filter(p => p.status === 'open').slice(0, 3);

  return (
    <>
      <HeroSection onNavigate={(page) => onNavigate({ page })} />
      <PopularServices />
      <RecentProjects 
        projects={recentOpenProjects} 
        onNavigate={onNavigate} 
      />
    </>
  );
};

export default HomePage;
