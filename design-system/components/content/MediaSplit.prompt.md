Half image / half text band, image bleeds to the page edge. Stacks below ~860px.
```jsx
<MediaSplit image="kitchen.png" title="Water-saving features" imageSide="right"><p>…</p><p>…</p></MediaSplit>
<MediaSplit image="ashp.png" tone="mist" title="Air source heat pumps"><p>…</p><div><Button>Find out more</Button></div></MediaSplit>
```
- `accentTitle` for the page's first section heading (green-700); later sections use forest.
- Children are plain paragraphs (15px, forest); stack several `h3` + `p` groups inside one split for long copy.
- Pair with `StatCircle` row for figures.
