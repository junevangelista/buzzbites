import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { Dashboard } from "./components/Dashboard";
import { CampaignCreator } from "./components/CampaignCreator";
import { CampaignManager } from "./components/CampaignManager";
import { LandingPage } from "./components/LandingPage";
import { Onboarding } from "./components/Onboarding";
import { SocialMediaIntegration } from "./components/SocialMediaIntegration";
import { Settings } from "./components/Settings";

export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  const handleCreateNew = () => {
    setCurrentView('create');
  };

  const handleGetStarted = () => {
    if (!hasCompletedOnboarding) {
      setCurrentView('onboarding');
    } else {
      setCurrentView('dashboard');
    }
  };

  const handleOnboardingComplete = () => {
    setHasCompletedOnboarding(true);
    setCurrentView('dashboard');
  };

  const handleCreateNewWithSocial = () => {
    setCurrentView('social-integration');
  };

  const handleSocialIntegrationComplete = () => {
    setCurrentView('create');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingPage onGetStarted={handleGetStarted} />;
      case 'onboarding':
        return <Onboarding onComplete={handleOnboardingComplete} />;
      case 'dashboard':
        return <Dashboard onCreateNew={handleCreateNew} />;
      case 'social-integration':
        return <SocialMediaIntegration 
          onContinue={handleSocialIntegrationComplete} 
          onSkip={handleSocialIntegrationComplete}
        />;
      case 'create':
        return <CampaignCreator />;
      case 'campaigns':
        return <CampaignManager />;
      case 'settings':
        return <Settings />;
      default:
        return <LandingPage onGetStarted={handleGetStarted} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {currentView !== 'landing' && currentView !== 'onboarding' && currentView !== 'social-integration' && (
        <Navigation currentView={currentView} onViewChange={setCurrentView} />
      )}
      <main>
        {renderCurrentView()}
      </main>
    </div>
  );
}