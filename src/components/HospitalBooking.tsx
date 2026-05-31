import React, { useState } from "react";
import { Search, MapPin, Calendar as CalendarIcon, Clock, Star, ArrowLeft, Check, Compass, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  location: string;
  rating: number;
  experience: number;
  avatarColor: string;
  avatarEmoji: string;
}

const doctorsData: Doctor[] = [
  {
    id: "dr-ananya",
    name: "Dr. Ananya Sen",
    specialization: "Clinical Psychologist & CBT Specialist",
    location: "Kolkata Wellness Center",
    rating: 4.9,
    experience: 12,
    avatarColor: "from-pink-200 to-rose-300",
    avatarEmoji: "👩‍⚕️",
  },
  {
    id: "dr-rahul",
    name: "Dr. Rahul Mehta",
    specialization: "Neuropsychiatrist",
    location: "Mumbai Neuro Care",
    rating: 4.8,
    experience: 15,
    avatarColor: "from-blue-200 to-indigo-300",
    avatarEmoji: "👨‍⚕️",
  },
  {
    id: "dr-sara",
    name: "Dr. Sara Alvi",
    specialization: "Family Therapist & Counselor",
    location: "Delhi Mind Space",
    rating: 4.9,
    experience: 9,
    avatarColor: "from-purple-200 to-violet-300",
    avatarEmoji: "👩‍⚕️",
  },
  {
    id: "dr-karan",
    name: "Dr. Karan Joseph",
    specialization: "Child & Adolescent Psychiatrist",
    location: "Bangalore Healing Minds",
    rating: 4.7,
    experience: 11,
    avatarColor: "from-teal-200 to-emerald-300",
    avatarEmoji: "👨‍⚕️",
  },
];

interface HospitalBookingProps {
  onBack: () => void;
}

export const HospitalBooking: React.FC<HospitalBookingProps> = ({ onBack }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const specialties = ["All", "Psychologist", "Psychiatrist", "Counselor"];
  const dates = ["Mon, Jun 1", "Tue, Jun 2", "Wed, Jun 3", "Thu, Jun 4", "Fri, Jun 5"];
  const timeSlots = ["09:00 AM", "10:30 AM", "12:00 PM", "02:30 PM", "04:00 PM", "05:30 PM"];

  const filteredDoctors = doctorsData.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty =
      selectedSpecialty === "All" ||
      doc.specialization.toLowerCase().includes(selectedSpecialty.toLowerCase());
    return matchesSearch && matchesSpecialty;
  });

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) return;
    setBookingConfirmed(true);
  };

  const resetBooking = () => {
    setSelectedDoctor(null);
    setSelectedDate("");
    setSelectedTime("");
    setBookingConfirmed(false);
  };

  return (
    <div className="w-full h-full flex flex-col bg-background font-sans p-4 relative overflow-y-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={selectedDoctor ? () => setSelectedDoctor(null) : onBack}
          className="p-2 rounded-full hover:bg-muted text-foreground transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h2 className="text-xl font-bold text-foreground">
          {selectedDoctor ? "Book Appointment" : "Consult Experts"}
        </h2>
      </div>

      {!selectedDoctor ? (
        <>
          {/* Search bar */}
          <div className="relative flex items-center mb-4">
            <Search className="absolute left-3.5 text-muted-foreground w-4 h-4" />
            <Input
              type="text"
              placeholder="Search doctor, hospital..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-11 rounded-2xl bg-white/60 dark:bg-slate-900/60 border-white/20 dark:border-white/5"
            />
          </div>

          {/* Specialties filter */}
          <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-none">
            {specialties.map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedSpecialty(spec)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all border-none ${
                  selectedSpecialty === spec
                    ? "bg-primary text-white shadow-sm"
                    : "bg-white/50 dark:bg-slate-900/50 text-muted-foreground hover:bg-white/80 dark:hover:bg-slate-900/80"
                }`}
              >
                {spec}
              </button>
            ))}
          </div>

          {/* Doctor profiles list */}
          <div className="space-y-3.5">
            {filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                className="glass-card p-4 rounded-[24px] flex gap-3.5 transition-all hover:scale-[1.01]"
              >
                {/* 3D-styled Avatar */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${doc.avatarColor} flex items-center justify-center text-3xl shadow-sm shrink-0`}>
                  {doc.avatarEmoji}
                </div>

                {/* Doctor Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h3 className="font-bold text-sm text-foreground truncate">{doc.name}</h3>
                    <div className="flex items-center gap-0.5 text-xs text-amber-500 shrink-0">
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      <span>{doc.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-primary font-medium mt-0.5">{doc.specialization}</p>
                  
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-2">
                    <MapPin className="w-3 h-3 text-red-400" />
                    <span className="truncate">{doc.location}</span>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-muted/50">
                    <span className="text-[10px] font-semibold text-muted-foreground">
                      {doc.experience} Years Exp.
                    </span>
                    <Button
                      size="sm"
                      onClick={() => setSelectedDoctor(doc)}
                      className="h-8 rounded-xl px-4 bg-gradient-to-r from-primary to-accent text-white text-[11px] font-bold shadow-sm border-none"
                    >
                      Book Now
                    </Button>
                  </div>
                </div>
              </div>
            ))}

            {filteredDoctors.length === 0 && (
              <div className="text-center py-12 text-muted-foreground text-xs">
                No healthcare professionals match your search.
              </div>
            )}
          </div>
        </>
      ) : (
        /* Booking calendar flow */
        <div className="space-y-4">
          {/* Mini doctor card */}
          <div className="glass-card p-3 rounded-2xl flex gap-3 items-center">
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${selectedDoctor.avatarColor} flex items-center justify-center text-2xl shadow-sm shrink-0`}>
              {selectedDoctor.avatarEmoji}
            </div>
            <div>
              <h3 className="font-bold text-xs text-foreground">{selectedDoctor.name}</h3>
              <p className="text-[10px] text-primary font-medium">{selectedDoctor.specialization}</p>
            </div>
          </div>

          {/* Date Picker */}
          <div>
            <h4 className="text-xs font-bold text-muted-foreground mb-2 flex items-center gap-1">
              <CalendarIcon className="w-3.5 h-3.5 text-primary" /> Select Date
            </h4>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {dates.map((date) => (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={`px-3 py-2.5 rounded-xl border-none flex flex-col items-center gap-1.5 transition-all text-xs font-bold ${
                    selectedDate === date
                      ? "bg-primary text-white shadow-sm"
                      : "bg-white/50 dark:bg-slate-900/50 text-muted-foreground"
                  }`}
                >
                  <span className="text-[9px] uppercase tracking-wider opacity-85">
                    {date.split(",")[0]}
                  </span>
                  <span>{date.split(",")[1]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Time Picker */}
          <div>
            <h4 className="text-xs font-bold text-muted-foreground mb-2 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-primary" /> Select Time Slot
            </h4>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((slot) => (
                <button
                  key={slot}
                  onClick={() => setSelectedTime(slot)}
                  className={`py-2 rounded-xl text-[10px] font-bold border-none transition-all text-center ${
                    selectedTime === slot
                      ? "bg-primary text-white shadow-sm"
                      : "bg-white/50 dark:bg-slate-900/50 text-muted-foreground"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Confirm Button */}
          <Button
            onClick={handleBooking}
            disabled={!selectedDate || !selectedTime}
            className="w-full py-5 rounded-2xl bg-gradient-to-r from-primary via-secondary to-accent text-white font-bold text-xs shadow-layered border-none mt-4"
          >
            Confirm Appointment
          </Button>

          {/* Info Card */}
          <div className="p-3 bg-blue-50/50 dark:bg-slate-900/50 rounded-2xl border border-blue-100/50 dark:border-slate-800 flex gap-2.5 items-start">
            <Stethoscope className="w-4.5 h-4.5 text-blue-500 shrink-0 mt-0.5" />
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              Upon confirmation, you will receive an SMS token with booking credentials. The consultation will take place inside the Happyshaa video channel or hospital cabin.
            </p>
          </div>
        </div>
      )}

      {/* Success Modal Overlay */}
      {bookingConfirmed && (
        <div className="absolute inset-0 bg-background/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-8 animate-in fade-in duration-300">
          <div className="relative flex flex-col items-center max-w-xs text-center">
            {/* Animated Check */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-500 text-white flex items-center justify-center shadow-lg animate-bounce mb-6">
              <Check className="w-10 h-10" />
            </div>

            <h3 className="text-xl font-bold text-foreground">Appointment Confirmed!</h3>
            <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
              Your appointment with <span className="font-bold text-foreground">{selectedDoctor?.name}</span> is scheduled successfully.
            </p>

            {/* Receipt Box */}
            <div className="w-full glass-card p-4 rounded-[20px] my-5 text-left space-y-2 text-xs border border-white/20">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Doctor:</span>
                <span className="font-semibold text-foreground">{selectedDoctor?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date:</span>
                <span className="font-semibold text-foreground">{selectedDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Time:</span>
                <span className="font-semibold text-foreground">{selectedTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Location:</span>
                <span className="font-semibold text-primary truncate max-w-[120px]">{selectedDoctor?.location}</span>
              </div>
            </div>

            <Button
              onClick={resetBooking}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-bold text-xs border-none shadow-sm"
            >
              Done
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};
