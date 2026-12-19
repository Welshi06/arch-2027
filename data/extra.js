/* Extra verified compensation (ArchivLab DB: https://archivlab.com/board/salary)
   & headcount data for 2027 ARCH RECRUITMENT ARCHIVE.
   All salaries are pre-tax, unit: 만원 (10,000 KRW), crowd-reported reference values. */
window.ARCH_EXTRA_DATA = {
  source: {
    label: 'ArchivLab 건축사사무소 연봉 순위 DB (현직자 제보 기반 참고값)',
    url: 'https://archivlab.com/board/salary',
    note: '세전 연봉 기준(단위: 만원). 회사 공식 발표가 아니며 실제 수령액과 차이가 있을 수 있습니다.'
  },
  byId: {
    /* === 설계사무소 (대형 8 · 중견 16) === */
    samoo:   { employees: 817,  y1: '5,211', y1_num: 5211, y5: null, y10: null, hire: null, src: 'archivlab' },
    junglim: { employees: 654,  y1: '4,000', y1_num: 4000, y5: '4,720', y10: '5,510', hire: null, src: 'archivlab' },
    haeahn:  { employees: 1417, y1: '4,200', y1_num: 4200, y5: '4,980', y10: '6,000', hire: null, src: 'archivlab' },
    heerim:  { employees: 1432, y1: '3,900', y1_num: 3900, y5: '4,550~4,750', y10: '5,950~6,050', hire: null, src: 'archivlab' },
    gansam:  { employees: 658,  y1: '3,900', y1_num: 3900, y5: '4,500~4,700', y10: '5,300~5,600', hire: null, src: 'archivlab' },
    dagroup: { employees: 547,  y1: '4,200', y1_num: 4200, y5: '4,420', y10: '5,900', hire: null, src: 'archivlab' },
    dmp:     { employees: 134,  y1: '3,800', y1_num: 3800, y5: '4,300', y10: '5,300', hire: null, src: 'archivlab' },
    anudg:   { employees: 400,  y1: '4,000', y1_num: 4000, y5: '4,400', y10: '5,480', hire: null, src: 'archivlab' },
    mooyoung:{ employees: 195,  y1: '3,800', y1_num: 3800, y5: '4,400', y10: null, hire: null, src: 'archivlab' },
    nowarch: { employees: 405,  y1: '4,000', y1_num: 4000, y5: '4,660', y10: '6,200', hire: null, src: 'archivlab' },
    tomoon:  { employees: 280,  y1: '3,900', y1_num: 3900, y5: '4,290~4,420', y10: '5,530~5,670', hire: null, src: 'archivlab' },
    kunwon:  { employees: 239,  y1: '4,300', y1_num: 4300, y5: '5,200', y10: '7,000', hire: null, src: 'archivlab' },
    changjo: { employees: 294,  y1: '5,000', y1_num: 5000, y5: '5,300~5,500', y10: null, hire: null, src: 'archivlab' },
    haenglim:{ employees: 930,  y1: '4,000', y1_num: 4000, y5: '4,700', y10: null, hire: null, src: 'archivlab' },
    baum:    { employees: 136,  y1: '3,600', y1_num: 3600, y5: '4,056', y10: null, hire: null, src: 'archivlab' },
    space:   { employees: 85,   y1: null,    y1_num: null, y5: null, y10: null, hire: null, src: 'archivlab' },
    sunjin:  { employees: 1330, y1: '3,982', y1_num: 3982, y5: null, y10: '6,006', hire: null, src: 'archivlab' },
    sangji:  { employees: 479,  y1: '3,660', y1_num: 3660, y5: null, y10: null, hire: null, src: 'archivlab' },
    aumlee:  { employees: 237,  y1: '3,300~3,500', y1_num: 3400, y5: null, y10: null, hire: null, src: 'archivlab' },
    wonyang: { employees: 120,  y1: '3,600', y1_num: 3600, y5: '4,400', y10: null, hire: null, src: 'archivlab' },
    usun:    { employees: 251,  y1: '3,560', y1_num: 3560, y5: '4,500', y10: null, hire: null, src: 'archivlab' },
    jtm:     { employees: 150,  y1: null,    y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    kangnam: { employees: 58,   y1: '3,800', y1_num: 3800, y5: '4,800', y10: '6,200', hire: null, src: 'archivlab' },
    egaplan: { employees: 332,  y1: '3,456', y1_num: 3456, y5: '4,032', y10: '5,472', hire: null, src: 'archivlab', note: 'ArchivLab (주)이가종합건축사사무소 기준' },

    /* === 아뜰리에 === */
    massstudies:  { employees: 45, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'archivlab' },
    hyp:          { employees: 29, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'archivlab', note: 'ArchivLab (주)에이치와이피건축사사무소 기준' },
    gadepartment: { employees: 17, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    seearch:      { employees: 27, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    unsangdong:   { employees: 41, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    thesystemlab: { employees: 49, y1: null, y1_num: null, y5: null, y10: null, hire: null, src: 'notice' },
    atop:         { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '3명', src: 'notice' },
    fhhh:         { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '4명', src: 'notice' },
    skm:          { employees: null, y1: null, y1_num: null, y5: null, y10: null, hire: '00명', src: 'notice' }
  }
};
