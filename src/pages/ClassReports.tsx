import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, TrendingUp, Clock, FileSpreadsheet, FileText, ChevronDown } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { getStudentData } from '@/data/mockData';
import { useStudent } from '@/hooks/useStudent';
import { cn } from '@/lib/utils';

export function ClassReports() {
  const { selectedStudent } = useStudent();
  const { classReports } = getStudentData(selectedStudent.id);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const getPointsVariant = (points: number): 'success' | 'default' | 'warning' => {
    if (points >= 90) return 'success';
    if (points >= 80) return 'default';
    return 'warning';
  };

  const downloadCSV = () => {
    const headers = ['Subject', 'Teacher', 'Points', 'Weekly Contribution', 'Last Updated'];
    const rows = classReports.map((r) => [
      `"${r.subject}"`,
      `"${r.teacher}"`,
      r.points,
      r.weeklyContribution,
      `"${r.lastUpdated}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'classpoints-report.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDropdownOpen(false);
  };

  const downloadPDF = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const html = `
      <html>
        <head>
          <title>ClassPoints Report</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; color: #333; }
            h1 { font-size: 24px; margin-bottom: 8px; }
            p { color: #666; margin-bottom: 24px; }
            table { width: 100%; border-collapse: collapse; margin-top: 16px; }
            th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
            th { background: #0f766e; color: white; font-weight: 600; }
            tr:nth-child(even) { background: #f9fafb; }
            .score { font-weight: bold; }
            .score-high { color: #059669; }
            .score-mid { color: #d97706; }
            .score-low { color: #e11d48; }
          </style>
        </head>
        <body>
          <h1>ClassPoints Report</h1>
          <p>Generated on ${new Date().toLocaleDateString()}</p>
          <table>
            <tr>
              <th>Subject</th>
              <th>Teacher</th>
              <th>Points</th>
              <th>Weekly Contribution</th>
              <th>Last Updated</th>
            </tr>
            ${classReports.map((r) => {
              const scoreClass = r.points >= 90 ? 'score-high' : r.points >= 70 ? 'score-mid' : 'score-low';
              return `
                <tr>
                  <td>${r.subject}</td>
                  <td>${r.teacher}</td>
                  <td class="score ${scoreClass}">${r.points}</td>
                  <td>${r.weeklyContribution}</td>
                  <td>${r.lastUpdated}</td>
                </tr>
              `;
            }).join('')}
          </table>
        </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 250);
    setDropdownOpen(false);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-3xl font-bold tracking-tight">ClassPoints</h1>
          <p className="text-xs sm:text-base text-muted-foreground mt-0.5">Track class participation points and contributions</p>
        </div>
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-600 text-white text-sm font-medium shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 transition-all hover:scale-[1.02] whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Download Report</span>
            <span className="sm:hidden">Download</span>
            <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', dropdownOpen && 'rotate-180')} />
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  className="absolute right-0 top-12 z-50 w-56 bg-card border rounded-2xl shadow-2xl overflow-hidden"
                >
                  <button
                    onClick={downloadPDF}
                    className="flex items-center gap-3 w-full p-4 hover:bg-accent/50 transition-colors text-left"
                  >
                    <div className="w-9 h-9 rounded-lg bg-rose-100 dark:bg-rose-900/20 flex items-center justify-center">
                      <FileText className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Download as PDF</p>
                      <p className="text-xs text-muted-foreground">Print-friendly format</p>
                    </div>
                  </button>
                  <div className="border-t" />
                  <button
                    onClick={downloadCSV}
                    className="flex items-center gap-3 w-full p-4 hover:bg-accent/50 transition-colors text-left"
                  >
                    <div className="w-9 h-9 rounded-lg bg-emerald-100 dark:bg-emerald-900/20 flex items-center justify-center">
                      <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Download as Excel</p>
                      <p className="text-xs text-muted-foreground">CSV spreadsheet</p>
                    </div>
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
        {classReports.map((report, i) => (
          <motion.div
            key={report.subject}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
          >
            <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 shadow-md shadow-slate-200/50 dark:shadow-black/20">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">{report.subject}</h3>
                    <p className="text-sm text-muted-foreground">{report.teacher}</p>
                  </div>
                  <div className="text-right">
                    <div className={`w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center text-white text-base sm:text-xl font-bold shadow-lg ${
                      report.points >= 90 ? 'bg-emerald-500' :
                      report.points >= 80 ? 'bg-teal-500' :
                      report.points >= 70 ? 'bg-amber-500' :
                      'bg-rose-500'
                    }`}>
                      {report.points}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Total Points</span>
                      <span className="font-medium">{report.points} pts</span>
                    </div>
                    <Progress value={report.points} variant={getPointsVariant(report.points)} />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Weekly Contribution</span>
                    </div>
                    <span className="text-sm font-medium text-lg text-teal-600">{report.weeklyContribution}</span>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Updated: {report.lastUpdated}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
