"use client";

import { useState } from "react";
import { useToast } from "@/components/portal/Toast";

const navItems = [
  "Report Event",
  "My Incidents",
  "Team Incidents",
  "Near Miss Reports",
  "Safety Observations",
  "EHS Calendar",
  "Safety Metrics",
  "Training Records",
];

// ─── Mock Data ───────────────────────────────────────────────────────────────

const myIncidents = [
  { id: "INC-2024-0142", type: "Near Miss", severity: "Medium", location: "Warehouse B - Aisle 4", date: "2024-03-10", status: "Under Investigation", description: "Forklift passed within 0.5m of pedestrian zone without warning" },
  { id: "INC-2024-0128", type: "Unsafe Condition", severity: "Low", location: "Block A - Level 1", date: "2024-03-05", status: "Closed", description: "Loose cable on walkway near server room entrance" },
  { id: "INC-2024-0115", type: "First Aid", severity: "Low", location: "Manufacturing Floor", date: "2024-02-22", status: "Closed", description: "Minor cut on left hand while handling sheet metal - bandage applied" },
  { id: "INC-2024-0098", type: "Unsafe Act", severity: "High", location: "Chemical Store", date: "2024-02-14", status: "Action Required", description: "Employee observed not wearing PPE while handling chemicals" },
];

const teamIncidents = [
  { id: "INC-2024-0145", reportedBy: "S. Patel", type: "Near Miss", severity: "High", location: "Production Line 3", date: "2024-03-11", status: "Under Investigation" },
  { id: "INC-2024-0139", reportedBy: "A. Kumar", type: "Unsafe Condition", severity: "Medium", location: "Electrical Panel Room", date: "2024-03-09", status: "Action Required" },
  { id: "INC-2024-0133", reportedBy: "M. Singh", type: "First Aid", severity: "Low", location: "Canteen", date: "2024-03-07", status: "Closed" },
  { id: "INC-2024-0127", reportedBy: "P. Mehta", type: "Near Miss", severity: "Medium", location: "Rooftop Maintenance Area", date: "2024-03-05", status: "Under Investigation" },
  { id: "INC-2024-0119", reportedBy: "N. Verma", type: "Unsafe Act", severity: "Low", location: "Workshop", date: "2024-03-01", status: "Closed" },
];

const nearMissReports = [
  { id: "NM-2024-0031", title: "Overhead crane load swung towards operator", location: "Heavy Equipment Bay", date: "2024-03-12", riskLevel: "Critical", status: "Open", actionOwner: "R. Sharma" },
  { id: "NM-2024-0029", title: "Chemical container nearly dropped during transfer", location: "Lab Storage Room", date: "2024-03-10", riskLevel: "High", status: "In Progress", actionOwner: "S. Patel" },
  { id: "NM-2024-0027", title: "Pedestrian slipped on wet floor near entrance", location: "Main Lobby", date: "2024-03-08", riskLevel: "Medium", status: "Closed", actionOwner: "A. Kumar" },
  { id: "NM-2024-0025", title: "Pressurized gas line fitting found loose", location: "Boiler Room", date: "2024-03-06", riskLevel: "Critical", status: "In Progress", actionOwner: "M. Singh" },
  { id: "NM-2024-0022", title: "Stacked materials fell off shelf in storage", location: "Warehouse A", date: "2024-03-03", riskLevel: "Medium", status: "Closed", actionOwner: "N. Verma" },
];

const safetyObservations = [
  { id: "OBS-2024-0088", category: "Positive", observer: "R. Sharma", subject: "Correct use of harness while working at height", location: "Rooftop", date: "2024-03-13", status: "Acknowledged" },
  { id: "OBS-2024-0085", category: "Negative", observer: "S. Patel", subject: "Multiple workers using mobile phones on production floor", location: "Production Line 2", date: "2024-03-12", status: "Action Required" },
  { id: "OBS-2024-0083", category: "Positive", observer: "A. Kumar", subject: "Team conducted proper toolbox talk before shift start", location: "Workshop", date: "2024-03-11", status: "Acknowledged" },
  { id: "OBS-2024-0080", category: "Negative", observer: "P. Mehta", subject: "Fire exit partially blocked by equipment", location: "Block B Exit 3", date: "2024-03-10", status: "Resolved" },
  { id: "OBS-2024-0078", category: "Negative", observer: "N. Verma", subject: "First aid kit contents expired", location: "Manufacturing Floor", date: "2024-03-09", status: "Action Required" },
  { id: "OBS-2024-0075", category: "Positive", observer: "M. Singh", subject: "Excellent housekeeping maintained after shift change", location: "Warehouse B", date: "2024-03-08", status: "Acknowledged" },
];

const ehsCalendarEvents = [
  { date: "2024-03-15", event: "Monthly EHS Committee Meeting", type: "Meeting", organizer: "EHS Team", location: "Conference Room A", time: "10:00 AM" },
  { date: "2024-03-18", event: "Fire Drill - Block A & B", type: "Drill", organizer: "Safety Officer", location: "All Areas", time: "3:00 PM" },
  { date: "2024-03-20", event: "PPE Inspection & Replacement", type: "Inspection", organizer: "R. Sharma", location: "Manufacturing Floor", time: "9:00 AM" },
  { date: "2024-03-22", event: "Chemical Safety Awareness Session", type: "Training", organizer: "EHS Team", location: "Training Hall", time: "11:00 AM" },
  { date: "2024-03-25", event: "Quarterly EHS Audit - Q1 FY25", type: "Audit", organizer: "External Auditor", location: "All Areas", time: "8:00 AM" },
  { date: "2024-03-28", event: "First Aid Refresher Training", type: "Training", organizer: "Medical Team", location: "Medical Bay", time: "2:00 PM" },
  { date: "2024-04-01", event: "Annual Safety Day Celebration", type: "Event", organizer: "HR & EHS", location: "Main Auditorium", time: "9:00 AM" },
  { date: "2024-04-05", event: "Electrical Safety Inspection", type: "Inspection", organizer: "M. Singh", location: "Electrical Panels", time: "10:00 AM" },
];

const safetyMetrics = [
  { metric: "Total Recordable Incident Rate (TRIR)", current: "0.42", target: "< 0.50", trend: "↓", status: "Good", ytd: "0.38" },
  { metric: "Lost Time Injury Frequency Rate (LTIFR)", current: "0.18", target: "< 0.25", trend: "↓", status: "Good", ytd: "0.15" },
  { metric: "Near Miss Reporting Rate", current: "3.2 / month", target: "> 5 / month", trend: "↑", status: "Needs Improvement", ytd: "2.8" },
  { metric: "Safety Observation Cards Submitted", current: "47", target: "> 50 / month", trend: "↑", status: "On Track", ytd: "312" },
  { metric: "PPE Compliance Rate", current: "94%", target: "100%", trend: "↑", status: "On Track", ytd: "91%" },
  { metric: "Hazard Identification & Rectification (avg. days)", current: "4.2 days", target: "< 3 days", trend: "↓", status: "Needs Improvement", ytd: "5.1 days" },
  { metric: "Safety Training Completion Rate", current: "88%", target: "100%", trend: "↑", status: "On Track", ytd: "82%" },
  { metric: "Corrective Action Closure Rate", current: "76%", target: "> 80%", trend: "↑", status: "On Track", ytd: "71%" },
];

const trainingRecords = [
  { id: "TR-2024-0041", course: "Fire Safety & Evacuation Procedures", completedOn: "2024-03-01", expiresOn: "2025-03-01", provider: "EHS Team", score: "92%", status: "Valid" },
  { id: "TR-2024-0038", course: "PPE Usage and Maintenance", completedOn: "2024-02-15", expiresOn: "2025-02-15", provider: "EHS Team", score: "88%", status: "Valid" },
  { id: "TR-2024-0035", course: "Chemical Handling & MSDS", completedOn: "2024-02-10", expiresOn: "2025-02-10", provider: "External Provider", score: "95%", status: "Valid" },
  { id: "TR-2023-0198", course: "Working at Heights", completedOn: "2023-09-20", expiresOn: "2024-09-20", provider: "Safety Board", score: "90%", status: "Valid" },
  { id: "TR-2023-0175", course: "First Aid & CPR", completedOn: "2023-08-05", expiresOn: "2024-08-05", provider: "Red Cross", score: "94%", status: "Expiring Soon" },
  { id: "TR-2023-0142", course: "Confined Space Entry", completedOn: "2023-06-12", expiresOn: "2024-06-12", provider: "External Provider", score: "87%", status: "Valid" },
  { id: "TR-2023-0101", course: "Electrical Safety Awareness", completedOn: "2023-04-18", expiresOn: "2024-04-18", provider: "EHS Team", score: "85%", status: "Expiring Soon" },
  { id: "TR-2022-0298", course: "Environmental Compliance Basics", completedOn: "2022-11-30", expiresOn: "2024-01-30", provider: "EHS Team", score: "91%", status: "Expired" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

const severityColor: Record<string, string> = {
  Critical: "bg-red-100 text-red-800",
  High: "bg-red-100 text-red-700",
  Medium: "bg-yellow-100 text-yellow-700",
  Low: "bg-gray-100 text-gray-600",
};

const statusColor: Record<string, string> = {
  "Under Investigation": "bg-blue-100 text-blue-700",
  Closed: "bg-green-100 text-green-700",
  "Action Required": "bg-red-100 text-red-700",
  "In Progress": "bg-purple-100 text-purple-700",
  Open: "bg-blue-100 text-blue-700",
  Resolved: "bg-green-100 text-green-700",
  Acknowledged: "bg-green-100 text-green-700",
  Valid: "bg-green-100 text-green-700",
  "Expiring Soon": "bg-yellow-100 text-yellow-700",
  Expired: "bg-red-100 text-red-700",
};

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t">
      {title}
    </div>
  );
}

function MyIncidentsContent() {
  return (
    <div className="bg-white border border-gray-200 rounded shadow-sm">
      <SectionHeader title="My Incidents" />
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 text-gray-600 border-b border-gray-100">
              <th className="px-3 py-2 text-left font-medium">Incident ID</th>
              <th className="px-3 py-2 text-left font-medium">Type</th>
              <th className="px-3 py-2 text-left font-medium">Severity</th>
              <th className="px-3 py-2 text-left font-medium">Location</th>
              <th className="px-3 py-2 text-left font-medium">Date</th>
              <th className="px-3 py-2 text-left font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {myIncidents.map((inc, i) => (
              <tr key={inc.id} className={`border-b border-gray-100 hover:bg-blue-50 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                <td className="px-3 py-2 text-[#003399] font-medium">{inc.id}</td>
                <td className="px-3 py-2">{inc.type}</td>
                <td className="px-3 py-2"><span className={`px-1.5 py-0.5 rounded font-medium ${severityColor[inc.severity]}`}>{inc.severity}</span></td>
                <td className="px-3 py-2 text-gray-600">{inc.location}</td>
                <td className="px-3 py-2 text-gray-500">{inc.date}</td>
                <td className="px-3 py-2"><span className={`px-1.5 py-0.5 rounded font-medium ${statusColor[inc.status]}`}>{inc.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-3 py-2 border-t border-gray-100 text-xs text-gray-400">{myIncidents.length} incidents reported</div>
    </div>
  );
}

function TeamIncidentsContent() {
  return (
    <div className="bg-white border border-gray-200 rounded shadow-sm">
      <SectionHeader title="Team Incidents" />
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 text-gray-600 border-b border-gray-100">
              <th className="px-3 py-2 text-left font-medium">Incident ID</th>
              <th className="px-3 py-2 text-left font-medium">Reported By</th>
              <th className="px-3 py-2 text-left font-medium">Type</th>
              <th className="px-3 py-2 text-left font-medium">Severity</th>
              <th className="px-3 py-2 text-left font-medium">Location</th>
              <th className="px-3 py-2 text-left font-medium">Date</th>
              <th className="px-3 py-2 text-left font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {teamIncidents.map((inc, i) => (
              <tr key={inc.id} className={`border-b border-gray-100 hover:bg-blue-50 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                <td className="px-3 py-2 text-[#003399] font-medium">{inc.id}</td>
                <td className="px-3 py-2 font-medium text-gray-700">{inc.reportedBy}</td>
                <td className="px-3 py-2">{inc.type}</td>
                <td className="px-3 py-2"><span className={`px-1.5 py-0.5 rounded font-medium ${severityColor[inc.severity]}`}>{inc.severity}</span></td>
                <td className="px-3 py-2 text-gray-600">{inc.location}</td>
                <td className="px-3 py-2 text-gray-500">{inc.date}</td>
                <td className="px-3 py-2"><span className={`px-1.5 py-0.5 rounded font-medium ${statusColor[inc.status]}`}>{inc.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-3 py-2 border-t border-gray-100 text-xs text-gray-400">{teamIncidents.length} team incidents in current period</div>
    </div>
  );
}

function NearMissContent() {
  return (
    <div className="bg-white border border-gray-200 rounded shadow-sm">
      <SectionHeader title="Near Miss Reports" />
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 text-gray-600 border-b border-gray-100">
              <th className="px-3 py-2 text-left font-medium">Report ID</th>
              <th className="px-3 py-2 text-left font-medium">Title</th>
              <th className="px-3 py-2 text-left font-medium">Location</th>
              <th className="px-3 py-2 text-left font-medium">Date</th>
              <th className="px-3 py-2 text-left font-medium">Risk Level</th>
              <th className="px-3 py-2 text-left font-medium">Status</th>
              <th className="px-3 py-2 text-left font-medium">Action Owner</th>
            </tr>
          </thead>
          <tbody>
            {nearMissReports.map((nm, i) => (
              <tr key={nm.id} className={`border-b border-gray-100 hover:bg-blue-50 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                <td className="px-3 py-2 text-[#003399] font-medium">{nm.id}</td>
                <td className="px-3 py-2 font-medium text-gray-800">{nm.title}</td>
                <td className="px-3 py-2 text-gray-600">{nm.location}</td>
                <td className="px-3 py-2 text-gray-500">{nm.date}</td>
                <td className="px-3 py-2"><span className={`px-1.5 py-0.5 rounded font-medium ${severityColor[nm.riskLevel]}`}>{nm.riskLevel}</span></td>
                <td className="px-3 py-2"><span className={`px-1.5 py-0.5 rounded font-medium ${statusColor[nm.status]}`}>{nm.status}</span></td>
                <td className="px-3 py-2 text-gray-600">{nm.actionOwner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SafetyObservationsContent() {
  return (
    <div className="bg-white border border-gray-200 rounded shadow-sm">
      <SectionHeader title="Safety Observations" />
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 text-gray-600 border-b border-gray-100">
              <th className="px-3 py-2 text-left font-medium">Obs. ID</th>
              <th className="px-3 py-2 text-left font-medium">Category</th>
              <th className="px-3 py-2 text-left font-medium">Observer</th>
              <th className="px-3 py-2 text-left font-medium">Subject</th>
              <th className="px-3 py-2 text-left font-medium">Location</th>
              <th className="px-3 py-2 text-left font-medium">Date</th>
              <th className="px-3 py-2 text-left font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {safetyObservations.map((obs, i) => (
              <tr key={obs.id} className={`border-b border-gray-100 hover:bg-blue-50 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                <td className="px-3 py-2 text-[#003399] font-medium">{obs.id}</td>
                <td className="px-3 py-2">
                  <span className={`px-1.5 py-0.5 rounded font-medium text-xs ${obs.category === "Positive" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {obs.category}
                  </span>
                </td>
                <td className="px-3 py-2 font-medium text-gray-700">{obs.observer}</td>
                <td className="px-3 py-2 text-gray-800">{obs.subject}</td>
                <td className="px-3 py-2 text-gray-600">{obs.location}</td>
                <td className="px-3 py-2 text-gray-500">{obs.date}</td>
                <td className="px-3 py-2"><span className={`px-1.5 py-0.5 rounded font-medium ${statusColor[obs.status]}`}>{obs.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function EHSCalendarContent() {
  const eventTypeColors: Record<string, string> = {
    Meeting: "bg-blue-100 text-blue-700",
    Drill: "bg-red-100 text-red-700",
    Inspection: "bg-yellow-100 text-yellow-700",
    Training: "bg-purple-100 text-purple-700",
    Audit: "bg-orange-100 text-orange-700",
    Event: "bg-green-100 text-green-700",
  };
  return (
    <div className="bg-white border border-gray-200 rounded shadow-sm">
      <SectionHeader title="EHS Calendar" />
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 text-gray-600 border-b border-gray-100">
              <th className="px-3 py-2 text-left font-medium">Date</th>
              <th className="px-3 py-2 text-left font-medium">Time</th>
              <th className="px-3 py-2 text-left font-medium">Event</th>
              <th className="px-3 py-2 text-left font-medium">Type</th>
              <th className="px-3 py-2 text-left font-medium">Organizer</th>
              <th className="px-3 py-2 text-left font-medium">Location</th>
            </tr>
          </thead>
          <tbody>
            {ehsCalendarEvents.map((evt, i) => (
              <tr key={i} className={`border-b border-gray-100 hover:bg-blue-50 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                <td className="px-3 py-2 font-medium text-gray-800">{evt.date}</td>
                <td className="px-3 py-2 text-gray-500">{evt.time}</td>
                <td className="px-3 py-2 font-medium text-gray-800">{evt.event}</td>
                <td className="px-3 py-2"><span className={`px-1.5 py-0.5 rounded font-medium ${eventTypeColors[evt.type] || "bg-gray-100 text-gray-600"}`}>{evt.type}</span></td>
                <td className="px-3 py-2 text-gray-600">{evt.organizer}</td>
                <td className="px-3 py-2 text-gray-600">{evt.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SafetyMetricsContent() {
  const metricStatusColor: Record<string, string> = {
    Good: "text-green-600 font-semibold",
    "On Track": "text-blue-600 font-semibold",
    "Needs Improvement": "text-red-600 font-semibold",
  };
  return (
    <div className="bg-white border border-gray-200 rounded shadow-sm">
      <SectionHeader title="Safety Metrics — Current Period" />
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 text-gray-600 border-b border-gray-100">
              <th className="px-3 py-2 text-left font-medium">Metric</th>
              <th className="px-3 py-2 text-left font-medium">Current</th>
              <th className="px-3 py-2 text-left font-medium">Target</th>
              <th className="px-3 py-2 text-left font-medium">Trend</th>
              <th className="px-3 py-2 text-left font-medium">YTD</th>
              <th className="px-3 py-2 text-left font-medium">Assessment</th>
            </tr>
          </thead>
          <tbody>
            {safetyMetrics.map((m, i) => (
              <tr key={i} className={`border-b border-gray-100 hover:bg-blue-50 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                <td className="px-3 py-2 font-medium text-gray-800">{m.metric}</td>
                <td className="px-3 py-2 font-bold text-gray-800">{m.current}</td>
                <td className="px-3 py-2 text-gray-500">{m.target}</td>
                <td className="px-3 py-2 text-center text-base">{m.trend}</td>
                <td className="px-3 py-2 text-gray-500">{m.ytd}</td>
                <td className={`px-3 py-2 ${metricStatusColor[m.status] || "text-gray-600"}`}>{m.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TrainingRecordsContent() {
  return (
    <div className="bg-white border border-gray-200 rounded shadow-sm">
      <SectionHeader title="My Training Records" />
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 text-gray-600 border-b border-gray-100">
              <th className="px-3 py-2 text-left font-medium">Record ID</th>
              <th className="px-3 py-2 text-left font-medium">Course</th>
              <th className="px-3 py-2 text-left font-medium">Completed On</th>
              <th className="px-3 py-2 text-left font-medium">Expires On</th>
              <th className="px-3 py-2 text-left font-medium">Provider</th>
              <th className="px-3 py-2 text-left font-medium">Score</th>
              <th className="px-3 py-2 text-left font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {trainingRecords.map((rec, i) => (
              <tr key={rec.id} className={`border-b border-gray-100 hover:bg-blue-50 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                <td className="px-3 py-2 text-[#003399] font-medium">{rec.id}</td>
                <td className="px-3 py-2 font-medium text-gray-800">{rec.course}</td>
                <td className="px-3 py-2 text-gray-500">{rec.completedOn}</td>
                <td className="px-3 py-2 text-gray-500">{rec.expiresOn}</td>
                <td className="px-3 py-2 text-gray-600">{rec.provider}</td>
                <td className="px-3 py-2 font-bold text-gray-700">{rec.score}</td>
                <td className="px-3 py-2"><span className={`px-1.5 py-0.5 rounded font-medium ${statusColor[rec.status]}`}>{rec.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function HealthSafetyPage() {
  const [activeNav, setActiveNav] = useState("Report Event");
  const { addToast } = useToast();
  const [formData, setFormData] = useState({
    eventType: "",
    location: "",
    date: "",
    time: "",
    description: "",
    severity: "",
    witnesses: "",
    immediateAction: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const incidentId = `EHS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    addToast(`Report submitted successfully. Incident ID: ${incidentId}`, "success");
    setFormData({ eventType: "", location: "", date: "", time: "", description: "", severity: "", witnesses: "", immediateAction: "" });
  };

  const renderContent = () => {
    switch (activeNav) {
      case "Report Event": return (
        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t">
            Report Safety Event
          </div>
          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Event Type *</label>
                  <select
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]"
                    required
                  >
                    <option value="">Select Event Type</option>
                    <option>Near Miss</option>
                    <option>Unsafe Act</option>
                    <option>Unsafe Condition</option>
                    <option>First Aid</option>
                    <option>Medical Treatment</option>
                    <option>Lost Time Injury</option>
                    <option>Fatality</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Severity *</label>
                  <select
                    value={formData.severity}
                    onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]"
                    required
                  >
                    <option value="">Select Severity</option>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Date of Incident *</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Time of Incident *</label>
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]"
                    required
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-700 mb-1">Location *</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Building/Area/Department"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]"
                    required
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-700 mb-1">Event Description *</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe what happened..."
                    rows={3}
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399] resize-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Witnesses</label>
                  <input
                    type="text"
                    value={formData.witnesses}
                    onChange={(e) => setFormData({ ...formData, witnesses: e.target.value })}
                    placeholder="Names of witnesses"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Immediate Action Taken</label>
                  <input
                    type="text"
                    value={formData.immediateAction}
                    onChange={(e) => setFormData({ ...formData, immediateAction: e.target.value })}
                    placeholder="Steps taken immediately"
                    className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]"
                  />
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <button type="submit" className="px-4 py-1.5 bg-[#003399] text-white text-xs rounded hover:bg-[#0044CC]">
                  Submit Report
                </button>
                <button
                  type="reset"
                  onClick={() => setFormData({ eventType: "", location: "", date: "", time: "", description: "", severity: "", witnesses: "", immediateAction: "" })}
                  className="px-4 py-1.5 bg-gray-200 text-gray-700 text-xs rounded hover:bg-gray-300"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      );
      case "My Incidents": return <MyIncidentsContent />;
      case "Team Incidents": return <TeamIncidentsContent />;
      case "Near Miss Reports": return <NearMissContent />;
      case "Safety Observations": return <SafetyObservationsContent />;
      case "EHS Calendar": return <EHSCalendarContent />;
      case "Safety Metrics": return <SafetyMetricsContent />;
      case "Training Records": return <TrainingRecordsContent />;
      default: return null;
    }
  };

  return (
    <div className="p-4 flex gap-4">
      {/* Left Nav */}
      <div className="w-44 flex-shrink-0">
        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t">
            Health &amp; Safety
          </div>
          <div className="p-1">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => setActiveNav(item)}
                className={`w-full text-left px-2 py-1.5 text-xs rounded ${activeNav === item ? "bg-[#003399] text-white font-semibold" : "text-gray-700 hover:bg-gray-100"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1">
        {renderContent()}
      </div>
    </div>
  );
}
