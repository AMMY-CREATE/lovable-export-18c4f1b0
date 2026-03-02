import Hero from "@/components/Hero";

const Index = () => {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Hero />
      <div style={{ backgroundColor: "#fff", padding: "40px", textAlign: "center" }}>
        <h2 style={{ fontSize: "36px", marginBottom: "20px" }}>Welcome to NEST</h2>
        <p style={{ fontSize: "18px", color: "#666" }}>North East Science & Technology</p>
      </div>
    </div>
  );
};

export default Index;
