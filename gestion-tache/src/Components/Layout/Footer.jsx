// Components/Layout/Footer.jsx
export default function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2026 - Gestion des taches</p>
    </footer>
  );
}

const styles = {
  footer: {
    marginTop: "20px",
    padding: "10px",
    background: "#333",
    color: "#fff",
    textAlign: "center"
  }
};