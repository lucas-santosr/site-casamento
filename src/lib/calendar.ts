import { wedding } from "../config/wedding";

const start = new Date(wedding.dataISO);
const end = new Date(start.getTime() + 10 * 60 * 60 * 1000);
const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const title = `Casamento ${wedding.noivo} & ${wedding.noiva}`;
const where = `${wedding.cerimonia.local} — ${wedding.cerimonia.endereco.join(", ")}`;

export const googleCalendarUrl = () =>
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  `&text=${encodeURIComponent(title)}&dates=${fmt(start)}/${fmt(end)}` +
  `&location=${encodeURIComponent(where)}&details=${encodeURIComponent(location.origin)}`;

export function downloadIcs() {
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//casamento//PT-BR", "BEGIN:VEVENT",
    `UID:${fmt(start)}@casamento`, `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`, `DTEND:${fmt(end)}`,
    `SUMMARY:${title}`, `LOCATION:${where}`, `URL:${location.origin}`,
    "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Amanhã é o casamento!", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "casamento.ics";
  a.click();
}

export const weddingDate = start;
export const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
