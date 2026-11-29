export function renderHistoryRounds(event,esc){
 return '<p>각 라운드의 순위·팀 킬·점수·참가자를 수정하세요. 저장하면 최종 순위와 우승·개인 기록을 함께 다시 계산합니다. 수정 전 상태는 자동 백업됩니다.</p>'+[...new Set(event.rounds.map(r=>r.round))].sort((a,b)=>a-b).map(round=>`<details open><summary>${round}라운드</summary>${event.rounds.map((r,i)=>r.round!==round?'':`<fieldset data-history-round-row="${i}"><legend>${esc(event.standings.find(t=>t.id===r.teamId)?.name||r.teamId)}</legend><div class="form-row three">${[['placement','순위',1,8,1],['kills','팀 킬',0,999999,1],['points','점수',0,999999,0.5]].map(([key,label,min,max,step])=>`<label>${label}<input data-round-field="${key}" type="number" min="${min}" max="${max}" step="${step}" value="${Number(r[key])}" required></label>`).join('')}</div><label>참가자 (쉼표로 구분)<input data-round-field="members" value="${esc((r.members||[]).join(', '))}"></label></fieldset>`).join('')}</details>`).join('');
}
export function readHistoryRounds(root,event){
 const rounds=[...root.querySelectorAll('[data-history-round-row]')].map(field=>{
  const old=event.rounds[Number(field.dataset.historyRoundRow)],row={...old};
  for(const key of ['placement','kills','points'])row[key]=Number(field.querySelector(`[data-round-field="${key}"]`).value);
  row.members=field.querySelector('[data-round-field="members"]').value.split(',').map(s=>s.trim()).filter(Boolean);
  return row;
 });
 for(const round of new Set(rounds.map(r=>r.round))){const rows=rounds.filter(r=>r.round===round);if(new Set(rows.map(r=>r.placement)).size!==rows.length)throw Error(round+'라운드 순위가 중복됩니다.');const members=rows.flatMap(r=>r.members);if(new Set(members).size!==members.length)throw Error(round+'라운드 참가자가 중복됩니다.');}
 return rounds;
}
