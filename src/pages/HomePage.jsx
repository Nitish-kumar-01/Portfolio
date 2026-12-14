import { useEffect, useState } from 'react';
import ProfileSidebar from '../components/ProfileSidebar';
import RecruiterMatcher from '../components/RecruiterMatcher';
import IdeWorkspace from '../components/IdeWorkspace';

export default function HomePage({ onOpenMessageModal, onOpenTerminal }) {
  const [selectedTech, setSelectedTech] = useState(null);

  useEffect(() => {
    document.title = 'Nitish Kumar — Software Developer · IIT (BHU) · Full-Stack & CP';
  }, []);

  return (
    <main id="main-content" className="relative z-10 py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Sticky Bento Sidebar */}
          <div className="lg:col-span-4">
            <ProfileSidebar
              selectedTech={selectedTech}
              onSelectTech={setSelectedTech}
              onOpenMessageModal={onOpenMessageModal}
              onOpenTerminal={onOpenTerminal}
            />
          </div>

          {/* Right IDE File-Tab Workspace */}
          <div className="space-y-6 lg:col-span-8">
            <RecruiterMatcher onFilterTech={setSelectedTech} />
            <IdeWorkspace
              selectedTech={selectedTech}
              onClearTech={() => setSelectedTech(null)}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
