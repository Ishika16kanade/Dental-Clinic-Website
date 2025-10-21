export default function Services() {
  const services = ["Teeth Whitening", "Root Canal", "Dental Implants", "Braces", "Oral Surgery"];
  return (
    <div className="p-10 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div key={i} className="bg-white shadow-md p-6 rounded hover:scale-105 transition transform">
            <h3 className="text-xl font-semibold mb-2">{s}</h3>
            <p>High-quality {s.toLowerCase()} for your dental health and perfect smile.</p>
          </div>
        ))}
      </div>
    </div>
  );
}
