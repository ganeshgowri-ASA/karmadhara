"use client";

import { useState } from "react";

const usefulLinks = [
  { label: "ESS", href: "#" },
  { label: "SAP Logon", href: "#" },
  { label: "Analytics Launchpad", href: "#" },
  { label: "RSCM", href: "#" },
  { label: "Reliance Digital", href: "#" },
  { label: "RConnect Retail", href: "#" },
  { label: "IConnect Infotel", href: "#" },
  { label: "Mass Circular", href: "#" },
  { label: "RIL Chat Services", href: "#" },
  { label: "RIL Image Gallery", href: "#" },
  { label: "Telebook", href: "#" },
];

const emergencyData = [
  {
    dept: "SAP TechOps",
    morning: "Rajesh Kumar - 9876543210",
    evening: "Suresh Patel - 9876543211",
    night: "Ramesh Singh - 9876543212",
  },
  {
    dept: "PNC MM",
    morning: "Anita Sharma - 9876543213",
    evening: "Priya Verma - 9876543214",
    night: "Kavita Rao - 9876543215",
  },
  {
    dept: "FCA-AP",
    morning: "Vikram Nair - 9876543216",
    evening: "Arjun Menon - 9876543217",
    night: "Rohit Das - 9876543218",
  },
  {
    dept: "FCA-AR",
    morning: "Deepa Iyer - 9876543219",
    evening: "Sanjay Joshi - 9876543220",
    night: "Amit Gupta - 9876543221",
  },
  {
    dept: "Logistics",
    morning: "Ramesh Tiwari - 9876543222",
    evening: "Sunil Yadav - 9876543223",
    night: "Manoj Pandey - 9876543224",
  },
  {
    dept: "SD & RNM",
    morning: "Pooja Mishra - 9876543225",
    evening: "Neha Singh - 9876543226",
    night: "Riya Sharma - 9876543227",
  },
  {
    dept: "PPPI/EAM/QM/EHS",
    morning: "Ajay Kumar - 9876543228",
    evening: "Vijay Reddy - 9876543229",
    night: "Sanjay Chopra - 9876543230",
  },
  {
    dept: "Hydrocarbon-CRM",
    morning: "Rakesh Mehta - 9876543231",
    evening: "Dinesh Shah - 9876543232",
    night: "Girish Patel - 9876543233",
  },
];

export default function OverviewPage() {
  const [showEmergency, setShowEmergency] = useState(false);

  return (
    <div className="p-4 flex gap-4">
      {/* Left Panel - Useful Links */}
      <div className="w-48 flex-shrink-0">
        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t">
            Useful Links
          </div>
          <div className="p-1">
            {usefulLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block px-2 py-1.5 text-xs text-[#003399] hover:bg-blue-50 hover:underline border-b border-gray-100 last:border-0"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 space-y-3">
        {/* Refers Card */}
        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t flex items-center gap-2">
            <span className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
              <span className="text-[#003399] text-xs font-bold">?</span>
            </span>
            Refers (Global Corporate Security)
          </div>
          <div className="p-3">
            <p className="text-xs text-gray-600 mb-2">
              For any security related concerns or emergencies, please contact:
            </p>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-500">Helpline 1:</span>
                <span className="font-bold text-[#003399]">022-7967 4477</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-500">Toll Free:</span>
                <span className="font-bold text-[#003399]">1800 103 9009</span>
              </div>
            </div>
          </div>
        </div>

        {/* GetIT Card */}
        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t flex items-center gap-2">
            <span className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
              <span className="text-[#003399] text-xs font-bold">i</span>
            </span>
            GetIT Global Service Desk
          </div>
          <div className="p-3">
            <p className="text-xs text-gray-600 mb-2">
              For IT support and service requests, contact the Global Service Desk:
            </p>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-gray-500">Contact:</span>
              <span className="font-bold text-[#003399]">022-7967 4357</span>
            </div>
          </div>
        </div>

        {/* Emergency Contacts Button */}
        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="bg-[#CC0000] text-white text-xs font-bold px-3 py-2 rounded-t">
            Emergency Contact Details
          </div>
          <div className="p-3 flex items-center justify-between">
            <p className="text-xs text-gray-600">
              View shift-wise emergency contacts for all departments
            </p>
            <button
              onClick={() => setShowEmergency(true)}
              className="px-3 py-1.5 bg-[#003399] text-white text-xs rounded hover:bg-[#0044CC] transition-colors"
            >
              View Contacts
            </button>
          </div>
        </div>
      </div>

      {/* Emergency Modal */}
      {showEmergency && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded shadow-xl max-w-5xl w-full max-h-[80vh] overflow-auto">
            <div className="flex justify-between items-center p-3 bg-[#CC0000] text-white rounded-t sticky top-0">
              <h3 className="font-bold text-sm">Emergency Contact Details - Shift Rotation Schedule</h3>
              <button onClick={() => setShowEmergency(false)} className="text-white hover:text-gray-200 text-xl leading-none">
                ✕
              </button>
            </div>
            <div className="p-3 overflow-x-auto">
              <table className="text-xs w-full border-collapse">
                <thead>
                  <tr className="bg-[#003399] text-white">
                    <th className="border border-gray-300 px-3 py-1.5 text-left">Department</th>
                    <th className="border border-gray-300 px-3 py-1.5">Morning (8AM-3PM)</th>
                    <th className="border border-gray-300 px-3 py-1.5">Evening (3PM-10PM)</th>
                    <th className="border border-gray-300 px-3 py-1.5">Night (10PM-8AM)</th>
                  </tr>
                </thead>
                <tbody>
                  {emergencyData.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="border border-gray-300 px-3 py-1.5 font-medium text-[#003399]">{row.dept}</td>
                      <td className="border border-gray-300 px-3 py-1.5">{row.morning}</td>
                      <td className="border border-gray-300 px-3 py-1.5">{row.evening}</td>
                      <td className="border border-gray-300 px-3 py-1.5">{row.night}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
