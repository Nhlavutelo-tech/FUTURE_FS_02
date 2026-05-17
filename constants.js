export const STORAGE_KEY = "crm-leads-data";

export const STATUSES = {
  new:       { label: "New",       color: "#1D9E75", bg: "#E1F5EE", dot: "#1D9E75" },
  contacted: { label: "Contacted", color: "#185FA5", bg: "#E6F1FB", dot: "#378ADD" },
  qualified: { label: "Qualified", color: "#BA7517", bg: "#FAEEDA", dot: "#EF9F27" },
  converted: { label: "Converted", color: "#3B6D11", bg: "#EAF3DE", dot: "#639922" },
  lost:      { label: "Lost",      color: "#A32D2D", bg: "#FCEBEB", dot: "#E24B4A" },
};

export const SOURCES = ["Website", "Referral", "LinkedIn", "Cold Outreach", "Event", "Other"];

export const AVATAR_COLORS = [
  { bg: "#CECBF6", text: "#3C3489" },
  { bg: "#9FE1CB", text: "#085041" },
  { bg: "#F5C4B3", text: "#712B13" },
  { bg: "#B5D4F4", text: "#0C447C" },
  { bg: "#C0DD97", text: "#27500A" },
  { bg: "#FAC775", text: "#633806" },
];

export const SAMPLE_LEADS = [
  {
    id: "1",
    name: "Amara Osei",
    email: "amara@techcorp.io",
    company: "TechCorp",
    phone: "+27 82 555 0101",
    source: "Website",
    status: "new",
    value: 12000,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    notes: [{ text: "Interested in the enterprise plan. Follow up needed.", date: new Date(Date.now() - 86400000 * 2).toISOString() }],
  },
  {
    id: "2",
    name: "Sipho Dlamini",
    email: "sipho@ventures.co.za",
    company: "Dlamini Ventures",
    phone: "+27 71 333 0202",
    source: "LinkedIn",
    status: "contacted",
    value: 8500,
    createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    notes: [{ text: "Had a great intro call. Scheduling demo next week.", date: new Date(Date.now() - 86400000 * 5).toISOString() }],
  },
  {
    id: "3",
    name: "Lerato Mokoena",
    email: "lerato@designstudio.co.za",
    company: "Studio L",
    phone: "+27 83 777 0303",
    source: "Referral",
    status: "qualified",
    value: 5200,
    createdAt: new Date(Date.now() - 86400000 * 14).toISOString(),
    notes: [],
  },
  {
    id: "4",
    name: "Tendai Mwangi",
    email: "tendai@growthco.com",
    company: "GrowthCo",
    phone: "+27 79 444 0404",
    source: "Event",
    status: "converted",
    value: 22000,
    createdAt: new Date(Date.now() - 86400000 * 21).toISOString(),
    notes: [{ text: "Closed! Signed 12-month contract.", date: new Date(Date.now() - 86400000 * 1).toISOString() }],
  },
  {
    id: "5",
    name: "Naledi Khumalo",
    email: "naledi@retail.co.za",
    company: "Khumalo Retail",
    phone: "+27 65 222 0505",
    source: "Cold Outreach",
    status: "lost",
    value: 3000,
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    notes: [{ text: "Went with a competitor. Budget constraints.", date: new Date(Date.now() - 86400000 * 4).toISOString() }],
  },
];
