import React, { useState } from 'react';
import { MOCK_TABLE } from '../constants';

const LeaguesView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'1.Lig' | '2.Lig' | '3.Lig'>('1.Lig');

  return (
    <div className="space-y-6">
      {/* League Selector */}
      <div className="flex p-1 bg-slate-800 rounded-lg">
        {['1.Lig', '2.Lig', '3.Lig'].map((league) => (
          <button
            key={league}
            onClick={() => setActiveTab(league as any)}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
              activeTab === league 
                ? 'bg-slate-700 text-white shadow' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            TFF {league}
          </button>
        ))}
      </div>

      {/* Standings Table */}
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-400 uppercase bg-slate-900/50">
              <tr>
                <th className="px-4 py-3 text-center w-12">#</th>
                <th className="px-4 py-3">Takım</th>
                <th className="px-4 py-3 text-center">O</th>
                <th className="px-4 py-3 text-center">Av</th>
                <th className="px-4 py-3 text-center font-bold text-white">P</th>
                <th className="px-4 py-3 text-center hidden sm:table-cell">Form</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {MOCK_TABLE.map((row) => (
                <tr key={row.team.id} className="hover:bg-slate-700/50 transition-colors">
                  <td className="px-4 py-3 text-center font-medium text-slate-400">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center mx-auto ${
                      row.position <= 2 ? 'bg-emerald-500/20 text-emerald-400' :
                      row.position >= 16 ? 'bg-red-500/20 text-red-400' : ''
                    }`}>
                      {row.position}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={row.team.logo} alt={row.team.name} className="w-8 h-8 rounded-full bg-slate-600 p-0.5" />
                      <span className="font-semibold text-slate-100">{row.team.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center text-slate-300">{row.played}</td>
                  <td className="px-4 py-3 text-center text-slate-300">{row.gf - row.ga}</td>
                  <td className="px-4 py-3 text-center font-bold text-emerald-400 text-base">{row.points}</td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <div className="flex items-center justify-center gap-1">
                      {[1,2,3,4,5].map((_, i) => (
                        <div key={i} className={`w-2 h-2 rounded-full ${
                          i < 3 ? 'bg-emerald-500' : i === 3 ? 'bg-slate-500' : 'bg-red-500'
                        }`} />
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LeaguesView;