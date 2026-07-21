import React, { useState } from 'react';
import { ShieldCheck, Star, ThumbsUp, Plus, X, Check, MessageSquare } from 'lucide-react';
import { GLOVE_DATA } from '../../data/productData';
import { soundManager } from '../../utils/SoundController';

export const CombatLogs = () => {
  const [logs, setLogs] = useState(GLOVE_DATA.combatLogs);
  const [filterRating, setFilterRating] = useState('ALL');
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);

  // New Log Form State
  const [newAuthor, setNewAuthor] = useState('');
  const [newCallsign, setNewCallsign] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newEquipment, setNewEquipment] = useState('APEX-V1 (16oz Matte Black)');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleUpvote = (id) => {
    soundManager.playClick();
    setLogs(prev =>
      prev.map(log =>
        log.id === id ? { ...log, helpfulCount: log.helpfulCount + 1 } : log
      )
    );
  };

  const handleAddLog = (e) => {
    e.preventDefault();
    if (!newAuthor || !newTitle || !newContent) return;

    soundManager.playSuccess();
    const createdLog = {
      id: `log-${Date.now()}`,
      author: newAuthor,
      callsign: newCallsign || 'OPERATOR',
      rank: 'Verified Fighter',
      location: 'UK Combat Gym',
      date: new Date().toISOString().split('T')[0],
      rating: Number(newRating),
      verifiedBuyer: true,
      title: newTitle.toUpperCase(),
      logContent: newContent,
      helpfulCount: 1,
      equipmentUsed: newEquipment
    };

    setLogs([createdLog, ...logs]);
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setIsSubmitModalOpen(false);
      setNewAuthor('');
      setNewCallsign('');
      setNewTitle('');
      setNewContent('');
    }, 1500);
  };

  const filteredLogs = filterRating === 'ALL'
    ? logs
    : logs.filter(l => l.rating === Number(filterRating));

  return (
    <section id="combat-logs" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-hud-border/60">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <div className="flex items-center space-x-2 text-[#E63946] font-mono text-xs font-bold tracking-widest uppercase mb-1">
            <MessageSquare className="w-4 h-4" />
            <span>FIELD FEEDBACK // VERIFIED COMBAT LOGS</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-100 uppercase tracking-tight">
            OPERATOR COMBAT LOGS
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Audited reviews from professional fighters, amateur combatants, and boxing coaches.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          {/* Submit New Combat Log CTA */}
          <button
            onClick={() => {
              soundManager.playClick();
              setIsSubmitModalOpen(true);
            }}
            className="px-4 py-2.5 bg-[#E63946] hover:bg-[#FF2A3B] text-white font-display font-bold text-xs tracking-wider uppercase clip-tactical flex items-center space-x-1.5 shadow-hud-red transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>SUBMIT COMBAT LOG</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center space-x-2 mb-6 font-mono text-xs overflow-x-auto pb-2">
        <span className="text-slate-500 uppercase mr-2">FILTER RATING:</span>
        {['ALL', '5', '4', '3'].map((r) => (
          <button
            key={r}
            onClick={() => {
              soundManager.playClick();
              setFilterRating(r);
            }}
            className={`px-3 py-1 rounded border uppercase font-bold transition-all ${
              filterRating === r
                ? 'bg-[#E63946] text-white border-red-500 shadow-hud-red'
                : 'bg-hud-card text-slate-400 border-hud-border hover:text-white'
            }`}
          >
            {r === 'ALL' ? 'ALL LOGS' : `★ ${r} STARS`}
          </button>
        ))}
      </div>

      {/* Combat Log Reviews List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredLogs.map((log) => (
          <div
            key={log.id}
            className="bg-hud-card border border-hud-border/80 p-6 rounded-xl space-y-4 hud-bracket relative flex flex-col justify-between"
          >
            <div>
              {/* Operator Info Header */}
              <div className="flex items-start justify-between border-b border-hud-border/60 pb-3">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-display font-bold text-slate-100 text-sm">
                      {log.author}
                    </span>
                    <span className="text-[#E63946] font-mono text-xs font-bold bg-[#E63946]/10 px-1.5 py-0.5 rounded border border-[#E63946]/30">
                      [{log.callsign}]
                    </span>
                  </div>
                  <div className="font-mono text-[10px] text-slate-400 mt-0.5">
                    {log.rank} • {log.location}
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-center space-x-0.5 text-amber-400 text-xs">
                    {Array.from({ length: log.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <div className="font-mono text-[10px] text-slate-500 mt-1">
                    LOG DATE: {log.date}
                  </div>
                </div>
              </div>

              {/* Title & Equipment Tag */}
              <div className="mt-3">
                <h4 className="font-display font-black text-sm text-slate-200 uppercase tracking-wide">
                  {log.title}
                </h4>
                <span className="inline-block font-mono text-[10px] text-[#06B6D4] bg-[#06B6D4]/10 px-2 py-0.5 rounded mt-1 border border-[#06B6D4]/20">
                  EQUIPMENT AUDITED: {log.equipmentUsed}
                </span>
              </div>

              {/* Log Message */}
              <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                "{log.logContent}"
              </p>
            </div>

            {/* Bottom Footer: Verified Badge & Upvotes */}
            <div className="flex items-center justify-between border-t border-hud-border/60 pt-3 mt-4 text-xs font-mono">
              <div className="flex items-center space-x-1.5 text-emerald-400 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>VERIFIED OPERATOR PURCHASER</span>
              </div>

              <button
                onClick={() => handleUpvote(log.id)}
                className="flex items-center space-x-1 text-slate-400 hover:text-[#E63946] transition-colors bg-hud-panel px-2.5 py-1 rounded border border-hud-border"
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>HELPFUL ({log.helpfulCount})</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Submit Review Modal */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#0D0F17] border-2 border-[#E63946] w-full max-w-lg rounded-xl shadow-hud-red overflow-hidden relative hud-bracket">
            <div className="bg-[#141722] p-4 border-b border-hud-border flex items-center justify-between">
              <h3 className="font-display font-black text-slate-100 text-base uppercase tracking-wider">
                SUBMIT OPERATOR COMBAT LOG
              </h3>
              <button
                onClick={() => setIsSubmitModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitSuccess ? (
              <div className="p-8 text-center space-y-3 font-mono">
                <Check className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
                <h4 className="font-display font-bold text-lg text-slate-100 uppercase">
                  COMBAT LOG VERIFIED & ARCHIVED
                </h4>
                <p className="text-xs text-slate-400">
                  Your field telemetry report has been broadcast to the operator network.
                </p>
              </div>
            ) : (
              <form onSubmit={handleAddLog} className="p-6 space-y-4 text-xs font-mono">
                <div>
                  <label className="block text-slate-400 mb-1">OPERATOR NAME / FULL NAME</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sgt. Daniel Craig"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1">CALLSIGN</label>
                    <input
                      type="text"
                      placeholder="e.g. APEX-1"
                      value={newCallsign}
                      onChange={(e) => setNewCallsign(e.target.value)}
                      className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">RATING (1-5 STARS)</label>
                    <select
                      value={newRating}
                      onChange={(e) => setNewRating(e.target.value)}
                      className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                    >
                      <option value="5">5 Stars - Maximum Impact</option>
                      <option value="4">4 Stars - Highly Effective</option>
                      <option value="3">3 Stars - Satisfactory</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">LOG SUBJECT TITLE</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 50 ROUND SPARRING REVIEW"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">FIELD TELEMETRY REPORT / REVIEW CONTENT</label>
                  <textarea
                    required
                    rows="3"
                    placeholder="Describe impact protection, wrist lock feel, and durability..."
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#E63946] hover:bg-[#FF2A3B] text-white font-display font-bold text-xs uppercase tracking-wider clip-tactical shadow-hud-red"
                >
                  BROADCAST COMBAT LOG
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
