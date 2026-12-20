import { Badge, Button, EmptyState, Input, Notice, Spinner } from "@wordpress/ui";
import type { ReactNode } from "react";

import { buttonProps } from "./buttonProps.js";

export type Person = {
  id: string;
  kind: "member" | "invitation" | "app_user";
  name: string;
  email: string | null;
  role: string | null;
  source: "team" | "direct" | "app";
  status: "active" | "pending" | "suspended" | "deletion_requested" | "deleted" | "unknown";
  avatarUrl: string | null;
};

const defaultLabels = {
  search: "Search people",
  person: "Person",
  access: "Access",
  status: "Status",
  actions: "Actions",
  team: "Team member",
  direct: "Space member",
  invitation: "Invitation",
  appUser: "App user",
  active: "Active",
  pending: "Pending",
  suspended: "Suspended",
  deletionRequested: "Deletion requested",
  deleted: "Deleted",
  unknown: "Unavailable",
  empty: "No people yet.",
  noResults: "No matching people found.",
  loading: "Loading people…",
  previous: "Previous",
  next: "Next",
  retry: "Try again",
};

export type PeopleViewLabels = typeof defaultLabels;

export type PeopleViewProps = {
  people: readonly Person[];
  search: string;
  onSearch: (value: string) => void;
  loading: boolean;
  saving?: boolean;
  hasNext: boolean;
  hasPrevious: boolean;
  onNext: () => void;
  onPrevious: () => void;
  filters?: ReactNode;
  renderActions?: (person: Person) => ReactNode;
  error?: string;
  onRetry?: () => void;
  labels?: Partial<PeopleViewLabels>;
};

function accessLabel(person: Person, labels: PeopleViewLabels) {
  if (person.kind === "invitation") return labels.invitation;
  if (person.kind === "app_user") return labels.appUser;
  return person.source === "team" ? labels.team : labels.direct;
}

const statusLabelKeys = {
  active: "active",
  pending: "pending",
  suspended: "suspended",
  deletion_requested: "deletionRequested",
  deleted: "deleted",
  unknown: "unknown",
} as const;

const statusIntents = {
  active: "stable",
  pending: "informational",
  suspended: "high",
  deletion_requested: "medium",
  deleted: "draft",
  unknown: "none",
} as const;

/** The host owns the query, page cursors and which actions are available for each account. */
export function PeopleView({
  people,
  search,
  onSearch,
  loading,
  saving = false,
  hasNext,
  hasPrevious,
  onNext,
  onPrevious,
  filters,
  renderActions,
  error,
  onRetry,
  labels: overrides,
}: PeopleViewProps) {
  const labels = { ...defaultLabels, ...overrides };
  return (
    <div className="sp-ui-root sp-ui-people">
      <div className="sp-ui-toolbar">
        <Input
          type="search"
          className="sp-ui-search"
          value={search}
          placeholder={labels.search}
          aria-label={labels.search}
          disabled={saving}
          onValueChange={onSearch}
        />
        {filters}
      </div>
      {error ? (
        <Notice.Root role="alert" intent="error" className="sp-ui-notice sp-ui-notice-error">
          <span>{error}</span>
          {onRetry && (
            <Button {...buttonProps("ghost", "compact")} type="button" disabled={loading} onClick={onRetry}>
              {labels.retry}
            </Button>
          )}
        </Notice.Root>
      ) : loading && !people.length ? (
        <div className="sp-ui-loading" role="status">
          <Spinner aria-hidden="true" />
          {labels.loading}
        </div>
      ) : !people.length ? (
        <EmptyState.Root role="status" className="sp-ui-empty">
          <EmptyState.Description>
            {search.trim() ? labels.noResults : labels.empty}
          </EmptyState.Description>
        </EmptyState.Root>
      ) : (
        <table className="sp-ui-table" aria-busy={loading}>
          <thead>
            <tr>
              <th scope="col">{labels.person}</th>
              <th scope="col">{labels.access}</th>
              <th scope="col">{labels.status}</th>
              {renderActions && <th scope="col">{labels.actions}</th>}
            </tr>
          </thead>
          <tbody>
            {people.map((person) => {
              const name = person.name || person.email || person.id;
              return (
                <tr key={`${person.kind}:${person.id}`}>
                  <td>
                    <div className="sp-ui-person">
                      <span className="sp-ui-person-avatar" aria-hidden="true">
                        {Array.from(name)[0]?.toLocaleUpperCase()}
                        {person.avatarUrl?.startsWith("https://") && (
                          <img
                            key={person.avatarUrl}
                            src={person.avatarUrl}
                            alt=""
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={(event) => { event.currentTarget.hidden = true; }}
                          />
                        )}
                      </span>
                      <div>
                        <strong>{name}</strong>
                        {person.email && person.email !== name && (
                          <div className="sp-ui-cell-muted">{person.email}</div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>
                    {accessLabel(person, labels)}
                    {person.role && <div className="sp-ui-cell-muted">{person.role}</div>}
                  </td>
                  <td>
                    <Badge className="sp-ui-badge" intent={statusIntents[person.status]}>
                      {labels[statusLabelKeys[person.status]]}
                    </Badge>
                  </td>
                  {renderActions && <td>{renderActions(person)}</td>}
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      {(hasPrevious || hasNext) && (
        <div className="sp-ui-pagination">
          <Button
            {...buttonProps("secondary", "compact")}
            type="button"
            disabled={saving || loading || !hasPrevious}
            onClick={onPrevious}
          >
            {labels.previous}
          </Button>
          <Button
            {...buttonProps("secondary", "compact")}
            type="button"
            disabled={saving || loading || !hasNext}
            onClick={onNext}
          >
            {labels.next}
          </Button>
        </div>
      )}
    </div>
  );
}
