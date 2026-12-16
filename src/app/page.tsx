const stats = [
  { label: "Total Patients", value: "1,284", change: "+12.5%", icon: "♙", color: "bg-blue-50 text-blue-600" },
  { label: "Today's Appointments", value: "24", change: "+4 today", icon: "▦", color: "bg-violet-50 text-violet-600" },
  { label: "Available Doctors", value: "08", change: "Out of 12", icon: "✚", color: "bg-emerald-50 text-emerald-600" },
  { label: "Today's Revenue", value: "Rs. 48,500", change: "+8.2%", icon: "₨", color: "bg-amber-50 text-amber-600" },
];

const appointments = [
  { name: "Ahmed Khan", initials: "AK", doctor: "Dr. Sarah Ahmed", time: "09:00 AM", type: "General Checkup", status: "Completed", color: "bg-blue-100 text-blue-700" },
  { name: "Fatima Ali", initials: "FA", doctor: "Dr. Usman Shah", time: "09:30 AM", type: "Dental", status: "In Progress", color: "bg-pink-100 text-pink-700" },
  { name: "Hassan Karim", initials: "HK", doctor: "Dr. Sarah Ahmed", time: "10:15 AM", type: "Follow-up", status: "Waiting", color: "bg-amber-100 text-amber-700" },
  { name: "Ayesha Noor", initials: "AN", doctor: "Dr. Bilal Khan", time: "11:00 AM", type: "Consultation", status: "Confirmed", color: "bg-violet-100 text-violet-700" },
  { name: "Usman Ali", initials: "UA", doctor: "Dr. Usman Shah", time: "11:30 AM", type: "Dental", status: "Confirmed", color: "bg-emerald-100 text-emerald-700" },
];

const doctors = [
  { name: "Dr. Sarah Ahmed", specialty: "General Physician", initials: "SA", status: "Available", color: "bg-blue-100 text-blue-700" },
  { name: "Dr. Usman Shah", specialty: "Dentist", initials: "US", status: "In consultation", color: "bg-violet-100 text-violet-700" },
  { name: "Dr. Bilal Khan", specialty: "Cardiologist", initials: "BK", status: "Available", color: "bg-emerald-100 text-emerald-700" },
];

const navGroups = [
  {
    heading: "WORKSPACE",
    links: [
      { icon: "▦", label: "Dashboard", active: true },
      { icon: "♙", label: "Patients" },
      { icon: "▣", label: "Appointments" },
      { icon: "✚", label: "Doctors" },
    ],
  },
  {
    heading: "MANAGEMENT",
    links: [
      { icon: "₨", label: "Billing & Payments" },
      { icon: "▤", label: "Medical Records" },
      { icon: "◷", label: "Reports" },
    ],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:flex lg:flex-col">
          <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-xl font-bold text-white">+</div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900">SK Clinics</h1>
              <p className="text-xs text-slate-500">Management System</p>
            </div>
          </div>

          <nav className="flex-1 space-y-8 px-4 py-7">
            {navGroups.map((group) => (
              <div key={group.heading}>
                <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.16em] text-slate-400">{group.heading}</p>
                <div className="space-y-1">
                  {group.links.map((link) => (
                    <a
                      key={link.label}
                      href="#"
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                        link.active
                          ? "bg-teal-50 text-teal-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      <span className="w-5 text-center text-base">{link.icon}</span>
                      {link.label}
                      {link.active && <span className="ml-auto h-2 w-2 rounded-full bg-teal-600" />}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          <div className="m-4 rounded-xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-800">Need assistance?</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">Contact your system administrator for support.</p>
            <p className="mt-3 text-xs font-semibold text-teal-700">Help & Support →</p>
          </div>

          <div className="flex items-center gap-3 border-t border-slate-100 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-sm font-bold text-slate-700">AD</div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">Clinic Admin</p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
            <span className="ml-auto text-slate-400">⋯</span>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">
            <div>
              <p className="text-xs font-medium text-slate-500">SK Clinics / Overview</p>
              <h2 className="mt-1 text-lg font-bold text-slate-900">Dashboard</h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden text-sm text-slate-500 sm:block">Wednesday, December 16, 2026</span>
              <button className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-lg text-slate-600">♧<span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" /></button>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 text-sm font-bold text-teal-700">AD</div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl space-y-7 p-5 sm:p-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-slate-900">Good morning, Admin 👋</h3>
                <p className="mt-1 text-sm text-slate-500">Here&apos;s what&apos;s happening at your clinic today.</p>
              </div>
              <button className="rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700">+ New Appointment</button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-500">{stat.label}</span>
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl ${stat.color}`}>{stat.icon}</span>
                  </div>
                  <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">{stat.value}</p>
                  <p className="mt-1 text-xs font-medium text-emerald-600">{stat.change}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-3">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                  <div>
                    <h4 className="font-bold text-slate-900">Today&apos;s Appointments</h4>
                    <p className="mt-1 text-xs text-slate-500">Your clinic appointment schedule</p>
                  </div>
                  <a href="#" className="text-xs font-semibold text-teal-700">View all →</a>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <thead className="bg-slate-50 text-xs text-slate-500">
                      <tr>
                        <th className="px-5 py-3 font-semibold">PATIENT</th>
                        <th className="px-4 py-3 font-semibold">DOCTOR</th>
                        <th className="px-4 py-3 font-semibold">TIME</th>
                        <th className="px-4 py-3 font-semibold">STATUS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {appointments.map((appointment) => (
                        <tr key={appointment.name} className="hover:bg-slate-50">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <span className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${appointment.color}`}>{appointment.initials}</span>
                              <div>
                                <p className="font-semibold text-slate-800">{appointment.name}</p>
                                <p className="text-xs text-slate-500">{appointment.type}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-slate-600">{appointment.doctor}</td>
                          <td className="px-4 py-4 text-slate-600">{appointment.time}</td>
                          <td className="px-4 py-4">
                            <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                              appointment.status === "Completed" ? "bg-emerald-50 text-emerald-700" :
                              appointment.status === "In Progress" ? "bg-blue-50 text-blue-700" :
                              appointment.status === "Waiting" ? "bg-amber-50 text-amber-700" :
                              "bg-violet-50 text-violet-700"
                            }`}>{appointment.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                  <div>
                    <h4 className="font-bold text-slate-900">Doctor Availability</h4>
                    <p className="mt-1 text-xs text-slate-500">Today&apos;s medical team</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">3 online</span>
                </div>
                <div className="divide-y divide-slate-100 px-5">
                  {doctors.map((doctor) => (
                    <div key={doctor.name} className="flex items-center gap-3 py-4">
                      <span className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${doctor.color}`}>{doctor.initials}</span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-800">{doctor.name}</p>
                        <p className="text-xs text-slate-500">{doctor.specialty}</p>
                        <p className={`mt-1 text-[11px] font-medium ${doctor.status === "Available" ? "text-emerald-600" : "text-amber-600"}`}>● {doctor.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-slate-100 p-4">
                  <a href="#" className="block text-center text-xs font-semibold text-teal-700">View all doctors →</a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-teal-100 bg-teal-50/70 p-5">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-bold text-teal-900">Clinic operations at a glance</p>
                  <p className="mt-1 text-xs text-teal-800">This dashboard currently uses sample demonstration data.</p>
                </div>
                <span className="w-fit rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-medium text-teal-700">Development Preview</span>
              </div>
            </div>

            <footer className="pb-3 text-center text-xs text-slate-400">SK Clinics Management System · Development Preview</footer>
          </div>
        </section>
      </div>
    </main>
  );
}
