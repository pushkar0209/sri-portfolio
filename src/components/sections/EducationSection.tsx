import React from 'react';
import { portfolioData } from '../../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <div className="col-span-8 brutal-box receipt-box transform-rotate-1 relative overflow-hidden group">
      
      {/* Fake tear edge at top and bottom using pseudo elements via CSS or background patterns */}
      <div className="receipt-tear-top"></div>
      
      <div className="receipt-header">
        <h2 className="text-weird text-4xl text-center font-bold">EDUCATION RECEIPT</h2>
        <p className="text-center font-mono text-sm mt-2 border-b-2 border-black border-dashed pb-2">
          DATE: {new Date().toLocaleDateString()} <br/>
          CASHIER: LIFE <br/>
          STORE: #0042-MATRIX
        </p>
      </div>
      
      <div className="receipt-items mt-4 relative z-10">
        {portfolioData.education.map((edu) => (
          <div key={edu.id} className="receipt-item mb-4 border-b-2 border-black border-dashed pb-4 transition-all duration-300 hover:bg-gray-200 hover:pl-2">
            <h3 className="font-bold font-serif text-xl">{edu.degree}</h3>
            <div className="flex-between font-mono text-sm mt-1">
              <span>{edu.institution}</span>
              <span>{edu.period}</span>
            </div>
            <div className="flex-between font-mono text-[10px] mt-1 font-bold">
              <span>ITEM_GRADE:</span>
              <span>{edu.grade}</span>
            </div>
            <p className="font-mono text-[10px] mt-2 italic uppercase">
              {edu.details}
            </p>
          </div>
        ))}
      </div>
      
      <div className="receipt-footer mt-4 text-center font-mono text-sm border-t-2 border-black border-dashed pt-4 relative z-10">
        <div className="flex-between mb-1"><span className="font-bold">SUBTOTAL:</span> <span>4 YEARS</span></div>
        <div className="flex-between mb-1"><span className="font-bold">TAX (STRESS):</span> <span>25%</span></div>
        <div className="flex-between mb-2 text-lg"><span className="font-bold border-t-2 border-black pt-1 w-full">TOTAL PAID: BLOOD, SWEAT & TEARS</span></div>
        
        <h3 className="font-bold text-2xl mt-4 text-weird">THANK YOU FOR LEARNING</h3>
        <p className="text-[10px] mt-2">***********************************</p>
        <div className="barcode">|||| ||||| ||| ||| ||||||| |||</div>
      </div>

      {/* Secret Stamp */}
      <div className="absolute top-1/2 right-4 transform rotate-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20">
        <div className="border-4 border-red-600 text-red-600 font-display text-5xl p-2 tracking-widest bg-white/80 mix-blend-multiply rounded-md shadow-sm">
          VERIFIED
        </div>
      </div>

      <div className="receipt-tear-bottom"></div>
    </div>
  );
};
