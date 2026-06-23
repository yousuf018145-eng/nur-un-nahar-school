import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AdmitCard {
    id: AdmitCardId;
    studentId: Id;
    createdAt: Timestamp;
    roomNumber: string;
    examId: ExamId;
    examDate: string;
    seatNumber: string;
}
export interface DailyExpenseInput {
    date: string;
    description: string;
    category: string;
    amount: bigint;
}
export type AttendanceId = bigint;
export interface Teacher {
    id: TeacherId;
    contact: string;
    subject: string;
    name: string;
    designation: string;
    createdAt: Timestamp;
}
export interface SliderImage {
    id: Id;
    title: string;
    displayOrder: bigint;
    createdAt: Timestamp;
    imageUrl: string;
    caption: string;
}
export interface FeePayment {
    id: FeePaymentId;
    studentId: Id;
    date: string;
    createdAt: Timestamp;
    description: string;
    receiptNo: string;
    amount: bigint;
}
export type ExamId = bigint;
export interface BulkAttendanceInput {
    records: Array<{
        present: boolean;
        personId: Id;
    }>;
    date: string;
    personType: PersonType;
}
export interface Donation {
    id: DonationId;
    date: string;
    createdAt: Timestamp;
    donorName: string;
    description: string;
    amount: bigint;
}
export interface AdmissionApplicationInput {
    studentName: string;
    dateOfBirth: string;
    motherName: string;
    fatherName: string;
    address: string;
    phone: string;
    schoolClass: string;
}
export interface UserSummary {
    id: UserId;
    username: string;
    createdAt: bigint;
    role: Role;
    email: string;
    phone: string;
}
export interface Exam {
    id: ExamId;
    endDate: string;
    name: string;
    createdAt: Timestamp;
    year: bigint;
    schoolClass: string;
    startDate: string;
}
export interface ArticleInput {
    title: string;
    publishDate: string;
    body: string;
}
export interface AttendanceRecord {
    id: AttendanceId;
    present: boolean;
    date: string;
    createdAt: Timestamp;
    personType: PersonType;
    personId: Id;
}
export type AuthResult = {
    __kind__: "Ok";
    Ok: {
        token: string;
        role: Role;
    };
} | {
    __kind__: "Err";
    Err: string;
};
export interface SalaryInput {
    month: bigint;
    year: bigint;
    personType: SalaryPersonType;
    personId: Id;
    paidDate: string;
    amount: bigint;
}
export interface SeatPlanInput {
    seatAssignments: Array<SeatAssignment>;
    roomNumber: string;
    examId: ExamId;
}
export interface SeatPlan {
    id: SeatPlanId;
    seatAssignments: Array<SeatAssignment>;
    createdAt: Timestamp;
    roomNumber: string;
    examId: ExamId;
}
export interface Student {
    id: StudentId;
    dateOfBirth: string;
    name: string;
    createdAt: Timestamp;
    photoUrl?: string;
    rollNumber: bigint;
    schoolClass: string;
}
export interface DailyIncomeInput {
    date: string;
    description: string;
    category: string;
    amount: bigint;
}
export type FeePaymentId = bigint;
export type StudentId = bigint;
export type TeacherId = bigint;
export type ExamResultId = bigint;
export interface StaffMember {
    id: Id;
    bio: string;
    title: string;
    name: string;
    createdAt: Timestamp;
    role: string;
    photoUrl: string;
}
export type UserId = bigint;
export interface AnnualSummary {
    year: bigint;
    totalIncome: bigint;
    totalFees: bigint;
    totalDonations: bigint;
    totalExpense: bigint;
    totalSalaries: bigint;
}
export type Result = {
    __kind__: "Ok";
    Ok: string;
} | {
    __kind__: "Err";
    Err: string;
};
export interface ExamInput {
    endDate: string;
    name: string;
    year: bigint;
    schoolClass: string;
    startDate: string;
}
export interface FeePaymentInput {
    studentId: Id;
    date: string;
    description: string;
    receiptNo: string;
    amount: bigint;
}
export interface UserProfile {
    id: UserId;
    username: string;
    createdAt: bigint;
    role: Role;
    email: string;
    phone: string;
}
export interface GalleryImageInput {
    title: string;
    description: string;
    imageUrl: string;
}
export interface Salary {
    id: SalaryId;
    month: bigint;
    createdAt: Timestamp;
    year: bigint;
    personType: SalaryPersonType;
    personId: Id;
    paidDate: string;
    amount: bigint;
}
export type Timestamp = bigint;
export interface DailyIncome {
    id: DailyIncomeId;
    date: string;
    createdAt: Timestamp;
    description: string;
    category: string;
    amount: bigint;
}
export interface DailyExpense {
    id: DailyExpenseId;
    date: string;
    createdAt: Timestamp;
    description: string;
    category: string;
    amount: bigint;
}
export interface AdmitCardInput {
    studentId: Id;
    roomNumber: string;
    examId: ExamId;
    examDate: string;
    seatNumber: string;
}
export type SalaryId = bigint;
export interface StudentInput {
    dateOfBirth: string;
    name: string;
    photoUrl?: string;
    rollNumber: bigint;
    schoolClass: string;
}
export interface FaqInput {
    question: string;
    answer: string;
}
export interface ExamResultInput {
    marks: bigint;
    totalMarks: bigint;
    studentId: Id;
    subject: string;
    grade: string;
    examId: ExamId;
}
export type SeatPlanId = bigint;
export interface NoticeInput {
    title: string;
    content: string;
    date: string;
}
export interface SliderImageInput {
    title: string;
    displayOrder: bigint;
    imageUrl: string;
    caption: string;
}
export type DailyIncomeId = bigint;
export type DailyExpenseId = bigint;
export interface GalleryImage {
    id: Id;
    title: string;
    createdAt: Timestamp;
    description: string;
    imageUrl: string;
}
export type AdmitCardId = bigint;
export interface Notice {
    id: NoticeId;
    title: string;
    content: string;
    date: string;
    createdAt: Timestamp;
}
export interface ExamResult {
    id: ExamResultId;
    marks: bigint;
    totalMarks: bigint;
    studentId: Id;
    subject: string;
    createdAt: Timestamp;
    grade: string;
    examId: ExamId;
}
export type NoticeId = bigint;
export type IDCardId = bigint;
export interface IDCard {
    id: IDCardId;
    issueDate: string;
    createdAt: Timestamp;
    isActive: boolean;
    personType: IDCardPersonType;
    personId: Id;
    cardNumber: string;
    qrData: string;
}
export interface TeacherInput {
    contact: string;
    subject: string;
    name: string;
    designation: string;
}
export interface IDCardInput {
    issueDate: string;
    personType: IDCardPersonType;
    personId: Id;
    cardNumber: string;
    qrData: string;
}
export interface Article {
    id: Id;
    title: string;
    publishDate: string;
    body: string;
    createdAt: Timestamp;
}
export type AdmissionApplicationId = bigint;
export interface AdmissionApplication {
    id: AdmissionApplicationId;
    studentId?: Id;
    studentName: string;
    dateOfBirth: string;
    submittedAt: Timestamp;
    motherName: string;
    fatherName: string;
    address: string;
    phone: string;
    schoolClass: string;
}
export interface StaffMemberInput {
    bio: string;
    title: string;
    name: string;
    role: string;
    photoUrl: string;
}
export interface Faq {
    id: Id;
    question: string;
    createdAt: Timestamp;
    answer: string;
}
export interface SeatAssignment {
    studentId: Id;
    seatNo: string;
}
export interface DonationInput {
    date: string;
    donorName: string;
    description: string;
    amount: bigint;
}
export type Id = bigint;
export interface AttendanceInput {
    present: boolean;
    date: string;
    personType: PersonType;
    personId: Id;
}
export type DonationId = bigint;
export enum IDCardPersonType {
    teacher = "teacher",
    staff = "staff",
    student = "student"
}
export enum Role {
    Parent = "Parent",
    Teacher = "Teacher",
    Employee = "Employee",
    Admin = "Admin"
}
export enum SalaryPersonType {
    teacher = "teacher",
    staff = "staff"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAdmitCard(input: AdmitCardInput): Promise<AdmitCard>;
    addArticle(input: ArticleInput): Promise<Article>;
    addDailyExpense(input: DailyExpenseInput): Promise<DailyExpense>;
    addDailyIncome(input: DailyIncomeInput): Promise<DailyIncome>;
    addDonation(input: DonationInput): Promise<Donation>;
    addExam(input: ExamInput): Promise<Exam>;
    addExamResult(input: ExamResultInput): Promise<ExamResult>;
    addFaq(input: FaqInput): Promise<Faq>;
    addFeePayment(input: FeePaymentInput): Promise<FeePayment>;
    addGalleryImage(input: GalleryImageInput): Promise<GalleryImage>;
    addNotice(input: NoticeInput): Promise<Notice>;
    addSalary(input: SalaryInput): Promise<Salary>;
    addSliderImage(input: SliderImageInput): Promise<SliderImage>;
    addStaffMember(input: StaffMemberInput): Promise<StaffMember>;
    addStudent(input: StudentInput): Promise<Student>;
    addTeacher(input: TeacherInput): Promise<Teacher>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    bulkMarkAttendance(input: BulkAttendanceInput): Promise<Array<AttendanceRecord>>;
    deactivateIDCard(id: IDCardId): Promise<boolean>;
    deleteArticle(id: bigint): Promise<boolean>;
    deleteDailyExpense(id: DailyExpenseId): Promise<boolean>;
    deleteDailyIncome(id: DailyIncomeId): Promise<boolean>;
    deleteDonation(id: DonationId): Promise<boolean>;
    deleteExam(id: ExamId): Promise<boolean>;
    deleteExamResult(id: ExamResultId): Promise<boolean>;
    deleteFaq(id: bigint): Promise<boolean>;
    deleteFeePayment(id: FeePaymentId): Promise<boolean>;
    deleteGalleryImage(id: bigint): Promise<boolean>;
    deleteNotice(id: NoticeId): Promise<boolean>;
    deleteSalary(id: SalaryId): Promise<boolean>;
    deleteSliderImage(id: bigint): Promise<boolean>;
    deleteStaffMember(id: bigint): Promise<boolean>;
    deleteStudent(id: StudentId): Promise<boolean>;
    deleteTeacher(id: TeacherId): Promise<boolean>;
    getAdmissionApplication(id: AdmissionApplicationId): Promise<AdmissionApplication | null>;
    getAdmitCard(examId: ExamId, studentId: Id): Promise<AdmitCard | null>;
    getAnnualSummary(year: bigint): Promise<AnnualSummary>;
    getArticle(id: bigint): Promise<Article | null>;
    getAttendanceByDate(date: string, personType: PersonType | null): Promise<Array<AttendanceRecord>>;
    getAttendanceHistory(personId: Id, personType: PersonType, fromDate: string | null, toDate: string | null): Promise<Array<AttendanceRecord>>;
    getCallerUserRole(): Promise<UserRole>;
    getExam(id: ExamId): Promise<Exam | null>;
    getIDCard(personId: Id, personType: IDCardPersonType): Promise<IDCard | null>;
    getNoticeCount(): Promise<bigint>;
    getProfile(token: string): Promise<UserProfile | null>;
    getSeatPlan(examId: ExamId, roomNumber: string): Promise<SeatPlan | null>;
    getStudent(id: StudentId): Promise<Student | null>;
    getStudentCount(): Promise<bigint>;
    getTeacherCount(): Promise<bigint>;
    isCallerAdmin(): Promise<boolean>;
    issueIDCard(input: IDCardInput): Promise<IDCard>;
    listAdmissionApplications(): Promise<Array<AdmissionApplication>>;
    listAdmitCards(examId: ExamId): Promise<Array<AdmitCard>>;
    listArticles(): Promise<Array<Article>>;
    listDailyExpenses(fromDate: string | null, toDate: string | null): Promise<Array<DailyExpense>>;
    listDailyIncomes(fromDate: string | null, toDate: string | null): Promise<Array<DailyIncome>>;
    listDonations(year: bigint | null): Promise<Array<Donation>>;
    listExamResults(examId: ExamId | null, studentId: Id | null): Promise<Array<ExamResult>>;
    listExams(schoolClass: string | null, year: bigint | null): Promise<Array<Exam>>;
    listFaqs(): Promise<Array<Faq>>;
    listFeePayments(studentId: bigint | null): Promise<Array<FeePayment>>;
    listGalleryImages(): Promise<Array<GalleryImage>>;
    listIDCards(personType: IDCardPersonType | null): Promise<Array<IDCard>>;
    listNotices(): Promise<Array<Notice>>;
    listSalaries(personId: bigint | null, year: bigint | null): Promise<Array<Salary>>;
    listSeatPlans(examId: ExamId): Promise<Array<SeatPlan>>;
    listSliderImages(): Promise<Array<SliderImage>>;
    listStaffMembers(): Promise<Array<StaffMember>>;
    listStudents(schoolClass: string | null): Promise<Array<Student>>;
    listTeachers(): Promise<Array<Teacher>>;
    listUsers(): Promise<Array<UserSummary>>;
    login(identifier: string, password: string): Promise<AuthResult>;
    logout(token: string): Promise<Result>;
    markAttendance(input: AttendanceInput): Promise<AttendanceRecord>;
    resetPassword(identifier: string, answer: string, newPassword: string): Promise<Result>;
    setSeatPlan(input: SeatPlanInput): Promise<SeatPlan>;
    signup(username: string, email: string, phone: string, password: string, role: Role, securityQuestion: string, securityAnswer: string): Promise<AuthResult>;
    submitAdmissionApplication(input: AdmissionApplicationInput): Promise<AdmissionApplication>;
    updateArticle(id: bigint, input: ArticleInput): Promise<boolean>;
    updateAttendance(id: AttendanceId, present: boolean): Promise<boolean>;
    updateExam(id: ExamId, input: ExamInput): Promise<boolean>;
    updateFaq(id: bigint, input: FaqInput): Promise<boolean>;
    updateGalleryImage(id: bigint, input: GalleryImageInput): Promise<boolean>;
    updateNotice(id: NoticeId, input: NoticeInput): Promise<boolean>;
    updateSliderImage(id: bigint, input: SliderImageInput): Promise<boolean>;
    updateStaffMember(id: bigint, input: StaffMemberInput): Promise<boolean>;
    updateStudent(id: StudentId, input: StudentInput): Promise<boolean>;
    updateStudentPhoto(id: StudentId, photoUrl: string | null): Promise<boolean>;
    updateTeacher(id: TeacherId, input: TeacherInput): Promise<boolean>;
    updateUserRole(userId: UserId, newRole: Role): Promise<Result>;
}
