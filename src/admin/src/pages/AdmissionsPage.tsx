import { useAdmissionApplications } from "@/hooks/useAdmission";
import { ClipboardList, Phone, User, Calendar, MapPin } from "lucide-react";

export default function AdmissionsPage() {
  const { data: applications = [], isLoading, isError } = useAdmissionApplications();

  return (
    <div data-ocid="admissions.page">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground">Admission Applications</h2>
        <p className="text-sm text-muted-foreground mt-1">View all online admission applications</p>
      </div>
      <div className="mb-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs text-muted-foreground">Total Applications</p>
          <p className="text-2xl font-bold text-foreground mt-1">{applications.length}</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs text-muted-foreground">Enrolled</p>
          <p className="text-2xl font-bold text-foreground mt-1">{applications.filter((a) => a.studentId !== undefined).length}</p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4">
          <p className="text-xs text-muted-foreground">Pending Review</p>
          <p className="text-2xl font-bold text-foreground mt-1">{applications.filter((a) => a.studentId === undefined).length}</p>
        </div>
      </div>
      {isLoading ? (
        <div className="p-8 text-center bg-card border border-border rounded-xl" data-ocid="admissions.loading_state">
          <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" />
          <p className="text-sm text-muted-foreground mt-3">Loading applications...</p>
        </div>
      ) : isError ? (
        <div className="p-8 text-center text-sm text-destructive bg-card border border-border rounded-xl" data-ocid="admissions.error_state">Failed to load applications.</div>
      ) : applications.length === 0 ? (
        <div className="p-12 text-center bg-card border border-border rounded-xl" data-ocid="admissions.empty_state">
          <ClipboardList size={40} className="mx-auto text-muted-foreground/40 mb-3" />
          <p className="text-sm font-medium text-foreground">No applications yet</p>
          <p className="text-xs text-muted-foreground mt-1">Applications submitted from the public website will appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {applications.map((app, i) => (
            <div key={app.id.toString()} className="bg-card border border-border rounded-xl p-5" data-ocid={`admissions.item.${i + 1}`}>
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground text-lg">{app.studentName}</span>
                    {app.studentId !== undefined ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">Enrolled</span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-600">Pending</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">{app.schoolClass}</p>
                </div>
                <p className="text-xs text-muted-foreground">#{app.id.toString()}</p>
              </div>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <User size={14} className="flex-shrink-0" />
                  <span className="truncate">Father: {app.fatherName}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <User size={14} className="flex-shrink-0" />
                  <span className="truncate">Mother: {app.motherName}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Calendar size={14} className="flex-shrink-0" />
                  <span>DOB: {app.dateOfBirth}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Phone size={14} className="flex-shrink-0" />
                  <span>{app.phone}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground col-span-2">
                  <MapPin size={14} className="flex-shrink-0" />
                  <span className="truncate">{app.address}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
