// Placeholder admin pages — full implementations in next wave

function PlaceholderPage({ title, icon }: { title: string; icon: string }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <h1 className="font-display font-bold text-2xl text-foreground">
          {title}
        </h1>
      </div>
      <div
        className="bg-card border border-border rounded-lg p-12 text-center"
        data-ocid="placeholder.empty_state"
      >
        <p className="text-4xl mb-4">{icon}</p>
        <p className="text-muted-foreground text-sm">এই পাতাটি শীঘ্রই আসছে।</p>
      </div>
    </div>
  );
}

export function AdminAttendanceStudentsPage() {
  return <PlaceholderPage title="শিক্ষার্থীদের হাজিরা" icon="📋" />;
}

export function AdminAttendanceTeachersPage() {
  return <PlaceholderPage title="শিক্ষকদের হাজিরা" icon="📋" />;
}

export function AdminAttendanceStaffPage() {
  return <PlaceholderPage title="কর্মচারীদের হাজিরা" icon="📋" />;
}

export function AdminAccountsFeesPage() {
  return <PlaceholderPage title="ফি প্রদান" icon="💰" />;
}

export function AdminAccountsSalariesPage() {
  return <PlaceholderPage title="বেতন ব্যবস্থাপনা" icon="💵" />;
}

export function AdminAccountsDonationsPage() {
  return <PlaceholderPage title="অনুদান পরিচালনা" icon="🤝" />;
}

export function AdminAccountsIncomePage() {
  return <PlaceholderPage title="দৈনন্দিন আয়" icon="📈" />;
}

export function AdminAccountsExpensePage() {
  return <PlaceholderPage title="দৈনন্দিন ব্যয়" icon="📉" />;
}

export function AdminAccountsAnnualPage() {
  return <PlaceholderPage title="বাৎসরিক রিপোর্ট" icon="📊" />;
}

export function AdminExamsPage() {
  return <PlaceholderPage title="পরীক্ষা তালিকা" icon="📝" />;
}

export function AdminExamResultsPage() {
  return <PlaceholderPage title="পরীক্ষার ফলাফল" icon="🏆" />;
}

export function AdminAdmitCardsPage() {
  return <PlaceholderPage title="প্রবেশ পত্র" icon="🪪" />;
}

export function AdminSeatPlansPage() {
  return <PlaceholderPage title="সিট প্ল্যান" icon="🪑" />;
}

export function AdminAdmissionsPage() {
  return <PlaceholderPage title="ভর্তি আবেদন" icon="📩" />;
}

export function AdminIDCardsStudentsPage() {
  return <PlaceholderPage title="শিক্ষার্থী আইডি কার্ড" icon="🪪" />;
}

export function AdminIDCardsTeachersPage() {
  return <PlaceholderPage title="শিক্ষক আইডি কার্ড" icon="🪪" />;
}

export function AdminIDCardsStaffPage() {
  return <PlaceholderPage title="কর্মচারী আইডি কার্ড" icon="🪪" />;
}

export function AdmissionFormPage() {
  return <PlaceholderPage title="অনলাইন ভর্তি ফরম" icon="📝" />;
}
