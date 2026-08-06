const STORAGE_KEY = "ref-activity-hub-fy27-en-v1";
const LOG_KEY = "ref-activity-hub-fy27-en-log-v1";

const CATEGORIES = [
  { name: "Pantry", color: "#d98215", background: "rgba(217,130,21,.14)" },
  { name: "Workplace Engagement", color: "#7257dc", background: "rgba(114,87,220,.13)" },
  { name: "Wellness", color: "#e14d61", background: "rgba(225,77,97,.13)" },
  { name: "Sustainability", color: "#0d968b", background: "rgba(13,150,139,.13)" },
  { name: "Dining", color: "#2563eb", background: "rgba(37,99,235,.13)" }
];

const TEAMS = [
  "RE&F Leadership",
  "Workplace Experience",
  "Facilities Operations",
  "Project Management",
  "Sustainability",
  "Other"
];

const TEAM_STYLES = {
  "RE&F Leadership": { color: "#2563eb", background: "rgba(37,99,235,.14)" },
  "Workplace Experience": { color: "#16a34a", background: "rgba(22,163,74,.14)" },
  "Facilities Operations": { color: "#e08b13", background: "rgba(224,139,19,.15)" },
  "Project Management": { color: "#7c3aed", background: "rgba(124,58,237,.14)" },
  Sustainability: { color: "#0891b2", background: "rgba(8,145,178,.14)" },
  Other: { color: "#6b7280", background: "rgba(107,114,128,.14)" }
};

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function dateValue(date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

const TYPE_TEAM = {
  Pantry: "Workplace Experience",
  "Workplace Engagement": "Workplace Experience",
  Wellness: "Workplace Experience",
  Sustainability: "Sustainability",
  Dining: "Facilities Operations"
};

const FY27_ROWS = [
  ["FY27 Q1", "Summer Vibe", "2026-07-03", "Opening event", "Dining"],
  ["FY27 Q1", "Summer Vibe", "2026-07-07", "Minor Heat Solar Term Free-Flow Sour Plum Drink", "Dining"],
  ["FY27 Q1", "Summer Vibe", "2026-07-10", "Osmanthus Lotus Root DIY Workshop", "Dining"],
  ["FY27 Q1", "Summer Vibe", "2026-07-01", "Ice-cream Month", "Pantry", "2026-07-31"],
  ["FY27 Q1", "Summer Vibe", "2026-07-23", "Summer Heat Cooling Set Meal", "Dining"],
  ["FY27 Q1", "Summer Vibe", "2026-07-28", "Gym open class", "Wellness"],
  ["FY27 Q1", "Summer Vibe", "2026-08-08", "August 8 National Fitness Day – Burn Calories, Redeem Rewards", "Dining"],
  ["FY27 Q1", "Summer Vibe", "2026-08-19", "Qixi Festival Fruit & Flower Basket DIY Workshop", "Dining"],
  ["FY27 Q1", "Summer Vibe", "2026-08-23", "End of Summer Heat Cooling Set Meal", "Dining"],
  ["FY27 Q1", "Summer Vibe", "2026-08-15", "Summer Vacation Parent-Child Baking Workshop", "Dining"],
  ["FY27 Q1", "Summer Vibe", "2026-08-03", "Office Detox Program", "Sustainability", "2026-08-28"],
  ["FY27 Q1", "Mid-Autumn Festival", "2026-09-25", "Mid-Autumn Festival", "Pantry"],
  ["FY27 Q1", "Mid-Autumn Festival", "2026-09-07", "GYM Camp", "Wellness", "2026-09-11"],
  ["FY27 Q1", "Mid-Autumn Festival", "2026-09-14", "Dining Survey", "Dining", "2026-09-18"],
  ["FY27 Q1", "Mid-Autumn Festival", "2026-09-24", "Mid-Autumn Garden Party (Games & Quiz Challenges)", "Dining"],
  ["FY27 Q1", "Mid-Autumn Festival", "2026-09-22", "Mooncake DIY Workshop", "Dining"],
  ["FY27 Q2", "Halloween", "2026-10-30", "Restaurant Halloween Parade (Halloween-Themed Meals & NPC Treasure Hunt Puzzle Game)", "Dining"],
  ["FY27 Q2", "Halloween", "2026-10-31", "Halloween Pumpkin Carving Workshop", "Dining"],
  ["FY27 Q2", "Thanksgiving", "2026-11-23", "Thanksgiving Pantry F&B Expeiences", "Pantry", "2026-11-27"],
  ["FY27 Q2", "Thanksgiving", "2026-11-25", "Give Back with the Restaurant: Gratitude Meal Donation Program", "Dining"],
  ["FY27 Q2", "Thanksgiving", "2026-11-26", "Thanksgiving Turkey Set Meal (Western Restaurant)", "Dining"],
  ["FY27 Q2", "Thanksgiving", "2026-11-24", "Thanksgiving Pumpkin Pie DIY Workshop", "Dining"],
  ["FY27 Q2", "Thanksgiving", "2026-11-11", "11.11 Restaurant Surprise Discount – “Half Price on Anything with 1”", "Dining"],
  ["FY27 Q2", "Thanksgiving", "2026-11-02", "Office Detox Program", "Sustainability", "2026-11-27"],
  ["FY27 Q2", "Christmas", "2026-12-25", "Christmas", "Workplace Engagement"],
  ["FY27 Q2", "Christmas", "2026-12-21", "Christmas F&B Experiences", "Pantry", "2026-12-25"],
  ["FY27 Q2", "Christmas", "2026-12-21", "Christmas Carnival Week", "Dining", "2026-12-25"],
  ["FY27 Q2", "Christmas", "2026-12-01", "Christmas Wish Box – Santa Claus Will Randomly Pick and Fulfill Wishes", "Dining", "2026-12-18"],
  ["FY27 Q2", "Christmas", "2026-12-18", "Gingerbread Man DIY Workshop", "Dining"],
  ["FY27 Q3", "New Year", "2027-01-29", "Lunar New Year", "Workplace Engagement"],
  ["FY27 Q3", "New Year", "2027-01-08", "Interactive Installation – “What Should I Eat Today?”", "Dining", "2027-01-29"],
  ["FY27 Q3", "New Year", "2027-01-15", "New Year Set Meal", "Dining"],
  ["FY27 Q3", "New Year", "2027-01-16", "Laba Festival Workshop", "Dining"],
  ["FY27 Q3", "Chinese New Year", "2027-02-01", "Office Detox Program", "Sustainability", "2027-02-26"],
  ["FY27 Q3", "Chinese New Year", "2027-02-22", "Gym Marathon", "Wellness", "2027-02-26"],
  ["FY27 Q3", "Chinese New Year", "2027-02-05", "Chinese New Year Celebration", "Dining"],
  ["FY27 Q3", "Chinese New Year", "2027-02-01", "Lunar New Year F&B Experiences", "Pantry", "2027-02-05"],
  ["FY27 Q3", "International Women's Day", "2027-03-01", "Dining Survey", "Dining", "2027-03-05"],
  ["FY27 Q3", "International Women's Day", "2027-03-08", "Tablecloth Graffiti – Leave Her a Message", "Dining"],
  ["FY27 Q3", "International Women's Day", "2027-03-08", "Restaurant “Women's Day Repair Factory”", "Dining"],
  ["FY27 Q3", "International Women's Day", "2027-03-01", "Simone de Beauvoir Themed Interactive Wall", "Dining", "2027-03-12"],
  ["FY27 Q3", "International Women's Day", "2027-03-08", "International Women’s Day Special Set Meal", "Dining"],
  ["FY27 Q4", "Earth Month", "2027-04-12", "Book-for-Veggies Exchange Program", "Dining", "2027-04-16"],
  ["FY27 Q4", "Earth Month", "2027-04-22", "Earth Day Special Drink – Free with Your Own Cup", "Dining"],
  ["FY27 Q4", "Earth Month", "2027-04-05", "Qing Ming", "Pantry"],
  ["FY27 Q4", "Earth Month", "2027-04-01", "Earth Month Program", "Pantry", "2027-04-30"],
  ["FY27 Q4", "Earth Month", "2027-04-01", "Earth Month", "Sustainability", "2027-04-30"],
  ["FY27 Q4", "Earth Month", "2027-04-05", "Office Detox Program", "Sustainability", "2027-04-30"],
  ["FY27 Q4", "Earth Month", "2027-04-22", "Zero-Waste Workshop", "Dining"],
  ["FY27 Q4", "Spring Vibe", "2027-05-09", "Mother’s Day Set Meal", "Dining"],
  ["FY27 Q4", "Spring Vibe", "2027-05-20", "520 Workshop", "Dining"],
  ["FY27 Q4", "Dragon Boat", "2027-06-09", "Dragon Boat Festival Rice Dumpling DIY Workshop", "Dining"],
  ["FY27 Q4", "Dragon Boat", "2027-06-01", "Children’s Day Set Meal", "Dining"],
  ["FY27 Q4", "Dragon Boat", "2027-06-21", "Summer Solstice Cooling Special Drinks", "Dining"],
  ["FY27 Q4", "Dragon Boat", "2027-06-18", "618 Super Value Mystery Meal Box", "Dining"],
  ["FY27 Q4", "Dragon Boat", "2027-06-09", "Dragon Boat Festival", "Pantry"]
];

const SAMPLE_ACTIVITIES = FY27_ROWS.map(([quarter, topic, startDate, title, category, endDate = startDate]) => ({
  id: crypto.randomUUID(),
  title,
  category,
  quarter,
  topic,
  startDate,
  endDate,
  time: "",
  team: TYPE_TEAM[category],
  contact: "TBD",
  capacity: "",
  registration: "",
  link: "",
  notes: `${quarter} · ${topic}`,
  important: category === "Workplace Engagement"
}));

let activities = loadJson(STORAGE_KEY, SAMPLE_ACTIVITIES);
let logs = loadJson(LOG_KEY, []);
let currentDate = new Date();
currentDate.setHours(12, 0, 0, 0);
let weekStart = getWeekStart(currentDate);
let currentView = "month";

const elements = {
  periodTitle: document.querySelector("#periodTitle"),
  calendarGrid: document.querySelector("#calendarGrid"),
  weekHeader: document.querySelector("#weekHeader"),
  weekGrid: document.querySelector("#weekGrid"),
  listBody: document.querySelector("#listBody"),
  monthView: document.querySelector("#monthView"),
  weekView: document.querySelector("#weekView"),
  listView: document.querySelector("#listView"),
  categoryFilter: document.querySelector("#categoryFilter"),
  teamFilter: document.querySelector("#teamFilter"),
  searchInput: document.querySelector("#searchInput"),
  activeFilters: document.querySelector("#activeFilters"),
  statsBar: document.querySelector("#statsBar"),
  legendBar: document.querySelector("#legendBar"),
  editMode: document.querySelector("#editMode"),
  addButton: document.querySelector("#addButton"),
  activityDialog: document.querySelector("#activityDialog"),
  activityForm: document.querySelector("#activityForm"),
  formTitle: document.querySelector("#formTitle"),
  formError: document.querySelector("#formError"),
  deleteButton: document.querySelector("#deleteButton"),
  detailDialog: document.querySelector("#detailDialog"),
  detailContent: document.querySelector("#detailContent"),
  logDialog: document.querySelector("#logDialog"),
  logContent: document.querySelector("#logContent"),
  importInput: document.querySelector("#importInput")
};

function loadJson(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
  localStorage.setItem(LOG_KEY, JSON.stringify(logs));
}

function logChange(action, title) {
  logs.unshift({
    timestamp: new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date()),
    action,
    title
  });
  logs = logs.slice(0, 200);
}

function parseDate(value) {
  return new Date(`${value}T12:00:00`);
}

function getWeekStart(date) {
  const start = new Date(date);
  start.setDate(start.getDate() - start.getDay());
  start.setHours(12, 0, 0, 0);
  return start;
}

function getCategory(name) {
  return CATEGORIES.find((category) => category.name === name) || CATEGORIES.at(-1);
}

function getTeamStyle(team) {
  return TEAM_STYLES[team] || TEAM_STYLES.Other;
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function safeExternalUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function formatDate(value, options = { month: "short", day: "numeric" }) {
  return new Intl.DateTimeFormat("en-US", options).format(parseDate(value));
}

function activityCovers(activity, targetDate) {
  const target = dateValue(targetDate);
  return activity.startDate <= target && activity.endDate >= target;
}

function filteredActivities() {
  const category = elements.categoryFilter.value;
  const team = elements.teamFilter.value;
  const query = elements.searchInput.value.trim().toLowerCase();

  return activities.filter((activity) => {
    const searchable = [
      activity.title,
      activity.team,
      activity.contact,
      activity.notes
    ].join(" ").toLowerCase();

    return (!category || activity.category === category)
      && (!team || activity.team === team)
      && (!query || searchable.includes(query));
  });
}

function setupOptions() {
  CATEGORIES.forEach(({ name }) => {
    elements.categoryFilter.add(new Option(name, name));
    document.querySelector("#activityCategory").add(new Option(name, name));
  });
  TEAMS.forEach((team) => {
    elements.teamFilter.add(new Option(team, team));
    document.querySelector("#activityTeam").add(new Option(team, team));
  });
}

function renderActiveFilters() {
  const values = [
    elements.categoryFilter.value,
    elements.teamFilter.value,
    elements.searchInput.value.trim() && `Search: ${elements.searchInput.value.trim()}`
  ].filter(Boolean);
  elements.activeFilters.innerHTML = values
    .map((value) => `<span class="active-filter">${escapeHtml(value)}</span>`)
    .join("");
}

function renderStats() {
  const visible = filteredActivities();
  const important = visible.filter((activity) => activity.important).length;
  elements.statsBar.innerHTML = `
    <span>Total: <strong>${visible.length}</strong> activities</span>
    <span>Leadership priorities: <strong>${important}</strong></span>
  `;
}

function renderLegend() {
  const teams = TEAMS.map((team) => {
    const style = getTeamStyle(team);
    return `<span class="legend-chip"><i class="legend-dot" style="background:${style.color}"></i>${escapeHtml(team)}</span>`;
  }).join("");
  elements.legendBar.innerHTML = `
    <span class="legend-title">Owner Team</span>${teams}
  `;
}

function createEventButton(activity, className = "event-pill") {
  const button = document.createElement("button");
  const style = getTeamStyle(activity.team);
  button.type = "button";
  button.className = `${className}${activity.important ? " important" : ""}`;
  button.style.color = style.color;
  button.style.background = style.background;
  button.style.borderLeftColor = style.color;
  button.textContent = activity.title;
  button.title = `${activity.title}\n${activity.team}`;
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    showDetail(activity.id);
  });
  return button;
}

function renderMonth() {
  elements.periodTitle.textContent = `${MONTH_NAMES[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
  const first = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1, 12);
  const gridStart = new Date(first);
  gridStart.setDate(first.getDate() - first.getDay());
  const visible = filteredActivities();
  const today = dateValue(new Date());
  elements.calendarGrid.innerHTML = "";

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + index);
    const day = document.createElement("div");
    day.className = "calendar-day";
    if (date.getMonth() !== currentDate.getMonth()) day.classList.add("outside");
    if ([0, 6].includes(date.getDay())) day.classList.add("weekend");
    if (dateValue(date) === today) day.classList.add("today");

    const number = document.createElement("span");
    number.className = "day-number";
    number.textContent = date.getDate();
    day.append(number);

    const dayActivities = visible
      .filter((activity) => activityCovers(activity, date))
      .sort((a, b) => a.startDate.localeCompare(b.startDate));
    dayActivities.slice(0, 3).forEach((activity) => day.append(createEventButton(activity)));

    if (dayActivities.length > 3) {
      const more = document.createElement("span");
      more.className = "more-label";
      more.textContent = `+${dayActivities.length - 3} more`;
      day.append(more);
    }

    day.addEventListener("click", () => {
      if (elements.editMode.checked) openActivityForm(null, dateValue(date));
    });
    elements.calendarGrid.append(day);
  }
}

function renderWeek() {
  const end = new Date(weekStart);
  end.setDate(end.getDate() + 6);
  elements.periodTitle.textContent =
    `${formatDate(dateValue(weekStart), { month: "short", day: "numeric" })} - `
    + `${formatDate(dateValue(end), { month: "short", day: "numeric", year: "numeric" })}`;
  const visible = filteredActivities();
  const today = dateValue(new Date());
  elements.weekHeader.innerHTML = "";
  elements.weekGrid.innerHTML = "";

  for (let index = 0; index < 7; index += 1) {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);
    const heading = document.createElement("div");
    heading.className = `week-heading${dateValue(date) === today ? " today" : ""}`;
    heading.innerHTML = `<span>${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][index]}</span><strong>${date.getDate()}</strong>`;
    elements.weekHeader.append(heading);

    const column = document.createElement("div");
    column.className = "week-column";
    visible.filter((activity) => activityCovers(activity, date)).forEach((activity) => {
      const button = createEventButton(activity, "week-event");
      button.innerHTML = `${escapeHtml(button.textContent)}`
        + `<span>${escapeHtml(activity.time || "Time TBD")}</span>`;
      column.append(button);
    });
    column.addEventListener("click", () => {
      if (elements.editMode.checked) openActivityForm(null, dateValue(date));
    });
    elements.weekGrid.append(column);
  }
}

function renderList() {
  const visible = filteredActivities()
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
  elements.listBody.innerHTML = "";

  if (!visible.length) {
    elements.listBody.innerHTML = '<tr><td colspan="7" class="empty-state">No activities found</td></tr>';
    return;
  }

  visible.forEach((activity) => {
    const category = getCategory(activity.category);
    const row = document.createElement("tr");
    const range = activity.startDate === activity.endDate
      ? formatDate(activity.startDate, { year: "numeric", month: "short", day: "numeric" })
      : `${formatDate(activity.startDate)} - ${formatDate(activity.endDate)}`;
    row.innerHTML = `
      <td><strong>${escapeHtml(activity.title)}${activity.important ? " ★" : ""}</strong></td>
      <td><span class="category-badge" style="color:${category.color};background:${category.background}">${escapeHtml(activity.category)}</span></td>
      <td>${escapeHtml(activity.quarter || "—")}</td>
      <td>${escapeHtml(activity.topic || "—")}</td>
      <td>${escapeHtml(range)}</td>
      <td>${escapeHtml(activity.time || "—")}</td>
      <td>${escapeHtml(activity.team)}</td>
    `;
    row.addEventListener("click", () => showDetail(activity.id));
    elements.listBody.append(row);
  });
}

function render() {
  renderActiveFilters();
  renderStats();
  renderLegend();
  renderMonth();
  renderWeek();
  renderList();
  elements.addButton.classList.toggle("hidden", !elements.editMode.checked);
}

function setView(view) {
  currentView = view;
  elements.monthView.classList.toggle("hidden", view !== "month");
  elements.weekView.classList.toggle("hidden", view !== "week");
  elements.listView.classList.toggle("hidden", view !== "list");
  document.querySelectorAll(".view-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });
  if (view === "month") renderMonth();
  if (view === "week") renderWeek();
  if (view === "list") {
    elements.periodTitle.textContent = "All Activities";
    renderList();
  }
}

function changePeriod(direction) {
  if (currentView === "month") {
    currentDate.setMonth(currentDate.getMonth() + direction);
  } else if (currentView === "week") {
    weekStart.setDate(weekStart.getDate() + direction * 7);
  }
  render();
  setView(currentView);
}

function openActivityForm(activity, selectedDate = dateValue(new Date())) {
  if (!elements.editMode.checked) return;
  elements.activityForm.reset();
  elements.formError.textContent = "";
  document.querySelector("#activityId").value = activity?.id || "";
  document.querySelector("#activityTitle").value = activity?.title || "";
  document.querySelector("#activityCategory").value = activity?.category || CATEGORIES[0].name;
  document.querySelector("#activityTeam").value = activity?.team || TEAMS[0];
  document.querySelector("#activityQuarter").value = activity?.quarter || "";
  document.querySelector("#activityTopic").value = activity?.topic || "";
  document.querySelector("#activityStart").value = activity?.startDate || selectedDate;
  document.querySelector("#activityEnd").value = activity?.endDate || selectedDate;
  document.querySelector("#activityTime").value = activity?.time || "";
  document.querySelector("#activityContact").value = activity?.contact || "";
  document.querySelector("#activityCapacity").value = activity?.capacity || "";
  document.querySelector("#activityRegistration").value = activity?.registration || "";
  document.querySelector("#activityLink").value = activity?.link || "";
  document.querySelector("#activityNotes").value = activity?.notes || "";
  document.querySelector("#activityImportant").checked = Boolean(activity?.important);
  elements.formTitle.textContent = activity ? "Edit Activity" : "New Activity";
  elements.deleteButton.classList.toggle("hidden", !activity);
  elements.activityDialog.showModal();
}

function readActivityForm() {
  return {
    id: document.querySelector("#activityId").value || crypto.randomUUID(),
    title: document.querySelector("#activityTitle").value.trim(),
    category: document.querySelector("#activityCategory").value,
    team: document.querySelector("#activityTeam").value,
    quarter: document.querySelector("#activityQuarter").value,
    topic: document.querySelector("#activityTopic").value.trim(),
    startDate: document.querySelector("#activityStart").value,
    endDate: document.querySelector("#activityEnd").value,
    time: document.querySelector("#activityTime").value.trim(),
    contact: document.querySelector("#activityContact").value.trim(),
    capacity: document.querySelector("#activityCapacity").value,
    registration: document.querySelector("#activityRegistration").value,
    link: document.querySelector("#activityLink").value.trim(),
    notes: document.querySelector("#activityNotes").value.trim(),
    important: document.querySelector("#activityImportant").checked
  };
}

function showDetail(id) {
  const activity = activities.find((item) => item.id === id);
  if (!activity) return;
  const category = getCategory(activity.category);
  const dateRange = activity.startDate === activity.endDate
    ? formatDate(activity.startDate, { year: "numeric", month: "long", day: "numeric" })
    : `${formatDate(activity.startDate)} - ${formatDate(activity.endDate)}`;
  const registrationUrl = safeExternalUrl(activity.link);
  elements.detailContent.innerHTML = `
    <div class="detail-accent" style="background:${category.color}"></div>
    <div class="modal-header">
      <div>
        <span class="category-badge" style="color:${category.color};background:${category.background}">${escapeHtml(activity.category)}</span>
        <h2>${escapeHtml(activity.title)}${activity.important ? " ★" : ""}</h2>
      </div>
      <button class="close-button" data-close="detailDialog" type="button">×</button>
    </div>
    <div class="detail-meta">
      <span>◷ ${escapeHtml(dateRange)} ${escapeHtml(activity.time || "")}</span>
      <span>◎ ${escapeHtml(activity.team)}</span>
    </div>
    <div class="detail-section"><h3>Planning</h3><p>${escapeHtml(activity.quarter || "Quarter TBD")} · ${escapeHtml(activity.topic || "Monthly topic TBD")}</p></div>
    <div class="detail-section"><h3>Notes</h3><p>${escapeHtml(activity.notes || "No notes")}</p></div>
    <div class="detail-section"><h3>Participation</h3><p>Contact: ${escapeHtml(activity.contact || "TBD")}<br>Capacity: ${escapeHtml(activity.capacity || "Unlimited")}<br>Registration: ${escapeHtml(activity.registration || "TBD")}</p></div>
    ${registrationUrl ? `<div class="detail-section"><h3>Sign-up Link</h3><p><a href="${escapeHtml(registrationUrl)}" target="_blank" rel="noopener">Open registration page</a></p></div>` : ""}
    <div class="detail-actions">
      ${elements.editMode.checked ? '<button id="detailEditButton" class="secondary-button" type="button">Edit</button><button id="detailDuplicateButton" class="secondary-button" type="button">Duplicate</button>' : ""}
    </div>
  `;
  elements.detailContent.querySelector("[data-close]").addEventListener("click", () => elements.detailDialog.close());
  elements.detailContent.querySelector("#detailEditButton")?.addEventListener("click", () => {
    elements.detailDialog.close();
    openActivityForm(activity);
  });
  elements.detailContent.querySelector("#detailDuplicateButton")?.addEventListener("click", () => {
    const duplicate = { ...activity, id: "", title: `${activity.title} - Copy` };
    elements.detailDialog.close();
    openActivityForm(duplicate);
  });
  elements.detailDialog.showModal();
}

function renderLog() {
  elements.logContent.innerHTML = logs.length
    ? logs.map((entry) => `
      <div class="log-entry">
        <span>${escapeHtml(entry.timestamp)}</span>
        <strong>${escapeHtml(entry.action)}</strong>
        <span>${escapeHtml(entry.title)}</span>
      </div>
    `).join("")
    : '<div class="empty-state">No changes recorded</div>';
}

function validateImport(value) {
  return Array.isArray(value) && value.every((activity) =>
    activity
    && typeof activity.title === "string"
    && typeof activity.category === "string"
    && /^\d{4}-\d{2}-\d{2}$/.test(activity.startDate)
    && /^\d{4}-\d{2}-\d{2}$/.test(activity.endDate)
  );
}

elements.activityForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const activity = readActivityForm();
  if (activity.endDate < activity.startDate) {
    elements.formError.textContent = "End date cannot be earlier than start date.";
    return;
  }

  const index = activities.findIndex((item) => item.id === activity.id);
  const action = index >= 0 ? "Updated" : "Added";
  if (index >= 0) activities[index] = activity;
  else activities.push(activity);
  logChange(action, activity.title);
  save();
  elements.activityDialog.close();
  render();
  setView(currentView);
});

elements.deleteButton.addEventListener("click", () => {
  const id = document.querySelector("#activityId").value;
  const activity = activities.find((item) => item.id === id);
  if (!activity || !window.confirm(`Delete "${activity.title}"?`)) return;
  activities = activities.filter((item) => item.id !== id);
  logChange("Deleted", activity.title);
  save();
  elements.activityDialog.close();
  render();
  setView(currentView);
});

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => document.querySelector(`#${button.dataset.close}`).close());
});

document.querySelector("#previousButton").addEventListener("click", () => changePeriod(-1));
document.querySelector("#nextButton").addEventListener("click", () => changePeriod(1));
document.querySelector("#todayButton").addEventListener("click", () => {
  currentDate = new Date();
  currentDate.setHours(12, 0, 0, 0);
  weekStart = getWeekStart(currentDate);
  render();
  setView(currentView);
});
elements.addButton.addEventListener("click", () => openActivityForm());
elements.editMode.addEventListener("change", () => {
  render();
  setView(currentView);
});
document.querySelectorAll(".view-button").forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.view));
});
[elements.categoryFilter, elements.teamFilter, elements.searchInput]
  .forEach((element) => element.addEventListener("input", () => {
    render();
    setView(currentView);
  }));

document.querySelector("#exportButton").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(activities, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `ref-activity-hub-${dateValue(new Date())}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
});

elements.importInput.addEventListener("change", async () => {
  const [file] = elements.importInput.files;
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    if (!validateImport(imported)) throw new Error("The data format is not valid for this activity calendar");
    activities = imported.map((activity) => ({
      ...activity,
      id: activity.id || crypto.randomUUID(),
      team: activity.team || "Other",
      important: Boolean(activity.important)
    }));
    logChange("Imported", `${activities.length} activities`);
    save();
    render();
    setView(currentView);
  } catch (error) {
    window.alert(`Import failed: ${error.message}`);
  } finally {
    elements.importInput.value = "";
  }
});

document.querySelector("#logButton").addEventListener("click", () => {
  renderLog();
  elements.logDialog.showModal();
});

setupOptions();
save();
render();
setView("month");
