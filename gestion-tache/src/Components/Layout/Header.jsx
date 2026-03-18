// Components/Layout/Header.jsx
export default function Header() {
  return (
    <header style={styles.header}>
      <h1>Gestion des tâches</h1>
      <p>Organise ton travail efficacement</p>
    </header>
  );
}

const styles = {
  header: {
    padding: "20px",
    background: "#f4f4f4",
    textAlign: "center"
  }
};