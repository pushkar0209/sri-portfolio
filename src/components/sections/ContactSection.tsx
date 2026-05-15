import React from 'react';
import { Mail } from 'lucide-react';
import { RetroWindow } from '../RetroWindow';

export const ContactSection: React.FC = () => {
  return (
    <div className="col-span-12 contact-section" id="contact">
      <RetroWindow title="contact_info.exe" className="contact-window transform-rotate-m1 max-w-5xl mx-auto">
        <h2 className="text-weird contact-title">DON'T BE A STRANGER</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-yellow-200 border-4 border-black p-4 font-mono text-sm shadow-[4px_4px_0_black]">
            <h3 className="font-bold text-xl mb-4 uppercase">Direct Line</h3>
            <p className="mb-2"><strong>Email:</strong> tipparambindusri@gmail.com</p>
            <p className="mb-2"><strong>Phone:</strong> 8923456789</p>
            <p className="mb-2"><strong>Location:</strong> Hyderabad, India</p>

            <h3 className="font-bold text-lg mt-6 mb-2 uppercase">Languages Config</h3>
            <div className="flex gap-2 flex-wrap">
              <span className="bg-black text-white px-2 py-1">ENGLISH </span>
              <span className="bg-black text-white px-2 py-1">TELUGU </span>
              <span className="bg-black text-white px-2 py-1">HINDI</span>
            </div>

            <div className="mt-8 pt-4 border-t-4 border-black">
              <p className="text-xs uppercase italic">"Ready to collaborate and build intelligent solutions."</p>
            </div>
          </div>

          <form className="contact-form bg-white border-4 border-black p-4 shadow-[4px_4px_0_black]" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label>NAME:</label>
              <input type="text" placeholder="John Doe" required className="border-2 border-black p-2 w-full" />
            </div>
            <div className="form-group">
              <label>EMAIL:</label>
              <input type="email" placeholder="john@example.com" required className="border-2 border-black p-2 w-full" />
            </div>
            <div className="form-group">
              <label>MESSAGE:</label>
              <textarea rows={4} placeholder="Hello..." required className="border-2 border-black p-2 w-full"></textarea>
            </div>
            <button type="submit" className="submit-btn w-full mt-4 bg-blue-600 hover:bg-blue-800 text-white font-bold p-3 border-2 border-black">
              <Mail size={18} className="inline mr-2" /> SEND MESSAGE
            </button>
          </form>
        </div>
      </RetroWindow>
    </div>
  );
};
