export function roundTotals(data) {
  const rounds=[1,2,3].map(round=>({round,rows:data.scores.filter(s=>Number(s.round)===round)}));
  const unknown=data.scores.some(s=>![1,2,3].includes(Number(s.round)));
  const teams=data.teams.map(team=>{
    const entries=rounds.map(r=>r.rows.find(s=>s.teamId===team.id));
    return {...team,entries,points:entries.reduce((n,s)=>n+Number(s?.points||0),0),kills:entries.reduce((n,s)=>n+Number(s?.kills||0),0)};
  }).filter(t=>t.entries.some(Boolean));
  return {rounds,teams,ready:!unknown&&rounds.every(r=>r.rows.length>0),unknown};
}
export function renderRoundTotals(root,data,selectRound) {
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const {rounds,teams,ready,unknown}=roundTotals(data);
 root.innerHTML='<h3>라운드별 저장 현황</h3><p>각 라운드 결과는 서버에 따로 저장됩니다. 다음 날 다시 열어도 이어서 집계할 수 있습니다.</p><div class="ops-toolbar">'+rounds.map(r=>`<button type="button" data-select-round="${r.round}">${r.round}라운드 · ${r.rows.length?'저장 완료 ('+r.rows.length+'팀)':'미저장'}</button>`).join('')+'</div><h3>저장된 결과 합산</h3><p>'+(ready?'3개 라운드 저장 완료 · 아래 합계를 확인한 후 최종 확정하세요.':'진행 중 합계입니다. 1·2·3라운드를 모두 저장하면 최종 확정할 수 있습니다.')+'</p>'+(unknown?'<p>1~3라운드 외 기록이 있습니다. 아래 저장한 경기에서 확인해 주세요.</p>':'')+(teams.length?'<div class="table-wrap"><table><thead><tr><th>팀</th><th>1라운드</th><th>2라운드</th><th>3라운드</th><th>합계 점수</th><th>합계 팀 킬</th></tr></thead><tbody>'+teams.map(t=>`<tr><th>${esc(t.name)}</th>${t.entries.map(s=>`<td>${s?Number(s.points)+'점 / '+Number(s.kills)+'킬':'미저장'}</td>`).join('')}<td><strong>${t.points}</strong></td><td>${t.kills}</td></tr>`).join('')+'</tbody></table></div>':'<p>아직 저장한 라운드가 없습니다.</p>');
 root.querySelectorAll('[data-select-round]').forEach(button=>button.onclick=()=>selectRound(Number(button.dataset.selectRound)));
}
