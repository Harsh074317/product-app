function ViewToggle({ view, setView }) {
  return (
    <div style={{ margin: "10px 0" }}>
      <button onClick={() => setView("list")}>List View</button>
      <button onClick={() => setView("card")}>Card View</button>
    </div>
  );
}
export default ViewToggle;
