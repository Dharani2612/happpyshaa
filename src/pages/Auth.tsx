import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { MobileAppFrame } from "@/components/MobileAppFrame";
import { LoginSignup } from "@/components/LoginSignup";

export default function Auth() {
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  // Sync dark mode class on html tag
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // If user is already logged in, redirect them
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        navigate("/");
      }
    });
  }, [navigate]);

  const handleLoginSuccess = () => {
    navigate("/");
  };

  return (
    <MobileAppFrame darkMode={darkMode} setDarkMode={setDarkMode} moodTheme="calm">
      <div className="w-full h-full flex flex-col justify-center items-center bg-background overflow-hidden">
        <LoginSignup onLoginSuccess={handleLoginSuccess} />
      </div>
    </MobileAppFrame>
  );
}
