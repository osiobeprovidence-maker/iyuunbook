import React, { useState, useEffect } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, MapPin, Star, Calendar as CalendarIcon, Clock, ChevronLeft, MessageSquare } from "lucide-react";
import { MOCK_PROVIDERS, Service, Review } from "@/src/data/mock";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";

export default function ProviderProfile() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const serviceIdParam = searchParams.get("service");
  
  const initialProvider = MOCK_PROVIDERS.find(p => p.id === id);
  const [provider, setProvider] = useState(initialProvider);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [step, setStep] = useState<"services" | "calendar" | "checkout">("services");

  // Review form state
  const [newReviewText, setNewReviewText] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [showReviewForm, setShowReviewForm] = useState(false);

  useEffect(() => {
    if (provider && serviceIdParam) {
      const service = provider.services.find(s => s.id === serviceIdParam);
      if (service) {
        setSelectedService(service);
        setStep("calendar");
      }
    }
  }, [provider, serviceIdParam]);

  if (!provider) {
    return <div className="p-12 text-center">Provider not found</div>;
  }

  const handleSelectService = (service: Service) => {
    setSelectedService(service);
    setStep("calendar");
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewText.trim()) return;

    const newReview: Review = {
      id: `r${Date.now()}`,
      authorName: "You",
      rating: newReviewRating,
      text: newReviewText,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      avatarUrl: "https://picsum.photos/seed/you/100/100"
    };

    const newReviewsList = [newReview, ...provider.reviewsList];
    const newAverageRating = newReviewsList.reduce((acc, r) => acc + r.rating, 0) / newReviewsList.length;

    setProvider({
      ...provider,
      reviewsList: newReviewsList,
      reviewCount: provider.reviewCount + 1,
      rating: Number(newAverageRating.toFixed(1))
    });

    setNewReviewText("");
    setNewReviewRating(5);
    setShowReviewForm(false);
  };

  return (
    <div className="min-h-screen bg-zinc-50 pb-24">
      {/* Cover Image */}
      <div className="h-64 md:h-80 w-full relative">
        <img 
          src={provider.imageUrl} 
          alt={provider.name}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 container mx-auto max-w-4xl">
          <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 text-sm font-medium transition-colors">
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Lookbook
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">{provider.name}</h1>
                {provider.isVerified && (
                  <Badge variant="verified" className="bg-emerald-500/20 text-emerald-100 border-emerald-500/30 backdrop-blur-md">
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                    Verified
                  </Badge>
                )}
              </div>
              <p className="text-zinc-200 text-lg md:text-xl font-medium">{provider.category}</p>
            </div>
            
            <div className="flex items-center gap-4 text-white">
              <div className="flex items-center gap-1.5">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold text-lg">{provider.rating}</span>
                <span className="text-zinc-300 text-sm">({provider.reviewCount})</span>
              </div>
              <div className="flex items-center gap-1.5 text-zinc-300">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{provider.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Left Column: Bio & Info */}
          <div className="md:col-span-1 space-y-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">About</h3>
              <p className="text-zinc-600 leading-relaxed">{provider.bio}</p>
            </div>

            {provider.skills && provider.skills.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-3">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {provider.skills.map((skill, idx) => (
                    <Badge key={idx} variant="secondary" className="font-normal">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            
            <div className="p-6 bg-white rounded-3xl border border-zinc-200 shadow-sm">
              <h3 className="font-semibold mb-4">Trust & Safety</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <div>
                    <p className="font-medium">Identity Verified</p>
                    <p className="text-zinc-500">KYC check completed</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <div>
                    <p className="font-medium">Proof of Life</p>
                    <p className="text-zinc-500">Recent activity confirmed</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Reviews Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Reviews ({provider.reviewCount})</h3>
                <Button variant="ghost" size="sm" onClick={() => setShowReviewForm(!showReviewForm)}>
                  Leave a review
                </Button>
              </div>

              {showReviewForm && (
                <form onSubmit={handleSubmitReview} className="mb-6 p-4 bg-white rounded-2xl border border-zinc-200 shadow-sm">
                  <div className="mb-3">
                    <label className="block text-sm font-medium mb-1">Rating</label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReviewRating(star)}
                          className="focus:outline-none"
                        >
                          <Star className={`w-6 h-6 ${star <= newReviewRating ? 'fill-yellow-400 text-yellow-400' : 'text-zinc-300'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="block text-sm font-medium mb-1">Review</label>
                    <textarea 
                      value={newReviewText}
                      onChange={(e) => setNewReviewText(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950 text-sm"
                      rows={3}
                      placeholder="Share your experience..."
                      required
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button type="button" variant="ghost" size="sm" onClick={() => setShowReviewForm(false)}>Cancel</Button>
                    <Button type="submit" size="sm">Submit</Button>
                  </div>
                </form>
              )}

              <div className="space-y-4">
                {provider.reviewsList && provider.reviewsList.length > 0 ? (
                  provider.reviewsList.map((review) => (
                    <div key={review.id} className="p-4 bg-white rounded-2xl border border-zinc-100 shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={review.avatarUrl} />
                            <AvatarFallback>{review.authorName.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-semibold">{review.authorName}</p>
                            <p className="text-xs text-zinc-500">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs font-medium">{review.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-zinc-600">{review.text}</p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6 bg-zinc-100/50 rounded-2xl border border-zinc-100">
                    <MessageSquare className="w-8 h-8 text-zinc-300 mx-auto mb-2" />
                    <p className="text-sm text-zinc-500">No reviews yet.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Booking Engine */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden sticky top-24">
              
              {/* Stepper Header */}
              <div className="flex border-b border-zinc-100">
                <button 
                  onClick={() => setStep("services")}
                  className={`flex-1 py-4 text-sm font-medium text-center border-b-2 transition-colors ${step === "services" ? "border-zinc-950 text-zinc-950" : "border-transparent text-zinc-400 hover:text-zinc-600"}`}
                >
                  1. Service
                </button>
                <button 
                  disabled={!selectedService}
                  onClick={() => selectedService && setStep("calendar")}
                  className={`flex-1 py-4 text-sm font-medium text-center border-b-2 transition-colors ${step === "calendar" ? "border-zinc-950 text-zinc-950" : "border-transparent text-zinc-400 hover:text-zinc-600"} disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  2. Time
                </button>
                <button 
                  disabled={step !== "checkout"}
                  className={`flex-1 py-4 text-sm font-medium text-center border-b-2 transition-colors ${step === "checkout" ? "border-zinc-950 text-zinc-950" : "border-transparent text-zinc-400 hover:text-zinc-600"} disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  3. Confirm
                </button>
              </div>

              <div className="p-6 md:p-8">
                {step === "services" && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-semibold mb-6">Select a service</h2>
                    {provider.services.map((service) => (
                      <div 
                        key={service.id}
                        onClick={() => handleSelectService(service)}
                        className="group p-5 rounded-2xl border border-zinc-200 hover:border-zinc-950 hover:shadow-md transition-all cursor-pointer flex justify-between items-center"
                      >
                        <div>
                          <h4 className="font-semibold text-lg">{service.name}</h4>
                          <p className="text-zinc-500 text-sm mt-1">{service.description}</p>
                          <div className="flex items-center gap-4 mt-3 text-sm font-medium text-zinc-600">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {service.duration} min
                            </span>
                            <span className="text-zinc-950">${service.price}</span>
                          </div>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-zinc-100 group-hover:bg-zinc-950 group-hover:text-white flex items-center justify-center transition-colors">
                          <ChevronLeft className="w-4 h-4 rotate-180" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {step === "calendar" && selectedService && (
                  <div>
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-100">
                      <div>
                        <h2 className="text-xl font-semibold">Select a time</h2>
                        <p className="text-sm text-zinc-500 mt-1">{selectedService.name} • {selectedService.duration} min</p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => setStep("services")}>Change</Button>
                    </div>
                    
                    {/* Mock Calendar UI */}
                    <div className="grid grid-cols-7 gap-2 mb-6 text-center">
                      {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                        <div key={i} className="text-xs font-medium text-zinc-400 py-2">{d}</div>
                      ))}
                      {Array.from({ length: 31 }).map((_, i) => {
                        const isPast = i < 15;
                        const isToday = i === 15;
                        const isSelected = i === 18;
                        return (
                          <div 
                            key={i} 
                            className={`
                              aspect-square flex items-center justify-center rounded-full text-sm
                              ${isPast ? 'text-zinc-300 cursor-not-allowed' : 'cursor-pointer hover:bg-zinc-100'}
                              ${isToday ? 'bg-zinc-100 font-bold' : ''}
                              ${isSelected ? 'bg-zinc-950 text-white hover:bg-zinc-900' : ''}
                            `}
                          >
                            {i + 1}
                          </div>
                        )
                      })}
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-medium text-sm">Available times on selected date</h3>
                      <div className="grid grid-cols-3 gap-3">
                        {['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'].map((time, i) => (
                          <button 
                            key={i}
                            onClick={() => setStep("checkout")}
                            className="py-2.5 rounded-xl border border-zinc-200 text-sm font-medium hover:border-zinc-950 hover:bg-zinc-50 transition-colors"
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === "checkout" && selectedService && (
                  <div>
                    <h2 className="text-xl font-semibold mb-6">Confirm booking</h2>
                    
                    <div className="bg-zinc-50 rounded-2xl p-5 mb-8">
                      <div className="flex justify-between items-start mb-4 pb-4 border-b border-zinc-200">
                        <div>
                          <h4 className="font-semibold">{selectedService.name}</h4>
                          <p className="text-sm text-zinc-500 mt-1">with {provider.name}</p>
                        </div>
                        <span className="font-semibold">${selectedService.price}</span>
                      </div>
                      
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center gap-3 text-zinc-600">
                          <CalendarIcon className="w-4 h-4" />
                          <span>Thursday, Oct 19, 2026</span>
                        </div>
                        <div className="flex items-center gap-3 text-zinc-600">
                          <Clock className="w-4 h-4" />
                          <span>02:00 PM ({selectedService.duration} min)</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4 mb-8">
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Your Name</label>
                        <input type="text" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" placeholder="Jane Doe" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Email</label>
                        <input type="email" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-950" placeholder="jane@example.com" />
                      </div>
                    </div>

                    <Button className="w-full h-12 text-base rounded-xl" onClick={() => alert("Booking confirmed!")}>
                      Confirm & Pay ${selectedService.price}
                    </Button>
                    <p className="text-center text-xs text-zinc-500 mt-4">
                      You won't be charged until the provider confirms.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

