import React from 'react';
import { portfolioData } from '../../data/portfolioData';

export const AchievementsSection: React.FC = () => {
  return (
    <div className="col-span-12 brutal-box bg-white">
      <div className="projects-header flex flex-col md:flex-row md:items-end justify-between">
        <h2 className="text-weird text-5xl">EXTRA ACTIVITIES</h2>
        <p className="font-mono text-sm text-gray-600 mb-1 font-bold">Research • Hackathons • Certifications</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        
        {/* Research Interests */}
        <div className="brutal-box pink p-6 transform-rotate-1">
          <h3 className="text-xl font-bold font-display border-b-2 border-white pb-2 mb-4">RESEARCH INTERESTS</h3>
          <ul className="list-disc list-inside font-mono text-sm space-y-2">
            {portfolioData.researchInterests.map((item, idx) => (
              <li key={idx} className="hover:pl-2 transition-all">{item}</li>
            ))}
          </ul>
        </div>

        {/* Certifications */}
        <div className="brutal-box blue p-6 rotate-2 md:col-span-1 lg:col-span-2">
          <h3 className="text-xl font-bold font-display border-b-2 border-white pb-2 mb-4">CERTIFICATIONS</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {portfolioData.certifications.map((cert, idx) => (
              <div key={idx} className="border-2 border-white p-4 hover:bg-white hover:text-black transition-colors duration-300">
                <div className="font-bold text-sm">{cert.title}</div>
                <div className="text-xs uppercase font-mono mt-1 opacity-80">{cert.issuer}</div>
                <div className="text-[10px] mt-2 font-mono">Skills: {cert.skills}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Coding Profiles & Hackathons combined */}
        <div className="flex flex-col gap-6 transform-rotate-m1">
          <div className="brutal-box yellow p-6">
            <h3 className="text-xl font-bold font-display border-b-2 border-black pb-2 mb-4">CODING PROFILES</h3>
            <div className="flex flex-col gap-3 font-mono text-xs">
              {portfolioData.codingProfiles.map((profile, idx) => (
                <div key={idx} className="border-l-4 border-black pl-2 hover:pl-4 transition-all">
                  <div className="font-bold text-sm">{profile.platform}</div>
                  <div className="text-[10px]">{profile.practiceAreas}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="brutal-box green p-6">
            <h3 className="text-xl font-bold font-display border-b-2 border-black pb-2 mb-4">HACKATHONS</h3>
            <div className="flex flex-col gap-3 font-mono text-xs">
              {portfolioData.hackathons.map((hack, idx) => (
                <div key={idx} className="border-l-4 border-black pl-2">
                  <div className="font-bold text-sm">{hack.name}</div>
                  <div className="text-[10px] opacity-80">{hack.description}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
