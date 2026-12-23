"use client";

import { useState } from "react";
import { Users, Mail, MessageSquare, Image, Globe, Megaphone, Search, Zap } from "lucide-react";

export default function Dashboard() {
  const [leads] = useState([
    { id: 1, name: "Bakersfield Plumbing Co", status: "Outreach", score: 85 },
    { id: 2, name: "Local Dental Practice", status: "Preview Sent", score: 92 },
    { id: 3, name: "HVAC Services LLC", status: "Converted", score: 78 },
  ]);

  return (
    <div className="min-h-screen p-6">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Zap className="text-yellow-400" /> AI Marketing Agency
          </h1>
          <p className="text-slate-400">Launch Local 661 • Autopilot Platform</p>
        </div>
        <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-500">
          + New Lead
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <StatCard icon={<Users />} title="Total Leads" value="127" />
        <StatCard icon={<Mail />} title="Emails Sent" value="843" />
        <StatCard icon={<MessageSquare />} title="SMS Sent" value="412" />
        <StatCard icon={<Globe />} title="Active Clients" value="14" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
          <h2 className="text-xl font-semibold mb-4">Pipeline</h2>
          <div className="space-y-3">
            {leads.map((lead) => (
              <div key={lead.id} className="flex justify-between items-center p-3 bg-slate-800 rounded-lg">
                <div>
                  <div className="font-medium">{lead.name}</div>
                  <div className="text-sm text-slate-400">{lead.status}</div>
                </div>
                <div className="text-green-400">{lead.score}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
          <h2 className="text-xl font-semibold mb-4">AI Agents</h2>
          <div className="space-y-3">
            <AgentStatus name="Lead Enrichment" status="Idle" />
            <AgentStatus name="Outreach Personalizer" status="Active" />
            <AgentStatus name="Asset Preview Builder" status="Generating" />
            <AgentStatus name="Website Deployer" status="Idle" />
            <AgentStatus name="Google Ads Manager" status="Optimizing" />
            <AgentStatus name="Local SEO Optimizer" status="Active" />
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <ActionCard icon={<Image />} title="Generate Preview" desc="Create website/ad mockups for a lead" />
        <ActionCard icon={<Megaphone />} title="Launch Ads" desc="Google + Facebook campaigns" />
        <ActionCard icon={<Search />} title="Run Local SEO" desc="GBP, citations, content" />
      </div>
    </div>
  );
}

function StatCard({ icon, title, value }: any) {
  return (
    <div className="bg-slate-900 rounded-xl p-4 border border-slate-800">
      <div className="flex items-center gap-2 text-slate-400 mb-2">{icon} {title}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}

function AgentStatus({ name, status }: any) {
  return (
    <div className="flex justify-between items-center">
      <span>{name}</span>
      <span className={`text-sm px-2 py-1 rounded ${status === "Active" || status === "Optimizing" || status === "Generating" ? "bg-green-900 text-green-300" : "bg-slate-800 text-slate-400"}`}>
        {status}
      </span>
    </div>
  );
}

function ActionCard({ icon, title, desc }: any) {
  return (
    <div className="bg-slate-900 rounded-xl p-5 border border-slate-800 hover:border-blue-500 cursor-pointer transition">
      <div className="text-blue-400 mb-2">{icon}</div>
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-slate-400 mt-1">{desc}</p>
    </div>
  );
}
