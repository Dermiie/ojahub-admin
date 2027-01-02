import type { ReactNode } from "react";
import {
  LuChevronRight,
  LuClock,
  LuPackage,
  LuCreditCard,
  LuUserX,
} from "react-icons/lu";

const stats = [
  {
    label: "Active traders",
    value: "1,201",
    note: "+34 this week",
    color: "text-green-700",
  },
  {
    label: "On a free trial",
    value: "52",
    note: "9 end this week",
    color: "text-orange-800",
  },
  {
    label: "Trials turning into paid",
    value: "41%",
    note: "Last 30 days",
    color: "text-gray-500",
  },
  {
    label: "Suspended",
    value: "5",
    note: "1 asked to be restored",
    color: "text-gray-500",
  },
];

const green = "bg-green-50 text-green-800";
const orange = "bg-orange-50 text-orange-800";
const blue = "bg-blue-50 text-blue-700";
const gray = "bg-gray-100 text-gray-600";
const red = "bg-red-50 text-red-700";

const trials = [
  {
    name: "Ifeanyi Phones",
    info: "Computer Village, Lagos · 18 products added",
    left: "Ends today",
    avatar: green,
    badge: orange,
  },
  {
    name: "Bisi Wears",
    info: "Balogun, Lagos · 6 invoices sent",
    left: "1 day left",
    avatar: orange,
    badge: orange,
  },
  {
    name: "Garba Textiles",
    info: "Kantin Kwari, Kano · No products yet",
    left: "3 days left",
    avatar: blue,
    badge: gray,
  },
  {
    name: "Obi Cosmetics",
    info: "Main Market, Onitsha · 41 products added",
    left: "4 days left",
    avatar: green,
    badge: gray,
  },
];

const alerts = [
  {
    title: "9 free trials end this week",
    info: "4 haven’t chosen a plan yet",
    Icon: LuClock,
    color: orange,
  },
  {
    title: "12 traders haven’t added a product",
    info: "Signed up more than 3 days ago",
    Icon: LuPackage,
    color: gray,
  },
  {
    title: "3 plan renewals failed",
    info: "Card declined or expired. They’re now view-only",
    Icon: LuCreditCard,
    color: red,
  },
  {
    title: "6 paying traders gone quiet",
    info: "No sign-in for 14 days",
    Icon: LuUserX,
    color: gray,
  },
];

const newTraders = [
  {
    business: "Adaeze Fabrics",
    owner: "Adaeze Okonkwo",
    market: "Balogun, Lagos",
    plan: "Yearly",
    joined: "Today, 10:42am",
    avatar: orange,
    badge: green,
  },
  {
    business: "Kola Electronics",
    owner: "Kola Ajayi",
    market: "Alaba, Lagos",
    plan: "Monthly",
    joined: "Today, 9:15am",
    avatar: green,
    badge: gray,
  },
  {
    business: "Nkechi Provisions",
    owner: "Nkechi Eze",
    market: "Ariaria, Aba",
    plan: "6 months",
    joined: "Yesterday",
    avatar: blue,
    badge: blue,
  },
  {
    business: "Musa Shoes",
    owner: "Musa Bello",
    market: "Kantin Kwari, Kano",
    plan: "Monthly",
    joined: "Yesterday",
    avatar: gray,
    badge: gray,
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("");

function Avatar({ name, color }: { name: string; color: string }) {
  return (
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${color}`}
    >
      {initials(name)}
    </span>
  );
}

function Card({
  title,
  action,
  children,
}: {
  title: string;
  action: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-gray-200 p-4">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="font-semibold">{title}</h2>
        <button
          type="button"
          className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium"
        >
          {action}
        </button>
      </div>
      {children}
    </section>
  );
}

export default function Overview() {
  return (
    <div className="space-y-4 bg-white p-4 text-gray-900 md:p-6">
      <header>
        <h1 className="text-xl font-bold">Good afternoon, Tolu</h1>
        <p className="text-sm text-gray-500">Wednesday, 18 November</p>
      </header>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-gray-200 p-3">
            <p className="text-xs text-gray-500">{s.label}</p>
            <p className="text-2xl font-bold">{s.value}</p>
            <p className={`text-xs ${s.color}`}>{s.note}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card title="Free trials ending soon" action="All trials">
            <ul className="divide-y divide-gray-100">
              {trials.map((t) => (
                <li key={t.name} className="flex items-center gap-3 py-2">
                  <Avatar name={t.name} color={t.avatar} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="truncate text-xs text-gray-500">{t.info}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${t.badge}`}
                  >
                    {t.left}
                  </span>
                  <LuChevronRight className="shrink-0 text-gray-400" />
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <Card title="Needs you" action="All traders">
          <ul className="divide-y divide-gray-100">
            {alerts.map(({ title, info, Icon, color }) => (
              <li key={title} className="flex items-center gap-3 py-2">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${color}`}
                >
                  <Icon />
                </span>
                <div className="flex-1">
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="text-xs text-gray-500">{info}</p>
                </div>
                <LuChevronRight className="shrink-0 text-gray-400" />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card title="New traders" action="All traders">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="text-xs text-gray-500">
              <tr>
                {["Business", "Market", "Plan", "Joined"].map((h) => (
                  <th key={h} className="py-2 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {newTraders.map((t) => (
                <tr key={t.business} className="border-t border-gray-100">
                  <td className="py-2">
                    <div className="flex items-center gap-3">
                      <Avatar name={t.business} color={t.avatar} />
                      <div>
                        <p className="font-semibold">{t.business}</p>
                        <p className="text-xs text-gray-500">{t.owner}</p>
                      </div>
                    </div>
                  </td>
                  <td>{t.market}</td>
                  <td>
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${t.badge}`}
                    >
                      ● {t.plan}
                    </span>
                  </td>
                  <td>{t.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
