import { calendar } from "@wordpress/icons";
import { Button, Calendar, Field, Icon, InputControl, Popover } from "@wordpress/ui";
import { useId, useState } from "react";

import type { Column } from "../model.js";

const display = new Intl.DateTimeFormat(undefined, {
  dateStyle: "medium",
  timeStyle: "short",
});

// The native editor returns date_gmt without an offset. It still represents UTC.
export function instant(value: unknown) {
  if (typeof value !== "string" || !value) return null;
  const date = new Date(/(?:Z|[+-]\d\d:?\d\d)$/i.test(value) ? value : value + "Z");
  return Number.isNaN(date.getTime()) ? null : date;
}

function localTime(date: Date) {
  return date.toTimeString().slice(0, 8);
}

export function DateTimeField({
  column,
  value,
  disabled,
  onChange,
}: {
  column: Column;
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}) {
  const id = useId();
  const saved = instant(value);
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState<Date | null>(null);
  const [time, setTime] = useState("");
  const next = day && time ? new Date(day) : null;
  if (next) {
    const [hour, minute, second = 0] = time.split(":").map(Number);
    next.setHours(hour, minute, second, saved?.getMilliseconds() ?? 0);
  }
  // A spring-forward gap would otherwise silently schedule an hour later.
  const invalid = next && localTime(next) !== (time.length === 5 ? time + ":00" : time);
  const unchanged =
    saved &&
    next &&
    saved.toDateString() === next.toDateString() &&
    localTime(saved) === localTime(next);
  return (
    <Field.Root className="sp-ui-field sp-ui-datetime" disabled={disabled}>
      <Field.Label className="sp-ui-label" htmlFor={id} id={id + "-label"}>
        {column.label}
      </Field.Label>
      <Popover.Root
        open={open && !disabled}
        onOpenChange={(show) => {
          if (show) {
            setDay(saved);
            setTime(saved ? localTime(saved) : "00:00:00");
          }
          setOpen(show);
        }}
      >
        <Popover.Trigger
          id={id}
          aria-labelledby={id + "-label " + id}
          disabled={disabled}
          render={
            <Button
              type="button"
              tone="neutral"
              className="sp-ui-btn sp-ui-btn-secondary sp-ui-datetime-trigger"
            />
          }
        >
          <Icon icon={calendar} size={18} />
          {saved ? display.format(saved) : value ? "Invalid date" : "Set date and time"}
        </Popover.Trigger>
        <Popover.Popup
          variant="unstyled"
          className="sp-ui-root sp-ui-datetime-popup"
          positioner={<Popover.Positioner align="start" />}
        >
          <Popover.Title className="sp-ui-sr-only">{column.label}</Popover.Title>
          <div className="sp-ui-calendar">
            <Calendar
              required
              locale={display.resolvedOptions().locale}
              defaultMonth={day ?? undefined}
              value={day}
              onValueChange={setDay}
            />
          </div>
          <InputControl
            type="time"
            step={1}
            label="Time"
            description={display.resolvedOptions().timeZone}
            value={time}
            onValueChange={setTime}
            onKeyDown={(event) => {
              if (event.key === "Enter") event.preventDefault();
            }}
          />
          {invalid && (
            <span role="alert" className="sp-ui-field-error">
              Choose a time that exists on this day.
            </span>
          )}
          <div className="sp-ui-datetime-actions">
            <Button
              type="button"
              className="sp-ui-btn sp-ui-btn-primary"
              disabled={!next || Boolean(invalid)}
              onClick={() => {
                if (!next || invalid) return;
                if (!unchanged) onChange(next.toISOString());
                setOpen(false);
              }}
            >
              Apply
            </Button>
          </div>
        </Popover.Popup>
      </Popover.Root>
      {column.help && <Field.Description className="sp-ui-help">{column.help}</Field.Description>}
    </Field.Root>
  );
}
