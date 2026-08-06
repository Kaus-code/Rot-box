import React, { useState, useEffect } from 'react';
import { Star, Plus, X, Check, MessageSquare, ThumbsUp, ShieldCheck, Filter, TrendingUp } from 'lucide-react';
import { GLOVE_DATA } from '../data/productData';
import { soundManager } from '../utils/SoundController';

const STORAGE_KEY = 'rottweiler_reviews';

const loadReviews = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveReviews = (reviews) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
};

// Interactive Star Rating Picker
const StarPicker = ({ rating, setRating, size = 'md' }) => {
  const [hover, setHover] = useState(0);
  const starSize = size === 'lg' ? 'w-7 h-7' : 'w-5 h-5';

  return (
    <div className="flex items-center space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => setRating(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          className="transition-transform hover:scale-110"
        >
          <Star
            className={`${starSize} transition-colors ${
              star <= (hover || rating)
                ? 'text-amber-400 fill-amber-400'
                : 'text-slate-600'
            }`}
          />
        </button>
      ))}
      <span className="ml-2 font-mono text-xs text-slate-400">
        {rating > 0 ? `${rating}/5` : 'Select rating'}
      </span>
    </div>
  );
};

const ReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [filterRating, setFilterRating] = useState('ALL');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Form state
  const [formName, setFormName] = useState('');
  const [formRating, setFormRating] = useState(0);
  const [formTitle, setFormTitle] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formEquipment, setFormEquipment] = useState('APEX-V1 (16oz Matte Black)');
  const [formLocation, setFormLocation] = useState('');
  const [formErrors, setFormErrors] = useState({});

  // Load reviews from localStorage on mount
  useEffect(() => {
    setReviews(loadReviews());
  }, []);

  // Upvote handler
  const handleUpvote = (id) => {
    soundManager.playClick();
    const upvotedKey = `upvoted_${id}`;
    if (sessionStorage.getItem(upvotedKey)) return; // Already upvoted this session

    const updated = reviews.map(r =>
      r.id === id ? { ...r, helpfulCount: r.helpfulCount + 1 } : r
    );
    setReviews(updated);
    saveReviews(updated);
    sessionStorage.setItem(upvotedKey, 'true');
  };

  // Form validation
  const validateForm = () => {
    const errors = {};
    if (!formName.trim()) errors.name = 'Name is required';
    if (formRating === 0) errors.rating = 'Please select a star rating';
    if (!formTitle.trim()) errors.title = 'Review title is required';
    if (!formContent.trim()) errors.content = 'Please write your review';
    if (formContent.trim().length < 20) errors.content = 'Review must be at least 20 characters';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Submit review
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    soundManager.playSuccess();

    const newReview = {
      id: `review-${Date.now()}`,
      author: formName.trim(),
      rating: formRating,
      title: formTitle.trim().toUpperCase(),
      content: formContent.trim(),
      equipmentUsed: formEquipment,
      location: formLocation.trim() || 'United Kingdom',
      date: new Date().toISOString().split('T')[0],
      helpfulCount: 0,
      verified: true
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    saveReviews(updated);

    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setIsFormOpen(false);
      setFormName('');
      setFormRating(0);
      setFormTitle('');
      setFormContent('');
      setFormLocation('');
    }, 2000);
  };

  // Filter reviews
  const filteredReviews = filterRating === 'ALL'
    ? reviews
    : reviews.filter(r => r.rating === Number(filterRating));

  // Calculate stats
  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
    : '0.0';
  const ratingCounts = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.rating === star).length,
    percentage: totalReviews > 0
      ? Math.round((reviews.filter(r => r.rating === star).length / totalReviews) * 100)
      : 0
  }));

  return (
    <div className="space-y-0">
      {/* Page Header */}
      <section className="pt-8 pb-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-center space-x-2 text-[#E63946] font-mono text-xs font-bold tracking-widest uppercase mb-2">
          <MessageSquare className="w-4 h-4" />
          <span>CUSTOMER REVIEWS</span>
        </div>
        <h1 className="font-display font-black text-4xl sm:text-5xl text-slate-100 uppercase tracking-tight">
          FIGHTER REVIEWS
        </h1>
        <p className="text-sm text-slate-400 font-mono mt-2 max-w-2xl">
          Real feedback from real fighters. Read honest reviews from our customers, or share your own experience.
        </p>
      </section>

      {/* Rating Summary + Write Review CTA */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-hud-border/40">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Rating Summary */}
          <div className="bg-hud-card border border-hud-border/80 p-6 rounded-xl hud-bracket">
            <div className="text-center mb-4">
              <div className="font-display font-black text-5xl text-slate-100">
                {averageRating}
              </div>
              <div className="flex items-center justify-center space-x-0.5 mt-1">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star
                    key={s}
                    className={`w-4 h-4 ${s <= Math.round(Number(averageRating)) ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`}
                  />
                ))}
              </div>
              <div className="font-mono text-xs text-slate-400 mt-1">
                {totalReviews} {totalReviews === 1 ? 'REVIEW' : 'REVIEWS'}
              </div>
            </div>

            {/* Rating Breakdown Bars */}
            <div className="space-y-2">
              {ratingCounts.map(({ star, count, percentage }) => (
                <div key={star} className="flex items-center space-x-2 text-xs font-mono">
                  <span className="text-slate-400 w-14 shrink-0">{star} STAR</span>
                  <div className="flex-1 h-2 bg-[#0A0C11] border border-hud-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-400 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-slate-500 w-8 text-right">{count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Write Review CTA + Form */}
          <div className="lg:col-span-2">
            {!isFormOpen ? (
              <div className="bg-hud-card border border-hud-border/80 p-8 rounded-xl text-center space-y-4 hud-bracket">
                <TrendingUp className="w-10 h-10 text-[#E63946] mx-auto" />
                <h3 className="font-display font-bold text-lg text-slate-100 uppercase tracking-wider">
                  SHARE YOUR EXPERIENCE
                </h3>
                <p className="text-xs text-slate-400 font-mono max-w-md mx-auto">
                  Bought a pair of Rottweiler gloves? We'd love to hear your feedback. 
                  Your review helps other fighters make informed decisions.
                </p>
                <button
                  onClick={() => {
                    soundManager.playClick();
                    setIsFormOpen(true);
                  }}
                  className="px-6 py-3 bg-[#E63946] hover:bg-[#FF2A3B] text-white font-display font-bold text-sm tracking-wider uppercase clip-tactical shadow-hud-red flex items-center space-x-2 mx-auto transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>WRITE A REVIEW</span>
                </button>
              </div>
            ) : submitSuccess ? (
              <div className="bg-hud-card border border-emerald-500 p-8 rounded-xl text-center space-y-3 hud-bracket">
                <Check className="w-14 h-14 text-emerald-400 mx-auto animate-bounce" />
                <h3 className="font-display font-bold text-lg text-slate-100 uppercase">
                  REVIEW SUBMITTED SUCCESSFULLY
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Thank you for sharing your experience. Your review is now live!
                </p>
              </div>
            ) : (
              <div className="bg-hud-card border border-[#E63946] rounded-xl overflow-hidden hud-bracket">
                <div className="bg-[#141722] p-4 border-b border-hud-border flex items-center justify-between">
                  <h3 className="font-display font-bold text-slate-100 text-sm uppercase tracking-wider">
                    WRITE YOUR REVIEW
                  </h3>
                  <button
                    onClick={() => setIsFormOpen(false)}
                    className="text-slate-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-5 text-xs font-mono">
                  {/* Star Rating */}
                  <div>
                    <label className="block text-slate-400 mb-2">YOUR RATING</label>
                    <StarPicker rating={formRating} setRating={setFormRating} size="lg" />
                    {formErrors.rating && (
                      <p className="text-[#E63946] text-[11px] mt-1">{formErrors.rating}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-400 mb-1">YOUR NAME</label>
                      <input
                        type="text"
                        placeholder="e.g. Daniel Craig"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full bg-[#0A0C11] border border-hud-border text-slate-200 px-3 py-2.5 rounded focus:outline-none focus:border-[#E63946] transition-colors"
                      />
                      {formErrors.name && (
                        <p className="text-[#E63946] text-[11px] mt-1">{formErrors.name}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1">LOCATION (OPTIONAL)</label>
                      <input
                        type="text"
                        placeholder="e.g. London, UK"
                        value={formLocation}
                        onChange={(e) => setFormLocation(e.target.value)}
                        className="w-full bg-[#0A0C11] border border-hud-border text-slate-200 px-3 py-2.5 rounded focus:outline-none focus:border-[#E63946] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">GLOVE VARIANT</label>
                    <select
                      value={formEquipment}
                      onChange={(e) => setFormEquipment(e.target.value)}
                      className="w-full bg-[#0A0C11] border border-hud-border text-slate-200 px-3 py-2.5 rounded focus:outline-none focus:border-[#E63946] transition-colors"
                    >
                      {GLOVE_DATA.colorways.map(cw => 
                        GLOVE_DATA.sizes.map(sz => (
                          <option key={`${cw.id}-${sz.id}`} value={`APEX-V1 (${sz.oz} ${cw.name})`}>
                            APEX-V1 — {sz.oz} {cw.name}
                          </option>
                        ))
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">REVIEW TITLE</label>
                    <input
                      type="text"
                      placeholder="e.g. Best gloves I've ever used"
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                      className="w-full bg-[#0A0C11] border border-hud-border text-slate-200 px-3 py-2.5 rounded focus:outline-none focus:border-[#E63946] transition-colors"
                    />
                    {formErrors.title && (
                      <p className="text-[#E63946] text-[11px] mt-1">{formErrors.title}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">YOUR REVIEW</label>
                    <textarea
                      rows="4"
                      placeholder="Share your experience — impact protection, wrist support, comfort, durability..."
                      value={formContent}
                      onChange={(e) => setFormContent(e.target.value)}
                      className="w-full bg-[#0A0C11] border border-hud-border text-slate-200 px-3 py-2.5 rounded focus:outline-none focus:border-[#E63946] transition-colors resize-none"
                    />
                    {formErrors.content && (
                      <p className="text-[#E63946] text-[11px] mt-1">{formErrors.content}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#E63946] hover:bg-[#FF2A3B] text-white font-display font-bold text-sm uppercase tracking-wider clip-tactical shadow-hud-red transition-all"
                  >
                    SUBMIT REVIEW
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Filter + Reviews List */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-hud-border/40">
        {/* Filter Tabs */}
        <div className="flex items-center space-x-2 mb-8 font-mono text-xs overflow-x-auto pb-2">
          <Filter className="w-4 h-4 text-slate-500 shrink-0" />
          <span className="text-slate-500 uppercase mr-2 shrink-0">FILTER:</span>
          {['ALL', '5', '4', '3', '2', '1'].map((r) => (
            <button
              key={r}
              onClick={() => {
                soundManager.playClick();
                setFilterRating(r);
              }}
              className={`px-3 py-1.5 rounded border uppercase font-bold transition-all shrink-0 ${
                filterRating === r
                  ? 'bg-[#E63946] text-white border-red-500 shadow-hud-red'
                  : 'bg-hud-card text-slate-400 border-hud-border hover:text-white'
              }`}
            >
              {r === 'ALL' ? 'ALL' : `★ ${r}`}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        {filteredReviews.length === 0 ? (
          <div className="bg-hud-card border border-hud-border/80 p-12 rounded-xl text-center space-y-4 hud-bracket">
            <MessageSquare className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="font-display font-bold text-lg text-slate-300 uppercase">
              {totalReviews === 0 ? 'NO REVIEWS YET' : 'NO MATCHING REVIEWS'}
            </h3>
            <p className="text-xs text-slate-500 font-mono max-w-md mx-auto">
              {totalReviews === 0
                ? 'Be the first to share your experience with Rottweiler boxing gloves. Your feedback helps the community!'
                : 'Try adjusting your filter to see more reviews.'}
            </p>
            {totalReviews === 0 && (
              <button
                onClick={() => {
                  soundManager.playClick();
                  setIsFormOpen(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3 bg-[#E63946] hover:bg-[#FF2A3B] text-white font-display font-bold text-xs tracking-wider uppercase clip-tactical shadow-hud-red mx-auto flex items-center space-x-2 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>WRITE THE FIRST REVIEW</span>
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredReviews.map((review) => (
              <div
                key={review.id}
                className="bg-hud-card border border-hud-border/80 p-6 rounded-xl space-y-4 hud-bracket flex flex-col justify-between"
              >
                <div>
                  {/* Header */}
                  <div className="flex items-start justify-between border-b border-hud-border/60 pb-3">
                    <div>
                      <div className="font-display font-bold text-slate-100 text-sm">
                        {review.author}
                      </div>
                      <div className="font-mono text-[10px] text-slate-400 mt-0.5">
                        {review.location} • {review.date}
                      </div>
                    </div>
                    <div className="flex items-center space-x-0.5">
                      {[1, 2, 3, 4, 5].map(s => (
                        <Star
                          key={s}
                          className={`w-3.5 h-3.5 ${s <= review.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Title & Equipment */}
                  <div className="mt-3">
                    <h4 className="font-display font-black text-sm text-slate-200 uppercase tracking-wide">
                      {review.title}
                    </h4>
                    <span className="inline-block font-mono text-[10px] text-[#06B6D4] bg-[#06B6D4]/10 px-2 py-0.5 rounded mt-1 border border-[#06B6D4]/20">
                      {review.equipmentUsed}
                    </span>
                  </div>

                  {/* Review Content */}
                  <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                    "{review.content}"
                  </p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-hud-border/60 pt-3 mt-4 text-xs font-mono">
                  <div className="flex items-center space-x-1.5 text-emerald-400 font-bold">
                    <ShieldCheck className="w-4 h-4" />
                    <span>VERIFIED BUYER</span>
                  </div>
                  <button
                    onClick={() => handleUpvote(review.id)}
                    className={`flex items-center space-x-1 transition-colors bg-hud-panel px-2.5 py-1 rounded border border-hud-border ${
                      sessionStorage.getItem(`upvoted_${review.id}`)
                        ? 'text-[#E63946]'
                        : 'text-slate-400 hover:text-[#E63946]'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>HELPFUL ({review.helpfulCount})</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ReviewsPage;
