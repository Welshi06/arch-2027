/* Extra verified compensation (ArchivLab DB: https://archivlab.com/board/salary)
   & headcount data for 2027 ARCH RECRUITMENT ARCHIVE.
   All salaries are pre-tax, unit: 만원 (10,000 KRW), crowd-reported reference values.
   hire: 채용 공고문·채용포털에 명시된 모집(채용) 인원 표기를 그대로 기록 (예: '00명', '0명', '○명', '2명').
         공고에 명시되지 않은 경우 null. y1·y1_num·y5·y10·employees 값은 기존 그대로 유지. */
window.ARCH_EXTRA_DATA = {
  source: {
    label: 'ArchivLab 건축사사무소 연봉 순위 DB (현직자 제보 기반 참고값)',
    url: 'https://archivlab.com/board/salary',
    note: '세전 연봉 기준(단위: 만원). 회사 공식 발표가 아니며 실제 수령액과 차이가 있을 수 있습니다.'
  },
  byId: {
    /* === 설계사무소 (대형 8 · 중견 16) === */
    samoo:   { employees: 817,  y1: '5,211', y1_num: 5211, y5: null, y10: null, hire: '○명', hire_note: '2027 공채 공고(잡코리아) 기준', src: 'archivlab' },
    junglim: { employees: 654,  y1: '4,000', y1_num: 4000, y5: '4,720', y10: '5,510', hire: '00명', hire_note: '2027 공채 공고문 기준 · 건축설계', src: 'archivlab' },
    haeahn:  { employees: 1417, y1: '4,200', y1_num: 4200, y5: '4,980', y10: '6,000', hire: '○명', hire_note: '2027 공채(건축설계) 잡코리아 기준', src: 'archivlab' },
    heerim:  { employees: 1432, y1: '3,900', y1_num: 3900, y5: '4,550~4,750', y10: '5,950~6,050', hire: null, src: 'archivlab' },
    gansam:  { employees: 658,  y1: '3,900', y1_num: 3900, y5: '4,500~4,700', y10: '5,300~5,600', hire: '00명', hire_note: '2027 공채 공고문 기준 · 건축설계', src: 'archivlab' },
    dagroup: { employees: 547,  y1: '4,200', y1_num: 4200, y5: '4,420', y10: '5,900', hire: '00명', hire_note: '2027 공채 공고문 기준', src: 'archivlab' },
    dmp:     { employees: 134,  y1: '3,800', y1_num: 3800, y5: '4,300', y10: '5,300', hire: null, src: 'archivlab' },
    anudg:   { employees: 400,  y1: '4,000', y1_num: 4000, y5: '4,400', y10: '5,480', hire: null, src: 'archivlab' },
    mooyoung:{ employees: 195,  y1: '3,800', y1_num: 3800, y5: '4,400', y10: null, hire: '00명', hire_note: '2027 공채 공고문 기준 · 건축설계', src: 'archivlab' },
    nowarch: { employees: 405,  y1: '4,000', y1_num: 4000, y5: '4,660', y10: '6,200', hire: '00명', hire_note: '2027 공채 공고문 기준 · 건축설계부문', src: 'archivlab' },
    tomoon:  { employees: 280,  y1: '3,900', y1_num: 3900, y5: '4,290~4,420', y10: '5,530~5,670', hire: 'OO명', hire_note: '2027 공채 공고문 기준 · 건축설계', src: 'archivlab' },
    kunwon:  { employees: 239,  y1: '4,300', y1_num: 4300, y5: '5,200', y10: '7,000', hire: '00명', hire_note: '2027 공채 공고 포스터 기준', src: 'archivlab' },
    changjo: { employees: 294,  y1: '5,000', y1_num: 5000, y5: '5,300~5,500', y10: null, hire: '○명', hire_note: '2027 공채 공고(잡코리아) 기준', src: 'archivlab' },
    haenglim:{ employees: 930,  y1: '4,000', y1_num: 4000, y5: '4,700', y10: null, hire: '00명', hire_note: '2027 상반기 CM파트 공고 기준', src: 'archivlab' },
    baum:    { employees: 136,  y1: '3,600', y1_num: 3600, y5: '4,056', y10: null, hire: null, src: 'archivlab' },
    space:   { employees: 85,   y1: null,    y1_num: null, y5: null, y10: null, hire: null, src: 'archivlab' },
    sunjin:  { employees: 1330, y1: '3,982', y1_num: 3982, y5: null, y10: '6,006', hire: '0명', hire_note: '2027 공채 공고문 기준 · 건축설계', src: 'archivlab' },
    sangji:  { employees: 479,  y1: '3,660', y1_num: 3660, y5: null, y10: null, hire: '0명', hire_note: '2027 공채 공고문 기준 · 건축설계', src: 'archivlab' },
    aumlee:  { employees: 237,  y1: '3,300~3,500', y1_num: 3400, y5: null, y10: null, hire: '00명', hire_note: '2027 공채 공고문 기준 · 건축설계', src: 'archivlab' },
    wonyang: { employees: 120,  y1: '3,600', y1_num: 3600, y5: '4,400', y10: null, hire: null, src: 'archivlab' },
    usun:    { employees: 251,  y1: '3,560', y1_num: 3560, y5: '4,500', y10: null, hire: '0명', hire_note: '2026 공채 공고 기준 · 건축설계부문', src: 'archivlab' },
    jtm:     { employees: 150,  y1: null,    y1_num: null, y5: null, y10: null, hire: '0명', hire_note: '2027 공채 공고(잡코리아) 기준', src: 'notice' },
    kangnam: { employees: 58,   y1: '3,800', y1_num: 3800, y5: '4,800', y10: '6,200', hire: '00명', hire_note: '2027 공채 공고문 기준 · 건축설계/CM', src: 'archivlab' },
    egaplan: { employees: 332,  y1: '3,456', y1_num: 3456, y5: '4,032', y10: '5,472', hire: '0명', hire_note: '2027 공채 공고(월간 SPACE) 기준', src: 'archivlab', note: 'ArchivLab (주)이가종합건축사사무소 기준' },

    /* === 아뜰리에 === */
    massstudies:  { employees: 45, y1: null, y1_num: null, y5: null, y10: null, hire: '00명', hire_note: '2026 공고(월간 SPACE) 기준 · 경력 4년차 이상', src: 'archivlab' },
    hyp:          { employees: 29, y1: null, y1_num: null, y5: null, y10: null, hire: '0명', hire_note: '2027 공고(월간 SPACE) 기준 · 신입', src: 'archivlab', note: 'ArchivLab (주)에이치와이피건축사사무소 기준' },
    gadepartment: { employees: 17, y1: null, y1_num: null, y5: null, y10: null, hire: '0명', hire_note: '2027 공채 공고문 기준 · 일반·주거 각각', src: 'notice' },
    seearch:      { employees: 27, y1: null, y1_num: null, y5: null, y10: null, hire: '0명', hire_note: '2027 공고(월간 SPACE) 기준', src: 'notice' },
    unsangdong:   { employees: 41, y1: null, y1_num: null, y5: null, y10: null, hire: '0명', hire_note: '2027 추가모집 공고(월간 SPACE) 기준', src: 'notice' },
    thesystemlab: { employees: 49, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    atop:         { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '0명', hire_note: '2027 공고(월간 SPACE) 기준', src: 'notice' },
    fhhh:         { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    skm:          { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '0명', hire_note: '2026 경력직 공고 기준 · 신입은 2022년 00명', src: 'notice' },
    iroje:        { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    bcho:         { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '0명', hire_note: '2025 공고(월간 SPACE) 기준', src: 'notice' },
    oneoone:      { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '0명', hire_note: '2027 공고(월간 SPACE) 기준', src: 'notice' },
    wise:         { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '각 0명', hire_note: '2025 공고(월간 SPACE) 기준 · 신입·인턴 각각', src: 'notice' },
    djharch:      { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '0명', hire_note: '2024 하반기 공고 기준 · 신입', src: 'notice' },
    lifethings:   { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '0명', hire_note: '2027 상반기 장기인턴 공고 기준', src: 'notice' },
    archium:      { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '0명', hire_note: '2025 공고(월간 SPACE) 기준', src: 'notice' },
    leeon:        { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    nameless:     { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    studioheech:  { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    obba:         { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '2명', hire_note: '2025 공고(월간 SPACE) 기준', src: 'notice' },
    bbkarchi:     { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '0명', hire_note: '2026 공고(월간 SPACE) 기준', src: 'notice' },
    acolab:       { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '각 0명', hire_note: '상시모집 공고 기준 · 신입·경력·인턴 각각', src: 'notice' },
    boundless:    { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '2명', hire_note: '2025 경력직 공고(월간 SPACE) 기준', src: 'notice' },
    soa:          { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    gubo:         { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '2명', hire_note: '2025 공고(월간 SPACE) 기준 · 신입 1·경력 1', src: 'notice' },
    mundoehoje:   { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    studiostuckyi:{ employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    zeroton:      { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '0명', hire_note: '2027 공고(월간 SPACE) 기준', src: 'notice' },
    dosigonggam:  { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    leehongkim:   { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '2명', hire_note: '2026 계약직 공고(월간 SPACE) 기준', src: 'notice' },
    guga:         { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '0명', hire_note: '2026 경력직 공고(월간 SPACE) 기준', src: 'notice' },
    hyperspandrel:{ employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    tru:          { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    nomal:        { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' }
  }
};
