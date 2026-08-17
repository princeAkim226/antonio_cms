import Link from "next/link";

export function PageHeader({
  title,
  actionHref,
  actionLabel,
}: {
  title: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <h1 className="text-4xl">{title}</h1>
      {actionHref && actionLabel ? (
        <Link href={actionHref} className="btn">
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}

export function I18nFields({
  name,
  label,
  defaultFr = "",
  defaultEn = "",
  textarea = false,
}: {
  name: string;
  label: string;
  defaultFr?: string;
  defaultEn?: string;
  textarea?: boolean;
}) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="field">
        <label htmlFor={`${name}_fr`}>{label} · FR</label>
        {textarea ? (
          <textarea id={`${name}_fr`} name={`${name}_fr`} defaultValue={defaultFr} rows={5} />
        ) : (
          <input id={`${name}_fr`} name={`${name}_fr`} defaultValue={defaultFr} />
        )}
      </div>
      <div className="field">
        <label htmlFor={`${name}_en`}>{label} · EN</label>
        {textarea ? (
          <textarea id={`${name}_en`} name={`${name}_en`} defaultValue={defaultEn} rows={5} />
        ) : (
          <input id={`${name}_en`} name={`${name}_en`} defaultValue={defaultEn} />
        )}
      </div>
    </div>
  );
}

export function DeleteButton({ action, id }: { action: (form: FormData) => Promise<void>; id: string }) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <button
        className="btn-danger btn"
        type="submit"
        formNoValidate
      >
        Supprimer
      </button>
    </form>
  );
}
