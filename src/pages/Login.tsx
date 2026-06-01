import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LoginProps {
  onLogin: () => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('parent@bci-schools.com');
  const [password, setPassword] = useState('password123');
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 800);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-teal-900 via-emerald-900 to-teal-950">
      {/* Animated background shapes */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-teal-500/10 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[30%] right-[20%] w-72 h-72 rounded-full bg-teal-400/5 blur-2xl"
      />

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-white/10"
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${10 + Math.random() * 80}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Main glass card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl shadow-black/30">
          {/* Inner glow at top */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-teal-400/50 to-transparent" />

          <div className="relative p-5 sm:p-6">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex justify-center mb-4"
            >
              <div className="relative">
                <img
                  src="/bcis-logo.jpg"
                  alt="BCI Schools Logo"
                  className="w-64 h-auto rounded-2xl shadow-xl"
                />
              </div>
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center mb-4"
            >
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Welcome to BCI
              </h1>
              <div className="flex items-center justify-center gap-2 text-teal-200/80">
                <Sparkles className="w-4 h-4" />
                <p className="text-sm">Parent Portal</p>
                <Sparkles className="w-4 h-4" />
              </div>
            </motion.div>

            {/* Form */}
            <motion.form
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              onSubmit={handleSubmit}
              className="space-y-3"
            >
              {/* Email field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80 ml-1">Email</label>
                <div
                  className={cn(
                    'relative flex items-center rounded-2xl border bg-white/5 backdrop-blur-sm transition-all duration-300',
                    focusedField === 'email'
                      ? 'border-teal-400/50 shadow-lg shadow-teal-500/10 bg-white/10'
                      : 'border-white/10 hover:border-white/20'
                  )}
                >
                  <Mail className="w-5 h-5 text-teal-300/60 ml-4 shrink-0" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="parent@example.com"
                    className="w-full bg-transparent px-4 py-2.5 text-white placeholder:text-white/30 outline-none text-sm"
                    required
                  />
                </div>
              </div>

              {/* Password field */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80 ml-1">Password</label>
                <div
                  className={cn(
                    'relative flex items-center rounded-2xl border bg-white/5 backdrop-blur-sm transition-all duration-300',
                    focusedField === 'password'
                      ? 'border-teal-400/50 shadow-lg shadow-teal-500/10 bg-white/10'
                      : 'border-white/10 hover:border-white/20'
                  )}
                >
                  <Lock className="w-5 h-5 text-teal-300/60 ml-4 shrink-0" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Enter your password"
                    className="w-full bg-transparent px-4 py-2.5 text-white placeholder:text-white/30 outline-none text-sm"
                    required
                  />
                </div>
              </div>

              {/* Remember me + Forgot password */}
              <div className="flex items-center justify-between px-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded-lg border-white/20 bg-white/5 text-teal-500 focus:ring-teal-400/30" />
                  <span className="text-sm text-white/60 group-hover:text-white/80 transition-colors">Remember me</span>
                </label>
                <button type="button" className="text-sm text-teal-300/70 hover:text-teal-300 transition-colors">
                  Forgot password?
                </button>
              </div>

              {/* Submit button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="w-full relative overflow-hidden rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold py-2.5 shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full mx-auto"
                  />
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Sign In <ArrowRight className="w-4 h-4" />
                  </span>
                )}
              </motion.button>
            </motion.form>

            {/* Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-4 pt-3 border-t border-white/10 text-center"
            >
              <p className="text-sm text-white/40">
                Parent Portal v1.0 · BCI School
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
