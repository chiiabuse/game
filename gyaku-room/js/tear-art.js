// Only the approved tear strokes are retained from the illustrated edition.
const tearPaths={
  clenched:[['M63 85 q-6.36 5.3 -4.24 8.48 c2.12 5.3 9.54 2.12 8.48 -2.12 Q66.18 88.18 63 85Z M143 85 q6.36 5.3 4.24 8.48 c-2.12 5.3 -9.54 2.12 -8.48 -2.12 Q139.82 88.18 143 85Z',2.332]],
  cry:[
    ['M61 87 Q57 91 61 96 L59 121 Q59 130 64 125 L69 99 Q70 94 76 92 M140 88 Q145 92 142 97 L145 122 Q147 131 150 125 L151 101 Q152 96 148 92',2.8],
    ['M58 135 L58 142 Q59 149 62 143 L64 135 M147 136 L148 143 Q150 150 152 143 L152 135',2.6]
  ],
  hurt:[['M63 88 Q58 91 62 96 L61 108 Q62 115 66 110 L70 96 Q73 92 77 91 M128 90 Q133 93 135 98 L137 110 Q141 115 144 110 L143 96 Q142 91 139 89 M61 121 L61 126 Q63 132 66 125 L66 121 M139 122 L140 127 Q143 132 145 125 L145 121',2.6]],
  despair:[['M63 88 Q61 91 63 94 Q63 101 68 99 Q71 99 71 93 L75 90 M135 93 Q139 95 138 99 Q138 105 143 106 Q148 108 148 102 L149 98',2.8]],
  worried:[['M82 92 L78 102 Q74 104 75 110 L73 119 L74 132 Q73 140 68 134 L66 121 L67 109 Q65 103 66 100 L62 93 M142 94 L138 103 Q135 105 137 112 L135 121 L136 133 Q134 140 130 134 L128 121 L129 110 Q127 105 127 101 L122 93',2.6]],
  surprise:[['M61 96 Q65 99 61 105 L60 113 Q53 119 53 111 L54 102 M140 98 Q137 103 142 107 L143 115 Q150 121 151 113 L149 104',3.1]],
  relieved:[['M64 88 Q67 90 65 95 Q65 103 69 101 L73 91 Q76 89 78 88 M127 88 Q130 90 132 95 L134 102 Q139 104 139 98 L138 91 Q136 89 134 88',2.7]]
};
// Tear geometry is fixed; serialize it once rather than for every body/pose sprite.
const tearStrokes=Object.fromEntries(Object.entries(tearPaths).map(([style,paths])=>[style,
  paths.map(([path,width])=>'<path d="'+path+'" stroke-width="'+width+'"/>').join('')
]));

const gestureTears={tearSmile:'relieved',implore:'worried',frustrated:'worried',flinch:'surprise',sniffle:'relieved',outraged:'cry'};
export function tearStyleKey(expression){
  if(expression?.startsWith('heat-cry-'))return 'cry';
  expression=gestureTears[expression]??expression;
  return Object.hasOwn(tearStrokes,expression)?expression:'none';
}

export function tearsSVG(expression,transform=''){
  const style=tearStyleKey(expression);
  if(style==='none')return '';
  return '<g data-tears="'+style+'"'+(transform?' transform="'+transform+'"':'')
    +' stroke="#ffffff" fill="none" stroke-linecap="round" stroke-linejoin="round">'
    +tearStrokes[style]+'</g>';
}

// Keep the near-side stroke of each approved pair. Reposition the tear with the head.
export function profileTearSVG(expression){
  const style=tearStyleKey(expression);
  if(style==='none')return '';
  const strokes=tearPaths[style].map(([d,width])=>
    '<path d="'+d.split(' M')[0]+'" stroke-width="'+width+'"/>').join('');
  return '<g data-tears="'+style+'" fill="none" stroke="#ffffff" transform="translate(-12 13) scale(.9 .87)">'+strokes+'</g>';
}
