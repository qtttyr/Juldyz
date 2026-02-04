import RegisterForm from "@/components/auth/RegisterForm";
import StarField from "@/components/auth/StarField";

export default function Register() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-[#0a0e27] via-[#1a1f3a] to-[#0a0e27]">
      {/* Animated Star Field */}
      <StarField />

      {/* Nebula Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large nebula */}
        <div className="absolute top-0 right-1/4 w-[800px] h-[800px] bg-gradient-radial from-pink-500/20 via-purple-500/10 to-transparent rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: "8s" }}></div>
        
        {/* Medium nebula */}
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-gradient-radial from-yellow-500/20 via-orange-500/10 to-transparent rounded-full blur-3xl animate-pulse"
             style={{ animationDuration: "12s", animationDelay: "2s" }}></div>
        
        {/* Small accent */}
        <div className="absolute bottom-1/3 right-1/3 w-[400px] h-[400px] bg-gradient-radial from-cyan-500/15 to-transparent rounded-full blur-2xl animate-pulse"
             style={{ animationDuration: "10s", animationDelay: "4s" }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-12">
        <div className="w-full max-w-md">
          <RegisterForm />
        </div>
      </div>

      {/* Shooting stars effect */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-shoot"
            style={{
              top: `${20 + i * 30}%`,
              right: `${10 + i * 25}%`,
              animationDelay: `${i * 2}s`,
              animationDuration: "3s",
            }}
          >
            <div className="absolute w-20 h-0.5 bg-gradient-to-l from-transparent via-white to-transparent opacity-60 translate-x-1/2 top-1/2 -translate-y-1/2"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
