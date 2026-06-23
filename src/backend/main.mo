import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import List "mo:core/List";
import SchoolLib "lib/school";
import SchoolApi "mixins/school-api";
import Types "types/school";
import ContentLib "lib/content";
import ContentApi "mixins/content-api";
import ContentTypes "types/content";
import AttendanceLib "lib/attendance";
import AttendanceTypes "types/attendance";
import AttendanceApi "mixins/attendance-api";
import AccountsLib "lib/accounts";
import AccountsTypes "types/accounts";
import AccountsApi "mixins/accounts-api";
import ExamLib "lib/exam";
import ExamTypes "types/exam";
import ExamApi "mixins/exam-api";
import AdmissionLib "lib/admission";
import AdmissionTypes "types/admission";
import AdmissionApi "mixins/admission-api";
import AuthLib "lib/credentialAuth";
import CredentialAuthApi "mixins/credentialAuth-api";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let students = List.empty<Types.Student>();
  let teachers = List.empty<Types.Teacher>();
  let notices  = List.empty<Types.Notice>();
  let counter  = { var nextId : Nat = 0 };

  let schoolState : SchoolLib.State = {
    students;
    teachers;
    notices;
    counter;
  };

  let articles      = List.empty<ContentTypes.Article>();
  let faqs          = List.empty<ContentTypes.Faq>();
  let sliderImages  = List.empty<ContentTypes.SliderImage>();
  let galleryImages = List.empty<ContentTypes.GalleryImage>();
  let staffMembers  = List.empty<ContentTypes.StaffMember>();
  let contentCounter = { var nextId : Nat = 0 };

  let contentState : ContentLib.State = {
    articles;
    faqs;
    sliderImages;
    galleryImages;
    staffMembers;
    counter = contentCounter;
  };

  // Attendance state
  let attendanceRecords = List.empty<AttendanceTypes.AttendanceRecord>();
  let attendanceCounter = { var nextId : Nat = 0 };
  let attendanceState : AttendanceLib.State = {
    records = attendanceRecords;
    counter = attendanceCounter;
  };

  // Accounts state
  let feePayments   = List.empty<AccountsTypes.FeePayment>();
  let salaries      = List.empty<AccountsTypes.Salary>();
  let donations     = List.empty<AccountsTypes.Donation>();
  let dailyIncomes  = List.empty<AccountsTypes.DailyIncome>();
  let dailyExpenses = List.empty<AccountsTypes.DailyExpense>();
  let accountsCounter = { var nextId : Nat = 0 };
  let accountsState : AccountsLib.State = {
    feePayments;
    salaries;
    donations;
    dailyIncomes;
    dailyExpenses;
    counter = accountsCounter;
  };

  // Exam state
  let exams      = List.empty<ExamTypes.Exam>();
  let results    = List.empty<ExamTypes.ExamResult>();
  let admitCards = List.empty<ExamTypes.AdmitCard>();
  let seatPlans  = List.empty<ExamTypes.SeatPlan>();
  let examCounter = { var nextId : Nat = 0 };
  let examState : ExamLib.State = {
    exams;
    results;
    admitCards;
    seatPlans;
    counter = examCounter;
  };

  // Admission + ID card state
  let applications = List.empty<AdmissionTypes.AdmissionApplication>();
  let idCards      = List.empty<AdmissionTypes.IDCard>();
  let admissionCounter = { var nextId : Nat = 0 };
  let admissionState : AdmissionLib.State = {
    applications;
    idCards;
    counter = admissionCounter;
  };

  let authState : AuthLib.State = AuthLib.initState();

  include SchoolApi(accessControlState, schoolState);
  include ContentApi(accessControlState, contentState);
  include AttendanceApi(accessControlState, attendanceState);
  include AccountsApi(accessControlState, accountsState);
  include ExamApi(accessControlState, examState);
  include AdmissionApi(accessControlState, admissionState, schoolState);
  include CredentialAuthApi(authState);
};
