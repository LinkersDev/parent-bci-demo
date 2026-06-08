import { motion } from 'framer-motion';
import { Bus, Phone, User, MapPin, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { busInfo } from '@/data/mockData';

export function BusInfo() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-3xl font-bold tracking-tight">Bus Information</h1>
      </div>

      {/* Status Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl sm:rounded-[2rem] bg-gradient-to-br from-teal-500 to-emerald-600 p-4 sm:p-6 text-white shadow-xl shadow-teal-500/20"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/[0.05] rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="flex flex-col lg:flex-row lg:items-center gap-6 relative">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Bus className="w-7 h-7" />
            </div>
            <div>
              <p className="text-lg font-bold">{busInfo.busNumber}</p>
              <p className="text-emerald-100 text-sm">Hargeisa, Somaliland</p>
            </div>
          </div>
          <div className="flex-1 lg:flex lg:justify-end">
            <Badge className="bg-white/20 text-white border-0 backdrop-blur-sm text-sm px-4 py-2 w-fit">
              {busInfo.statusLabel}
            </Badge>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
        {/* Driver Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="h-full border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <User className="w-5 h-5 text-teal-500" />
                Driver
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src={busInfo.driver.photoUrl}
                  alt={busInfo.driver.name}
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl object-cover shadow-lg"
                />
                <div>
                  <p className="font-semibold text-sm">{busInfo.driver.name}</p>
                  <p className="text-xs text-muted-foreground">{busInfo.driver.experience}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span className="text-xs font-medium">{busInfo.driver.rating}</span>
                  </div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">License</span>
                  <span className="font-medium">{busInfo.driver.license}</span>
                </div>
              </div>
              <a
                href={`tel:${busInfo.driver.phone}`}
                className="flex items-center gap-2 p-3 rounded-xl bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-300 text-xs font-medium hover:bg-teal-100 transition-colors"
              >
                <Phone className="w-4 h-4" /> {busInfo.driver.phone}
              </a>
            </CardContent>
          </Card>
        </motion.div>

        {/* Bus Assistant Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card className="h-full border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <User className="w-5 h-5 text-emerald-500" />
                Bus Assistant
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src={busInfo.assistant.photoUrl}
                  alt={busInfo.assistant.name}
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl object-cover shadow-lg"
                />
                <div>
                  <p className="font-semibold text-sm">{busInfo.assistant.name}</p>
                  <p className="text-xs text-muted-foreground">{busInfo.assistant.role}</p>
                  <p className="text-xs text-muted-foreground mt-1">{busInfo.assistant.experience}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-start justify-between">
                  <span className="text-muted-foreground">Role</span>
                  <span className="font-medium text-right">{busInfo.assistant.role}</span>
                </div>
              </div>
              <a
                href={`tel:${busInfo.assistant.phone}`}
                className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-300 text-xs font-medium hover:bg-emerald-100 transition-colors"
              >
                <Phone className="w-4 h-4" /> {busInfo.assistant.phone}
              </a>
            </CardContent>
          </Card>
        </motion.div>

        {/* Bus Details Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="h-full border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Bus className="w-5 h-5 text-amber-500" />
                Bus Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center p-3 rounded-xl bg-muted/30">
                  <span className="text-muted-foreground">Bus Number</span>
                  <span className="font-medium">{busInfo.busNumber}</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl bg-muted/30">
                  <span className="text-muted-foreground">Plate Number</span>
                  <span className="font-medium text-teal-600 dark:text-teal-400">{busInfo.plateNumber}</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl bg-muted/30">
                  <span className="text-muted-foreground">Route</span>
                  <span className="font-medium">{busInfo.route}</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl bg-muted/30">
                  <span className="text-muted-foreground">Location</span>
                  <span className="font-medium text-right text-xs">{busInfo.currentLocation}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Bus Stops */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <Card className="border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-rose-500" />
              Bus Route
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="flex-1 flex items-center gap-3 p-4 rounded-xl bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800">
                <div className="w-9 h-9 rounded-full bg-teal-500 text-white flex items-center justify-center font-bold text-sm shrink-0">A</div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-teal-600 dark:text-teal-400 mb-0.5">Starts From</p>
                  <p className="font-medium text-sm">{busInfo.stops[0].location}</p>
                </div>
              </div>
              <div className="text-muted-foreground font-bold text-lg shrink-0">→</div>
              <div className="flex-1 flex items-center gap-3 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
                <div className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-sm shrink-0">B</div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400 mb-0.5">Ends At</p>
                  <p className="font-medium text-sm">{busInfo.stops[busInfo.stops.length - 1].location}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
