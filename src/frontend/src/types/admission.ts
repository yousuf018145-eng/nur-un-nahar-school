export type AdmissionStatus = "pending" | "approved" | "rejected";

export interface AdmissionApplication {
  id: bigint;
  studentName: string;
  dateOfBirth: string;
  fatherName: string;
  motherName: string;
  guardianContact: string;
  address: string;
  desiredClass: string;
  previousSchool: string;
  bloodGroup: string;
  religion: string;
  gender: "male" | "female" | "other";
  photoUrl: string;
  status: AdmissionStatus;
  submittedAt: bigint;
  createdAt: bigint;
}

export interface AdmissionInput {
  studentName: string;
  dateOfBirth: string;
  fatherName: string;
  motherName: string;
  guardianContact: string;
  address: string;
  desiredClass: string;
  previousSchool: string;
  bloodGroup: string;
  religion: string;
  gender: "male" | "female" | "other";
  photoUrl: string;
}
