import { useEffect, useState } from 'react';
import ProfileSidebar from '../components/ProfileSidebar';
import IdeWorkspace from '../components/IdeWorkspace';

export default function HomePage({ onOpenMessageModal, onOpenTerminal, onOpenCommand }) {
  const [selectedTech, setSelectedTech] = useState(null);

  useEffect(() => {
    document.title = 'Nitish Kumar — Software Developer · IIT (BHU)';
  }, []);

  return (
    <main
      id="main-content"
      className="relative z-10 flex min-h-screen flex-col items-stretch p-2 sm:p-4 md:p-8"
    >
      <div className="mx-auto w-full max-w-[90rem]">
        <div className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-start">
          <ProfileSidebar
            selectedTech={selectedTech}
            onSelectTech={setSelectedTech}
            onOpenMessageModal={onOpenMessageModal}
            onOpenTerminal={onOpenTerminal}
          />
          <IdeWorkspace
            selectedTech={selectedTech}
            onSelectTech={setSelectedTech}
            onOpenCommand={onOpenCommand}
            onOpenTerminal={onOpenTerminal}
          />
        </div>
      </div>
    </main>
  );
}
