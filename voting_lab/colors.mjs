// The colors of the choices in all the Labs, new and earlier. The STAR Lab has the same rule in
// star-secure-spec/phase1/web/charts.mjs. Keep the two in step.

// Which color a choice gets. A color that suits the name comes first, such as brown for Chocolate, so a flavor
// looks the same in every scenario. Any other choice uses the color of its column, or the first one that is free.
const own = {Chocolate:0,Coconut:0,Vanilla:1,Blue:1,Mint:2,'Chocolate Mint':2,Pistachio:2,Lime:2,Pear:2,Green:2,Strawberry:3,Berry:3,Apple:3,Pink:3,
  Coffee:4,Purple:4,'Chocolate Fudge':4,Fudge:4,Rocky:5,'Rocky Road':5,Peach:5,Orange:5,Mango:5,Lemon:5,'Chocolate Chip':5,Milk:'milk','Milk Chocolate':'milk',Dark:'dark','Dark Chocolate':'dark'};
export function choiceColor(names, name) {
  const colors = new Map(), taken = new Set(), take = (who,color) => { colors.set(who,color); taken.add(color); };
  for (const who of names) if (Object.hasOwn(own,who) && !taken.has(own[who])) take(who,own[who]);
  names.forEach((who,i) => {
    if (colors.has(who)) return;
    let color = i;
    if (taken.has(color)) for (color = 0; taken.has(color);) color++;
    take(who,color);
  });
  return 'choice-'+(colors.get(name) ?? -1);
}
