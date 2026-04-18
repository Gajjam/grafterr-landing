import contentData from '../data/content.json';

const simulateDelay = () => {
  const delay = Math.floor(Math.random() * 500) + 1000; // 1000-1500ms
  return new Promise((resolve) => setTimeout(resolve, delay));
};

export const fetchHeroContent = async () => {
  await simulateDelay();
  
  if (!contentData.hero) {
    throw new Error('Hero content not found');
  }
  
  return contentData.hero;
};

export const fetchFeaturesContent = async () => {
  await simulateDelay();
  
  if (!contentData.featuresSection) {
    throw new Error('Features content not found');
  }
  
  return contentData.featuresSection;
};

export const fetchNavigation = async () => {
  await simulateDelay();
  
  if (!contentData.navigation) {
    throw new Error('Navigation content not found');
  }
  
  return contentData.navigation;
};
