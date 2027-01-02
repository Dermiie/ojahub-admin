import { ACTIVITY, DEVICES } from '../../money-activity';
import InfoCard from '../components/info-card';

export default function TraderActivity() {
  return (
    <div className="grid items-start gap-4 lg:grid-cols-3">
      <section className="rounded-2xl border border-border-subtle p-5 lg:col-span-2">
        <h2 className="text-h5-bold">Activity</h2>
        <ul className="mt-3">
          {ACTIVITY.map(({ icon: Icon, title, detail, when }) => (
            <li key={title} className="flex gap-3 border-t border-border-subtle py-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-background-card text-icon-grey">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <div className="flex flex-1 flex-wrap justify-between gap-x-4">
                <div>
                  <p className="text-b2-medium">{title}</p>
                  <p className="text-b3-regular text-text-secondary">{detail}</p>
                </div>
                <span className="text-b3-regular text-text-secondary">{when}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <InfoCard title="Devices signed in" rows={DEVICES} />
    </div>
  );
}
