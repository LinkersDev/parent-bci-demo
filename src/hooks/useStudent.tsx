import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { currentStudent, students } from '@/data/mockData';

export interface Student {
  id: string;
  name: string;
  grade: string;
  class: string;
  rollNumber: string;
  avatar: string;
  dateOfBirth: string;
  age: number;
  house: string;
  teacher: string;
  photoUrl: string;
  behaviorScore: number;
  attendancePercent: number;
  nextSchoolDay: string;
  nextEvent: string;
}

interface StudentContextType {
  selectedStudent: Student;
  setSelectedStudent: (student: Student) => void;
}

const STORAGE_KEY = 'bci_selected_student_id';

function getInitialStudent(): Student {
  try {
    const savedId = localStorage.getItem(STORAGE_KEY);
    if (savedId) {
      const found = students.find((s) => s.id === savedId);
      if (found) return found;
    }
  } catch { /* no localStorage */ }
  return currentStudent;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export function StudentProvider({ children }: { children: ReactNode }) {
  const [selectedStudent, setSelectedStudentState] = useState<Student>(getInitialStudent);

  const setSelectedStudent = useCallback((student: Student) => {
    try {
      localStorage.setItem(STORAGE_KEY, student.id);
    } catch { /* no localStorage */ }
    setSelectedStudentState(student);
  }, []);

  return (
    <StudentContext.Provider value={{ selectedStudent, setSelectedStudent }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudent() {
  const context = useContext(StudentContext);
  if (!context) throw new Error('useStudent must be used within StudentProvider');
  return context;
}
