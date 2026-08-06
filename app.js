const STORAGE_KEY = "ref-activity-calendar-xlsx-v1";
const LOG_KEY = "ref-activity-calendar-xlsx-log-v1";

const OWNER_TEAMS = [
  "Dining",
  "Pantry",
  "Wellness(GYM)",
  "Sustainability(Cleaning)",
  "Workplace Engagement(Plant)"
];

const TEAM_STYLES = {
  Dining: { color: "#2563eb", background: "rgba(37,99,235,.14)" },
  Pantry: { color: "#e08b13", background: "rgba(224,139,19,.15)" },
  "Wellness(GYM)": { color: "#e14d61", background: "rgba(225,77,97,.14)" },
  "Sustainability(Cleaning)": { color: "#0d968b", background: "rgba(13,150,139,.14)" },
  "Workplace Engagement(Plant)": { color: "#7c3aed", background: "rgba(124,58,237,.14)" }
};

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function dateValue(date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

const CALENDAR_ROWS = [
  ["July", "2026-07-03", "餐厅开业 / Dining Opening", "Dining"],
  ["July", "2026-07-08", "酸梅汤畅饮 / Sour Plum Drink", "Dining"],
  ["July", "2026-07-13", "桂花糯米藕 / Osmanthus Lotus Root", "Dining"],
  ["July", "2026-07-17", "冰淇淋月 / Ice Cream Month", "Pantry"],
  ["July", "2026-07-22", "消暑套餐 / Summer Cooling Set", "Dining"],
  ["July", "2026-07-27", "健身公开课 / Gym Open Class", "Wellness(GYM)"],
  ["Aug", "2026-08-07", "全民健身挑战 / Fitness Day", "Dining"],
  ["Aug", "2026-08-19", "七夕花篮 / Qixi Fruit & Flower", "Dining"],
  ["Aug", "2026-08-24", "处暑消暑套餐 / Summer Cooling", "Dining"],
  ["Aug", "2026-08-27", "亲子烘焙 / Parent-Child Baking", "Dining"],
  ["Aug", "2026-08-31", "清洁日 / Clean Desk", "Sustainability(Cleaning)"],
  ["Sept", "2026-09-24", "中秋节 / Mid-Autumn Festival", "Pantry"],
  ["Sept", "2026-09-08", "健身训练营 / Gym Camp", "Wellness(GYM)"],
  ["Sept", "2026-09-15", "餐饮满意度调研 / Dining Survey", "Dining"],
  ["Sept", "2026-09-23", "中秋游园会 / Mid-Autumn Garden", "Dining"],
  ["Sept", "2026-09-18", "月饼制作 / Mooncake Workshop", "Dining"],
  ["Oct.", "2026-10-30", "万圣节巡游 / Halloween Parade", "Dining"],
  ["Oct.", "2026-10-23", "南瓜雕刻 / Pumpkin Carving", "Dining"],
  ["Nov.", "2026-11-25", "感恩节餐饮 / Thanksgiving F&B", "Pantry"],
  ["Nov.", "2026-11-20", "感恩餐捐赠 / Gratitude Meal Donation", "Dining"],
  ["Nov.", "2026-11-26", "感恩节火鸡套餐 / Turkey Set", "Dining"],
  ["Nov.", "2026-11-18", "南瓜派制作 / Pumpkin Pie", "Dining"],
  ["Nov.", "2026-11-11", "双11带1半价 / 11.11 Half-Price Deal", "Dining"],
  ["Nov.", "2026-11-06", "清洁日 / Clean Desk", "Sustainability(Cleaning)"],
  ["Dec.", "2026-12-04", "圣诞装饰 / Christmas Decoration", "Workplace Engagement(Plant)"],
  ["Dec.", "2026-12-18", "圣诞餐饮体验 / Christmas F&B", "Pantry"],
  ["Dec.", "2026-12-21", "圣诞嘉年华周 / Christmas Carnival", "Dining"],
  ["Dec.", "2026-12-11", "圣诞心愿盒 / Christmas Wish Box", "Dining"],
  ["Dec.", "2026-12-16", "姜饼人制作 / Gingerbread", "Dining"],
  ["Jan.", "2027-01-25", "春节装饰 /NewYear Decoration", "Workplace Engagement(Plant)"],
  ["Jan.", "2027-01-08", "今天吃什么？/ What Should I Eat Today?", "Dining"],
  ["Jan.", "2027-01-04", "新年套餐 / New Year Set", "Dining"],
  ["Jan.", "2027-01-15", "腊八节工坊 / Laba Festival", "Dining"],
  ["Feb", "2027-02-19", "清洁日 / Clean Desk", "Sustainability(Cleaning)"],
  ["Feb", "2027-02-26", "健身马拉松 / Gym Marathon", "Wellness(GYM)"],
  ["Feb", "2027-02-04", "春节庆典 / Chinese New Year", "Dining"],
  ["Feb", "2027-02-12", "春节餐饮体验 / Lunar New Year", "Pantry"],
  ["Mar", "2027-03-26", "餐饮满意度调研 / Dining Survey", "Dining"],
  ["Mar", "2027-03-05", "桌布涂鸦留言 / Tablecloth Graffiti", "Dining"],
  ["Mar", "2027-03-08", "妇女节修理厂 / Women’s Day", "Dining"],
  ["Mar", "2027-03-09", "波伏娃互动墙 / Beauvoir Interactive Wall", "Dining"],
  ["Mar", "2027-03-10", "妇女节套餐 / Women’s Day Set", "Dining"],
  ["Apr", "2027-04-09", "以书换菜 / Books for Veggies", "Dining"],
  ["Apr", "2027-04-22", "地球日自带杯特饮 / Earth Day", "Dining"],
  ["Apr", "2027-04-02", "清明节 / Qingming Festival", "Pantry"],
  ["Apr", "2027-04-12", "地球月系列 / Earth Month Program", "Pantry"],
  ["Apr", "2027-04-01", "地球月 / Earth Month", "Sustainability(Cleaning)"],
  ["Apr", "2027-04-16", "清洁日 / Clean Desk", "Sustainability(Cleaning)"],
  ["Apr", "2027-04-27", "零废弃工坊 / Zero-Waste", "Dining"],
  ["May", "2027-05-07", "母亲节套餐 / Mother’s Day Set", "Dining"],
  ["May", "2027-05-20", "520主题工坊 / 520 Workshop", "Dining"],
  ["June", "2027-06-08", "端午粽子制作 / Rice Dumpling", "Dining"],
  ["June", "2027-06-01", "儿童节套餐 / Children’s Day Set", "Dining"],
  ["June", "2027-06-21", "夏至消暑特饮 / Summer Solstice Drink", "Dining"],
  ["June", "2027-06-18", "618神秘餐盒 / 618 Mystery Meal Box", "Dining"],
  ["June", "2027-06-09", "端午节 / Dragon Boat Festival", "Pantry"]
];

const SAMPLE_ACTIVITIES = CALENDAR_ROWS.map(([month, startDate, title, team]) => ({
  id: crypto.randomUUID(),
  title,
  month,
  startDate,
  endDate: startDate,
  time: "",
  team,
  contact: "",
  capacity: "",
  registration: "",
  link: "",
  notes: "",
  important: false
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

function getTeamStyle(team) {
  return TEAM_STYLES[team] || { color: "#6b7280", background: "rgba(107,114,128,.14)" };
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
  const team = elements.teamFilter.value;
  const query = elements.searchInput.value.trim().toLowerCase();

  return activities.filter((activity) => {
    const searchable = [
      activity.title,
      activity.team,
      activity.contact,
      activity.notes
    ].join(" ").toLowerCase();

    return (!team || activity.team === team)
      && (!query || searchable.includes(query));
  });
}

function setupOptions() {
  OWNER_TEAMS.forEach((team) => {
    elements.teamFilter.add(new Option(team, team));
    document.querySelector("#activityTeam").add(new Option(team, team));
  });
}

function renderActiveFilters() {
  const values = [
    elements.teamFilter.value,
    elements.searchInput.value.trim() && `Search: ${elements.searchInput.value.trim()}`
  ].filter(Boolean);
  elements.activeFilters.innerHTML = values
    .map((value) => `<span class="active-filter">${escapeHtml(value)}</span>`)
    .join("");
}

function renderStats() {
  const visible = filteredActivities();
  const ownerTeams = new Set(visible.map((activity) => activity.team));
  elements.statsBar.innerHTML = `
    <span>Total: <strong>${visible.length}</strong> activities</span>
    <span>Owner teams: <strong>${ownerTeams.size}</strong></span>
  `;
}

function renderLegend() {
  const teams = OWNER_TEAMS.map((team) => {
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
    elements.listBody.innerHTML = '<tr><td colspan="4" class="empty-state">No activities found</td></tr>';
    return;
  }

  visible.forEach((activity) => {
    const row = document.createElement("tr");
    const teamStyle = getTeamStyle(activity.team);
    const formattedDate = formatDate(activity.startDate, { year: "numeric", month: "short", day: "numeric" });
    row.innerHTML = `
      <td><strong>${escapeHtml(activity.title)}</strong></td>
      <td>${escapeHtml(activity.month)}</td>
      <td>${escapeHtml(formattedDate)}</td>
      <td><span class="category-badge" style="color:${teamStyle.color};background:${teamStyle.background}">${escapeHtml(activity.team)}</span></td>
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
  document.querySelector("#activityTeam").value = activity?.team || OWNER_TEAMS[0];
  document.querySelector("#activityStart").value = activity?.startDate || selectedDate;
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
    team: document.querySelector("#activityTeam").value,
    startDate: document.querySelector("#activityStart").value,
    endDate: document.querySelector("#activityStart").value,
    month: new Intl.DateTimeFormat("en-US", { month: "short" }).format(
      parseDate(document.querySelector("#activityStart").value)
    ),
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
  const teamStyle = getTeamStyle(activity.team);
  const formattedDate = formatDate(activity.startDate, { year: "numeric", month: "long", day: "numeric" });
  const registrationUrl = safeExternalUrl(activity.link);
  elements.detailContent.innerHTML = `
    <div class="detail-accent" style="background:${teamStyle.color}"></div>
    <div class="modal-header">
      <div>
        <span class="category-badge" style="color:${teamStyle.color};background:${teamStyle.background}">${escapeHtml(activity.team)}</span>
        <h2>${escapeHtml(activity.title)}</h2>
      </div>
      <button class="close-button" data-close="detailDialog" type="button">×</button>
    </div>
    <div class="detail-meta">
      <span>◷ ${escapeHtml(formattedDate)} ${escapeHtml(activity.time || "")}</span>
      <span>◎ ${escapeHtml(activity.team)}</span>
    </div>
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
    && typeof activity.team === "string"
    && /^\d{4}-\d{2}-\d{2}$/.test(activity.startDate)
    && /^\d{4}-\d{2}-\d{2}$/.test(activity.endDate)
  );
}

elements.activityForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const activity = readActivityForm();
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
[elements.teamFilter, elements.searchInput]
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
