// 28/12/2026: partita di prova di Giovanni (cruscotto, scheda DoubleG). Si costruisce qui con il core pubblicato; il server la carica come una copia qualsiasi.
// o = {cre:'tutte'|'mie', lvl:n|'mie', rar:rarità|'mie', ilv, slv:n|'mie', sky:'all'|'mie'|'no', zone, hell:'all'|'mie'|'no', borsa}
(function (g) {
  const CL = ['Guerriero', 'Arciere', 'Mago', 'Curatore'];
  function build(F, base, o) {
    const S = F.migrate(JSON.parse(JSON.stringify(base))), KEYS = Object.keys(F.STAT_LABEL), Z = +o.zone;
    delete S.net; delete S.netEmail; // i dati di accesso restano sul telefono: il gioco li rimette da solo
    for (const k of ['towerRun', 'portalRun', 'eventRun', 'portal', 'twOpen', 'twPend', 'offRep', 'ckA', 'srvCaps', 'capQ', 'srvOff', 'cmdDone', 'cmdRes', 'ctlPop']) delete S[k];
    const no = (id) => { const x = F.SPECIES[id]; return !x || x.chest || id === 'krampus' || id === 'befana' || id === 'cupido' || id === 'manichino'; };
    if (o.cre === 'tutte') for (const id of new Set([...F.ALL_SPECIES, ...F.SECRET_SPECIES, ...Object.keys(F.SPECIES).filter((k) => F.SPECIES[k].portal), 'hero_arc', 'hero_mag'])) {
      if (S.roster[id] || no(id)) continue;
      if (!F.giveMember(S, id)) { S.roster[id] = JSON.parse(JSON.stringify(S.roster.grillo)); Object.assign(S.roster[id], { species: id, name: F.SPECIES[id].name, eq: {}, slv: {} }); S.team.push(id); }
      const m = S.roster[id], k = (S.kills && S.kills[id]) || 0; m.waitKills = k; m.k0 = k;
    }
    S.cleared = Z; S.maxZone = Math.min(25, Z + 1); S.zone = S.maxZone; S.battle = 1; S.maxBattle = 1;
    if (o.cre === 'tutte') { S.boughtSlots = Math.max(S.boughtSlots || 0, 10); S.pets = S.pets || {}; for (const p in F.PETS) S.pets[p] = S.pets[p] || 1; }
    if (o.sky !== 'mie') {
      S.sky = [0]; S._tb = null;
      if (o.sky === 'all') { const q = S.gold; S.gold = 1e300; for (let n = 1; n; ) { n = 0; for (const s of F.SKY) F.skyCanBuy(S, s.id) && (F.skyBuy(S, s.id), n++); } S.gold = q; }
      S.skySpent = 0; S._tb = null;
    }
    if (o.hell !== 'mie') {
      S.hell = o.hell === 'all' ? { on: 0, best: 25, mb: 1, marks: {}, hunt: {}, t: {} } : { on: 0, best: 0, mb: 1, marks: {}, hunt: {}, t: {} };
      if (o.hell === 'all') for (const id in S.roster) if ((F.HELL.mark || {})[F.SPECIES[id].rarity] && !F.fixedHero(id) && !F.SPECIES[id].portal) S.hell.marks[id] = 1;
    }
    if (S.hell) S.hell.on = 0;
    // le scenette delle zone già conquistate non si riaprono
    S.storySeen = S.storySeen || {}; for (let i = 0; i <= Z; i++) S.storySeen[i] = 1;
    S.petSeen = S.petSeen || {}; for (const p in S.pets || {}) S.petSeen[p] = 1;
    if (o.hell === 'all') for (let i = 0; i <= 25; i++) for (const x of ['', 'w', 'g']) S.storySeen['h' + i + x] = 1;
    const nb = o.rar === 'mie' ? 0 : F.BONUS_COUNT ? F.BONUS_COUNT[o.rar] : { comune: 0, noncomune: 1, rara: 2, epica: 3, leggendaria: 4, mitico: 4, astrale: 4 }[o.rar] ?? 5;
    let nid = Math.max(S.nextId || 1, 1);
    const pw = (id) => F.memberPower(S, id);
    for (const id in S.roster) {
      const m = S.roster[id], cls = F.SPECIES[m.species].cls;
      if (o.lvl !== 'mie') { m.lvl = +o.lvl; m.xp = 0; } m.eq = m.eq || {}; m.slv = m.slv || {};
      for (const s of F.SLOTS) {
        o.slv === 'mie' || (m.slv[s] = +o.slv);
        if (o.rar === 'mie') continue;
        const k = F.kindOf(s);
        m.eq[s] = { id: nid++, slot: k, cls: k === 'arma' || k === 'secondaria' ? cls : null, rarity: o.rar, lvl: +o.ilv, up: 0, bonus: KEYS.map((k) => ({ k, r: 1 })) };
      }
      const punti = () => { m.pts = { atk: 0, hp: 0, def: 0, crit: 0 }; F.autoPts(S, id); };
      punti();
      if (o.rar !== 'mie') {
        // bonus giusti: per ogni posto si tolgono uno a uno quelli che fanno perdere meno Potere (conta i limiti di critico, blocco, schivata); valore pieno
        for (const s of F.SLOTS) m.eq[s].bonus = [];
        for (let giro = 0; giro < 3; giro++) {
          for (const s of F.SLOTS) {
            const it = m.eq[s]; it.bonus = [];
            for (let n = 0; n < nb; n++) {
              let b = null, best = -1;
              for (const k of KEYS) if (!it.bonus.some((x) => x.k === k)) { it.bonus.push({ k, r: 1 }); const v = pw(id); if (v > best) { best = v; b = k; } it.bonus.pop(); }
              it.bonus.push({ k: b, r: 1 });
            }
          }
          punti();
        }
      }
    }
    S.nextId = nid;
    // formazioni pronte: le migliori in tutto, per classe, i boss, i segreti e i guardiani
    const forti = Object.keys(S.roster).filter((id) => !F.fixedHero(id)).sort((a, b) => pw(b) - pw(a)), fissi = Object.keys(S.roster).filter((id) => F.fixedHero(id)), N = F.slotCount(S),
      c = (id) => F.SPECIES[id].cls, r = (id) => F.SPECIES[id].secret ? 'segreto' : F.SPECIES[id].portal ? 'guardiano' : F.SPECIES[id].rarity,
      di = (f, n) => forti.filter(f).slice(0, n), piena = (l) => l.concat(forti.filter((id) => !l.includes(id) && c(id) !== 'Curatore')).slice(0, N), L = [];
    const eq = piena([...di((i) => c(i) === 'Guerriero', 3), ...di((i) => c(i) === 'Curatore', 2), ...di((i) => c(i) === 'Arciere', 3), ...di((i) => c(i) === 'Mago', 2)]);
    L.push(['Equilibrata', eq], ['Più Potere', forti.slice(0, N)]);
    for (const [k, t] of [['Guerriero', 'Guerrieri'], ['Arciere', 'Arcieri'], ['Mago', 'Maghi']]) { const l = di((i) => c(i) === k, N); l.length > 2 && L.push([t, l]); }
    for (const [k, t] of [['boss', 'Boss'], ['segreto', 'Boss segreti'], ['guardiano', 'Guardiani']]) { const l = di((i) => r(i) === k, N); l.length > 2 && L.push([t, l]); }
    const ord = (l) => fissi.concat(l).sort((a, b) => CL.indexOf(c(a)) - CL.indexOf(c(b)) || pw(b) - pw(a));
    S.forms = L.slice(0, F.FORM_MAX).map(([n, l]) => ({ n: n.slice(0, 16), t: ord(l) }));
    S.team = F.formTeam(S, S.forms[0]); S.formOn = 0; S.runHp = {}; S.deadAt = {}; S.resOrder = null;
    if (o.borsa) { S.gold = 1e10; S.astri = 1e5; S.stones = 999; for (const k in S.runes) S.runes[k] = 99; }
    S.lastSeen = Date.now(); delete S.resOrder; delete S._k;
    return S;
  }
  const RAR = ['comune', 'noncomune', 'rara', 'epica', 'leggendaria', 'mitico', 'astrale', 'arcano', 'eterno', 'segreto'];
  g.PROVA = { build, RAR };
  if (typeof module !== 'undefined') module.exports = g.PROVA;
})(typeof window !== 'undefined' ? window : globalThis);
