import { useId } from 'react';

const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i));
const peach = 'var(--apricot)', blue = 'var(--peri)', ink = 'var(--bg)';

function Voice() {
  return <>
    {repeat(30, i => <path key={i} transform="translate(-300 -180)" fill="none" stroke={blue} opacity=".32"
      d={`M-20 ${90+i*7} C160 ${-120+i*12} 410 ${510-i*11} 620 ${240-i*6}`}/>)}
    {repeat(77, i => {
      const x = (i-38)*8;
      const height = 3 + (Math.cos(x/26)**4*68+19) * (.45+.55*Math.sin(i*8)**2);
      return <path key={i} d={`M${x} ${-height}V${height}`} stroke={i<38?blue:peach}
        strokeWidth="4" strokeLinecap="round"/>;
    })}
    {[131,113,94].map(r => <circle key={r} r={r} fill={r===94?ink:'none'} stroke={blue}
      strokeDasharray={r===131?'1 6':undefined} opacity={r===113?.45:1}/>)}
    <circle r="94" fill="none" stroke={peach} strokeWidth="3" strokeDasharray="130 500" transform="rotate(-69)"/>
    <g fill="none" strokeWidth="8" strokeLinecap="round" stroke={peach}>
      <rect x="-27" y="-63" width="54" height="92" rx="27" fill={peach}/>
      <path d="M-46 -13v15a46 46 0 0 0 92 0v-15M0 48v17m-22 0h44"/>
      <path d="M-26 -36h15m-15 14h15m26 -14h15m-15 14h15" stroke={ink} strokeWidth="5"/>
    </g>
  </>;
}

function Stacks() {
  return repeat(3,i => <g key={i} transform={`translate(0,${64-i*60})`} stroke={i===2?peach:blue} strokeWidth="3">
    <path d="M-155 0l155 -74 155 74v22L0 96l-155 -74Z" fill={ink}/>
    <path d="M-155 0L0 74 155 0 0 -74Z" fill={i===2?peach:'var(--panel-2)'}/>
    <path d="M0 74v22M-130 18l22 11"/>
    <path d="M-50 0L0 -24 50 0 0 24Z" fill={ink}/>
  </g>);
}

function Sources() {
  return <g strokeWidth="3">
    {repeat(3,i => <g key={i} transform={`translate(${-80+i*60},${-20+i*10}) rotate(${i*12-12})`}>
      <rect x="-88" y="-118" width="176" height="236" rx="14" fill={ink} stroke={blue}/>
      {repeat(8,j => <path key={j} d={`M-62 ${j*24-84}h${j%3?120:68}`} stroke={j===3?peach:blue} strokeWidth="7"/>)}
    </g>)}
    <path d="M114 55l62 72" stroke={peach} strokeWidth="24" strokeLinecap="round"/>
    <circle cx="80" cy="15" r="64" fill={ink} fillOpacity=".65" stroke={peach} strokeWidth="12"/>
    <path d="M50 14l20 20 40 -42" stroke={peach} strokeWidth="10" fill="none"/>
  </g>;
}

function Landscape() {
  return <>
    <circle r="83" cy="-40" fill={peach}/>
    {repeat(33,i => <path key={i} d={`M-320 ${i*7} Q-190 ${-170+i*9} -40 ${20+i*6}T320 ${-60+i*10}`}
      fill={ink} stroke={blue} strokeWidth="2"/>)}
  </>;
}

export default function Cover({ id }) {
  const pattern = useId().replaceAll(':','');
  const Art = {voice:Voice, deploy:Stacks, sources:Sources, notes:Landscape}[id];
  return <svg className="cover" viewBox="-300 -180 600 360" aria-hidden="true">
    <defs>
      <pattern id={pattern} width="20" height="20" patternUnits="userSpaceOnUse">
        <circle r="1.4" cx="10" cy="10" fill={blue} opacity=".3"/>
      </pattern>
    </defs>
    <rect x="-900" y="-450" width="1800" height="900" fill={`url(#${pattern})`}/>
    <Art/>
  </svg>;
}
