"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";

type Patient = {
  id: string;
  name: string;
  age: string;
  gender: string;
  phone: string;
  reason: string;
  createdAt: string;
};

const emptyForm = {
  name: "",
  age: "",
  gender: "Male",
  phone: "",
  reason: "",
};

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("sk-clinics-patients");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Load persisted browser data once.
      if (saved) setPatients(JSON.parse(saved));
    } catch {
      setPatients([]);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("sk-clinics-patients", JSON.stringify(patients));
    }
  }, [patients, loaded]);

  const filteredPatients = useMemo(() => {
    const query = search.toLowerCase().trim();

    return patients.filter((patient) =>
      [patient.name, patient.phone, patient.reason, patient.id]
        .some((value) => value.toLowerCase().includes(query))
    );
  }, [patients, search]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.name.trim() || !form.age || !form.phone.trim()) {
      return;
    }

    if (editingId) {
      setPatients((current) =>
        current.map((patient) =>
          patient.id === editingId ? { ...patient, ...form } : patient
        )
      );
      setEditingId(null);
    } else {
      const patient: Patient = {
        ...form,
        id: `PT-${Date.now().toString().slice(-8)}`,
        createdAt: new Date().toLocaleDateString(),
      };

      setPatients((current) => [patient, ...current]);
    }

    setForm(emptyForm);
  }

  function editPatient(patient: Patient) {
    setForm({
      name: patient.name,
      age: patient.age,
      gender: patient.gender,
      phone: patient.phone,
      reason: patient.reason,
    });
    setEditingId(patient.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function deletePatient(id: string) {
    if (!window.confirm("Are you sure you want to delete this patient?")) {
      return;
    }

    setPatients((current) => current.filter((patient) => patient.id !== id));

    if (editingId === id) {
      setEditingId(null);
      setForm(emptyForm);
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div>
            <Link href="/" className="text-xs font-medium text-teal-700 hover:underline">
              ← Back to Dashboard
            </Link>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              Patient Management
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Register and manage clinic patient records.
            </p>
          </div>
          <div className="hidden rounded-xl bg-teal-50 px-4 py-3 text-sm font-semibold text-teal-700 sm:block">
            SK Clinics
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-6 p-5 sm:p-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Patients</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{patients.length}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Male Patients</p>
            <p className="mt-2 text-3xl font-bold text-blue-600">
              {patients.filter((patient) => patient.gender === "Male").length}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Female Patients</p>
            <p className="mt-2 text-3xl font-bold text-pink-600">
              {patients.filter((patient) => patient.gender === "Female").length}
            </p>
          </div>
        </div>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-slate-900">
              {editingId ? "Edit Patient" : "Register New Patient"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {editingId ? "Update the patient's information." : "Enter patient information below."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <label className="text-sm font-medium text-slate-700">
              Full Name *
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter full name"
                className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </label>

            <label className="text-sm font-medium text-slate-700">
              Age *
              <input
                required
                type="number"
                min="0"
                max="120"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
                placeholder="Enter age"
                className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </label>

            <label className="text-sm font-medium text-slate-700">
              Gender
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-teal-600"
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </label>

            <label className="text-sm font-medium text-slate-700">
              Phone Number *
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="03XX XXXXXXX"
                className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </label>

            <label className="text-sm font-medium text-slate-700 lg:col-span-2">
              Visit Reason
              <input
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
                placeholder="e.g. General consultation"
                className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </label>

            <div className="flex flex-wrap items-end gap-2 sm:col-span-2 lg:col-span-3">
              <button
                type="submit"
                className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
              >
                {editingId ? "Update Patient" : "+ Register Patient"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-slate-900">Patient Directory</h2>
              <p className="mt-1 text-xs text-slate-500">
                {filteredPatients.length} patient(s) found
              </p>
            </div>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone or ID..."
              className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-teal-600 sm:max-w-xs"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">PATIENT</th>
                  <th className="px-4 py-3 font-semibold">PATIENT ID</th>
                  <th className="px-4 py-3 font-semibold">AGE / GENDER</th>
                  <th className="px-4 py-3 font-semibold">PHONE</th>
                  <th className="px-4 py-3 font-semibold">VISIT REASON</th>
                  <th className="px-4 py-3 font-semibold">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPatients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-semibold text-slate-800">{patient.name}</td>
                    <td className="px-4 py-4 text-slate-500">{patient.id}</td>
                    <td className="px-4 py-4 text-slate-600">{patient.age} / {patient.gender}</td>
                    <td className="px-4 py-4 text-slate-600">{patient.phone}</td>
                    <td className="px-4 py-4 text-slate-600">{patient.reason || "—"}</td>
                    <td className="px-4 py-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() => editPatient(patient)}
                          className="font-semibold text-teal-700 hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deletePatient(patient.id)}
                          className="font-semibold text-red-600 hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredPatients.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-12 text-center">
                      <p className="font-semibold text-slate-700">
                        {search ? "No matching patients found." : "No patients registered yet."}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        {search ? "Try a different search." : "Use the form above to register your first patient."}
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <p className="text-center text-xs text-slate-400">
          SK Clinics · Patient Management · Local development version
        </p>
      </div>
    </main>
  );
}
