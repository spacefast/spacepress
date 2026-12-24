import { calendar } from "@wordpress/icons";
import { Button, Calendar, Field, Icon, InputControl, Popover } from "@wordpress/ui";
import { useId, useState } from "react";

import { buttonProps } from "./buttonProps.js";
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

function localDateTime(day: Date, time: string, saved: Date | null) {
  const [hour, minute, second = 0] = time.split(":").map(Number);
  const next = new Date(day);
  next.setHours(hour, minute, second, saved?.getMilliseconds() ?? 0);
  // setHours picks the first occurrence of a repeated hour. Keep the saved
  // offset if it also represents this local time on the selected day.
  if (saved && saved.getTimezoneOffset() !== next.getTimezoneOffset()) {
    const delta = saved.getTimezoneOffset() - next.getTimezoneOffset();
    const alternative = new Date(next.getTime() + delta * 60_000);
    if (alternative.getTimezoneOffset() === saved.getTimezoneOffset()) return alternative;
  }
  return next;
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
  onChange: (value: string | null) => void;
}) {
  const id = useId();
  const saved = instant(value);
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState<Date | null>(null);
  const [time, setTime] = useState("");
  const next = day && time ? localDateTime(day, time, saved) : null;
  // A spring-forward gap would otherwise silently schedule an hour later.
  const invalid = next && localTime(next) !== (time.length === 5 ? time + ":00" : time);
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
              {...buttonProps("secondary", "default", "sp-ui-datetime-trigger")}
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
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? `${id}-error` : undefined}
            onValueChange={setTime}
            onKeyDown={(event) => {
              if (event.key === "Enter") event.preventDefault();
            }}
          />
          {invalid && (
            <span id={`${id}-error`} role="alert" className="sp-ui-field-error">
              Choose a time that exists on this day.
            </span>
          )}
          <div className="sp-ui-datetime-actions">
            {value && !column.required && (
              <Button
                type="button"
                {...buttonProps("secondary")}
                onClick={() => {
                  onChange(null);
                  setOpen(false);
                }}
              >
                Clear
              </Button>
            )}
            <Button
              type="button"
              {...buttonProps("primary")}
              disabled={!next || Boolean(invalid)}
              onClick={() => {
                if (!next || invalid) return;
                if (next.getTime() !== saved?.getTime()) onChange(next.toISOString());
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
