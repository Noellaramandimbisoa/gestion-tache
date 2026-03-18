import { useState, useEffect } from "react";

const tasks = [
  { id: 0, label: "Créer la structure du projet", tag: "Init" },
  { id: 1, label: "Installer React Router", tag: "Config" },
  { id: 2, label: "Créer le Layout", tag: "UI" },
  { id: 3, label: "Ajouter le Dashboard", tag: "UI" },
];

const team = [
  {
    initials: "AL",
    name: "Alice L.",
    role: "Lead Dev",
    active: true,
    bg: "#EEEDFE",
    color: "#3C3489",
  },
  {
    initials: "MB",
    name: "Marc B.",
    role: "Designer",
    active: true,
    bg: "#E1F5EE",
    color: "#0F6E56",
  },
  {
    initials: "CK",
    name: "Chloé K.",
    role: "QA",
    active: false,
    bg: "#FAECE7",
    color: "#993C1D",
  },
];

const activity = [
  { text: "Structure du projet créée", time: "il y a 2h", color: "#3C3489" },
  { text: "React Router configuré", time: "il y a 4h", color: "#0F6E56" },
  { text: "Maquettes validées", time: "hier", color: "#BA7517" },
];

export default function Dashboard() {
  const [done, setDone] = useState({});
  const [dateStr, setDateStr] = useState("");

  useEffect(() => {
    const now = new Date();
    const opts = {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    };
    setDateStr(now.toLocaleDateString("fr-FR", opts));
  }, []);

  const toggleTask = (id) => {
    setDone((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(done).filter(Boolean).length;
  const total = tasks.length;
  const pct = Math.round((completedCount / total) * 100);

  const styles = {
    dash: {
      fontFamily: "system-ui, -apple-system, sans-serif",
      padding: "1.5rem",
      maxWidth: "960px",
      margin: "0 auto",
      color: "#111",
    },
    topbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "1.5rem",
    },
    topbarTitle: { fontSize: "20px", fontWeight: 500 },
    topbarDate: { fontSize: "13px", color: "#888" },
    metrics: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "12px",
      marginBottom: "1.5rem",
    },
    metric: {
      background: "#f4f4f2",
      borderRadius: "8px",
      padding: "1rem",
    },
    metricLabel: {
      fontSize: "11px",
      color: "#888",
      textTransform: "uppercase",
      letterSpacing: "0.04em",
      marginBottom: "6px",
    },
    metricValue: { fontSize: "22px", fontWeight: 500 },
    metricDelta: { fontSize: "12px", marginTop: "4px", color: "#888" },
    deltaUp: { color: "#0F6E56" },
    grid2: {
      display: "grid",
      gridTemplateColumns: "1.5fr 1fr",
      gap: "12px",
    },
    card: {
      background: "#fff",
      border: "0.5px solid rgba(0,0,0,0.1)",
      borderRadius: "12px",
      padding: "1.25rem",
    },
    cardHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "1rem",
    },
    cardTitle: { fontSize: "14px", fontWeight: 500 },
    badge: {
      fontSize: "11px",
      padding: "3px 8px",
      borderRadius: "8px",
      background: "#e6f1fb",
      color: "#185FA5",
    },
    taskList: { display: "flex", flexDirection: "column", gap: "8px" },
    taskItem: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "10px 12px",
      borderRadius: "8px",
      border: "0.5px solid rgba(0,0,0,0.08)",
      cursor: "pointer",
      transition: "background 0.15s",
    },
    taskCheck: (isDone) => ({
      width: "16px",
      height: "16px",
      borderRadius: "50%",
      border: isDone ? "none" : "1.5px solid rgba(0,0,0,0.2)",
      background: isDone ? "#e1f5ee" : "transparent",
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }),
    checkDot: {
      width: "6px",
      height: "6px",
      borderRadius: "50%",
      background: "#0F6E56",
    },
    taskText: (isDone) => ({
      fontSize: "13px",
      flex: 1,
      color: isDone ? "#aaa" : "#111",
      textDecoration: isDone ? "line-through" : "none",
    }),
    taskTag: {
      fontSize: "11px",
      padding: "2px 7px",
      borderRadius: "8px",
      background: "#f4f4f2",
      color: "#888",
    },
    progressWrap: { marginTop: "12px" },
    progressLabel: {
      display: "flex",
      justifyContent: "space-between",
      fontSize: "12px",
      color: "#888",
      marginBottom: "6px",
    },
    progressBar: {
      height: "4px",
      background: "rgba(0,0,0,0.08)",
      borderRadius: "2px",
      overflow: "hidden",
    },
    progressFill: {
      height: "100%",
      background: "#3C3489",
      borderRadius: "2px",
      width: `${pct}%`,
      transition: "width 0.4s ease",
    },
    sideCol: { display: "flex", flexDirection: "column", gap: "12px" },
    members: { display: "flex", flexDirection: "column", gap: "10px" },
    member: { display: "flex", alignItems: "center", gap: "10px" },
    avatar: (bg, color) => ({
      width: "32px",
      height: "32px",
      borderRadius: "50%",
      background: bg,
      color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "12px",
      fontWeight: 500,
      flexShrink: 0,
    }),
    memberInfo: { flex: 1 },
    memberName: { fontSize: "13px", fontWeight: 500 },
    memberRole: { fontSize: "11px", color: "#888" },
    statusDot: (active) => ({
      width: "7px",
      height: "7px",
      borderRadius: "50%",
      background: active ? "#0F6E56" : "rgba(0,0,0,0.2)",
    }),
    activityList: { display: "flex", flexDirection: "column", gap: "12px" },
    activityItem: { display: "flex", gap: "10px", alignItems: "flex-start" },
    activityDot: (color) => ({
      width: "8px",
      height: "8px",
      borderRadius: "50%",
      background: color,
      marginTop: "5px",
      flexShrink: 0,
    }),
    activityText: { fontSize: "13px" },
    activityTime: { fontSize: "11px", color: "#888", marginTop: "2px" },
  };

  return (
    <div style={styles.dash}>
      {/* Top bar */}
      <div style={styles.topbar}>
        <div style={styles.topbarTitle}>Tableau de bord</div>
        <div style={styles.topbarDate}>{dateStr}</div>
      </div>

      {/* Metrics */}
      <div style={styles.metrics}>
        <div style={styles.metric}>
          <div style={styles.metricLabel}>Tâches totales</div>
          <div style={styles.metricValue}>{total}</div>
          <div style={{ ...styles.metricDelta, ...styles.deltaUp }}>
            {completedCount} complétée{completedCount !== 1 ? "s" : ""}
          </div>
        </div>
        <div style={styles.metric}>
          <div style={styles.metricLabel}>En cours</div>
          <div style={styles.metricValue}>{total - completedCount}</div>
          <div style={styles.metricDelta}>Cette semaine</div>
        </div>
        <div style={styles.metric}>
          <div style={styles.metricLabel}>Membres</div>
          <div style={styles.metricValue}>{team.length}</div>
          <div style={{ ...styles.metricDelta, ...styles.deltaUp }}>
            {team.filter((m) => m.active).length} actifs
          </div>
        </div>
        <div style={styles.metric}>
          <div style={styles.metricLabel}>Progression</div>
          <div style={styles.metricValue}>{pct}%</div>
          <div style={styles.metricDelta}>Global</div>
        </div>
      </div>

      {/* Main grid */}
      <div style={styles.grid2}>
        {/* Task card */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.cardTitle}>Tâches du projet</span>
            <span style={styles.badge}>
              {total - completedCount} restante
              {total - completedCount !== 1 ? "s" : ""}
            </span>
          </div>
          <div style={styles.taskList}>
            {tasks.map((task) => {
              const isDone = !!done[task.id];
              return (
                <div
                  key={task.id}
                  style={styles.taskItem}
                  onClick={() => toggleTask(task.id)}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#f4f4f2")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background = "transparent")
                  }
                >
                  <div style={styles.taskCheck(isDone)}>
                    {isDone && <div style={styles.checkDot} />}
                  </div>
                  <span style={styles.taskText(isDone)}>{task.label}</span>
                  <span style={styles.taskTag}>{task.tag}</span>
                </div>
              );
            })}
          </div>
          <div style={styles.progressWrap}>
            <div style={styles.progressLabel}>
              <span>Avancement</span>
              <span>
                {completedCount} / {total}
              </span>
            </div>
            <div style={styles.progressBar}>
              <div style={styles.progressFill} />
            </div>
          </div>
        </div>

        {/* Side column */}
        <div style={styles.sideCol}>
          {/* Team */}
          <div style={{ ...styles.card, flex: 1 }}>
            <div style={{ ...styles.cardHeader, marginBottom: "0.75rem" }}>
              <span style={styles.cardTitle}>Équipe</span>
            </div>
            <div style={styles.members}>
              {team.map((m) => (
                <div key={m.initials} style={styles.member}>
                  <div style={styles.avatar(m.bg, m.color)}>{m.initials}</div>
                  <div style={styles.memberInfo}>
                    <div style={styles.memberName}>{m.name}</div>
                    <div style={styles.memberRole}>{m.role}</div>
                  </div>
                  <div style={styles.statusDot(m.active)} />
                </div>
              ))}
            </div>
          </div>

          {/* Activity */}
          <div style={{ ...styles.card, flex: 1 }}>
            <div style={{ ...styles.cardHeader, marginBottom: "0.75rem" }}>
              <span style={styles.cardTitle}>Activité récente</span>
            </div>
            <div style={styles.activityList}>
              {activity.map((a, i) => (
                <div key={i} style={styles.activityItem}>
                  <div style={styles.activityDot(a.color)} />
                  <div>
                    <div style={styles.activityText}>{a.text}</div>
                    <div style={styles.activityTime}>{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
