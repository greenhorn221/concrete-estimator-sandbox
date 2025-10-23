import React, { useState } from "react";
import { slabVolumeCubicFeet, estimateSlab } from "./calculator";

export default function App() {
  const [length, setLength] = useState(20);
  const [width, setWidth] = useState(10);
  const [thickness, setThickness] = useState(4); // in inches
  const [price, setPrice] = useState(150); // $ per cu yd
  const [waste, setWaste] = useState(0.05);

  const result = estimateSlab({
    length_ft: Number(length),
    width_ft: Number(width),
    thickness_in: Number(thickness),
    waste_pct: Number(waste),
    price_per_cuyd: Number(price),
    // optional rebar example:
    rebar: {
      unit_weight_lb_per_ft: 0.668, // #4
      bar_spacing_in: 12,
      bar_price_per_lb: 0.6
    },
    labor_rate_per_hour: 45,
    crew_productivity_cuyd_per_hour: 2
  });

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif", maxWidth: 720 }}>
      <h2>Concrete Estimator — Slab</h2>
      <label>Length (ft): <input value={length} onChange={e => setLength(e.target.value)} /></label><br/>
      <label>Width (ft): <input value={width} onChange={e => setWidth(e.target.value)} /></label><br/>
      <label>Thickness (in): <input value={thickness} onChange={e => setThickness(e.target.value)} /></label><br/>
      <label>Price ($/cu yd): <input value={price} onChange={e => setPrice(e.target.value)} /></label><br/>
      <label>Waste (%): <input value={waste} onChange={e => setWaste(e.target.value)} /></label><br/>

      <h3>Results</h3>
      <div>Volume: {result.quantities.volume_ft3} ft³ ({result.quantities.volume_cuyd} cu yd)</div>
      <div>Order qty (incl. waste): {result.quantities.order_cuyd} cu yd</div>
      <div>Estimated hours: {result.quantities.hours} h</div>
      <div>Material cost: ${result.costs.material_cost}</div>
      <div>Labor cost: ${result.costs.labor_cost}</div>
      <div>Rebar cost: ${result.costs.rebar_cost}</div>
      <div><strong>Subtotal: ${result.costs.subtotal}</strong></div>
    </div>
  );
}