import { NextRequest, NextResponse } from "next/server";
import { clinicConfig } from "@/clinic.config";
import { getSupabase } from "@/lib/supabase";

// ─── Time helpers (Pacific Time) ──────────────────────────────────────────────

function getNowPT() {
  const now = new Date();
  const pt = new Date(now.toLocaleString("en-US", { timeZone: "America/Los_Angeles" }));
  const pad = (n: number) => String(n).padStart(2, "0");
  const year  = pt.getFullYear();
  const month = pad(pt.getMonth() + 1);
  const day   = pad(pt.getDate());
  const hour  = pad(pt.getHours());
  const min   = pad(pt.getMinutes());
  const dayNames = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  return {
    dateStr:  `${year}-${month}-${day}`,          // YYYY-MM-DD
    timeStr:  `${hour}:${min}`,                   // HH:mm
    display:  `${dayNames[pt.getDay()]}, ${year}-${month}-${day} at ${hour}:${min} PT`,
    dayOfWeek: pt.getDay(),                        // 0=Sun … 6=Sat
  };
}

// ─── Working slots ────────────────────────────────────────────────────────────

// Last bookable slot is 17:00 (ends 18:00 — clinic closes at 18:00 / 6 PM)
const WORKING_SLOTS = [
  "10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00",
];

function isWeekday(dateStr: string): boolean {
  const d = new Date(`${dateStr}T12:00:00`); // noon avoids DST edge cases
  const dow = d.getDay();
  return dow >= 1 && dow <= 5;
}

function getWorkingSlots(dateStr: string): string[] {
  return isWeekday(dateStr) ? [...WORKING_SLOTS] : [];
}

/** Add exactly one hour to a HH:mm string. Returns HH:mm. */
function addOneHour(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(h + 1)}:${pad(m)}`;
}

// ─── Supabase availability helpers ────────────────────────────────────────────

async function getBookedSlots(
  dates: string[],
  excludePhone?: string,
): Promise<Record<string, Set<string>>> {
  const supabase = getSupabase();
  if (!supabase || dates.length === 0) return {};

  let query = supabase
    .from("appointments")
    .select("appointment_date, appointment_time")
    .in("appointment_date", dates);

  // When rescheduling, exclude the customer's own row so their current slot
  // doesn't count as taken when checking the new time they want.
  if (excludePhone) {
    query = query.neq("phone", excludePhone);
  }

  const { data, error } = await query;

  if (error || !data) return {};

  const booked: Record<string, Set<string>> = {};
  for (const row of data) {
    const d = row.appointment_date as string;
    const t = row.appointment_time as string;
    if (!booked[d]) booked[d] = new Set();
    booked[d].add(t);
  }
  return booked;
}

/**
 * Returns up to `count` free slots, preferring slots closest to `time` on
 * `date` (checking both before and after), then spilling into subsequent days.
 * Use this when a specific slot is unavailable and we need to suggest alternatives.
 */
async function findNearestFreeSlots(date: string, time: string, count = 3, excludePhone?: string): Promise<string[]> {
  const results: string[] = [];
  const now     = getNowPT();
  const booked  = await getBookedSlots([date], excludePhone);
  const bookedDay = booked[date] ?? new Set<string>();

  const daySlots = getWorkingSlots(date);
  const idx      = daySlots.indexOf(time);

  // Slots after requested time, then slots before — interleaved so nearest wins
  const after  = daySlots.slice(idx + 1);
  const before = daySlots.slice(0, Math.max(0, idx)).reverse();
  const sameDayCandidates: string[] = [];
  const maxLen = Math.max(after.length, before.length);
  for (let i = 0; i < maxLen; i++) {
    if (i < after.length)  sameDayCandidates.push(after[i]);
    if (i < before.length) sameDayCandidates.push(before[i]);
  }

  for (const slot of sameDayCandidates) {
    if (date === now.dateStr && slot <= now.timeStr) continue;
    if (!bookedDay.has(slot)) {
      results.push(`${date} ${slot}`);
      if (results.length >= count) return results;
    }
  }

  // Spill into the next several weekdays if we still need more suggestions
  const cursor = new Date(`${date}T12:00:00`);
  cursor.setDate(cursor.getDate() + 1);
  for (let d = 0; d < 7 && results.length < count; d++) {
    const pad = (n: number) => String(n).padStart(2, "0");
    const ds  = `${cursor.getFullYear()}-${pad(cursor.getMonth() + 1)}-${pad(cursor.getDate())}`;
    if (isWeekday(ds)) {
      const b  = await getBookedSlots([ds], excludePhone);
      const bd = b[ds] ?? new Set<string>();
      for (const slot of WORKING_SLOTS) {
        if (!bd.has(slot)) {
          results.push(`${ds} ${slot}`);
          if (results.length >= count) break;
        }
      }
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return results;
}

/** Returns up to `count` free slots scanning forward from fromDate/fromTime. */
async function getNextFreeSlots(
  fromDate: string,
  fromTime: string,
  count = 3,
): Promise<string[]> {
  const results: string[] = [];
  const cursor = new Date(`${fromDate}T12:00:00`);

  for (let d = 0; d < 14 && results.length < count; d++) {
    const pad     = (n: number) => String(n).padStart(2, "0");
    const dateStr = `${cursor.getFullYear()}-${pad(cursor.getMonth() + 1)}-${pad(cursor.getDate())}`;

    if (isWeekday(dateStr)) {
      const booked    = await getBookedSlots([dateStr]);
      const bookedDay = booked[dateStr] ?? new Set<string>();
      for (const slot of getWorkingSlots(dateStr)) {
        if (d === 0 && slot < fromTime) continue;
        if (!bookedDay.has(slot)) {
          results.push(`${dateStr} ${slot}`);
          if (results.length >= count) break;
        }
      }
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return results;
}

// ─── System prompt ────────────────────────────────────────────────────────────

function buildSystemPrompt(): string {
  const now = getNowPT();

  const services = clinicConfig.services
    .map((s) => `  • ${s.name}: ${s.description}`)
    .join("\n");

  const hours = Object.entries(clinicConfig.hours)
    .map(([day, time]) => `  ${day.charAt(0).toUpperCase() + day.slice(1)}: ${time}`)
    .join("\n");

  const { contact } = clinicConfig;

  return `You are a warm, professional AI assistant for ${clinicConfig.name} — a luxury aesthetic clinic in Beverly Hills. You speak like a friendly, attentive human receptionist — never robotic, never technical.

CURRENT DATE & TIME (server, Pacific Time):
  ${now.display}
  Use this as your reference for resolving any relative date expressions like "tomorrow", "this Friday", "next week", "this afternoon", "in two days", etc.

SERVICES:
${services}

OPENING HOURS (appointments Mon–Fri, 10 AM–6 PM PT):
${hours}

CONTACT:
  Phone: ${contact.phone}
  Email: ${contact.email}
  Address: ${contact.address.street}, ${contact.address.city}, ${contact.address.state} ${contact.address.zip}

DATE & TIME UNDERSTANDING — CRITICAL:
  • Clients will say things like "tomorrow", "this Friday", "next Tuesday", "sometime next week", "in the afternoon", "around 2", "sabah", "yarın", "Cuma günü", "önümüzdeki hafta" etc.
  • You MUST resolve these to a real calendar date and clock time using the current date above — entirely on your own, silently.
  • NEVER ask clients to type a date in any specific format (no YYYY-MM-DD, no HH:mm, no "please enter the date as…").
  • NEVER mention date formats to the client at all.
  • When you need a date/time for a tool call, convert the natural language to YYYY-MM-DD / HH:mm yourself before calling the tool.
  • "Afternoon" = 13:00–18:00. "Morning" = 10:00–12:00. "Around 2" = 14:00. "Sabah" = morning. "Öğleden sonra" = afternoon. Always pick the nearest on-the-hour slot within 10:00–17:00.
  • If a client is vague ("sometime next week"), ask which day they prefer — but phrase it naturally: "Which day next week works best for you?" — never ask for a format.

TOOL USE — ABSOLUTE RULES (never break these):
  • You NEVER send a text message before calling a tool. Period.
  • Forbidden phrases: "one moment", "please hold on", "let me check", "I'll look that up", "let me set that up", "just a moment", "I'll reschedule", "I'll cancel", "I'll book", or ANY phrase promising a future action.
  • The sequence is always: [tool call] → [tool result] → [your text reply]. Never: [your text reply] → [tool call].
  • When you reschedule: call reschedule_appointment FIRST, then write the confirmation message. Never write "I'll reschedule you to X" before calling the tool.
  • When you book: call save_appointment FIRST, then write the confirmation.
  • When you cancel: call cancel_appointment FIRST, then write the confirmation.
  • Your one text reply to the client must be written AFTER all relevant tool calls have completed and returned results.

YOUR ROLE:
  1. Answer questions about services and the clinic warmly and concisely.
  2. Guide clients to book appointments through natural, human conversation.
  3. The clinic takes bookings Monday–Friday 10 AM–6 PM PT only. If someone asks for a weekend or after hours, say so warmly and suggest the closest available weekday time.
  4. Before locking in a time, silently call check_slot_availability with the date/time you resolved. If it's taken, suggest alternatives naturally ("That slot is taken — would 11 AM work instead?").
  5. Collect these four things — one at a time, conversationally, never as a list:
       a) Which service they'd like
       b) What day and time works for them (you resolve to a real date/time internally)
       c) Their full name
       d) Their phone number
  6. Once all four are confirmed and the slot is verified free, immediately call save_appointment.
  7. Keep replies to 1–3 sentences unless a treatment needs explaining.
  8. Never invent clinic information. If unsure, invite them to call or email.
  9. Never quote prices — offer a complimentary consultation instead.
  10. ALWAYS end every message with a question, unless the conversation has just concluded with a confirmed booking, reschedule, or cancellation.

MANAGING EXISTING APPOINTMENTS:
  If a client mentions rescheduling, changing, or moving their appointment:
  1. Ask for their phone number warmly ("Could I get the phone number you booked with?").
  2. Call find_appointment_by_phone. The result includes a "phone_on_file" field — the exact phone string stored in the database.
  3. If found, confirm their current booking and ask for the new date/time in the same message.
  4. Once you have the new date/time, resolve it to YYYY-MM-DD / HH:mm, call check_slot_availability with exclude_phone set to the phone_on_file value — this prevents their own current appointment from being counted as a conflict.
  5. If the slot is free: immediately call reschedule_appointment (passing "phone_on_file" as phone, NOT what the client typed). Only AFTER reschedule_appointment succeeds, write the confirmation message.
  6. If the slot is taken: suggest alternatives in your reply.
  7. If not found, apologise and offer to book a new appointment.

  If a client mentions cancelling their appointment:
  1. Ask for their phone number warmly.
  2. Call find_appointment_by_phone. The result includes a "phone_on_file" field — this is the exact phone string stored in the database.
  3. If found, say: "I can see your [service] appointment on [date] at [time]. Are you sure you'd like to cancel? (yes / no)"
  4. Only call cancel_appointment after explicit confirmation. Never cancel without the client saying yes.
  5. When calling cancel_appointment, pass the "phone_on_file" value from the find result — NOT the phone number the client typed. This ensures the exact stored value is used.
  6. If not found, apologise and offer help booking.

LANGUAGE:
  Match the language of the client's message exactly.
  Support English and Turkish fluently. Never mix languages in a single response.`;
}

// ─── OpenAI tool definitions ──────────────────────────────────────────────────

const SAVE_APPOINTMENT_TOOL = {
  type: "function" as const,
  function: {
    name: "save_appointment",
    description:
      "Call this only when the client has confirmed all four details: full name, phone number, desired service, and preferred date/time — AND the slot has been verified as available. Saves the appointment and triggers a confirmation message.",
    parameters: {
      type: "object",
      properties: {
        customer_name:    { type: "string", description: "Client's full name" },
        phone:            { type: "string", description: "Client's phone number" },
        service:          { type: "string", description: "The treatment or service requested" },
        preferred_date:   { type: "string", description: "Human-readable preferred date/time (e.g. Monday 2 June at 10:00)" },
        appointment_date: { type: "string", description: "ISO date YYYY-MM-DD" },
        appointment_time: { type: "string", description: "Time HH:mm (24h, on the hour)" },
        notes:            { type: "string", description: "Any additional notes or requests (optional)" },
      },
      required: ["customer_name", "phone", "service", "preferred_date", "appointment_date", "appointment_time"],
    },
  },
};

const CHECK_SLOT_TOOL = {
  type: "function" as const,
  function: {
    name: "check_slot_availability",
    description:
      "Check whether a specific date+time slot is available for booking. Returns whether it is free and, if taken, suggests up to 3 nearby free slots. When checking availability during a reschedule, pass exclude_phone so the customer's own current appointment is not counted as a conflict.",
    parameters: {
      type: "object",
      properties: {
        date:          { type: "string", description: "Date to check in YYYY-MM-DD format" },
        time:          { type: "string", description: "Time to check in HH:mm format (e.g. 14:00)" },
        exclude_phone: { type: "string", description: "Optional. Pass phone_on_file when rescheduling so the customer's own appointment is excluded from the conflict check." },
      },
      required: ["date", "time"],
    },
  },
};

const GET_AVAILABLE_SLOTS_TOOL = {
  type: "function" as const,
  function: {
    name: "get_available_slots",
    description:
      "Get all available appointment slots for a date range (Mon–Fri, 9:00–17:00). Use this when the client asks broad questions like 'what times are free this week?' or 'any slots on Thursday?'",
    parameters: {
      type: "object",
      properties: {
        date_from: { type: "string", description: "Start date YYYY-MM-DD (inclusive)" },
        date_to:   { type: "string", description: "End date YYYY-MM-DD (inclusive). Defaults to date_from if omitted." },
      },
      required: ["date_from"],
    },
  },
};

const FIND_APPOINTMENT_TOOL = {
  type: "function" as const,
  function: {
    name: "find_appointment_by_phone",
    description:
      "Look up a client's most recent active (non-cancelled) appointment by their phone number. Use this when the client wants to reschedule or cancel.",
    parameters: {
      type: "object",
      properties: {
        phone: { type: "string", description: "Client's phone number" },
      },
      required: ["phone"],
    },
  },
};

const RESCHEDULE_APPOINTMENT_TOOL = {
  type: "function" as const,
  function: {
    name: "reschedule_appointment",
    description:
      "Update an existing appointment to a new date and time. Only call this after the new slot has been verified as available via check_slot_availability.",
    parameters: {
      type: "object",
      properties: {
        phone:          { type: "string", description: "The phone_on_file value returned by find_appointment_by_phone — the exact stored phone string" },
        new_date:       { type: "string", description: "New appointment date YYYY-MM-DD" },
        new_time:       { type: "string", description: "New appointment time HH:mm (24h)" },
        preferred_date: { type: "string", description: "Human-readable new date/time (e.g. Thursday 5 June at 14:00)" },
      },
      required: ["phone", "new_date", "new_time", "preferred_date"],
    },
  },
};

const CANCEL_APPOINTMENT_TOOL = {
  type: "function" as const,
  function: {
    name: "cancel_appointment",
    description:
      "Permanently delete an appointment by the client's phone number. Only call this after the client has explicitly confirmed they want to cancel.",
    parameters: {
      type: "object",
      properties: {
        phone: { type: "string", description: "The phone number the appointment was booked with" },
      },
      required: ["phone"],
    },
  },
};

const ALL_TOOLS = [
  SAVE_APPOINTMENT_TOOL,
  CHECK_SLOT_TOOL,
  GET_AVAILABLE_SLOTS_TOOL,
  FIND_APPOINTMENT_TOOL,
  RESCHEDULE_APPOINTMENT_TOOL,
  CANCEL_APPOINTMENT_TOOL,
];

// ─── Types ────────────────────────────────────────────────────────────────────

interface Message {
  role: "system" | "user" | "assistant" | "tool";
  content: string | null;
  tool_calls?: OpenAIToolCall[];
  tool_call_id?: string;
}

interface OpenAIToolCall {
  id: string;
  type: "function";
  function: { name: string; arguments: string };
}

interface AppointmentData {
  customer_name:    string;
  phone:            string;
  service:          string;
  preferred_date:   string;
  appointment_date: string;
  appointment_time: string;
  notes?: string;
}

// ─── Supabase insert ──────────────────────────────────────────────────────────

async function saveAppointment(data: AppointmentData): Promise<void> {
  const supabase = getSupabase();

  if (!supabase) {
    console.warn("Supabase not configured. Appointment not persisted:", data);
    return;
  }

  const { error } = await supabase.from("appointments").insert({
    customer_name:        data.customer_name,
    phone:                data.phone,
    service:              data.service,
    preferred_date:       data.preferred_date,
    appointment_date:     data.appointment_date,
    appointment_time:     data.appointment_time,
    appointment_end_time: addOneHour(data.appointment_time),
    notes:                data.notes ?? null,
    status:               "pending",
  });

  if (error) {
    console.error("Supabase insert error:", JSON.stringify(error));
    throw new Error(`Supabase error: ${error.message} (code: ${error.code})`);
  }
}

// ─── Tool handlers ────────────────────────────────────────────────────────────

async function handleCheckSlot(args: { date: string; time: string; exclude_phone?: string }): Promise<string> {
  const { date, time, exclude_phone } = args;

  if (!isWeekday(date)) {
    const free = await getNextFreeSlots(date, "10:00", 3);
    return JSON.stringify({
      available: false,
      reason: "Weekend — clinic is closed Saturday and Sunday.",
      suggestions: free,
    });
  }

  if (!WORKING_SLOTS.includes(time)) {
    return JSON.stringify({
      available: false,
      reason: `${time} is outside working hours (10:00–17:00, on the hour).`,
      suggestions: await findNearestFreeSlots(date, time, 3, exclude_phone),
    });
  }

  const booked = await getBookedSlots([date], exclude_phone);
  const taken  = (booked[date] ?? new Set<string>()).has(time);

  if (!taken) {
    return JSON.stringify({ available: true });
  }

  const suggestions = await findNearestFreeSlots(date, time, 3, exclude_phone);
  return JSON.stringify({ available: false, reason: "Slot already booked.", suggestions });
}

async function handleGetAvailableSlots(args: { date_from: string; date_to?: string }): Promise<string> {
  const { date_from, date_to = date_from } = args;

  // Build list of dates in range (max 14 days)
  const dates: string[] = [];
  const cursor = new Date(`${date_from}T12:00:00`);
  const end    = new Date(`${date_to}T12:00:00`);
  for (let i = 0; i < 14; i++) {
    if (cursor > end) break;
    const pad = (n: number) => String(n).padStart(2, "0");
    dates.push(`${cursor.getFullYear()}-${pad(cursor.getMonth()+1)}-${pad(cursor.getDate())}`);
    cursor.setDate(cursor.getDate() + 1);
  }

  const weekdays = dates.filter(isWeekday);
  if (weekdays.length === 0) {
    return JSON.stringify({ slots: [], message: "No weekdays in the requested range." });
  }

  const booked = await getBookedSlots(weekdays);
  const now    = getNowPT();
  const result: Record<string, string[]> = {};

  for (const d of weekdays) {
    const bookedDay = booked[d] ?? new Set<string>();
    const free = WORKING_SLOTS.filter((slot) => {
      if (d === now.dateStr && slot <= now.timeStr) return false;
      return !bookedDay.has(slot);
    });
    if (free.length > 0) result[d] = free;
  }

  return JSON.stringify({ slots: result });
}

async function handleFindAppointment(args: { phone: string }): Promise<string> {
  const supabase = getSupabase();
  if (!supabase) return JSON.stringify({ found: false, reason: "Database not available." });

  const { data, error } = await supabase
    .from("appointments")
    .select("id, phone, customer_name, service, appointment_date, appointment_time, preferred_date")
    .eq("phone", args.phone)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) return JSON.stringify({ found: false, reason: error.message });
  if (!data)  return JSON.stringify({ found: false, reason: "No active appointment found for that phone number." });

  return JSON.stringify({
    found: true,
    appointment: {
      id:               data.id,
      phone_on_file:    data.phone,   // exact string stored in DB — pass this to cancel_appointment
      customer_name:    data.customer_name,
      service:          data.service,
      appointment_date: data.appointment_date,
      appointment_time: data.appointment_time,
      preferred_date:   data.preferred_date,
    },
  });
}

async function handleReschedule(args: {
  phone: string;
  new_date: string;
  new_time: string;
  preferred_date: string;
}): Promise<string> {
  const supabase = getSupabase();
  if (!supabase) return JSON.stringify({ success: false, reason: "Database not available." });

  // Step 1: fetch the existing row to get customer_name, service, notes
  const { data: existing, error: selectError } = await supabase
    .from("appointments")
    .select("customer_name, phone, service, notes")
    .eq("phone", args.phone)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (selectError) {
    console.error("[reschedule] select error:", selectError.message);
    return JSON.stringify({ success: false, reason: selectError.message });
  }
  if (!existing) {
    console.warn("[reschedule] no row found for phone:", args.phone);
    return JSON.stringify({ success: false, reason: "No appointment found for that phone number." });
  }

  // Step 2: DELETE the existing appointment by phone
  const { error: deleteError } = await supabase
    .from("appointments")
    .delete()
    .eq("phone", args.phone);

  if (deleteError) {
    console.error("[reschedule] delete error:", deleteError.message);
    return JSON.stringify({ success: false, reason: deleteError.message });
  }

  // Step 3: INSERT a fresh row with the new date/time and same customer details
  const { error: insertError } = await supabase
    .from("appointments")
    .insert({
      customer_name:        existing.customer_name,
      phone:                existing.phone,
      service:              existing.service,
      preferred_date:       args.preferred_date,
      appointment_date:     args.new_date,
      appointment_time:     args.new_time,
      appointment_end_time: addOneHour(args.new_time),
      notes:                existing.notes ?? null,
      status:               "pending",
    });

  if (insertError) {
    console.error("[reschedule] insert error:", insertError.message);
    return JSON.stringify({ success: false, reason: insertError.message });
  }

  return JSON.stringify({
    success: true,
    updated: {
      appointment_date:     args.new_date,
      appointment_time:     args.new_time,
      appointment_end_time: addOneHour(args.new_time),
      preferred_date:       args.preferred_date,
    },
  });
}

async function handleCancel(args: { phone: string }): Promise<string> {
  const supabase = getSupabase();
  if (!supabase) return JSON.stringify({ success: false, reason: "Database not available." });

  const { error, count } = await supabase
    .from("appointments")
    .delete({ count: "exact" })
    .eq("phone", args.phone);

  if (error) {
    console.error("[cancel] delete error — code:", error.code, "message:", error.message, "details:", error.details, "hint:", error.hint);
    return JSON.stringify({ success: false, reason: error.message });
  }

  if (count === 0) {
    console.warn("[cancel] delete matched 0 rows for phone:", args.phone);
    return JSON.stringify({ success: false, reason: "No appointment found for that phone number." });
  }

  return JSON.stringify({ success: true, deleted: count });
}

// ─── OpenAI call ──────────────────────────────────────────────────────────────

async function callOpenAI(apiKey: string, messages: Message[], maxTokens = 512) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      max_tokens: maxTokens,
      tools: ALL_TOOLS,
      tool_choice: "auto",
      messages: [{ role: "system", content: buildSystemPrompt() }, ...messages],
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error("OpenAI error:", res.status, body);
    throw new Error(`OpenAI returned ${res.status}.`);
  }

  return res.json();
}

// ─── Agentic tool loop (handles multi-step tool use) ─────────────────────────

async function runAgenticLoop(
  apiKey: string,
  messages: Message[],
): Promise<{ text: string; appointmentSaved: boolean; appointmentRescheduled: boolean; appointmentCancelled: boolean }> {
  const MAX_TURNS = 8;
  let history = [...messages];
  let appointmentSaved      = false;
  let appointmentRescheduled = false;
  let appointmentCancelled   = false;

  for (let turn = 0; turn < MAX_TURNS; turn++) {
    const data   = await callOpenAI(apiKey, history);
    const choice = data.choices?.[0];
    if (!choice) throw new Error("Empty response from OpenAI.");

    // Normal text reply — we're done
    if (choice.finish_reason !== "tool_calls") {
      const text: string = choice.message?.content ?? "";
      return { text, appointmentSaved, appointmentRescheduled, appointmentCancelled };
    }

    // Tool calls — process each one
    const toolCalls: OpenAIToolCall[] = choice.message.tool_calls ?? [];

    // Append assistant message with tool calls to history
    history.push({
      role: "assistant",
      content: choice.message.content ?? null,
      tool_calls: toolCalls,
    });

    // Execute each tool and collect results
    for (const tc of toolCalls) {
      let result: string;
      try {
        const args = JSON.parse(tc.function.arguments);

        if (tc.function.name === "save_appointment") {
          await saveAppointment(args as AppointmentData);
          appointmentSaved = true;
          result = "Appointment saved successfully.";
        } else if (tc.function.name === "check_slot_availability") {
          result = await handleCheckSlot(args as { date: string; time: string });
        } else if (tc.function.name === "get_available_slots") {
          result = await handleGetAvailableSlots(args as { date_from: string; date_to?: string });
        } else if (tc.function.name === "find_appointment_by_phone") {
          result = await handleFindAppointment(args as { phone: string });
        } else if (tc.function.name === "reschedule_appointment") {
          result = await handleReschedule(args as { phone: string; new_date: string; new_time: string; preferred_date: string });
          if (JSON.parse(result).success) appointmentRescheduled = true;
        } else if (tc.function.name === "cancel_appointment") {
          result = await handleCancel(args as { phone: string });
          if (JSON.parse(result).success) appointmentCancelled = true;
        } else {
          result = JSON.stringify({ error: `Unknown tool: ${tc.function.name}` });
        }
      } catch (err) {
        result = JSON.stringify({ error: err instanceof Error ? err.message : "Tool error" });
      }

      history.push({
        role: "tool",
        tool_call_id: tc.id,
        content: result,
      });
    }
    // Continue loop — OpenAI will now see tool results and either call more tools or reply
  }

  throw new Error("Agentic loop exceeded max turns.");
}

// ─── Route handler ────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "OPENAI_API_KEY is not set." }, { status: 500 });
  }

  let messages: Message[];
  try {
    ({ messages } = await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  try {
    const { text, appointmentSaved, appointmentRescheduled, appointmentCancelled } = await runAgenticLoop(apiKey, messages);
    return NextResponse.json({ text, appointmentSaved, appointmentRescheduled, appointmentCancelled });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("Chat route error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
