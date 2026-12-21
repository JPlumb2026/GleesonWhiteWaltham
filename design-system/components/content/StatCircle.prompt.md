Key figure: outline circle icon, bold value, 1–2 sentence explanation. Use in rows of 3.
```jsx
<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:32}}>
  <StatCircle image="assets/icons/energy-savings.png" value="£618" label="Yearly energy saving vs. a home rated EPC F or G." />
  <StatCircle image="assets/icons/energy-epc.png" value="96%" label="Of Gleeson homes hold an EPC rating of B or above." />
  <StatCircle image="assets/icons/energy-carbon.png" value="74%" label="Less carbon than a comparable older property." />
</div>
```
- Always cite the source of a figure in small muted text nearby.
- Consultation use: homes, affordable %, hectares of open space — real per-project numbers only.
- Prefer brand icons (`assets/icons/energy-*.png`, `assets/pledges/icons/*`) via `image`; `icon` (Lucide) is a fallback only.
