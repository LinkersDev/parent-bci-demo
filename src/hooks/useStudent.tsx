import { createContext, useContext, useState, type ReactNode } from 'react';
import { currentStudent } from '@/data/mockData';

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

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export function StudentProvider({ children }: { children: ReactNode }) {
  const [selectedStudent, setSelectedStudent] = useState<Student>(currentStudent);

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
