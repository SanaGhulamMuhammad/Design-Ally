import React, { useEffect, useState } from 'react';

export default function ContactUs() {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (submitStatus) setSubmitStatus(null);
  };

  // Generate days for current month
  const getDaysInMonth = (year, month) => {
    const days = [];
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startingDayOfWeek = firstDay.getDay(); // 0 = Sunday
    
    // Add empty spaces for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add all days of the month
    for (let i = 1; i <= lastDay.getDate(); i++) {
      const date = new Date(year, month, i);
      days.push({
        date: date,
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        dateNum: date.getDate(),
        month: date.toLocaleDateString('en-US', { month: 'short' }),
        fullDate: date.toISOString().split('T')[0],
        isToday: date.toDateString() === new Date().toDateString()
      });
    }
    
    return days;
  };

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const daysInMonth = getDaysInMonth(year, month);

  // Navigate months
  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
    setSelectedDate(''); // Reset selected date when changing month
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
    setSelectedDate(''); // Reset selected date when changing month
  };

  const goToToday = () => {
    setCurrentMonth(new Date());
    setSelectedDate('');
  };

  const timeSlots = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedDate || !selectedTime || !formData.name.trim() || !formData.email.trim() || !formData.project.trim()) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      setSelectedDate('');
      setSelectedTime('');
      setFormData({ name: '', email: '', project: '' });
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center px-[10%] py-20">
      <div className="max-w-[1200px] mx-auto w-full mt-16">
        
        {/* Hero Section */}
        <div className="mb-32">
          <h2 className="text-[5vw] leading-[1.1] tracking-tighter font-light text-white">
            Let's talk about your idea. <br />
            <span className="font-serif opacity-70">Or let's build it.</span>
          </h2>
          <p className="text-lg md:text-xl font-light text-white/70 mt-6 max-w-2xl">
            Book a free discovery call for your app, CRM, ERP, dashboard, or automation project.
          </p>
        </div>

        {/* Main Booking Section */}
        <div className="grid lg:grid-cols-3 gap-16 mt-8">
          
          {/* Left - Company Info */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h3 className="text-2xl font-light tracking-tight text-white">Design Ally Studio</h3>
              <p className="text-sm uppercase tracking-[0.2em] text-white/40 mt-2">30-minute meeting</p>
            </div>
            
            <p className="text-sm text-white/70 leading-relaxed">
              Share what you want to build. We will map the business problem, suggest a practical product path, and outline the next steps.
            </p>
            
            <div className="space-y-3 text-sm text-white/60">
              <p className="flex items-center gap-2">⏱ 30 min</p>
              <p className="flex items-center gap-2">📹 Google Meet</p>
              <p className="flex items-center gap-2">🌍 Remote call, worldwide</p>
              <p className="flex items-center gap-2">✉️ hello@designally.com</p>
            </div>

            {/* Booking Details */}
            <div className="border-t border-white/10 pt-6 mt-8">
              <h4 className="text-sm uppercase tracking-[0.2em] text-white/40 mb-4">Booking Details</h4>
              <div className="text-sm">
                <p className="text-white/60">First meeting</p>
                {selectedDate && selectedTime ? (
                  <>
                    <p className="font-light text-xl text-white mt-1">
                      {new Date(selectedDate).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        day: 'numeric', 
                        month: 'long', 
                        year: 'numeric' 
                      })}
                    </p>
                    <p className="text-white/60 mt-1">{selectedTime} Asia/Karachi</p>
                  </>
                ) : (
                  <>
                    <p className="font-light text-xl text-white/40 mt-1">Select a date & time</p>
                    <p className="text-white/40 mt-1">--:-- Asia/Karachi</p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right - Calendar & Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-10">
              
              {/* Calendar - Date Selection */}
              <div>
                <div className="flex justify-between items-center mb-5">
                  <h4 className="text-sm uppercase tracking-[0.2em] text-white/40">Select Date</h4>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={goToPreviousMonth}
                      className="px-3 py-1 text-sm bg-white/5 hover:bg-white/10 rounded-lg transition-all"
                    >
                      ←
                    </button>
                    <span className="text-sm font-light px-3 py-1">
                      {monthNames[month]} {year}
                    </span>
                    <button
                      type="button"
                      onClick={goToNextMonth}
                      className="px-3 py-1 text-sm bg-white/5 hover:bg-white/10 rounded-lg transition-all"
                    >
                      →
                    </button>
                    <button
                      type="button"
                      onClick={goToToday}
                      className="px-3 py-1 text-xs bg-white/5 hover:bg-white/10 rounded-lg transition-all text-white/60"
                    >
                      Today
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-7 gap-2">
                  {/* Day headers */}
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => (
                    <div key={i} className="text-center text-xs text-white/30 py-2">
                      {day}
                    </div>
                  ))}
                  
                  {/* Calendar days */}
                  {daysInMonth.map((day, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => day && setSelectedDate(day.fullDate)}
                      disabled={!day}
                      className={`p-3 text-center rounded-xl transition-all duration-300 ${
                        !day ? 'invisible' :
                        selectedDate === day?.fullDate
                          ? 'bg-white text-black shadow-lg shadow-white/20 scale-105'
                          : day?.isToday
                          ? 'border-2 border-white/40 bg-white/5'
                          : 'bg-white/5 hover:bg-white/10 border-2 border-transparent hover:border-white/20'
                      }`}
                    >
                      <div className={`text-xs ${selectedDate === day?.fullDate ? 'text-black/60' : 'text-white/40'}`}>
                        {day?.day}
                      </div>
                      <div className={`text-2xl font-light ${selectedDate === day?.fullDate ? 'text-black' : 'text-white'}`}>
                        {day?.dateNum}
                      </div>
                      <div className={`text-xs ${selectedDate === day?.fullDate ? 'text-black/60' : 'text-white/40'}`}>
                        {day?.month}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Selection */}
              <div>
                <h4 className="text-sm uppercase tracking-[0.2em] text-white/40 mb-5">Select Time</h4>
                <div className="grid grid-cols-4 gap-3">
                  {timeSlots.map((time, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`py-3 px-4 text-center rounded-xl transition-all duration-300 text-sm ${
                        selectedTime === time
                          ? 'bg-white text-black shadow-lg shadow-white/20 scale-105'
                          : 'bg-white/5 hover:bg-white/10 border-2 border-transparent hover:border-white/20 text-white/70 hover:text-white'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Fields */}
              <div className="space-y-6 mt-10">
                <h4 className="text-sm uppercase tracking-[0.2em] text-white/40">Enter Details</h4>
                
                <div>
                  <label className="block text-sm text-white/60 mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Jane Doe"
                    className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-white transition-all text-lg text-white placeholder:text-white/30"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/60 mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="jane@company.com"
                    className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-white transition-all text-lg text-white placeholder:text-white/30"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/60 mb-2">What are you building?</label>
                  <textarea
                    name="project"
                    value={formData.project}
                    onChange={handleInputChange}
                    rows="3"
                    placeholder="Tell us about your app, CRM, ERP, dashboard, or automation idea."
                    className="w-full bg-transparent border-b border-white/20 py-3 outline-none focus:border-white transition-all text-lg text-white placeholder:text-white/30 resize-none"
                  />
                </div>
              </div>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="text-green-400 text-sm animate-fadeIn bg-green-400/10 px-4 py-3 rounded-lg border border-green-400/20">
                  ✓ You'll receive a calendar invite and meeting link after submission.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="text-red-400 text-sm animate-fadeIn bg-red-400/10 px-4 py-3 rounded-lg border border-red-400/20">
                  ⚠ Please select date, time and fill all fields.
                </div>
              )}

              {/* Schedule Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-white/5 border-2 border-white/20 hover:bg-white hover:text-black transition-all duration-500 text-sm uppercase tracking-[0.3em] rounded-xl font-medium"
              >
                {isSubmitting ? 'Scheduling...' : 'Schedule Call'}
              </button>

              <p className="text-xs text-white/30 text-center">
                You'll receive a calendar invite and meeting link after submission.
              </p>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </section>
  );
}