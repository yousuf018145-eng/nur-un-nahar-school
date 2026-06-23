export interface Student {
  id: bigint;
  name: string;
  class: string;
  rollNumber: bigint;
  dateOfBirth: string;
  createdAt: bigint;
  photoUrl?: string;
}

export interface Teacher {
  id: bigint;
  name: string;
  subject: string;
  designation: string;
  contact: string;
  createdAt: bigint;
}

export interface Notice {
  id: bigint;
  title: string;
  content: string;
  date: string;
  createdAt: bigint;
}

export interface StudentInput {
  name: string;
  class: string;
  rollNumber: bigint;
  dateOfBirth: string;
  photoUrl?: string;
}

export interface TeacherInput {
  name: string;
  subject: string;
  designation: string;
  contact: string;
}

export interface NoticeInput {
  title: string;
  content: string;
  date: string;
}
