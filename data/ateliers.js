window.ARCH_ATELIERS_DATA = {
  "meta": {
    "title": "2027 국내 건축설계 아뜰리에 신입공채 지원 정보 (AI Studio 웹앱용 데이터 — 아뜰리에 탭, 전체 34곳)",
    "subtitle": "아뜰리에 34곳 (기존 6곳 + 신규 28곳) — 2024~2027년 채용 공고와 상시 채용 기준 · 사용자 지정 아뜰리에 15곳 포함",
    "created_at": "2026-12-21",
    "timezone": "Asia/Seoul",
    "basis": "2026-12-19 웹 검색·공식 페이지 확인 기준. 기존 아뜰리에 21곳(2027_건축설계_아뜰리에_데이터.json: 기존 30개사 파일의 아뜰리에 6곳 + 저명 국내 아뜰리에 15곳)은 그대로 유지하고, 사용자가 채팅에서 직접 지정한 아뜰리에 15곳 중 이미 수록된 푸하하하프렌즈(fhhh)·삶것(lifethings)을 제외한 13곳(에이코랩·경계없는작업실·SoA·구보건축·문도호제·스튜디오스투키·제로투엔·도시공감협동조합·김이홍 아키텍츠·구가도시건축·하이퍼스팬드럴·TRU 건축·노말건축)을 추가 조사해 병합했습니다. 신규 13곳은 사용자 명시 지정 사무소이므로 채용 공고가 확인되지 않는 곳(SoA·문도호제·스튜디오스투키·도시공감협동조합·하이퍼스팬드럴·TRU 건축)도 notice_link_type=official_page_fallback으로 모두 수록했습니다. 신규 13곳의 공식 홈페이지·채용/컨택 페이지·공고 링크는 2026-12-19 직접 접속해 HTTP 200을 확인했습니다(구가도시건축 공식 홈페이지는 http://www.guga.co.kr/ 로 접속). / 2026-12-21 주간 점검(첫 실행): 스튜디오히치 공고 모집기간 연장(12-20→12-22) 반영, 구가도시건축 마감 처리(2026-12-20 24:00), 에이탑건축 접수 상태·공고문 마감일(포털 12-21, 공고문 1차 서류 12-31까지) 보완. 그 외 신규 신입·인턴 공고·규격 변경은 확인되지 않음(운생동은 경력사원 추가 모집만 신규 확인).",
    "disclaimer": "수록된 공고는 이미 접수가 끝난 과거 공고, 현재 접수 중인 공고(2026-12-21 기준), 또는 상시 공개채용입니다. 페이지·용량·전형·공모전 요건은 채용 시즌마다 달라질 수 있으므로 실제 지원 전 해당 연도 공식 공고문으로 다시 확인해야 합니다. notice_link_type=official_page_fallback인 6곳(SoA·문도호제·스튜디오스투키·도시공감협동조합·하이퍼스팬드럴·TRU 건축)은 2026-12-19 기준 공개된 채용 공고를 확인하지 못했다는 뜻이며, 공고가 없다는 뜻은 아닙니다. 공식 홈페이지·연락처로 문의한 뒤 지원해야 합니다. 원본 파일(2027_건축설계_아뜰리에_데이터.json)과 2027_건축설계_30개사_AI스튜디오_데이터.json은 수정하지 않았습니다.",
    "data_rules": [
      "확인된 값만 기입했고, 확인되지 않은 값은 null(숫자) 또는 \"미명시\" 문자열입니다.",
      "blind_eval: true=블라인드 평가 명시, false=실명(학교·이름 기재 요구), null=공고문에 블라인드 규정 미확인.",
      "max_pages·max_size_mb·dpi_min이 null이면 '미명시'로 표시하고 정렬 시 항상 맨 뒤로 둡니다.",
      "모든 외부 링크는 새 탭(target=_blank, rel=noopener noreferrer)으로 엽니다.",
      "scale은 기존 \"대형\"/\"중견\"에 \"아뜰리에\"를 추가한 3단계 편집 구분(대형 약 250명 이상 / 중견 약 50~250명 / 아뜰리에 약 50명 미만 또는 소규모 작가 중심 사무소 — 공개 기업정보의 임직원 규모 참고, 공식 순위 아님).",
      "competition_eligibility: 필수=공모전 수상이 지원 필수조건, 대체가능=다른 자격 요건 중 하나로 충족, 우대=공고문에 공모전 수상자 우대·가점 명시, 미명시=공모전 수상 관련 지원자격·우대 문구 미확인(수상 증빙이 \"해당자 제출서류\"로만 안내된 경우도 미명시로 두고 competition_rule_detail에 기재).",
      "competition_rule_detail: 공고문의 공모전 수상 관련 지원자격·가점·대체 조건 실제 문구 요약(없으면 \"미명시\").",
      "portfolio_competition_rule: 포트폴리오에 공모전 작품을 수록할 때의 제한·역할/기여도 표기 규칙. 공모전 전용 규정이 없고 공동작품 공통 규정만 있으면 그 공통 규정을 기재하며, team_work_rule과 함께 읽어야 합니다.",
      "submit_channel의 \"우편\"은 기존 30개사 파일의 엄앤드이건축에서 추가된 값입니다. 이 파일의 아뜰리에 34곳은 이메일 33곳 + 온라인 업로드 1곳(제로투엔 — zip.zeroton.co/recruit)입니다.",
      "이 파일의 companies 배열은 기존 아뜰리에 6곳 + 신규 15곳 = 21곳 통합 목록이고, new_companies 배열은 신규 15곳 목록입니다. 두 배열의 항목 스키마는 기존 30개사 파일의 companies 항목과 동일합니다(기존 6곳은 원본과 100% 동일).",
      "notable_info: 신규 28곳(기존 파일의 신규 15곳 + 이번 추가 13곳) 모두에 추가한 대표 건축가·대표작 참고 한 줄 메모입니다(기존 6곳에는 없음, notes 참고). 기존 필수 44개 필드는 그대로 유지했습니다.",
      "has_pt_or_2nd_step: true=공고문에 면접·2차 전형 또는 PT가 명시됨, false=면접·2차 전형이 명시되지 않음(서류 접수만 안내).",
      "notice_status·notes는 2026-12-21 주간 점검 기준 접수 상태입니다. '접수 중'은 2026-12-21 현재 접수 가능하다는 뜻이며, 마감일은 notice_period 참고.",
      "신규 아뜰리에 15곳 중 매스스터디스(최신 2026 공고: 경력 4년차 이상)·SKM(최신 2026 공고: 경력 5년 이상)은 최신 공고가 경력 대상이므로 portfolio_required_note에 신입 포함 공고 시점을 병기했습니다.",
      "이 파일의 companies 배열은 기존 아뜰리에 21곳 + 이번 추가 13곳 = 34곳 통합 목록이고, new_companies 배열은 신규 28곳(기존 파일의 신규 15곳 + 이번 추가 13곳) 목록입니다. 기존 21곳 레코드는 원본 파일(2027_건축설계_아뜰리에_데이터.json)과 100% 동일하게 유지했습니다.",
      "사용자가 직접 지정한 아뜰리에 15곳은 meta.user_requested_ids에 id로 기록했습니다(fhhh, lifethings + 이번 추가 13곳). meta.user_requested_new_ids는 이번에 새로 추가된 13곳의 id입니다.",
      "notice_link_type은 기존 enum(direct_official·direct_mirror·official_page_fallback)을 그대로 사용했습니다. 요청서의 'official_fallback'은 기존 enum 값 official_page_fallback과 같은 뜻이며, notice_link_type_labels에 두 키를 모두 같은 라벨로 두었습니다(레코드 값은 official_page_fallback).",
      "채용 공고가 확인되지 않는 6곳(notice_link_type=official_page_fallback: SoA·문도호제·스튜디오스투키·도시공감협동조합·하이퍼스팬드럴·TRU 건축)은 확인되지 않는 값을 지어내지 않고 portfolio_required·has_pt_or_2nd_step를 null(미확인), page_label을 '미확인 (채용 공고 없음 …)'으로 두었습니다. submit_channel은 공식 대표 이메일이 확인되어 '이메일'로 표기하고 submit_method에 '공고 미확인'을 명시했습니다.",
      "신규 13곳의 링크 유형: direct_official 1곳(에이코랩 — 공식 홈페이지 Information [Job] 상시 모집), direct_mirror 6곳(경계없는작업실·구보건축·제로투엔·김이홍 아키텍츠·구가도시건축·노말건축 — 월간 SPACE 채용공고 미러), official_page_fallback 6곳(SoA·문도호제·스튜디오스투키·도시공감협동조합·하이퍼스팬드럴·TRU 건축).",
      "신규 13곳의 notice_2026_url·공식 페이지 URL은 2026-12-19 직접 접속해 HTTP 200을 확인한 값입니다(SPACE 공고 미러, 자사 홈페이지 등).",
      "문도호제는 공식 홈페이지가 없어(인스타그램 @mundoehoje_oficial 운영) homepage_url·official_notice_url·career_home_url·notice_2026_url에 공식 인스타그램 주소를 기재했습니다."
    ],
    "counts": {
      "total": 34,
      "atelier": 34,
      "existing_atelier": 6,
      "new_atelier": 28,
      "user_requested": 15,
      "notice_link_direct_total": 28,
      "notice_link_direct_official_live": 6,
      "notice_link_direct_mirror": 22,
      "notice_link_official_page_fallback": 6
    },
    "notice_link_type_labels": {
      "direct_official": "자사 공식 공고 페이지(현재 열람 가능)",
      "direct_mirror": "채용포털 공고 미러(자사 공고 종료 후에도 열람 가능)",
      "official_page_fallback": "2026 개별 공고 링크 확인 불가(공식 채용 페이지로 대체)",
      "official_fallback": "2026 개별 공고 링크 확인 불가(공식 채용 페이지로 대체)"
    },
    "page_buckets": [
      "5p 이하",
      "6~10p",
      "11~15p",
      "16~20p",
      "21p 이상",
      "제한 없음/미명시",
      "미제출(PT·2차 지참)"
    ],
    "orientations": [
      "가로",
      "세로",
      "단면",
      "미명시"
    ],
    "team_work_rules": [
      "단독필수",
      "개수제한",
      "무제한",
      "기여도표기",
      "미명시"
    ],
    "submit_channels": [
      "온라인 업로드",
      "이메일",
      "온라인+2차 지참",
      "우편"
    ],
    "language_requirement_levels": [
      "필수",
      "조건부(대체가능)",
      "우대",
      "미명시"
    ],
    "certification_requirement_levels": [
      "우대/대체가능",
      "미명시"
    ],
    "filter_schema": [
      {
        "key": "scale",
        "label": "규모",
        "type": "multi",
        "options": [
          "대형",
          "중견",
          "아뜰리에"
        ]
      },
      {
        "key": "page_bucket",
        "label": "포트폴리오 페이지 구간",
        "type": "multi",
        "options": [
          "5p 이하",
          "6~10p",
          "11~15p",
          "16~20p",
          "21p 이상",
          "제한 없음/미명시",
          "미제출(PT·2차 지참)"
        ]
      },
      {
        "key": "max_size_mb",
        "label": "최대 용량",
        "type": "threshold_or_unknown",
        "options": [
          15,
          20,
          30,
          50,
          "제한 없음/미명시"
        ]
      },
      {
        "key": "orientation",
        "label": "판형",
        "type": "multi",
        "options": [
          "가로",
          "세로",
          "단면",
          "미명시"
        ]
      },
      {
        "key": "blind_eval",
        "label": "블라인드 평가",
        "type": "tri-state",
        "options": [
          {
            "value": true,
            "label": "블라인드"
          },
          {
            "value": false,
            "label": "실명"
          },
          {
            "value": null,
            "label": "미확인"
          }
        ]
      },
      {
        "key": "team_work_rule",
        "label": "공동작품 규칙",
        "type": "multi",
        "options": [
          "단독필수",
          "개수제한",
          "무제한",
          "기여도표기",
          "미명시"
        ]
      },
      {
        "key": "has_pt_or_2nd_step",
        "label": "2단계·PT 여부",
        "type": "boolean",
        "options": [
          {
            "value": true,
            "label": "있음"
          },
          {
            "value": false,
            "label": "없음"
          }
        ]
      },
      {
        "key": "submit_channel",
        "label": "제출 방식",
        "type": "multi",
        "options": [
          "온라인 업로드",
          "이메일",
          "온라인+2차 지참",
          "우편"
        ]
      },
      {
        "key": "language_requirement_level",
        "label": "어학 요건",
        "type": "multi",
        "options": [
          "필수",
          "조건부(대체가능)",
          "우대",
          "미명시"
        ]
      },
      {
        "key": "certification_requirement_level",
        "label": "자격증 요건",
        "type": "multi",
        "options": [
          "우대/대체가능",
          "미명시"
        ]
      },
      {
        "key": "competition_eligibility",
        "label": "공모전 수상 요건",
        "type": "multi",
        "options": [
          "필수",
          "대체가능",
          "우대",
          "미명시"
        ]
      },
      {
        "key": "portfolio_required",
        "label": "포트폴리오 제출",
        "type": "boolean",
        "options": [
          {
            "value": true,
            "label": "제출"
          },
          {
            "value": false,
            "label": "미제출(PT·2차 지참)"
          }
        ]
      }
    ],
    "sort_options": [
      {
        "key": "pages_desc",
        "label": "페이지 많은 순",
        "field": "max_pages",
        "direction": "desc",
        "nulls": "last"
      },
      {
        "key": "pages_asc",
        "label": "페이지 적은 순",
        "field": "max_pages",
        "direction": "asc",
        "nulls": "last"
      },
      {
        "key": "size_strict",
        "label": "용량 엄격순(작은 순)",
        "field": "max_size_mb",
        "direction": "asc",
        "nulls": "last"
      },
      {
        "key": "scale",
        "label": "규모순(대형 먼저)",
        "field": "scale",
        "order": [
          "대형",
          "중견",
          "아뜰리에"
        ]
      },
      {
        "key": "name",
        "label": "이름순",
        "field": "name",
        "direction": "asc"
      }
    ],
    "competition_eligibility_levels": [
      "필수",
      "대체가능",
      "우대",
      "미명시"
    ],
    "atelier_count": 34,
    "new_atelier_count": 28,
    "existing_atelier_count": 6,
    "existing_atelier_ids": [
      "gadepartment",
      "seearch",
      "unsangdong",
      "iroje",
      "atop",
      "thesystemlab"
    ],
    "new_atelier_ids": [
      "massstudies",
      "bcho",
      "oneoone",
      "wise",
      "djharch",
      "hyp",
      "lifethings",
      "fhhh",
      "archium",
      "leeon",
      "nameless",
      "studioheech",
      "obba",
      "bbkarchi",
      "skm",
      "acolab",
      "boundless",
      "soa",
      "gubo",
      "mundoehoje",
      "studiostuckyi",
      "zeroton",
      "dosigonggam",
      "leehongkim",
      "guga",
      "hyperspandrel",
      "tru",
      "nomal"
    ],
    "array_keys": {
      "companies": "전체 아뜰리에 통합 목록 (기존 21 + 사용자 지정 신규 13 = 34곳) — 기존 30개사 파일과 같은 키",
      "new_companies": "신규 아뜰리에 목록 (기존 파일의 신규 15곳 + 이번 추가 13곳 = 28곳)",
      "firms": "companies와 동일한 통합 목록의 별칭(요청서의 'firms' 표기에 대응)",
      "new_firms": "new_companies와 동일한 신규 목록의 별칭",
      "user_requested_ids": "사용자가 직접 지정한 아뜰리에 15곳의 id 목록 (meta.user_requested_ids)",
      "note": "기존 30개사 파일의 기업 목록 배열 키는 companies입니다. 같은 내용을 firms/new_firms에도 복제해 두었으니 앱에서는 companies(+new_companies)만 사용하면 됩니다."
    },
    "user_requested_count": 15,
    "user_requested_ids": [
      "fhhh",
      "lifethings",
      "acolab",
      "boundless",
      "soa",
      "gubo",
      "mundoehoje",
      "studiostuckyi",
      "zeroton",
      "dosigonggam",
      "leehongkim",
      "guga",
      "hyperspandrel",
      "tru",
      "nomal"
    ],
    "user_requested_new_ids": [
      "acolab",
      "boundless",
      "soa",
      "gubo",
      "mundoehoje",
      "studiostuckyi",
      "zeroton",
      "dosigonggam",
      "leehongkim",
      "guga",
      "hyperspandrel",
      "tru",
      "nomal"
    ],
    "user_requested_memo": "사용자가 채팅에서 직접 열거한 아뜰리에 15곳: 푸하하하프렌즈, 삶것, 에이코랩, 경계없는작업실, SoA, 구보건축, 문도호제, 스튜디오스투키, 제로투엔, 도시공감협동조합, 김이홍 아키텍츠, 구가도시건축, 하이퍼스팬드럴, TRU 건축, 노말건축"
  },
  "companies": [
    {
      "id": "gadepartment",
      "name": "(주)지에이건축사사무소",
      "short_name": "지에이건축",
      "aliases": [
        "지에이",
        "GA department",
        "GAdepartment",
        "ga-department"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.ga-department.com",
      "notice_title": "2027년 ㈜ 지에이건축사사무소 신입사원 공개채용",
      "notice_year": "2027년도 공채 (2026년 10~11월 접수)",
      "notice_period": "2026-10-01 ~ 2026-11-14",
      "notice_2026_url": "https://www.ga-department.com/news/2027-",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2026-11-14) · 자사 홈페이지 News에 '채용완료'로 열람 가능.",
      "official_notice_url": "https://www.ga-department.com/news/2027-",
      "career_home_url": "https://www.ga-department.com/news",
      "recruit_season": "10월 초~11월 중순 (2026-10-01~11-14 확인)",
      "stages": [
        "입사지원서 작성(자사 양식)",
        "이메일 송부",
        "개별면접",
        "최종 합격(단계별 합격자 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": 10,
      "page_label": "A4, 10장 이내 (PDF, 5MB 이하)",
      "page_bucket": "6~10p",
      "orientation": "미명시",
      "orientation_note": "A4",
      "max_size_mb": 5,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — gad1006@gad-aa.com (입사지원서.hwp는 PDF로 변환 제출, EXCEL 파일은 원본 제출)",
      "required_docs": [
        "입사지원서(홈페이지 News 공고문 하단에서 양식 다운로드)",
        "포트폴리오(A4 10장 이내, PDF 5MB 이하)",
        "증명서류(졸업증명서·성적증명서·수상증명서 등)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (BIM 설계 수행가능자 우대)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 건축 전공자(2027년 학위취득 예정자 및 기취득자)로 공모전 수상 요건 없음. 제출서류 '증명서류(졸업증명서·성적증명서·수상증명서 등)'에 수상 관련 증빙 포함.",
      "portfolio_competition_rule": "미명시 (포트폴리오 A4 10장 이내·PDF 5MB 이하 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오 A4 10장 이내, PDF 5MB 이하",
        "입사지원서는 자사 양식(hwp→PDF 변환), 엑셀 원본 제출",
        "이메일 gad1006@gad-aa.com 접수(2026-10-01~11-14)",
        "전형: 입사지원서 작성 → 이메일 송부 → 개별면접(일자 개별 통지)",
        "모집분야 일반부문 / 주거부문, BIM 설계 수행가능자 우대"
      ],
      "notes": "2026-12-19 기준 자사 홈페이지 News에 '2027 신입사원 공개채용(채용완료)'로 열람 가능. 모집분야 일반부문·주거부문. 근무지 서울 서초구 방배천로 132. 소규모 설계사무소(2023년 사원수 17명·매출 21.3억원, 인크루트).",
      "spec_basis": "2027년 신입사원 공개채용 공고(자사 홈페이지 News) + 월간 SPACE·대학 게시 전재",
      "source_urls": [
        {
          "label": "지에이건축 2027 신입사원 공개채용(공식)",
          "url": "https://www.ga-department.com/news/2027-"
        },
        {
          "label": "월간 SPACE 2027 지에이건축 신입사원 공개채용",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM2NzQ%3D&key=&page=1"
        }
      ]
    },
    {
      "id": "seearch",
      "name": "종합건축사사무소 시건축",
      "short_name": "시건축",
      "aliases": [
        "시건축",
        "seearch",
        "SEEARCH"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.seearch.co.kr",
      "notice_title": "2027 건축설계 신입사원 및 경력(3년 이하) 모집",
      "notice_year": "2027년도 공채 (2026년 10월 접수)",
      "notice_period": "2026-10-02 ~ 2026-10-31",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM2ODY%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-10-31) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "https://www.seearch.co.kr",
      "career_home_url": "https://www.seearch.co.kr",
      "recruit_season": "10월 (2026-10-02~10-31 확인) — 가을 공채",
      "stages": [
        "1차 전형: 서류 및 포트폴리오 심사",
        "2차 전형: 면접 (1차 합격자 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (30MB 이하만 명시)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 30,
      "dpi_min": null,
      "file_format": "미명시",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — seearch1992.see@gmail.com (메일 제목에 '건축설계_신입(경력)' 기재 필수)",
      "required_docs": [
        "이력서(기본정보·거주지·학력사항·희망연봉 등 기재) 및 자기소개서",
        "성적증명서",
        "포트폴리오(30MB 이하)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 30MB 이하 외 규격·공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오 30MB 이하 (페이지·판형·형식 미명시)",
        "이력서·자기소개서·성적증명서·포트폴리오 이메일 제출(2026-10-02~10-31)",
        "메일 제목에 '건축설계_신입(경력)' 기재 필수 → seearch1992.see@gmail.com",
        "모집부문: 건축설계 부문 / 인테리어설계 부문, 신입 및 경력(3년 이하)",
        "1차 서류·포트폴리오 심사 → 2차 면접, 근무지 서울 종로구 창덕궁길 130(원서동)"
      ],
      "notes": "1992년 설립, 서울 종로구 원서동 소재. 2026년 사원수 27명(잡코리아 기업정보). 모집부문은 건축설계·인테리어설계 신입 및 경력(3년 이하). 근무시간 08:00~17:00 또는 09:00~18:00 선택근로제, 금요일 점심시간 연장.",
      "spec_basis": "2027 건축설계 신입사원 및 경력(3년 이하) 모집(월간 SPACE 게재, 2026-10-02~10-31)",
      "source_urls": [
        {
          "label": "월간 SPACE 시건축 2027 신입·경력 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM2ODY%3D"
        },
        {
          "label": "시건축 공식 홈페이지",
          "url": "https://www.seearch.co.kr"
        }
      ]
    },
    {
      "id": "unsangdong",
      "name": "운생동건축사사무소(주)",
      "short_name": "운생동",
      "aliases": [
        "운생동",
        "운생동건축",
        "USD",
        "Unsangdong"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://usdspace.com",
      "notice_title": "2027 운생동건축사사무소 신입사원 공개채용 (추가모집)",
      "notice_year": "2027년도 공채 (2026년 8~9월 1차, 11~12월 추가모집)",
      "notice_period": "2026-11-30 ~ 2026-12-10 (추가모집; 1차 2026-08-19~09-04)",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM4NTk%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-12-10) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "https://usdspace.com",
      "career_home_url": "https://usdspace.com",
      "recruit_season": "8월 하순~9월 초 (1차 2026-08-19~09-04) + 11월 말~12월 초 추가모집(2026-11-30~12-10)",
      "stages": [
        "1차 전형: 서류 및 포트폴리오 심사 (이메일 접수)",
        "2차 전형: INTERVIEW (개별면접)"
      ],
      "portfolio_required": true,
      "max_pages": 10,
      "page_label": "표지 포함 A4 10장 이내 (PDF)",
      "page_bucket": "6~10p",
      "orientation": "미명시",
      "orientation_note": "A4",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "표지 포함 10장 이내",
      "filename_rule": "이메일 제목에 신입지원 표기 — '[신입사원지원] 홍길동' 형식",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — usdspace2007@naver.com (메일 제목 '[신입사원지원] 홍길동'; 포트폴리오 외 서류는 PDF 묶어 1개 파일로 제출)",
      "required_docs": [
        "이력서(서식 자유)",
        "졸업증명서 또는 졸업예정증명서",
        "공모전 수상 증빙자료 및 자격증 사본(해당자)",
        "포트폴리오(표지 포함 A4 10장 이내 PDF, 본인 작업 내용 명기)",
        "그 외 자기소개 자료(면접 시 지참)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (자격증 사본은 해당자에 한함)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 건축디자인 관련 전공 졸업자 및 2027년 건축대학 졸업예정자로 공모전 수상 요건 없음. '공모전 수상 증빙자료 및 자격증 사본(해당자에 한함)'을 제출서류에 포함.",
      "portfolio_competition_rule": "표지 포함 A4 10장 이내 PDF 제출, 본인 작업 내용 명기(공동·공모전 작품 포함 시 본인 작업 내용을 표기해야 함). 공모전 작품 수록 개수 제한은 명시되지 않음.",
      "checklist": [
        "포트폴리오 표지 포함 A4 10장 이내 PDF, 본인 작업 내용 명기",
        "이메일 제목 '[신입사원지원] 이름' → usdspace2007@naver.com",
        "이력서·졸업(예정)증명서·공모전 수상/자격증 증빙(해당자) 준비, 포트폴리오 외 서류는 1개 PDF로",
        "추가모집 접수 2026-11-30~12-10 (1차 2026-08-19~09-04)",
        "1차 서류·포트폴리오 → 2차 개별 인터뷰, 근무지 서울 성북구 창경궁로43길 41"
      ],
      "notes": "2027 공채는 2026년 8월 1차 모집 후 11월 30일~12월 10일 추가모집. 담당 이연우 / 02-764-8401. 2026년 국민연금 기준 사원수 41명(촘촘), 2025년 매출 85.2억원(인크루트).",
      "spec_basis": "2027 운생동건축사사무소 신입사원 공개채용 추가공고(월간 SPACE 게재) + OPENINGS 동일 공고",
      "source_urls": [
        {
          "label": "월간 SPACE 운생동 2027 신입사원 채용 추가모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM4NTk%3D"
        },
        {
          "label": "OPENINGS 운생동건축사사무소 채용",
          "url": "https://openings.kr/jobs/1645"
        },
        {
          "label": "운생동 공식 홈페이지",
          "url": "https://usdspace.com"
        }
      ]
    },
    {
      "id": "iroje",
      "name": "(주)종합건축사사무소 이로재",
      "short_name": "이로재",
      "aliases": [
        "이로재",
        "iroje",
        "IROJE"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://iroje.com",
      "notice_title": "이로재 2027년 신입사원 채용공고",
      "notice_year": "2027년도 공채 (2026년 10월 접수)",
      "notice_period": "2026-10-07 ~ 2026-10-20 23:59",
      "notice_2026_url": "https://openings.kr/jobs/2564",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-10-20 23:59) · OPENINGS 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "https://iroje.com",
      "career_home_url": "https://iroje.com",
      "recruit_season": "10월 초~중순 (2026-10-07~10-20 확인) — 매년 10월 공채",
      "stages": [
        "1차 서류심사",
        "2차 면접 (2026-11-02 예정)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (단일 PDF 50MB 이하로 이력서·증명서와 통합 제출)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 50,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "파일명 본인 성명으로 기입 (예: 홍길동.pdf) — 모든 서류를 단일 PDF로 통합",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — recruit@iroje.com (2026년도 공고 기준 주소; 2027 OPENINGS 미러에서는 이메일 주소가 마스킹되어 공식 공고문 확인 필요). 모든 서류를 단일 PDF 50MB 이하로 통합해 파일명 '성명.pdf'로 제출, 접수기간 외 이메일은 무효",
      "required_docs": [
        "이력서",
        "자기소개서",
        "졸업(예정)증명서",
        "성적증명서",
        "수상 증빙 등",
        "포트폴리오(위 서류와 단일 PDF 50MB 이하로 통합)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (수상 증빙 등 제출서류에 포함)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 건축 관련 대학·대학원 졸업자 또는 2027년 2월 졸업예정자로 공모전 수상 요건 없음. 제출서류에 '수상 증빙 등'을 포함해 단일 PDF로 통합.",
      "portfolio_competition_rule": "미명시 (이력서·자기소개서·졸업(예정)증명서·성적증명서·수상 증빙 등과 포트폴리오를 단일 PDF로 통합 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "이력서·자기소개서·졸업(예정)증명서·성적증명서·수상 증빙·포트폴리오를 단일 PDF(50MB 이하)로 통합",
        "파일명은 본인 성명 (예: 홍길동.pdf)",
        "접수 2026-10-07~10-20 23:59 — 기간 외 이메일은 무효",
        "1차 서류심사 → 2차 면접(2026-11-02 예정), 서류 합격자에 한해 개별 안내",
        "지원자격: 건축 관련 대학·대학원 졸업자 또는 2027년 2월 졸업예정자"
      ],
      "notes": "대표 승효상·승지후. 2027년 공고는 2026년도 공고와 달리 페이지 제한 없이 '단일 PDF 50MB 이하'만 명시(2026년도 공고는 포트폴리오 PDF 10쪽 이하·통합 20쪽 이하·20MB 이하). 이메일 주소는 2026년도 공고 기준 recruit@iroje.com이며 2027 OPENINGS 미러에서는 마스킹되어 있어 공식 공고문으로 재확인 필요. 근무지 서울 종로구 동숭4가길 20.",
      "spec_basis": "2027년 신입사원 채용공고(OPENINGS 미러) + 2026년도 공고(월간 SPACE) 비교",
      "source_urls": [
        {
          "label": "OPENINGS 이로재 2027년 신입사원 채용공고(마감)",
          "url": "https://openings.kr/jobs/2564"
        },
        {
          "label": "OPENINGS 이로재 2027년 신입사원 채용공고(충원시까지)",
          "url": "https://openings.kr/jobs/2570"
        },
        {
          "label": "월간 SPACE 이로재 2026년 신입사원 채용공고(규격 비교용)",
          "url": "https://vmspace.com/eng/job/job_view.html?base_seq=MTI0MjY%3D"
        },
        {
          "label": "이로재 공식 홈페이지",
          "url": "https://iroje.com"
        }
      ]
    },
    {
      "id": "atop",
      "name": "에이탑건축사사무소",
      "short_name": "에이탑건축",
      "aliases": [
        "에이탑",
        "ATOP",
        "atoparch"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.atoparch.co.kr",
      "notice_title": "에이탑건축사사무소 2027 신입 건축설계 직원 모집",
      "notice_year": "2027년도 공채 (2026년 12월 접수)",
      "notice_period": "2026-12-15 ~ 2026-12-21 (포털 표기; 공고문 1차 서류 2026-12-31까지, 조기채용 시 마감)",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MTE%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-31 마감) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 포털 모집기간 표기는 2026-12-15~12-21이고, 공고문에는 1차 서류 2026-12-31까지 제출(조기채용 시 마감)로 기재.",
      "official_notice_url": "http://www.atoparch.co.kr",
      "career_home_url": "http://www.atoparch.co.kr",
      "recruit_season": "12월 중순 (포털 2026-12-15~12-21, 공고문 1차 서류 2026-12-31까지·조기채용 시 마감)",
      "stages": [
        "1차 서류·포트폴리오 심사",
        "2차 면접",
        "최종 합격 발표 (개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": 15,
      "page_label": "표지 포함 A3 가로 15장 이내 PDF, 20MB 이하",
      "page_bucket": "11~15p",
      "orientation": "가로",
      "orientation_note": "A3 가로",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "표지 포함 15장 이내",
      "filename_rule": "포트폴리오는 따로 첨부, 나머지 서류는 PDF 하나로 — 메일 제목 '[2027 신입지원] 이름'",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — atoparch@atoparch.co.kr (메일 제목 '[2027 신입지원] 이름'; 포트폴리오는 따로, 나머지 서류는 PDF 하나로)",
      "required_docs": [
        "이력서(자유 양식 — 휴대전화 번호·이메일 주소 기재)",
        "자기소개서(자유 양식, A4 1~2장)",
        "졸업증명서 또는 졸업예정증명서",
        "수상 실적과 자격증 증빙(해당자)",
        "포트폴리오(표지 포함 A3 가로 15장 이내 PDF, 20MB 이하)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (자격증 증빙은 해당자만)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "우대",
      "competition_rule_detail": "우대사항 — 설계공모·공모전 수상 또는 참여 경험이 있는 분 (그 외 2D도면·3D모델링 프로그램 능숙자, AI 도구 활용에 관심이 많은 분).",
      "portfolio_competition_rule": "표지 포함 A3 가로 15장 이내 PDF·20MB 이하. 공동 작업(공모전 포함)은 본인이 맡은 부분을 꼭 적어 주세요.",
      "checklist": [
        "포트폴리오: 표지 포함 A3 가로 15장 이내 PDF, 20MB 이하 — 공동 작업은 본인 담당 부분 명시",
        "메일 제목 '[2027 신입지원] 이름', 포트폴리오 별도 첨부·나머지 서류 PDF 1개로",
        "이메일 atoparch@atoparch.co.kr, 포털 접수 2026-12-15~12-21·공고문 1차 서류 2026-12-31까지(조기채용 시 마감)",
        "우대: 설계공모·공모전 수상 또는 참여 경험, 2D·3D 프로그램 숙련, AI 도구 활용 관심",
        "1차 서류·포트폴리오 → 2차 면접 → 최종 합격, 정규직(수습 3개월)"
      ],
      "notes": "공공건축·교육시설 사전기획·공간재구조화·설계공모·공사감리를 주로 하는 설계사무소(ATOP Architects & Design Lab). 근무지 서울 강남구 강남대로112길 25 3층, 문의 02-902-3872. 소규모 사무소(고용보험 3명, 2026-09 기준). 월간 SPACE 게시 모집기간은 2026-12-15~12-21이지만, 공고문 본문에는 '1차 서류: 2026-12-31까지 이메일 제출(조기채용시 마감)'로 적혀 있음(2026-12-21 재확인).",
      "spec_basis": "에이탑건축사사무소 2027 신입 건축설계 직원 모집(월간 SPACE 게재, 포털 2026-12-15~12-21 / 공고문 1차 서류 2026-12-31까지)",
      "source_urls": [
        {
          "label": "월간 SPACE 에이탑건축사사무소 2027 신입 건축설계 직원 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MTE%3D"
        },
        {
          "label": "에이탑건축사사무소 공식 홈페이지",
          "url": "http://www.atoparch.co.kr"
        }
      ]
    },
    {
      "id": "thesystemlab",
      "name": "(주)더시스템랩건축사사무소",
      "short_name": "더시스템랩",
      "aliases": [
        "더시스템랩",
        "THE_SYSTEM LAB",
        "thesystemlab",
        "TSL"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.thesystemlab.com",
      "notice_title": "OPEN RECRUITMENT (ENTRY & EXPERIENCED) — Architectural Design",
      "notice_year": "상시 공개채용 (2026-12-19 확인)",
      "notice_period": "상시 (Ongoing)",
      "notice_2026_url": "https://www.thesystemlab.com/recruit",
      "notice_link_type": "direct_official",
      "notice_status": "공식 채용 페이지에서 상시 열람 가능 · 상시 접수(Application Period: Ongoing).",
      "official_notice_url": "https://www.thesystemlab.com/recruit",
      "career_home_url": "https://www.thesystemlab.com/recruit",
      "recruit_season": "상시 채용 (공식 RECRUIT 페이지 Ongoing)",
      "stages": [
        "서류심사 (Document screening)",
        "면접 (Interview) — 서류 통과자 개별 연락"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오 별도 PDF 파일 제출 · 건축 졸업작품 필수 포함)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "서류 합본 'Name_A.pdf', 포트폴리오 'Name_B.pdf' (예: Gildong Hong_A.pdf / Gildong Hong_B.pdf)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — recruit@thesystemlab.com (①~⑤ 합본 PDF 'Name_A.pdf' + 포트폴리오 'Name_B.pdf' 두 파일 제출)",
      "required_docs": [
        "이력서 및 자기소개서(지원동기 포함)",
        "성적증명서(편입자는 이전 학교 성적증명서 포함)",
        "경력증명서(경력자)",
        "졸업증명서",
        "기타 증빙서류(수상·어학·자격증 등 — 선택)",
        "포트폴리오(별도 PDF, 건축 졸업작품 필수)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (기타 증빙서류로 자격증 등 선택 제출)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공식 채용 페이지에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "포트폴리오는 별도 PDF 파일(Name_B.pdf)로 제출하며 건축 졸업작품을 반드시 포함(그 외 건축·관련 분야 작업 자유 구성). 경력자는 각 프로젝트에서 본인 역할을 명확히 기재. 공모전 작품 수록 전용 규정은 명시되지 않음.",
      "checklist": [
        "포트폴리오는 별도 PDF(Name_B.pdf)로 — 건축 졸업작품 반드시 포함",
        "①~⑤ 서류는 순서대로 합쳐 하나의 PDF(Name_A.pdf), 파일명 '이름_A.pdf'·'이름_B.pdf'",
        "경력자는 각 프로젝트 본인 역할 명확히 기재",
        "이메일 recruit@thesystemlab.com 상시 접수",
        "서류심사 → 면접(서류 통과자 개별 연락)"
      ],
      "notes": "공식 RECRUIT 페이지(영문) 기준 상시 공개채용(Entry & Experienced). 2024년도 공고(2023-08)에는 '주요 작품 3개만 선별, 졸업작품 필수 포함, 공동작품 1개만 포함·본인 역할 상세 표기, 포트폴리오 내 식별 정보 금지' 조건이 있었으나 2026-12-19 현재 공식 페이지에는 작품 수·블라인드 제한 문구가 없음. 2026년 사원수 49명(잡코리아 기업정보). 근무지 서울 성동구 연무장7길 11 우란문화재단 6층.",
      "spec_basis": "THE_SYSTEM LAB 공식 RECRUIT 페이지(상시) + 2024년도 신입 공개채용 공고(참고)",
      "source_urls": [
        {
          "label": "THE_SYSTEM LAB 공식 RECRUIT 페이지",
          "url": "https://www.thesystemlab.com/recruit"
        },
        {
          "label": "THE_SYSTEM LAB 공식 홈페이지",
          "url": "https://www.thesystemlab.com/"
        },
        {
          "label": "월간 SPACE 2024 더시스템랩 신입사원 공개채용(참고)",
          "url": "https://vmspace.com/eng/job/job_view.html?base_seq=MTAzMzY%3D"
        }
      ]
    },
    {
      "id": "massstudies",
      "name": "(주)건축사사무소 매스스터디스",
      "short_name": "매스스터디스",
      "aliases": [
        "매스스터디스",
        "MASS STUDIES",
        "Mass Studies",
        "massstudies"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://massstudies.com/",
      "notice_title": "2026 매스스터디스 채용공고 MASS STUDIES RECRUITMENT",
      "notice_year": "2026년 시즌 채용 (2026년 3월 접수) — 최신 공고는 건축 경력 4년차 이상 대상",
      "notice_period": "2026-03-16 ~ 2026-03-25",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTMwMDg%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-03-25) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 최신 공고는 건축 경력 4년차 이상 대상.",
      "official_notice_url": "https://massstudies.com/",
      "career_home_url": "https://massstudies.com/",
      "recruit_season": "3월 중순 (2026-03-16~03-25 확인); 2025년은 6월 4~20일 경력 공고, 신입 포함 공고는 2024-09-30~10-15",
      "stages": [
        "1차 서류심사(이력서·포트폴리오·자기소개서)",
        "2차 인터뷰(서류 심사 후 필요한 경우 개별 연락)",
        "심사 완료 후 결과 일괄 공지"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF 단일 파일 선호)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "지원 이메일 제목에 지원자 이름과 연락 가능한 전화번호 기재",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — office@massstudies.com (2024·2025년 공고 기준; 2026년 공고는 Google Form https://buly.kr/CB6JiAG). PDF 단일 파일 선호, 이메일 제목에 이름·전화번호 기재, 전화·방문 문의 불가",
      "required_docs": [
        "이력서",
        "포트폴리오(PDF 단일 파일 선호, 개인 작업 필수 포함)",
        "자기소개서"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "포트폴리오에 개인 작업을 필수 포함하고, 경력 사항 내 본인 업무를 명기(2026 공고). 공모전 작품 수록 전용 규정은 미명시.",
      "checklist": [
        "2026 공고는 건축 경력 4년차 이상 대상(신입 포함 공고는 2024-09-30~10-15, 월간 SPACE)",
        "포트폴리오는 PDF 단일 파일 선호, 개인 작업 필수 포함",
        "경력 사항 내 본인 업무 명기",
        "지원 메일 제목에 이름·연락 가능한 전화번호 기재 → office@massstudies.com (2026년은 Google Form https://buly.kr/CB6JiAG)",
        "전화·방문 문의 불가, 이메일 문의만 · 서류 심사 후 인터뷰 개별 연락"
      ],
      "notes": "대표 조민석(2003년 설립)·박기수(2024년 공고), 2026년 SPACE 공고 대표자 권경민. 2014 베니스비엔날레 한국관 커미셔너·황금사자상, 2024 서펜타인 갤러리 파빌리온 '군도의 여백'. 2026 공고는 경력 4년차 이상이며, 신입을 포함한 공고는 2024-09-30~10-15('신입 / 건축 경력 3년차 이상 / 인테리어 경력 5년차 이상'). 근무지 서울 용산구 회나무로44가길 46 1층.",
      "spec_basis": "2026 매스스터디스 채용공고(월간 SPACE 게재, 2026-03-16~03-25) + 2024-09-30~10-15 공고(신입 포함, 월간 SPACE)",
      "source_urls": [
        {
          "label": "월간 SPACE 2026 매스스터디스 채용공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTMwMDg%3D"
        },
        {
          "label": "월간 SPACE 매스스터디스 2024 공고(신입 포함)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTEzNjg%3D"
        },
        {
          "label": "매스스터디스 공식 홈페이지",
          "url": "https://massstudies.com/"
        }
      ],
      "notable_info": "대표 건축가 조민석 — 부띠크 모나코, 상하이 엑스포 2010 한국관, 페이스 갤러리 서울, 원불교 원남교당, 2024 서펜타인 파빌리온 '군도의 여백'; 2014 베니스비엔날레 황금사자상",
      "portfolio_required_note": "최신 공고는 건축 경력 4년차 이상 대상 — 신입을 포함한 공고는 2024-09-30~10-15"
    },
    {
      "id": "bcho",
      "name": "조병수건축연구소",
      "short_name": "조병수건축연구소",
      "aliases": [
        "BCHO",
        "BCHO Partners",
        "BCHO Architects",
        "bchoarchitects",
        "조병수"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.bchoarchitects.com/",
      "notice_title": "조병수건축연구소 신입사원 및 경력직(2~3년차) 모집공고",
      "notice_year": "2025년 시즌 채용 (2025년 2~3월 접수; 공고상 '~ 채용시')",
      "notice_period": "2025-02-17 ~ 2025-03-13 (공고문: ~ 채용시, 충원 시 조기 종료)",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTE3Nzc%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 게시 기간 종료(2025-03-13) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 공고문은 '1차 접수: ~ 채용시(인원충원시 조기 종료)' 표기.",
      "official_notice_url": "http://www.bchoarchitects.com/",
      "career_home_url": "http://www.bchoarchitects.com/",
      "recruit_season": "2월 중순~3월 중순 (2025-02-17~03-13 확인) — 공고상 '~ 채용시'",
      "stages": [
        "1차 전형: 서류심사(이력서·포트폴리오 이메일)",
        "2차 전형: 면접(포트폴리오 제본·이력서 출력물·발표자료 지참)"
      ],
      "portfolio_required": true,
      "max_pages": 20,
      "page_label": "PDF 20매 이내, 10MB 이내",
      "page_bucket": "16~20p",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 10,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "파일명 [Portfolio_본인이름], 이력서 [CV_본인이름], 메일 제목 [Work Inquiry_본인이름]",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — clpark.bcho@gmail.com (참조 bchoarch@gmail.com, jayoon.bcho@gmail.com); 메일 제목 [Work Inquiry_본인이름]; 2차 면접 시 포트폴리오 제본·이력서 출력물·발표자료(PDF, 당일 오전까지 송부)",
      "required_docs": [
        "이력서(A4 내 자유형식, 자기소개서·지원동기·장단기 계획 포함, 파일명 CV_이름)",
        "포트폴리오(PDF 20매 이내, 10MB 이내, 파일명 Portfolio_이름)",
        "2차 면접: 포트폴리오 제본 1부 이상, 이력서 출력물, 발표자료(PDF)"
      ],
      "language_score": "미명시 (우대: 외국어 능통자)",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (PDF 20매·10MB 이내, 파일명 Portfolio_이름 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오 PDF 20매 이내·10MB 이내, 파일명 Portfolio_이름",
        "이력서 A4 내 자유형식(자기소개서·지원동기·장단기 계획 포함), 파일명 CV_이름",
        "메일 제목 [Work Inquiry_본인이름] → clpark.bcho@gmail.com (참조 bchoarch@gmail.com, jayoon.bcho@gmail.com)",
        "2차 면접: 포트폴리오 제본 1부 이상·이력서 출력물·발표자료(PDF, 당일 오전까지 송부)",
        "전화 문의 불가, 이메일 문의만 · 2025년 공고는 신입 및 경력직(2~3년차) 동시 모집"
      ],
      "notes": "대표 조병수(1994년 개소, 하버드 GSD·몬태나대). 2023 서울도시건축비엔날레 총감독. 2025년 공고는 신입사원 및 경력직(2~3년차) 동시 모집이며 1차 접수는 '~ 채용시'. 전화 문의 불가, 이메일만. 근무지 서울 서초구 고무래로8길 4 sil빌딩 3층.",
      "spec_basis": "조병수건축연구소 신입사원 및 경력직 모집공고(월간 SPACE 게재, 2025-02-17~03-13)",
      "source_urls": [
        {
          "label": "월간 SPACE 조병수건축연구소 신입사원 및 경력직 모집공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTE3Nzc%3D"
        },
        {
          "label": "조병수건축연구소(BCHO Partners) 공식 홈페이지",
          "url": "http://www.bchoarchitects.com/"
        }
      ],
      "notable_info": "대표 건축가 조병수 — ㅁ자집·땅집·지평집, 남해 사우스케이프 호텔, 천안 현대자동차 글로벌러닝센터, 퀸마마 마켓; 2023 서울도시건축비엔날레 총감독"
    },
    {
      "id": "oneoone",
      "name": "건축사사무소 원오원아키텍스",
      "short_name": "원오원아키텍스",
      "aliases": [
        "원오원",
        "원오원아키텍스",
        "ONE O ONE",
        "ONE O ONE architects",
        "101 architects",
        "101-architects"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://101-architects.com/",
      "notice_title": "2027 원오원아키텍스 건축/인테리어 신입사원 공개 채용",
      "notice_year": "2027년도 공채 (2026년 9월 접수)",
      "notice_period": "2026-09-03 00:00 ~ 2026-09-06 23:59",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM2MTg%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-06 23:59) · 월간 SPACE·OPENINGS 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://101-architects.com/",
      "career_home_url": "http://101-architects.com/",
      "recruit_season": "9월 초 4일간 (2026-09-03~09-06 확인)",
      "stages": [
        "1차 서류심사(이력서·자기소개서·성적증명서·포트폴리오·추천서)",
        "실기시험 및 1차 면접(서류 합격자 대상, 일정 추후 공지)",
        "2차 면접(1차 면접 합격자 개별 연락)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF 형식, 양식·기준 없는 자유 형식)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "이메일 제목에 <2027 신입공채 지원> 말머리와 희망 분야(건축/인테리어) 필수 기재 — 예) <2027 신입공채 지원> 건축 분야 지원자 OOO 입니다",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — recruit@101-architects.com (제목에 <2027 신입공채 지원> 및 희망 분야 표기, 4일간만 접수)",
      "required_docs": [
        "이력서",
        "자기소개서",
        "성적증명서",
        "포트폴리오(PDF)",
        "추천서(가급적 제출)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF, 양식·기준 없는 자유 형식 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "2027 신입 공채 — 건축 또는 인테리어 분야, 2026-09-03 00:00~09-06 23:59 4일간만 접수",
        "메일 제목 <2027 신입공채 지원> + 희망 분야(건축/인테리어) 필수 → recruit@101-architects.com",
        "제출: 이력서·자기소개서·성적증명서·포트폴리오(PDF)·추천서(가급적)",
        "양식·기준 없는 자유 형식, 기간 내 제출만 인정",
        "1차 서류 → 실기시험 및 1차 면접 → 2차 면접, 채용 문의는 이메일만"
      ],
      "notes": "대표 최욱(2000년 설립). 2027 공고의 실기·1차 면접 일정이 '2025년 10월 17일'로 표기되어 있어 실제 일정은 서류 합격자 공지로 확인 필요. 채용 문의는 이메일만. 근무지 서울 서대문구 성산로 559 진솔빌딩 4층.",
      "spec_basis": "2027 원오원아키텍스 건축/인테리어 신입사원 공개 채용(월간 SPACE 게재 2026-09-03~09-06, OPENINGS 동일 공고)",
      "source_urls": [
        {
          "label": "월간 SPACE 2027 원오원아키텍스 건축/인테리어 신입사원 공개 채용",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM2MTg%3D"
        },
        {
          "label": "OPENINGS ONE O ONE architects 채용(마감)",
          "url": "https://openings.kr/jobs/1442"
        },
        {
          "label": "원오원아키텍스 공식 홈페이지",
          "url": "http://101-architects.com/"
        }
      ],
      "notable_info": "대표 건축가 최욱 — 학고재 갤러리, 현대카드 디자인 라이브러리, 국립중앙박물관 '사유의 방', 삼일빌딩 리노베이션, 설화수의 집(가회동 두 집); 2000년 설립"
    },
    {
      "id": "wise",
      "name": "와이즈건축사사무소",
      "short_name": "와이즈건축",
      "aliases": [
        "와이즈",
        "와이즈건축",
        "WISE",
        "WISE Architecture",
        "wisearchitecture"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.wisearchitecture.com",
      "notice_title": "[와이즈건축 - 신입사원 및 디자인인턴을 모집합니다]",
      "notice_year": "2025년 시즌 채용 (2025년 9~10월 접수); 2026-02 디자인인턴 공고 별도",
      "notice_period": "2025-09-10 ~ 2025-10-10 18:00",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTIzNDg%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-10-10 18:00) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 2026-02-06~02-25 디자인인턴 공고(청년디자이너 인턴십)도 확인됨.",
      "official_notice_url": "https://www.wisearchitecture.com",
      "career_home_url": "https://www.wisearchitecture.com",
      "recruit_season": "9월 초~10월 초 (2025-09-10~10-10 확인) + 2월 중순 디자인인턴(2026-02-06~02-25)",
      "stages": [
        "1차 전형: 서류 및 포트폴리오 심사(이메일)",
        "2차 전형: 인터뷰(대상자 전화 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 최대 20MB 이내)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "이메일 제목 [신입지원] ㅇㅇㅇ / [인턴지원] ㅇㅇㅇ; 포트폴리오 외 서류는 PDF 하나로 묶어 제출",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — job@wisearchitecture.com (이메일 제목에 신입/인턴 표기; 포트폴리오 외 서류는 PDF 하나로 제출)",
      "required_docs": [
        "이력서(서식 자유)",
        "포트폴리오(PDF, 최대 20MB)",
        "그 외 자기소개 자료(인터뷰 대상자에 한함)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "공동작업의 경우 본인 작업 내용을 명기해야 함(공모전 작품 수록 전용 규정은 미명시).",
      "checklist": [
        "포트폴리오 PDF 최대 20MB 이내, 공동작업은 본인 작업 내용 명기",
        "이메일 제목 [신입지원] 이름 / [인턴지원] 이름 → job@wisearchitecture.com",
        "포트폴리오 외 서류는 PDF 하나로 묶어 제출",
        "사용 가능 프로그램 명기(3D 능숙자 우대), 연락처·이메일 기재",
        "2025-09-10~10-10 18:00 접수 → 1차 서류·포트폴리오 → 2차 인터뷰(전화 개별 통보)"
      ],
      "notes": "대표 장영철·전숙희(2008년 개소, SPACE 2025 공고 대표자 표기 전숙희). 2026-02-06~02-25 디자인인턴 공고(2026년 청년디자이너 인턴십 참여기업, 인턴 4~6개월)도 확인됨. 근무지 서울 성동구 무수막18길 10(Y하우스).",
      "spec_basis": "와이즈건축 신입사원 및 디자인인턴 모집공고(월간 SPACE 게재, 2025-09-10~10-10) + 2026-02 디자인인턴 공고",
      "source_urls": [
        {
          "label": "월간 SPACE 와이즈건축 신입사원 및 디자인인턴 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTIzNDg%3D"
        },
        {
          "label": "월간 SPACE 와이즈건축 2026 디자인인턴 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTI4NzE%3D"
        },
        {
          "label": "와이즈건축 공식 홈페이지",
          "url": "https://www.wisearchitecture.com"
        }
      ],
      "notable_info": "대표 건축가 장영철·전숙희 — Y하우스, 전쟁과 여성인권 박물관, 아산나눔재단, 노무현시민센터, 이화여대 웰컴센터; 2011 젊은건축가상"
    },
    {
      "id": "djharch",
      "name": "(주)황두진건축사사무소",
      "short_name": "황두진건축",
      "aliases": [
        "황두진",
        "황두진건축",
        "DJHA",
        "Doojin Hwang Architects",
        "djharch"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://djharch.com",
      "notice_title": "2024 하반기 황두진건축사사무소 신입사원 모집",
      "notice_year": "2024년 하반기 공고 (2024년 8월 접수) — 2025 상반기 신입 선발 완료 공지(2025-06-01)",
      "notice_period": "2024-08-13 ~ 2024-08-25 23:59",
      "notice_2026_url": "https://djharch.com/home/2024-djha-recruit/",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2024-08-25 23:59) · 자사 홈페이지 news에 공고문 열람 가능. 2025-06-01 '2025 상반기 신입사원 선발 완료' 공지 확인(공고문은 미확인).",
      "official_notice_url": "https://djharch.com/home/2024-djha-recruit/",
      "career_home_url": "https://djharch.com/home/news/",
      "recruit_season": "8월 하순 (2024-08-13~08-25 확인) — 상·하반기 수시 공고 이력(2022 상반기 4월, 2021 하반기 10월)",
      "stages": [
        "1차 전형: 서류심사(자사 입사지원양식 2페이지·1개 PDF)",
        "2차 전형: 면접심사·실기시험(포트폴리오·지도교수 추천서 필수 지참, 실기 과제는 당일 공지)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (1차는 자사 입사지원양식 2페이지, 포트폴리오는 2차 전형 지참용)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF (1차 서류 1개 PDF)",
      "cover_rule": "미명시",
      "filename_rule": "1차 서류 파일명 '2024신입_○○○(성명)'",
      "blind_eval": true,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — djharch@djharch.com (1차 서류는 자사 입사지원양식 2페이지를 1개 PDF로 제출, 파일명 2024신입_성명)",
      "required_docs": [
        "입사지원양식 2페이지(홈페이지 다운로드, 연락처 필수, 성별·출신 학교 등 기재 절대 금지)",
        "2차 전형: 포트폴리오(필수), 지도교수 추천서(필수), 자격증 등 자기소개 자료"
      ],
      "language_score": "미명시 (한국어 능숙한 외국 국적자 지원 환영)",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (2차 전형 시 자격증 등 지참)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "포트폴리오는 2차 전형(면접·실기)에서 필수 지참. 1차 서류는 성별·출신 학교 등 기재를 금지하는 블라인드 규정. 공모전 작품 수록 전용 규정은 미명시.",
      "checklist": [
        "1차 서류: 자사 입사지원양식 2페이지를 1개 PDF로, 파일명 '2024신입_성명'",
        "1차 서류에는 성별·출신 학교 등 기재 절대 금지(블라인드)",
        "제출 이메일 djharch@djharch.com, 2024-08-13~08-25 23:59",
        "2차 전형: 포트폴리오(필수)·지도교수 추천서(필수) 지참, 실기 과제는 당일 공지",
        "2025-06-01 '2025 상반기 신입사원 선발 완료' 공지 확인 — 다음 공고는 홈페이지 news 확인"
      ],
      "notes": "대표 황두진(2000년 개업, 서울대·예일대, 미국건축사). 2024 하반기 공고는 1차 서류에 포트폴리오 없이 자사 양식만 제출하고 2차에서 포트폴리오 필수. 2025-06-01 '2025 상반기 신입사원 선발 완료' 공지(본문에 '2024 하반기'로 표기된 오류, 선발자 아나이스 로케). 근무지 서울 종로구 효자로7길 19 목련원.",
      "spec_basis": "2024 하반기 황두진건축사사무소 신입사원 모집(자사 홈페이지 news, 2024-08-13) + 2025 상반기 선발 완료 공지",
      "source_urls": [
        {
          "label": "황두진건축사사무소 2024 하반기 신입사원 모집(공식)",
          "url": "https://djharch.com/home/2024-djha-recruit/"
        },
        {
          "label": "황두진건축사사무소 news",
          "url": "https://djharch.com/home/news/"
        },
        {
          "label": "황두진건축사사무소 2025 상반기 신입사원 선발 완료",
          "url": "https://djharch.com/home/2025-%ec%83%81%eb%b0%98%ea%b8%b0-%ed%99%a9%eb%91%90%ec%a7%84%ea%b1%b4%ec%b6%95-%ec%8b%a0%ec%9e%85%ec%82%ac%ec%9b%90-%ec%84%a0%eb%b0%9c-%ec%99%84%eb%a3%8c/"
        }
      ],
      "notable_info": "대표 건축가 황두진 — 목련원, 캐슬 오브 스카이워커스, 북촌 한옥 무무헌·목경헌, 스톡홀름 동아시아박물관 한국관; '무지개떡 건축'",
      "portfolio_required_note": "1차 서류에는 포트폴리오 대신 자사 양식 제출, 2차 전형에서 포트폴리오 필수 지참"
    },
    {
      "id": "hyp",
      "name": "유현준앤파트너스건축사사무소",
      "short_name": "유현준앤파트너스(HYP)",
      "aliases": [
        "유현준",
        "유현준건축",
        "유현준건축사사무소",
        "유현준앤파트너스",
        "HYP",
        "Hyunjoon Yoo + Partners",
        "Hyunjoon Yoo Architects",
        "에이치와이피건축사사무소",
        "hyunjoonyoo"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://hyunjoonyoo.com",
      "notice_title": "2027 신입사원 공개채용 (HYP)",
      "notice_year": "2027년도 공채 (2026년 8~9월 접수)",
      "notice_period": "2026-08-24 ~ 2026-09-06",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM1Mzg%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-06) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "https://hyunjoonyoo.com/contact.html",
      "career_home_url": "https://hyunjoonyoo.com/contact.html",
      "recruit_season": "8월 말~9월 초 (2026-08-24~09-06 확인; 2025년도 8월 27일~9월 26일)",
      "stages": [
        "1차 서류심사(포트폴리오+이력서)",
        "2차 개별 인터뷰(서류 합격자 개별 통보 후 진행)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오+이력서 1개 PDF 파일, 100MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 100,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "포트폴리오+이력서를 1개의 PDF 파일로 제출",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — yoo@hyunjoonyoo.com (포트폴리오+이력서 1개 PDF 100MB 이하; 졸업(예정)증명서·수상 증빙은 해당자)",
      "required_docs": [
        "포트폴리오+이력서(1개 PDF, 100MB 이하)",
        "졸업(예정)증명서 및 수상 증빙자료(해당자)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격에 공모전 수상 요건 없음. '수상 증빙자료(해당자에 한함)'를 제출서류에 포함.",
      "portfolio_competition_rule": "미명시 (포트폴리오+이력서 1개 PDF 100MB 이하 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오+이력서를 1개 PDF 파일로, 100MB 이하",
        "이메일 접수 yoo@hyunjoonyoo.com (졸업(예정)증명서·수상 증빙은 해당자)",
        "제출기간 2026-08-24~09-06, 2027년 신입사원",
        "1차 서류심사 → 2차 개별 인터뷰(서류 합격자 개별 통보)",
        "수습기간 3개월, 문의 02-548-8508(내선 210)"
      ],
      "notes": "대표 유현준(홍익대 건축도시대학 교수), SPACE 공고 표기 대표자 전지영. 구 유현준건축사사무소 → 유현준앤파트너스 → 2026~2027 공고 '에이치와이피건축사사무소(HYP)'. 수습기간 3개월, 문의 02-548-8508(내선 210). 공식 홈페이지 contact에 'Job offer: Apply for Staff Position or Internship by yoo@hyunjoonyoo.com' 안내. 근무지 서울 강남구 도산대로54길 27.",
      "spec_basis": "2027 HYP(유현준앤파트너스) 신입사원 공개채용(월간 SPACE 게재, 2026-08-24~09-06) + 자사 contact 페이지",
      "source_urls": [
        {
          "label": "월간 SPACE 에이치와이피건축사사무소(HYP) 2027 신입사원 공개채용",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM1Mzg%3D"
        },
        {
          "label": "HYUNJOON YOO + PARTNERS 공식 contact(채용 안내)",
          "url": "https://hyunjoonyoo.com/contact.html"
        },
        {
          "label": "월간 SPACE 유현준앤파트너스 2026 신입사원 공개채용(참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTIzMDM%3D"
        }
      ],
      "notable_info": "대표 건축가 유현준 — 아페르 한강, 세종 산성교회, 압해읍 종합복지회관 'Void', 전주 첫 마중길; 저서 『도시는 무엇으로 사는가』·『어디서 살 것인가』"
    },
    {
      "id": "lifethings",
      "name": "(주)삶것건축사사무소",
      "short_name": "삶것",
      "aliases": [
        "삶것",
        "Lifethings",
        "LIFETHINGS",
        "lifethings"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://lifethings.in",
      "notice_title": "Lifethings/삶것 사람구함(27년 상반기 장기 인턴)",
      "notice_year": "2027년 상반기 장기 인턴 (2026년 12월 접수 중)",
      "notice_period": "2026-12-17 ~ 2026-12-31",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MTY%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-31 마감) · 월간 SPACE·OPENINGS 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://lifethings.in",
      "career_home_url": "http://lifethings.in",
      "recruit_season": "12월 중순~말 (2026-12-17~12-31 확인) — 2027년 상반기 장기 인턴(2027년 1~8월 근무)",
      "stages": [
        "서류 검토(포트폴리오·링크)",
        "개별 인터뷰(서류 검토 후 개별 연락)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 10MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 10,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — life@lifethings.in (포트폴리오 PDF 10MB 이하; 관련 인스타그램·유튜브·웹사이트 링크 첨부)",
      "required_docs": [
        "포트폴리오(PDF, 10MB 이하, 공동작업은 본인 역할 명확히 기재)",
        "작업 관련 인스타그램·유튜브·웹사이트 링크(있다면)",
        "힉스필드 활용 영상 링크(해당자)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "공동작업은 본인의 역할을 명확히 기재해야 함(공모전 작품 수록 전용 규정은 미명시). 2022년 신입 공고는 '공모·제안·사업성검토 작업은 포함하지 말 것, 실무작업은 1/4 이상 책임 참여분만' 규정.",
      "checklist": [
        "2027년 상반기 장기 인턴(2027-01~08, 계약직, 월 2,236,300원) — 컴퓨테이션·코딩 경험자 대상",
        "포트폴리오 PDF 10MB 이하 → life@lifethings.in, 공동작업은 본인 역할 명확히 기재",
        "작업 관련 인스타그램·유튜브·웹사이트 링크 첨부(힉스필드 영상 링크는 우대)",
        "접수 2026-12-17~12-31, 서류 검토 후 개별 인터뷰",
        "정규직 신입 공고는 2022년이 최신(학생 작품 필수 포함)"
      ],
      "notes": "대표 김지연(SPACE 표기), 설립자 양수인. 최신 공고는 2027년 상반기 장기 인턴(계약직, 2027-01~08, 월 2,236,300원)으로 컴퓨테이션·코딩 경험자 대상. 정규직 신입 공고는 2022년이 최신(포트폴리오 PDF 10MB 이하·학생 작품 필수·공모/제안/사업성검토 작업 제외·실무작업은 1/4 이상 책임 참여분만 포함·본인 역할 명확 표기). 근무지 서울 마포구 토정로9길 2 3층(상수동).",
      "spec_basis": "Lifethings/삶것 2027년 상반기 장기 인턴 공고(월간 SPACE 2026-12-17~12-31, OPENINGS 1412) + 2022년 신입 공고",
      "source_urls": [
        {
          "label": "월간 SPACE Lifethings/삶것 사람구함(27년 상반기 장기 인턴)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MTY%3D"
        },
        {
          "label": "OPENINGS (주)삶것건축사사무소 인턴 채용",
          "url": "https://openings.kr/jobs/1412"
        },
        {
          "label": "삶것 공식 홈페이지",
          "url": "http://lifethings.in"
        },
        {
          "label": "월간 SPACE 삶것 2022 신입·인턴 공고(참고)",
          "url": "https://vmspace.com/eng/job/job_view.html?base_seq=OTA2Mw%3D%3D"
        }
      ],
      "notable_info": "대표 건축가 양수인·김지연 — 헬리녹스 크리에이티브 센터 부산, 컬쳐랜드 사옥, PKM 갤러리, 코스모 40; 2017 MoMA·MMCA 젊은 건축가 프로그램 우승"
    },
    {
      "id": "fhhh",
      "name": "푸하하하프렌즈",
      "short_name": "푸하하하프렌즈",
      "aliases": [
        "푸하하하",
        "FHHH",
        "FHHH Friends",
        "FHHH friends",
        "푸하하하건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://fhhhfriends.com",
      "notice_title": "2026 신입사원모집",
      "notice_year": "2026년도 신입사원 모집 (2025년 9월 접수, 2026-01-02 입사)",
      "notice_period": "2025-09-10 10:00 ~ 23:59",
      "notice_2026_url": "https://fhhhfriends.com/2026-%E1%84%89%E1%85%B5%E1%86%AB%E1%84%8B%E1%85%B5%E1%86%B8%E1%84%89%E1%85%A1%E1%84%8B%E1%85%AF%E1%86%AB%E1%84%86%E1%85%A9%E1%84%8C%E1%85%B5%E1%86%B8",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2025-09-10 23:59) · 자사 홈페이지에 공고문 열람 가능.",
      "official_notice_url": "https://fhhhfriends.com/2026-%E1%84%89%E1%85%B5%E1%86%AB%E1%84%8B%E1%85%B5%E1%86%B8%E1%84%89%E1%85%A1%E1%84%8B%E1%85%AF%E1%86%AB%E1%84%86%E1%85%A9%E1%84%8C%E1%85%B5%E1%86%B8",
      "career_home_url": "https://fhhhfriends.com/news",
      "recruit_season": "9월 초 하루 접수 (2025-09-10 확인, 2026-01-02 입사) — 가을 모집 중심, 2024년 봄 모집도 있었음",
      "stages": [
        "1차 전형: 서류 및 포트폴리오 심사(2025-09-17 발표)",
        "2차 전형: 면접(2025-09-24)",
        "최종 발표(2025년 9월 중, 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 100MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 100,
      "dpi_min": null,
      "file_format": "PDF (zip 압축 제출)",
      "cover_rule": "미명시",
      "filename_rule": "제출서류를 zip으로 압축해 파일명 '전화번호.zip' (예: 010.1234.5897.zip)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — fhhh.recruit@gmail.com (모든 서류를 zip 압축, 파일명 전화번호.zip; 문의 fhhhs@naver.com)",
      "required_docs": [
        "포트폴리오(PDF, 100MB 이하)",
        "푸하하하프렌즈 입사지원서 v.2.6(지정 양식, dropbox 다운로드)",
        "졸업(예정)증명서",
        "성적증명서"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF 100MB 이하 — 공모전 작품 수록·역할 표기 전용 규정 없음). 디자인플러스 2025 인터뷰에서 공동작업의 역할 구분을 위해 포트폴리오와 함께 건축 관련 자유주제 에세이를 받는다고 소개(2026 공고문에는 에세이 항목 미표기).",
      "checklist": [
        "2026 신입 — 2025-09-10 10:00~23:59 하루 접수, 2026-01-02 입사",
        "포트폴리오 PDF 100MB 이하 + 입사지원서 v.2.6(지정 양식) + 졸업(예정)증명서 + 성적증명서",
        "모든 서류를 zip 압축, 파일명 '전화번호.zip' → fhhh.recruit@gmail.com",
        "1차 서류·포트폴리오(09-17) → 2차 면접(09-24) → 최종 발표(2025년 9월 중)",
        "문의는 이메일 fhhhs@naver.com"
      ],
      "notes": "공동 대표 윤한진·한승재·한양규(2013년 설립). 2026 신입은 2025-09-10 하루 접수·2026-01-02 입사. 2025 디자인플러스 인터뷰에서 공동작업의 역할 구분을 위해 포트폴리오와 함께 건축 관련 자유주제 에세이를 받는다고 소개(2026 공고문에는 에세이 항목 미표기). 2023 공고는 79명 지원 중 2차 전형 4명 선정.",
      "spec_basis": "푸하하하프렌즈 2026 신입사원모집(자사 홈페이지 공고, 2025-09-10 접수)",
      "source_urls": [
        {
          "label": "FHHH 2026 신입사원모집(공식)",
          "url": "https://fhhhfriends.com/2026-%E1%84%89%E1%85%B5%E1%86%AB%E1%84%8B%E1%85%B5%E1%86%B8%E1%84%89%E1%85%A1%E1%84%8B%E1%85%AF%E1%86%AB%E1%84%86%E1%85%A9%E1%84%8C%E1%85%B5%E1%86%B8"
        },
        {
          "label": "FHHH NEWS",
          "url": "https://fhhhfriends.com/news"
        },
        {
          "label": "디자인플러스 푸하하하 프렌즈 인터뷰(2025)",
          "url": "https://design.co.kr/article/133069/"
        }
      ],
      "notable_info": "공동 대표 윤한진·한승재·한양규 — 하이브 신사옥, 디스이즈네버댓 사옥(2025 서울시 건축상 대상), 성수연방, 오르오르; 2019 젊은건축가상"
    },
    {
      "id": "archium",
      "name": "(주)건축사사무소 아르키움",
      "short_name": "아르키움",
      "aliases": [
        "아르키움",
        "archium",
        "Archium",
        "ARCHIUM"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.archium.co.kr",
      "notice_title": "아르키움 인턴/신입/경력 모집",
      "notice_year": "2025년 시즌 채용 (2025년 3월 접수)",
      "notice_period": "2025-03-11 ~ 2025-03-23",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTE4MzM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-03-23) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://www.archium.co.kr",
      "career_home_url": "http://www.archium.co.kr",
      "recruit_season": "3월 중순 (2025-03-11~03-23 확인)",
      "stages": [
        "1차: 서류 및 포트폴리오 심사",
        "2차: 면접(개별 연락 후 일정 조율)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 30MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 30,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "모든 자료를 zip 압축, 파일명 '지원분야_본인이름_전화번호.zip' (예: 신입_김인철_01012341234.zip)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — archium1986@naver.com (모든 자료 zip 압축, 파일명 지원분야_이름_전화번호.zip)",
      "required_docs": [
        "포트폴리오(PDF, 30MB 이하)",
        "입사지원서(자기소개 대신 건축에 관한 자유 주제, A4 2장 이내)",
        "졸업증명서",
        "성적증명서(신입)",
        "각종 공모전 수상 증빙자료"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (공모전 수상 증빙자료 첨부)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "'각종 공모전 수상 증빙자료'를 제출서류에 포함하도록 안내(지원자격·우대 문구는 아님).",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF 30MB 이하 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오 PDF 30MB 이하",
        "입사지원서는 자기소개 대신 건축에 관한 자유 주제, A4 2장 이내",
        "모든 자료를 zip 압축, 파일명 '지원분야_이름_전화번호.zip' → archium1986@naver.com",
        "졸업증명서·성적증명서(신입)·공모전 수상 증빙자료 첨부",
        "1차 서류·포트폴리오 → 개별 연락 후 면접, 전화 문의 없이 이메일만"
      ],
      "notes": "대표 김인철(홍익대·국민대 대학원, 중앙대 교수 역임, 부산광역시 총괄건축가). 2022년 공고에서는 파일명 '본인이름_전화번호.zip'. 전화 문의 없이 이메일만. 근무지 서울 성동구 상원12길 21 6층(성수동1가).",
      "spec_basis": "아르키움 인턴/신입/경력 모집(월간 SPACE 게재, 2025-03-11~03-23)",
      "source_urls": [
        {
          "label": "월간 SPACE 아르키움 인턴/신입/경력 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTE4MzM%3D"
        },
        {
          "label": "아르키움 공식 홈페이지",
          "url": "http://www.archium.co.kr"
        }
      ],
      "notable_info": "대표 건축가 김인철 — 김옥길기념관, 웅진씽크빅 사옥, 어반 하이브, 호수로 가는 집, 캄보디아 바탐방 교당"
    },
    {
      "id": "leeon",
      "name": "(주)건축사사무소 리옹",
      "short_name": "리옹",
      "aliases": [
        "리옹",
        "아뜰리에 리옹 서울",
        "아뜰리에리옹서울",
        "Ateliers Lion Seoul",
        "LEEON Architects",
        "LEEON",
        "leeonarchitects"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://leeonarchitects.com",
      "notice_title": "㈜건축사사무소리옹 신입사원 채용",
      "notice_year": "2026년 시즌 채용 (2026년 9월 접수)",
      "notice_period": "2026-09-07 00:00 ~ 2026-09-10 23:59",
      "notice_2026_url": "https://openings.kr/jobs/1917",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-10 23:59) · OPENINGS 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "https://leeonarchitects.com",
      "career_home_url": "https://leeonarchitects.com",
      "recruit_season": "9월 초 4일간 (2026-09-07~09-10 확인), 입사 예정일 11월 2일 이후",
      "stages": [
        "1차 서류심사(2026-09-16 결과 발표)",
        "2차 면접(2026-09-21~22)",
        "최종 결과 발표(2026-09-29)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 자유 형식)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "이메일 제목에 기재(OPENINGS 미러에서 형식 마스킹)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — OPENINGS 미러에서 주소 마스킹(공식 공고문 확인 필요; 2021년 공고 기준 info@leeonarchitects.com). 면접 시 자신을 소개할 수 있는 자료 자유 지참",
      "required_docs": [
        "이력서",
        "간단한 자기소개서",
        "성적증명서",
        "포트폴리오(PDF)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF, 자유로운 형식 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "신입사원 — 2026-09-07 00:00~09-10 23:59 4일간만 접수",
        "제출: 이력서, 간단한 자기소개서, 성적증명서, 포트폴리오(PDF) — 자유 형식",
        "이메일 접수(주소는 OPENINGS 미러에서 마스킹, 공식 공고문 확인 필요)",
        "서류 결과 2026-09-16 → 면접 2026-09-21~22 → 최종 결과 2026-09-29 → 입사 11월 2일 이후",
        "면접 시 자신을 소개할 수 있는 자료 자유 지참"
      ],
      "notes": "대표 이소진(DPLG 프랑스 국가공인 건축사·대한민국 건축사). 2007년 '아뜰리에 리옹 서울(Ateliers Lion Seoul)'로 설립, 현재 상호 (주)건축사사무소 리옹(LEEON Architects). OPENINGS 미러에서 이메일이 마스킹되어 있고, 2021년 SPACE 공고 기준 info@leeonarchitects.com(제출 전 재확인 필요). 근무지 서울 마포구 독막로 33 3층(합정동).",
      "spec_basis": "건축사사무소 리옹 신입사원 채용 공고(OPENINGS 1917, 2026-09-07~09-10)",
      "source_urls": [
        {
          "label": "OPENINGS 건축사사무소 리옹 신입사원 채용(마감)",
          "url": "https://openings.kr/jobs/1917"
        },
        {
          "label": "LEEON Architects 공식 홈페이지 about",
          "url": "https://leeonarchitects.com/about"
        },
        {
          "label": "월간 SPACE 건축사사무소 리옹 공고(2021, 이메일 참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=NDI0Mw%3D%3D"
        }
      ],
      "notable_info": "대표 건축가 이소진 — 윤동주문학관(2014 서울시 건축상 대상), 강감찬 도시농업센터, 배봉산·삼청공원 숲속도서관; 건축+도시설계"
    },
    {
      "id": "nameless",
      "name": "네임리스건축사사무소",
      "short_name": "네임리스건축",
      "aliases": [
        "네임리스",
        "네임리스건축",
        "NAMELESS",
        "NAMELESS Architecture",
        "namelessarchitecture"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.namelessarchitecture.com",
      "notice_title": "신입사원, 경력사원 수시모집 (공식 홈페이지 Contact 안내)",
      "notice_year": "상시 모집 (2026-12-19 확인)",
      "notice_period": "상시 (Ongoing)",
      "notice_2026_url": "http://namelessarchitecture.com/nameless/contact.html",
      "notice_link_type": "direct_official",
      "notice_status": "공식 홈페이지 Contact에 '신입사원, 경력사원 수시모집' 안내 · 상시 접수.",
      "official_notice_url": "http://namelessarchitecture.com/nameless/contact.html",
      "career_home_url": "http://namelessarchitecture.com/nameless/contact.html",
      "recruit_season": "상시 채용 (공식 홈페이지 Contact 안내)",
      "stages": [
        "이메일 서류 접수(이력서·포트폴리오)",
        "서류 검토 후 개별 연락(상세 전형 미명시)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오 10MB 이내)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 10,
      "dpi_min": null,
      "file_format": "미명시 (이메일 첨부)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": false,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — namelessarchitecture@gmail.com (이력서, 포트폴리오 10MB 이내 이메일 접수)",
      "required_docs": [
        "이력서",
        "포트폴리오(10MB 이내)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공식 홈페이지 채용 안내에 공모전 수상 관련 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 10MB 이내 이메일 접수 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "상시 채용 — 신입사원·경력사원 수시모집",
        "이력서·포트폴리오를 10MB 이내로 이메일 접수 → namelessarchitecture@gmail.com",
        "전형 단계·파일 형식 등 상세 내용은 공식 홈페이지에 없어 이메일 문의 필요",
        "2단계·PT 등 추가 전형 여부는 공고문에 명시되지 않음"
      ],
      "notes": "공동 대표 나은중·유소래·이창수. 2010년 뉴욕 개소 후 서울로 확장. 전형 단계·파일 형식 등 상세 내용은 공식 홈페이지에 없어 이메일 문의 필요(2단계·PT 여부 미명시). 근무지 서울 중랑구 망우로 214 우도빌딩 6층.",
      "spec_basis": "NAMELESS 공식 홈페이지 Contact 채용 안내(상시) + About",
      "source_urls": [
        {
          "label": "NAMELESS contact(수시모집 안내)",
          "url": "http://namelessarchitecture.com/nameless/contact.html"
        },
        {
          "label": "NAMELESS about",
          "url": "http://www.namelessarchitecture.com/nameless/about.html"
        }
      ],
      "notable_info": "공동 대표 나은중·유소래·이창수 — S 라이브러리, 다이얼로그, 자라나는 숲, 달빛노들; 2011 미국건축연맹 젊은건축가상·2017 오늘의 젊은예술가상"
    },
    {
      "id": "studioheech",
      "name": "주건축사사무소 스튜디오 히치",
      "short_name": "스튜디오 히치",
      "aliases": [
        "스튜디오 히치",
        "스튜디오히치",
        "STUDIO HEECH",
        "Studio Heech",
        "studioheech"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.studioheech.com",
      "notice_title": "주건축사사무소 스튜디오히치 경력 채용공고 (2-4년차)",
      "notice_year": "2026년 시즌 채용 (2026년 12월 접수) — 자사 Work with Us 페이지 상시 안내 병행",
      "notice_period": "2026-12-14 ~ 2026-12-22",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MDM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-22 마감) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 자사 Work with Us 페이지 상시 안내.",
      "official_notice_url": "https://www.studioheech.com/index.php/practice/work-with-us/",
      "career_home_url": "https://www.studioheech.com/index.php/practice/work-with-us/",
      "recruit_season": "수시 (2026-12-14~12-22 공고 확인; 자사 페이지 상시 안내)",
      "stages": [
        "서류 검토(이력서 CV·워크샘플·커버레터)",
        "검토 후 개별 연락(면접 등 상세 일정 미명시)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (워크샘플·포트폴리오 10MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 10,
      "dpi_min": null,
      "file_format": "미명시 (이메일 첨부)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — jobs@studioheech.com (이력서 CV·워크샘플·커버레터; 메일 용량 10MB 이하)",
      "required_docs": [
        "이력서(CV)",
        "워크샘플/포트폴리오(10MB 이하)",
        "커버레터(자기소개)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (워크샘플·포트폴리오 10MB 이하 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "2026 공고는 경력 2-4년차 대상 — 자사 Work with Us 페이지는 '신입 및 경력 인재' 상시 안내",
        "제출: 이력서 CV, 워크샘플(포트폴리오), 커버레터 — 메일 용량 10MB 이하",
        "이메일 접수 jobs@studioheech.com (2026 공고 접수 12-14~12-22)",
        "문의 02-543-7919, 근무지 서울 용산구 한강대로62다길 11 2층",
        "검토 후 개별 연락(면접 등 상세 일정 미명시)"
      ],
      "notes": "대표 박희찬·최선우(2018년 설립, SPACE 2026 공고 표기 대표자 최선우·박희찬). 2026 공고는 경력 2-4년차 대상이나 자사 Work with Us 페이지는 '신입 및 경력 인재' 상시 모집 안내, 영어 안내(서울 근무 자격)도 병기. 건축·공간 실시설계 유경험자 우대. 근무지 서울 용산구 한강대로62다길 11 2층. 2026-12-21 재확인 시 모집기간이 12-22까지로 연장됐고(포털 모집분야 표기는 2-4년차 경력사원), 본문에는 경력 건축가 2-3년차로 적혀 있음.",
      "spec_basis": "스튜디오히치 경력 채용공고(월간 SPACE 게재, 2026-12-14~12-22) + 자사 Work with Us 페이지",
      "source_urls": [
        {
          "label": "월간 SPACE 스튜디오히치 경력 채용공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MDM%3D"
        },
        {
          "label": "STUDIO HEECH Work with Us(상시 안내)",
          "url": "https://www.studioheech.com/index.php/practice/work-with-us/"
        },
        {
          "label": "STUDIO HEECH 공식 홈페이지",
          "url": "https://www.studioheech.com"
        }
      ],
      "notable_info": "대표 건축가 박희찬 — 산양양조장, 제주 중문 포스리하우스, 2025 베니스비엔날레 한국관 <나무의 시간>, 서울어반핀볼머신; 2026 Architectural Record Design Vanguard"
    },
    {
      "id": "obba",
      "name": "OBBA",
      "short_name": "OBBA",
      "aliases": [
        "OBBA",
        "오비바",
        "Office for Beyond Boundaries Architecture",
        "o-bba"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.o-bba.com",
      "notice_title": "[OBBA] 신입 및 경력 사원 모집",
      "notice_year": "2025년 시즌 채용 (2025년 4~5월 접수, 2024-01-03 '채용완료시까지' 공고 이력)",
      "notice_period": "2025-04-21 ~ 2025-05-31",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTE5MzI%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-05-31) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 공고상 '접수 순서대로 심사, 채용시 모집 중단'.",
      "official_notice_url": "http://www.o-bba.com",
      "career_home_url": "http://www.o-bba.com",
      "recruit_season": "4월 하순~5월 말 (2025-04-21~05-31 확인); 2024-01-03~'채용완료시까지' 공고 이력",
      "stages": [
        "1차 서류심사(이력서·자기소개서·포트폴리오 PDF 이메일)",
        "2차 면접(서류 통과자 개별 공지)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF 파일)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — mailtoobba@gmail.com (이력서·자기소개서·포트폴리오 등 PDF)",
      "required_docs": [
        "이력서",
        "자기소개서",
        "포트폴리오(PDF) 등"
      ],
      "language_score": "미명시 (영어 능통자 우대)",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "2025 신입 및 경력 사원 — 접수 순서대로 심사, 채용 시 모집 중단",
        "제출: 이력서·자기소개서·포트폴리오 등 PDF → mailtoobba@gmail.com",
        "지원자격: 건축 관련 전공 4년제·5년제 대학/대학원 졸업 또는 졸업예정자",
        "우대: 각종 프로그램 활용, 운전 가능자, 영어 능통자, 주체적 프로젝트 참여",
        "1차 서류심사 → 2차 면접(1차 통과자 개별 공지)"
      ],
      "notes": "공동 대표 곽상준·이소정(2012년 설립). 우대: 운전 가능자, 영어 능통자, 각종 프로그램 활용 가능자, 주체적 프로젝트 참여. 근무지 서울 마포구 월드컵북로5길 29 3층(서교동).",
      "spec_basis": "OBBA 신입 및 경력 사원 모집(월간 SPACE 게재, 2025-04-21~05-31)",
      "source_urls": [
        {
          "label": "월간 SPACE [OBBA] 신입 및 경력 사원 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTE5MzI%3D"
        },
        {
          "label": "OBBA 공식 홈페이지",
          "url": "http://www.o-bba.com"
        }
      ],
      "notable_info": "공동 대표 곽상준·이소정 — The Vault House(하동), The Illusion, HWN HQ, Daehan Yeonhyang; 2026 C3KOREA 선정 한국 상위 30개 건축사무소 11위"
    },
    {
      "id": "bbkarchi",
      "name": "배병길도시건축연구소",
      "short_name": "배병길도시건축연구소",
      "aliases": [
        "배병길",
        "BBK ARCHI",
        "bbkarchi",
        "배병길 건축도시연구소",
        "배병길도시건축연구소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.bbkarchi.com",
      "notice_title": "배병길도시건축연구소 경력 및 신입 채용",
      "notice_year": "2026년 시즌 채용 (2026년 9월 접수, 충원 시까지)",
      "notice_period": "2026-09-08 ~ 충원 시까지",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM2MjQ%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 충원 시까지 접수(2026-09-08 게시) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://www.bbkarchi.com",
      "career_home_url": "http://www.bbkarchi.com",
      "recruit_season": "수시 — 2026-06-29·2026-08-13·2026-09-08 공고, 2026-11-11 경력 공고 게시(모두 충원 시까지)",
      "stages": [
        "1차 전형: 서류심사(이력서·포트폴리오 PDF 이메일)",
        "2차 전형: 개별면접(1차 합격자 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (Portfolio-PDF; 과거 공고 기준 20매 이내)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — bbkarchi@hanmail.net (이력서에 자기소개서·증명서 사본 포함, Portfolio PDF 첨부; 전화 문의 불가)",
      "required_docs": [
        "이력서(지원동기·자기소개서·성적·경력·수상 및 자격증 증명서 사본 포함)",
        "포트폴리오(PDF)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (특기: 건축사 자격증 소지·국내외 공모전 당선 유경험 특별우대)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "우대",
      "competition_rule_detail": "특기사항 — 건축사 자격증 소지, 국내외 공모전 당선 유경험 특별우대. 공통사항 — 공동주택 및 문화시설 공모전 당선 유경험 참가자.",
      "portfolio_competition_rule": "이력서에 수상 증명서 사본을 포함. 과거 공고 기준 '본인 작업 우선, 공동작업은 참여 부분 명기, PDF 20매 이내'(2026 공고에는 매수·역할 표기 문구 미명시).",
      "checklist": [
        "2026 채용 — 건축설계 및 도시디자인 신입·경력, 충원 시까지 접수",
        "이력서(지원동기·자기소개서·성적·경력·수상 및 자격증 증명서 사본 포함) + 포트폴리오 PDF",
        "이메일 bbkarchi@hanmail.net (전화 문의 불가, 결과 개별 통지 없음)",
        "건축사 자격증·국내외 공모전 당선 유경험자 특별우대",
        "1차 서류심사 → 2차 개별면접, 근무지 서울 종로구 자하문로4길 21-5 3층"
      ],
      "notes": "대표 배병길(김중업 제자, 한국건축가협회장·FIKA 대표회장·UIA 2017 세계건축대회 대회장 역임). 근무형태 정규직 및 계약직(최소 3개월). 2026-06-29·2026-08-13·2026-09-08 신입·경력 공고와 2026-11-11 경력 공고 모두 충원 시까지. 근무지 서울 종로구 자하문로4길 21-5 3층(경복궁역 도보 3분).",
      "spec_basis": "배병길도시건축연구소 경력 및 신입 채용(월간 SPACE 게재 2026-09-08~충원시) + 과거 공고(포트폴리오 20매 기준)",
      "source_urls": [
        {
          "label": "월간 SPACE 배병길도시건축연구소 경력 및 신입 채용",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM2MjQ%3D"
        },
        {
          "label": "월간 SPACE 배병길도시건축연구소 경력 및 신입 채용(2026-08-13)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM1NDk%3D"
        },
        {
          "label": "월간 SPACE 배병길도시건축연구소 경력 및 신입 채용(2026-06-29)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM0MTQ%3D"
        },
        {
          "label": "배병길도시건축연구소 공식 홈페이지",
          "url": "http://www.bbkarchi.com"
        }
      ],
      "notable_info": "대표 건축가 배병길 — 국제갤러리(1991, 한국 최초 해체주의 건축), 갤러리 현대, 학의재, 수도원 묵당, 김천역사문화박물관; '염치의 미학'"
    },
    {
      "id": "skm",
      "name": "에스케이엠건축사사무소",
      "short_name": "SKM Architects",
      "aliases": [
        "SKM",
        "SKM Architects",
        "skma",
        "에스케이엠",
        "에스케이엠건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.skma.com",
      "notice_title": "SKM Architects - 건축경력직 모집",
      "notice_year": "2026년 시즌 채용 (2026년 11~12월 접수) — 경력 5년 이상 대상; 신입 포함 공고는 2022년이 최신",
      "notice_period": "2026-11-27 ~ 2026-12-31",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM4NDY%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-31 마감) · 월간 SPACE·OPENINGS 채용공고(채용포털 미러)에서 열람 가능. 2026 공고는 건축설계 경력 5년 이상 경력직 대상(신입 포함 공고는 2022년이 최신).",
      "official_notice_url": "https://www.skma.com",
      "career_home_url": "https://www.skma.com",
      "recruit_season": "11월 말~12월 말 (2026-11-27~12-31 확인) — 건축설계 경력 5년 이상 수시채용",
      "stages": [
        "1차 전형: 서류 전형(이메일 접수)",
        "2차 전형: 면접 전형(포트폴리오 지참)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오 양식 제한 없음)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미명시",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — person@skma.com (원서는 이메일만 접수)",
      "required_docs": [
        "입사지원서 및 자기소개서",
        "포트폴리오(양식 제한 없음)",
        "졸업증명서 및 성적증명서(학부·대학원)",
        "입상증명서류(해당자)",
        "경력자는 프로젝트 담당 업무 명시",
        "지도교수 추천서"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (입상증명서류·지도교수 추천서 제출서류)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "'입상증명서류(해당자)'를 제출서류에 포함(지원자격·우대 문구는 아님).",
      "portfolio_competition_rule": "포트폴리오 양식 제한 없음. 경력자는 프로젝트의 담당 업무를 명시해야 함. 공모전 작품 수록 전용 규정은 미명시.",
      "checklist": [
        "2026 공고는 건축설계 경력 5년 이상 수시채용 — 신입 모집 아님(신입 포함 공고는 2022-06-13~06-30)",
        "제출: 입사지원서·자기소개서, 포트폴리오(양식 제한 없음), 졸업·성적증명서, 입상증명서류(해당자)",
        "경력자는 프로젝트 담당 업무 명시, 지도교수 추천서 제출",
        "이메일 접수 person@skma.com, 2026-11-27~12-31",
        "1차 서류 전형 → 2차 면접 전형(포트폴리오 지참)"
      ],
      "notes": "대표 민성진(1964년생, USC·하버드 GSD, 1995년 설립). 2026 공고는 건축설계 경력 5년 이상 수시채용으로 신입 모집이 아님. 최근 확인된 신입 포함 공고는 2022-06-13~06-30(신입 00명, 포트폴리오 양식 제한 없음, person@skma.com). 메인 툴 CAD/RHINO/SketchUp/Adobe/LUMION/Enscape. 근무지 서울 강남구 삼성로122길 33 SKM빌딩 1층.",
      "spec_basis": "SKM Architects 건축경력직 모집(월간 SPACE 2026-11-27~12-31, OPENINGS 3682·3683) + 2022년 신입 공고(참고)",
      "source_urls": [
        {
          "label": "월간 SPACE SKM Architects 건축경력직 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM4NDY%3D"
        },
        {
          "label": "OPENINGS SKM Architects 채용(신입 카테고리, 본문은 경력 5년 이상)",
          "url": "https://openings.kr/jobs/3682"
        },
        {
          "label": "SKM Architects 공식 홈페이지",
          "url": "https://www.skma.com"
        },
        {
          "label": "월간 SPACE SKM ARCHITECTS 2022 신입·경력 모집(참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=ODU5Ng%3D%3D"
        }
      ],
      "notable_info": "대표 건축가 민성진 — 빌리지 드 아난티, 클레이아크 김해미술관, 아난티 코브, SK본사 리노베이션, 준오아카데미; 1995년 설립",
      "portfolio_required_note": "2026 공고는 경력 5년 이상 대상 — 신입 포함 공고는 2022-06-13~06-30"
    },
    {
      "id": "acolab",
      "name": "(주)에이코랩건축사사무소",
      "short_name": "에이코랩",
      "aliases": [
        "에이코랩",
        "a.co.lab",
        "acolab",
        "A.CO.LAB",
        "a-co-lab",
        "Acolabb",
        "에이코랩건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.acolab.co.kr/",
      "notice_title": "에이코랩과 함께 할 젊은 건축가를 찾습니다! (상시 모집)",
      "notice_year": "상시 모집 (2026-12-19 확인)",
      "notice_period": "상시 (수시 모집)",
      "notice_2026_url": "https://acolab.co.kr/Information",
      "notice_link_type": "direct_official",
      "notice_status": "공식 홈페이지 Information의 [Job] 코너에 상시 모집 게시 · 수시 모집(2026-12-19 확인).",
      "official_notice_url": "https://acolab.co.kr/Information",
      "career_home_url": "https://acolab.co.kr/Information",
      "recruit_season": "수시 모집 (공식 홈페이지 [Job] 상시 게시)",
      "stages": [
        "1차: 서류 검토 (CV·포트폴리오)",
        "2차: 대면 면접 (개별 연락, 필요 시 작업물 지참 가능)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (CV·포트폴리오 자유 양식, 30MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 30,
      "dpi_min": null,
      "file_format": "자유 양식 (CV·포트폴리오, 30MB 이하)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — acolab@acolab.co.kr (CV·포트폴리오, 자유 양식, 30MB 이하)",
      "required_docs": [
        "CV (자유 양식)",
        "포트폴리오 (자유 양식, 30MB 이하)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (CV·포트폴리오 자유 양식, 30MB 이하 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "상시 모집 — 대상: 신입 / 경력 / 인턴 (대졸 이상, 인턴은 건축과 4~5년제 재학생)",
        "제출: CV(자유 양식) + 포트폴리오(자유 양식, 30MB 이하) → acolab@acolab.co.kr",
        "근무: 월~금 09:00~18:00 (습관성 야근 없음), 건축사 실무수련 신고·관리, 건설기술인 최초 교육비 지원, 4대 보험",
        "급여: 1~3년차 연봉 테이블 기준, 4년차 이상 협상, 인턴 내규",
        "전형: 1차 서류 검토 → 2차 대면 면접 (개별 연락, 필요 시 작업물 지참 가능)"
      ],
      "notes": "2013년 설립. 대표 건축가 정이삭·홍진표. 'a.co.lab'은 architecture collaboratory(건축 협동 연구소)의 약자. 2025 대한민국 젊은건축가상 수상, 2016 제15회 베니스 비엔날레 국제건축전 한국관 대표 작가. 근무지 서울 서대문구 연희동 132-25 웰컴센터 2층, 02-2272-7999. 과거 공고(2021~2023)는 접수 기간이 정해진 정기 공고였고, 2026-12-19 확인 기준 공식 홈페이지에는 '[Job] 상시 모집'으로 게시되어 있음.",
      "spec_basis": "에이코랩 공식 홈페이지 Information [Job] (상시 모집, 2026-12-19 확인)",
      "source_urls": [
        {
          "label": "에이코랩 공식 홈페이지 Information ([Job] 상시 모집)",
          "url": "https://acolab.co.kr/Information"
        },
        {
          "label": "에이코랩 공식 홈페이지",
          "url": "https://www.acolab.co.kr/"
        },
        {
          "label": "월간 SPACE 에이코랩 2022 신입/경력 공고(참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=OTI3Nw%3D%3D"
        }
      ],
      "notable_info": "대표 건축가 정이삭·홍진표 (2013년 설립) — 색동집, 아까시 집, 녹색 박공집, 부천 폴리크롬, 검은지도(우란문화재단), 나머지 유산; '나머지론(Rest-ism)'; 2025 대한민국 젊은건축가상, 2016 베니스 비엔날레 한국관 대표 작가"
    },
    {
      "id": "boundless",
      "name": "(주)경계없는작업실건축사사무소",
      "short_name": "경계없는작업실",
      "aliases": [
        "경계없는작업실",
        "BOUNDLESS",
        "Boundless",
        "Boundless Architects",
        "boundless",
        "B-Workshop",
        "Borderless Workshop"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.boundless.kr/",
      "notice_title": "경계없는작업실 건축설계 경력직 채용 (건축설계직, 관련 경력 3년 이상)",
      "notice_year": "2025년 시즌 채용 (2025년 1~2월 접수)",
      "notice_period": "2025-01-10 ~ 2025-02-25",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTA3ODY%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-02-25) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 2024~2026년 공고 중 최신은 2025년 경력직(경력 3년 이상) 공고이며, 2026-12-19 현재 신규 공고는 확인되지 않음.",
      "official_notice_url": "https://www.boundless.kr/about",
      "career_home_url": "https://www.boundless.kr/contact",
      "recruit_season": "1월 중순~2월 하순 (2025-01-10~02-25 확인) — 2025년 경력직 공고",
      "stages": [
        "서류 검토",
        "1차 면접: 온라인 진행",
        "2차 면접: 오프라인 대면 면접 (참여자에게 소정의 면접비 지급)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·포트폴리오 PDF)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — partners@boundless.kr (2025 공고; 이력서·포트폴리오 PDF, 이전 연봉·희망 연봉 함께 명시)",
      "required_docs": [
        "이력서 (PDF)",
        "포트폴리오 (PDF)",
        "이전 연봉·희망 연봉 명시"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (이력서·포트폴리오 PDF 제출 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "2025 공고 최신 — 건축설계직 경력 3년 이상 (신규 공고는 2026-12-19 현재 미확인)",
        "이력서 + 포트폴리오 PDF → partners@boundless.kr (이전 연봉·희망 연봉 함께 명시)",
        "우대: 재료·시공·디테일 이해, BIM 능숙",
        "전형: 서류 검토 → 1차 온라인 면접 → 2차 오프라인 면접(면접비 지급)",
        "근무지: 서울 성동구 상원1길 26 서울숲A타워 208호 (2026-12-19 공식 홈페이지 Contact 기준)"
      ],
      "notes": "2013년 설립. 대표 문주호(서울대 건축학과 출신), 파트너 이동민(공식 홈페이지 Partners). 2018 젊은건축가상, 2023 한국건축문화대상 대통령상·서울특별시 건축상 최우수상. 공식 홈페이지 연락처 a@boundless.kr / 02-6929-2888. 2025 공고상 주소는 성동구 왕십리로 38(홍성빌딩) 3층, 담당 이동민(recruit@boundless.kr)이었음.",
      "spec_basis": "경계없는작업실 건축설계 경력직 채용(월간 SPACE 게재, 2025-01-10~02-25) + 공식 홈페이지 Contact",
      "source_urls": [
        {
          "label": "월간 SPACE 경계없는작업실 경력직 건축설계직 채용(2025)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTA3ODY%3D"
        },
        {
          "label": "경계없는작업실 공식 홈페이지",
          "url": "https://www.boundless.kr/"
        },
        {
          "label": "경계없는작업실 About",
          "url": "https://www.boundless.kr/about"
        },
        {
          "label": "경계없는작업실 Contact",
          "url": "https://www.boundless.kr/contact"
        }
      ],
      "notable_info": "대표 문주호 — 테트리스 하우스, 후암동 복합주거, 그린램프 라이브러리, 식물관 PH, OBELISK; 2018 젊은건축가상, 2023 한국건축문화대상 대통령상·서울시 건축상 최우수상"
    },
    {
      "id": "soa",
      "name": "건축사사무소에스오에이주식회사 (SoA, Society of Architecture)",
      "short_name": "SoA",
      "aliases": [
        "SoA",
        "에스오에이",
        "Society of Architecture",
        "소사이어티 오브 아키텍처",
        "soaseoul"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://societyofarchitecture.com/",
      "notice_title": "공고 미확인 (공식 홈페이지 Job 페이지에 게시된 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://societyofarchitecture.com/info/job/",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 Job 페이지(info/job)에 게시된 채용 공고 없음(2026-12-19 확인). 이메일 soa@soaaos.com / 02-6407-0559로 문의.",
      "official_notice_url": "https://societyofarchitecture.com/info/job/",
      "career_home_url": "https://societyofarchitecture.com/info/contacts/",
      "recruit_season": "미확인 (상시 공고 게시 없음, 2026-12-19 확인)",
      "stages": [
        "공고 미확인 — 공식 홈페이지 Contacts·이메일로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 Job 페이지 게시물 없음)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 공식 대표 이메일 soa@soaaos.com / 02-6407-0559 (공식 홈페이지 Contacts 기준, 2026-12-19 확인)",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 Job 페이지에 게시물 없음(2026-12-19)",
        "문의: soa@soaaos.com / 02-6407-0559",
        "사무실: 서울특별시 종로구 경희궁1길 33-12 (공식 Contacts 기준)",
        "공식 채널: societyofarchitecture.com, instagram.com/soaseoul"
      ],
      "notes": "2010년 설립. 공동 대표 강예린·이치훈. 통의동 브릭웰(2020 서울시 건축상 최우수상, 2023 한국건축역사학회 작품상), 지붕감각(2015 MMCA·현대카드·MoMA 젊은 건축가 프로그램 우승, 2016 Architectural Review Emerging Architecture Award 파이널리스트), 2023 베니스비엔날레 한국관 초청작가, 2015 젊은건축가상. 2023~2026년 서울 종로구 경희궁1길 33-12 오피스(OPENHOUSE SEOUL 2026 기준). 공식 홈페이지 Job 페이지(info/job)는 열려 있으나 2026-12-19 현재 게시된 공고 없음.",
      "spec_basis": "SoA 공식 홈페이지 Job·Contacts 페이지 (2026-12-19 확인, 게시된 채용 공고 없음)",
      "source_urls": [
        {
          "label": "SoA 공식 홈페이지 Job",
          "url": "https://societyofarchitecture.com/info/job/"
        },
        {
          "label": "SoA 공식 홈페이지 Contacts",
          "url": "https://societyofarchitecture.com/info/contacts/"
        },
        {
          "label": "SoA 공식 홈페이지 News",
          "url": "https://societyofarchitecture.com/news/"
        },
        {
          "label": "브리크매거진 SoA 프로필",
          "url": "https://magazine.brique.co/brq-architects/soa/"
        }
      ],
      "notable_info": "공동 대표 강예린·이치훈 (2010년 설립) — 통의동 브릭웰(2020 서울시 건축상 최우수상), 지붕감각, 성수 사일로, 파-브릭; 2023 베니스비엔날레 한국관 초청작가, 2015 젊은건축가상"
    },
    {
      "id": "gubo",
      "name": "구보건축사사무소 유한회사 (GUBO Architects)",
      "short_name": "구보건축",
      "aliases": [
        "구보건축",
        "GUBO",
        "GUBO Architects",
        "gubo",
        "구보건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://gubo.kr/",
      "notice_title": "구보건축 2026년 신입/경력사원 모집",
      "notice_year": "2026년도 신입/경력 모집 (2025년 10월 접수, 2026-01-02 근무 시작)",
      "notice_period": "2025-10-10 ~ 2025-10-20",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTI0MTM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-10-20) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 신입 1명·경력 1명 모집 공고.",
      "official_notice_url": "https://gubo.kr/news/",
      "career_home_url": "https://gubo.kr/news/",
      "recruit_season": "10월 중순 10일간 (2025-10-10~10-20 확인; 2024년 2025 신입 공고 10-21~10-31, 2023년 2024 신입 공고 10-09~10-15) — 매년 10월 신입 공고",
      "stages": [
        "1차 서류접수 (2025-10-10~10-20)",
        "2차 면접 (2025-10-31~11-05, 면접 대상자 개별 연락; 면접 대상이 아니면 이메일로 결과 회신)",
        "최종합격자 결정 (2025년 11월 중순) — 근무 시작 2026-01-02"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·자기소개서·포트폴리오를 PDF 1개 파일, 50MB 미만)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 50,
      "dpi_min": null,
      "file_format": "PDF (1개 파일)",
      "cover_rule": "미명시",
      "filename_rule": "'[신입 or 경력]지원년월일_이름' (예: [신입]2025_1012_홍길동)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — info@gubo.kr (이력서·자기소개서·포트폴리오 PDF 1개 파일, 50MB 미만)",
      "required_docs": [
        "이력서",
        "자기소개서",
        "포트폴리오 (PDF 1개 파일, 50MB 미만)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오를 이력서·자기소개서와 함께 PDF 1개 파일·50MB 미만으로 제출 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "모집부문: 건축설계 신입 1명 / 경력 1명 (경력 3년차 이상, 감리 경험 우대)",
        "이력서·자기소개서·포트폴리오를 PDF 1개 파일, 50MB 미만으로 → info@gubo.kr",
        "파일명 '[신입 or 경력]지원년월일_이름' (예: [신입]2025_1012_홍길동)",
        "일정: 접수 2025-10-10~10-20 → 면접 2025-10-31~11-05 → 합격 2025년 11월 중순 → 2026-01-02 근무 시작",
        "3개월 인턴십 후 정규직 전환 협의 (인턴 기간 급여 100% 지급), 유급연차 15일"
      ],
      "notes": "2015년 홍지학·조윤희 설립. 대표 조윤희(서울대·MIT 건축대학원, 한국건축사·미국건축사), 디자인협력파트너 홍지학(충남대 부교수). 2021 젊은건축가상, 2023 서울시 건축상 최우수상. 근무지 서울 용산구 청파로93길 42-1 서계동 2층, 02-6448-8098. 2024년(2025 신입) 공고도 동일한 PDF 50MB·'지원년월일_이름' 파일명 조건이었음.",
      "spec_basis": "구보건축 2026년 신입/경력사원 모집(월간 SPACE 게재, 2025-10-10~10-20)",
      "source_urls": [
        {
          "label": "월간 SPACE 구보건축 2026년 신입/경력사원 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTI0MTM%3D"
        },
        {
          "label": "구보건축 공식 홈페이지",
          "url": "https://gubo.kr/"
        },
        {
          "label": "구보건축 Office (대표·연락처)",
          "url": "https://gubo.kr/office/"
        },
        {
          "label": "구보건축 News",
          "url": "https://gubo.kr/news/"
        }
      ],
      "notable_info": "대표 조윤희·디자인협력파트너 홍지학 (2015년 설립) — 일죽 안전목욕탕(2024), 신트리공원 통합 실내놀이터, 서울소방추모공원, 연의생태학습관, 가진 집; 2021 젊은건축가상·2023 서울시 건축상 최우수상"
    },
    {
      "id": "mundoehoje",
      "name": "문도호제 (mundo e hoje)",
      "short_name": "문도호제",
      "aliases": [
        "문도호제",
        "mundo e hoje",
        "mundoehoje",
        "문도호제(文圖戶製)",
        "임태병"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.instagram.com/mundoehoje_oficial/",
      "notice_title": "공고 미확인 (1인 사무실 — 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://www.instagram.com/mundoehoje_oficial/",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 홈페이지 없이 인스타그램 @mundoehoje_oficial 운영, 채용 공고 확인 안 됨(2026-12-19). 이메일 mundoehoje.01@gmail.com / 010-4843-7364로 문의.",
      "official_notice_url": "https://www.instagram.com/mundoehoje_oficial/",
      "career_home_url": "https://www.instagram.com/mundoehoje_oficial/",
      "recruit_season": "미확인 (1인 사무실, 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 채널(인스타그램·이메일)로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 채널·연락처 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 대표 이메일 mundoehoje.01@gmail.com / 010-4843-7364 (인스타그램 @mundoehoje_oficial DM)",
      "required_docs": [
        "공고 미확인 (공식 채널·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 홈페이지 없음, 인스타그램 @mundoehoje_oficial 운영",
        "문의: mundoehoje.01@gmail.com / 010-4843-7364 (브리크매거진 2020 게재 연락처)",
        "1인 사무실 — 임태병 대표 (SPACE 2024 건축가의 아틀리에: 직원 수 1, 자율 출근제)",
        "사무실: 서울 은평구 응암동 '여인숙' 2층"
      ],
      "notes": "대표 건축가 임태병의 1인 사무실(2016년 독립). 공식 홈페이지 없이 인스타그램(@mundoehoje_oficial)으로 소식 안내. 2024년 SPACE 「건축가의 아틀리에」에 여인숙(응암동) 사무실 소개: 업력 2016.7~, 직원 수 1, 자율 출근제. 2025·2026 OPENHOUSE SEOUL(서울건축문화축제) 참여. 연락처는 브리크매거진 2020 게재 값으로 이후 변경 여부 미확인.",
      "spec_basis": "문도호제 공식 인스타그램 · 브리크매거진 프로필(2020) · 월간 SPACE 2024년 6월호 건축가의 아틀리에 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "문도호제 공식 인스타그램",
          "url": "https://www.instagram.com/mundoehoje_oficial/"
        },
        {
          "label": "브리크매거진 문도호제 프로필",
          "url": "https://magazine.brique.co/brq-architects/%EB%AC%B8%EB%8F%84%ED%98%B8%EC%A0%9C-mundo-e-hoje/"
        },
        {
          "label": "월간 SPACE 2024년 6월호 문도호제 | 건축가의 아틀리에",
          "url": "https://vmspace.com/project/project_view.html?base_seq=MzA2NQ%3D%3D"
        },
        {
          "label": "OPENHOUSE SEOUL 2026 문도호제",
          "url": "https://www.ohseoul.org/2026/posts/programs/cejbtwrh4lrd6vbaxgyav6r2"
        }
      ],
      "notable_info": "대표 건축가 임태병 (1인 사무실, 2016년 독립) — 여인숙, 풍년빌라, 해방촌 해방구, 이미집, 이천 SKMS 연구소, 메종 키티버니포니, A.P.C 홍대; '중간주거' 실험"
    },
    {
      "id": "studiostuckyi",
      "name": "스튜디오스투키 건축사사무소 (Studio Stuckyi)",
      "short_name": "스튜디오스투키",
      "aliases": [
        "스튜디오스투키",
        "스튜디오 스투키",
        "Studio Stuckyi",
        "stustu",
        "스투키"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://stustu.work/",
      "notice_title": "공고 미확인 (2인 스튜디오 — 공식 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://stustu.work/about",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 2인 스튜디오로 공식 채용 공고 없음(2026-12-19 확인). 이메일 studiostuckyi@gmail.com / 02-2276-1883 문의.",
      "official_notice_url": "https://stustu.work/about",
      "career_home_url": "https://stustu.work/about",
      "recruit_season": "미확인 (2인 스튜디오, 공식 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 홈페이지 Contact로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 홈페이지 Contact 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 대표 이메일 studiostuckyi@gmail.com / 02-2276-1883 (공식 홈페이지 About Contact)",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 2인 스튜디오(김선아·이수빈 공동대표), 공식 채용 공고 없음(2026-12-19)",
        "문의: studiostuckyi@gmail.com / 02-2276-1883",
        "사무실: 서울시 마포구 신수동 88-9, 5층 (공식 홈페이지 About 기준)",
        "2025 SPACE 「오늘의 건축가」에서 '언제가 될지 모르겠지만 인원을 늘릴 생각이 있기는 하다'고 언급"
      ],
      "notes": "2019년 설립. 공동대표 김선아·이수빈(건축 전공 동기). 건축설계·공간디자인·브랜딩과 함께 공간개발회사 '띵크오브미(THINKofME)' 운영. 2025 SPACE 「오늘의 건축가」(2025년 5월호, 통권 690호)에 '2인 스튜디오'로 소개됨. 공식 홈페이지 기준 주소는 서울시 마포구 신수동 88-9 5층, 2026-12-19 공공데이터 기준 주소는 서울 마포구 만리재로 14 1612호(참고).",
      "spec_basis": "스튜디오스투키 공식 홈페이지 About(Contact) · 월간 SPACE 2025년 5월호 오늘의 건축가 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "스튜디오스투키 공식 홈페이지 About",
          "url": "https://stustu.work/about"
        },
        {
          "label": "스튜디오스투키 공식 홈페이지",
          "url": "https://stustu.work/"
        },
        {
          "label": "월간 SPACE 2025년 5월호 [오늘의 건축가] 김선아, 이수빈",
          "url": "https://vmspace.com/report/report_view.html?base_seq=MzQxNg%3D%3D"
        }
      ],
      "notable_info": "공동 대표 김선아·이수빈 (2019년 설립) — 레이키스(망원동, 2022), 오키드(신수동, 2025), 동백동 단독주택(2022), 신당동 증축; 공간개발사 띵크오브미 운영"
    },
    {
      "id": "zeroton",
      "name": "제로투엔건축사사무소종합건설(주) (Zero to N)",
      "short_name": "제로투엔",
      "aliases": [
        "제로투엔",
        "Zero to N",
        "zero-to-n",
        "ZEROTON",
        "02N"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://zero-to-n.com/",
      "notice_title": "2027 제로투엔 설계본부 건축 설계 디자이너 신입 채용 공고",
      "notice_year": "2027년도 공채 (2026년 8~9월 접수)",
      "notice_period": "2026-08-24 ~ 2026-09-13 24:00 (SPACE 게재 모집기간 표기: 2026-08-24 ~ 2026-09-23)",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM1NzA%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-13 24:00) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 제로투엔 채용 시스템(zip.zeroton.co/recruit)으로 접수.",
      "official_notice_url": "https://zero-to-n.com/career",
      "career_home_url": "https://zero-to-n.com/career",
      "recruit_season": "8월 하순~9월 중순 (2026-08-24~09-13 확인; 2026년 공고 2025-08-11~08-31) — 매년 8월 신입 공고",
      "stages": [
        "서류 전형",
        "1차 면접 (실무진)",
        "2차 면접 (임원진)",
        "최종 합격"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·포트폴리오 20MB 이하, 자유 형식 PDF)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF (모든 서류 자유 형식, PDF 변환 제출)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "제로투엔 채용 시스템 온라인 접수 — https://zip.zeroton.co/recruit/ (이력서/포트폴리오 20MB 이하 PDF, 이력서에 전화번호·이메일 표기; 문의 hr@zero-to-n.com)",
      "required_docs": [
        "이력서 (자유 형식, 전화번호·이메일 표기)",
        "포트폴리오 (20MB 이하, 자유 형식 PDF)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (이력서·포트폴리오 자유 형식, 20MB 이하 PDF — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "모집부문: 설계본부 건축 설계 디자이너 — 신입 및 경력 만 3년 이하",
        "지원 자격: 국내외 대학 및 대학원 건축관련 전공 졸업(예정)자",
        "제출: 이력서 + 포트폴리오(20MB 이하, 자유 형식 PDF) → https://zip.zeroton.co/recruit/",
        "전형: 서류 → 1차 면접(실무진) → 2차 면접(임원진) → 최종 합격",
        "일정: 접수 2026-08-24~09-13 24:00 → 1차 발표 09-21 이후 → 면접 10-12~10-16 → 최종 10월 하순"
      ],
      "notes": "2017년 창립, 대표 임지환(서울대 건축학과, 경계없는작업실 공동 창업). '개발-설계-시공-운영-브랜딩'을 인하우스로 수행하는 액티브 디벨로퍼 그룹(제로투엔건축사사무소종합건설(주)). 2018 젊은건축가상. 2026년 공고는 공간기획·설계·건설·재무·개발 부문 신입이었고, 2027년 공고는 설계본부 건축 설계 디자이너 신입. 근무지 서울 강남구 봉은사로 151 분데스 언주 4~8층. 2026-12-19 공식 채용 페이지에는 경력 위주 '채용중' 공고가 게시되어 있음.",
      "spec_basis": "2027 제로투엔 설계본부 건축 설계 디자이너 신입 채용 공고(월간 SPACE 게재, 2026-08-24~09-13) + 제로투엔 공식 채용 시스템",
      "source_urls": [
        {
          "label": "월간 SPACE 2027 제로투엔 설계본부 건축 설계 디자이너 신입 채용 공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM1NzA%3D"
        },
        {
          "label": "제로투엔 공식 채용 페이지",
          "url": "https://zero-to-n.com/career"
        },
        {
          "label": "제로투엔 채용 시스템",
          "url": "https://zip.zeroton.co/recruit/"
        },
        {
          "label": "제로투엔 공식 홈페이지",
          "url": "https://zero-to-n.com/"
        }
      ],
      "notable_info": "대표 임지환 (2017년 창립) — 분데스 언주(BUNDES), 청담MW, ESCAPE, PIVOT POINT; '개발-설계-시공-운영' 통합 액티브 디벨로퍼, 2018 젊은건축가상"
    },
    {
      "id": "dosigonggam",
      "name": "도시공감협동조합건축사사무소 (Urban Sympathy)",
      "short_name": "도시공감",
      "aliases": [
        "도시공감",
        "도시공감협동조합",
        "도시공감협동조합건축사사무소",
        "Urban Sympathy",
        "project-huam",
        "프로젝트 후암"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://project-huam.com/",
      "notice_title": "공고 미확인 (공식 홈페이지에 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://project-huam.com/contact_",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 홈페이지에 채용 공고 없음(2026-12-19 확인). 홈페이지 CONTACT 게시판 또는 이메일 dosi0gam@naver.com / 070-4129-6552로 문의.",
      "official_notice_url": "https://project-huam.com/architect",
      "career_home_url": "https://project-huam.com/contact_",
      "recruit_season": "미확인 (공식 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 홈페이지 CONTACT 게시판·이메일로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 홈페이지 CONTACT 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 공식 홈페이지 CONTACT 게시판 / 이메일 dosi0gam@naver.com / 070-4129-6552",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 홈페이지에 공고 없음(2026-12-19)",
        "문의: 홈페이지 CONTACT 게시판 / dosi0gam@naver.com / 070-4129-6552",
        "사무실: 서울특별시 용산구 두텁바위로 53-4, 1층",
        "대표 이준형, 2014년 설립 — 후암동 기반 마을건축·공유공간 운영"
      ],
      "notes": "2014년 설립, 2016년 건축사사무소 등록 후 서울 용산구 후암동 정착. 대표 이준형(성균관대 건축학과 졸업, 토문엔지니어링건축사사무소 실무 경력, KIRA 2016). '프로젝트 후암'으로 후암주방·후암서재·후암거실·후암별채 등 공유공간과 마을 아카이빙 '후암가록' 운영, 2021 후암연립 브랜딩, 2024 후암리트릿 스테이, 2026 후암소요. SPACE 2024년 6월호 건축가의 아틀리에 소개(당시 직원 수 2).",
      "spec_basis": "도시공감협동조합건축사사무소 공식 홈페이지(architect·contact) · 월간 SPACE 2024년 6월호 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "도시공감협동조합건축사사무소 공식 홈페이지",
          "url": "https://project-huam.com/"
        },
        {
          "label": "건축사사무소 소개",
          "url": "https://project-huam.com/architect"
        },
        {
          "label": "CONTACT",
          "url": "https://project-huam.com/contact_"
        },
        {
          "label": "월간 SPACE 2024년 6월호 건축가의 아틀리에",
          "url": "https://vmspace.com/project/project_view.html?base_seq=MzA2MA%3D%3D"
        }
      ],
      "notable_info": "대표 이준형 (2014년 설립) — 후암주방·후암서재·후암거실·후암별채(프로젝트 후암), 후암연립, 후암가록; 용산구 후암동 기반 마을건축가·공유공간 기획·운영"
    },
    {
      "id": "leehongkim",
      "name": "(주)건축사사무소 김이홍아키텍츠 (Leehong Kim Architects)",
      "short_name": "김이홍 아키텍츠",
      "aliases": [
        "김이홍 아키텍츠",
        "김이홍아키텍츠",
        "Leehong Kim Architects",
        "LKA",
        "leehongkim"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.leehongkim.com/",
      "notice_title": "건축사사무소 김이홍아키텍츠 경력사원/인턴 모집",
      "notice_year": "2026년 시즌 채용 (2026년 5~6월 접수) — 경력사원·인턴 대상; 신입 포함 공고는 2022년이 최신",
      "notice_period": "2026-05-28 ~ 2026-06-30",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTMzMDM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-06-30) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 2026년 공고는 경력사원·인턴 대상이며, 신입 포함 공고는 2022년(2022-07-29~08-31)이 최신.",
      "official_notice_url": "https://www.leehongkim.com/about",
      "career_home_url": "https://www.leehongkim.com/about",
      "recruit_season": "5월 말~6월 말 (2026-05-28~06-30 확인); 신입 포함 공고는 2022년 7~8월",
      "stages": [
        "1차 서류심사 (이력서·자기소개서·포트폴리오)",
        "2차 면접 (개별 연락)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·자기소개서·포트폴리오 PDF, 최대 20MB)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF (최대 20MB)",
      "cover_rule": "미명시",
      "filename_rule": "'인턴_입사지원_지원자이름' / '경력_입사지원_지원자이름' (예: 인턴_입사지원_김이홍 / 경력_입사지원_김이홍) — 2022년 신입 공고는 '신입_입사지원_지원자이름'",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — lka.employment@gmail.com (2026 공고; PDF 최대 20MB; 2022년 신입 공고는 leehong.kim@gmail.com)",
      "required_docs": [
        "이력서",
        "자기소개서",
        "포트폴리오 (PDF, 최대 20MB)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (이력서·자기소개서·포트폴리오 PDF 최대 20MB — 공모전 작품 수록·역할 표기 전용 규정 없음; 2022년 신입 공고는 모형제작을 중요한 디자인 프로세스로 고민하는 마인드 우대)",
      "checklist": [
        "2026 공고: 경력사원(계획·허가·실시설계·감리 유경험자, 관급 프로젝트 우대) / 인턴(3개월 이상 장기 인턴 환영, 모형제작 능숙자 우대)",
        "이력서·자기소개서·포트폴리오 PDF 최대 20MB → lka.employment@gmail.com",
        "파일명 '인턴_입사지원_이름' 또는 '경력_입사지원_이름'",
        "전형: 1차 서류심사 → 2차 면접 (개별 연락)",
        "신입 지원은 2022년 공고(신입직원 포함) 이후 별도 공고 미확인 — 이메일로 문의"
      ],
      "notes": "2014년 뉴욕 개소, 2016년 서울 사무실 확장(서울·뉴욕 기반). 대표 김이홍(연세대 건축공학과, 하버드 GSD, 전 Steven Holl Architects·Gehry Partners·삼우종합건축사사무소; 홍익대 건축도시대학원 교수). 2018 젊은건축가상. 압구정역 지하철 출입구 캐노피(Architizer A+Awards 2023), 수퍼빈 아이엠팩토리(iF DESIGN AWARD 2024). 2026년 공고 주소: 서울 용산구 이태원로45길 33-5(한남동) 지층, 02-6423-5200. 공식 홈페이지 About 기준 주소: 서울 용산구 독서당로 23, 407호.",
      "spec_basis": "건축사사무소 김이홍아키텍츠 경력사원/인턴 모집(월간 SPACE 게재, 2026-05-28~06-30) + 2022년 신입 포함 공고(참고)",
      "source_urls": [
        {
          "label": "월간 SPACE 김이홍아키텍츠 경력사원/인턴 모집(2026)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTMzMDM%3D"
        },
        {
          "label": "월간 SPACE 김이홍 아키텍츠 경력직원/신입직원/인턴 모집(2022, 참고)",
          "url": "https://vmspace.com/eng/job/job_view.html?base_seq=ODg3OQ%3D%3D"
        },
        {
          "label": "김이홍 아키텍츠 공식 홈페이지 About",
          "url": "https://www.leehongkim.com/about"
        }
      ],
      "notable_info": "대표 김이홍 (2014년 뉴욕 개소, 2016년 서울 확장) — 수퍼빈 아이엠팩토리(iF DESIGN AWARD 2024), 압구정역 지하철 출입구 캐노피(2023), DAN 사옥, 강릉 책문화센터; 2018 젊은건축가상"
    },
    {
      "id": "guga",
      "name": "(주)구가도시건축 건축사사무소 (guga urban architecture)",
      "short_name": "구가도시건축",
      "aliases": [
        "구가도시건축",
        "구가",
        "guga",
        "guga urban architecture",
        "조정구"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.guga.co.kr/",
      "notice_title": "구가도시건축에서 함께 근무할 경력 사원을 모집합니다 (2026-12 경력직원 모집공고)",
      "notice_year": "2026년 시즌 채용 (2026년 12월 접수) — 경력 5~10년 대상; 2026년 학생인턴 공고 2회(04-23·10-22); 최신 신입 공고는 2021년",
      "notice_period": "2026-12-08 ~ 2026-12-20 24:00",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM4OTE%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-12-20 24:00) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 자사 홈페이지 구가소식(1209 경력직원 모집공고)에도 게시. 2026년 공고는 경력직·학생인턴 대상이며, 신입 정규직 최신 공고는 2021-09.",
      "official_notice_url": "http://guga.co.kr/items/view/guganews/1460",
      "career_home_url": "http://guga.co.kr/items/view/guganews",
      "recruit_season": "12월 초~중순 경력직 공고(2026-12-08~12-20); 학생인턴 공고는 4~5월·10월 수시(2026-04-23·10-22); 신입 정규직 최신 공고 2021-09-06~09-30",
      "stages": [
        "1차 전형: 서류 (이력서·자기소개서·포트폴리오·guga 작업에 대한 생각)",
        "2차 전형: 면접심사 (2026-12-21~24 개별 연락)",
        "첫 출근 2027-01-04"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·자기소개서·포트폴리오 + 'guga 작업에 대한 생각' A4 1면 이내 자유양식)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미명시 (이메일 접수, PDF 여부 미명시)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — gugaua@hanmail.net (2026 경력 공고; 또는 방문제출 — 서울 종로구 청운동 30-13번지 1층)",
      "required_docs": [
        "이력서 (2026 경력 공고는 희망연봉 기재)",
        "자기소개서",
        "포트폴리오",
        "guga 작업에 대한 생각 (guga 작업 중 프로젝트 1개 선택, A4 한 면 이내 자유양식)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 외에 'guga 작업에 대한 생각' A4 1면 이내를 추가 제출 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "2026-12 공고: 경력 5~10년 (공공건축물·문화집회시설 등 중대규모 설계, 실시설계·인허가 경험자 우대)",
        "제출: 이력서(희망연봉)·자기소개서·포트폴리오 + guga 작업에 대한 생각(A4 1면 이내) → gugaua@hanmail.net",
        "일정: 2026-12-08~12-20 24:00 접수 → 면접 12-21~24 → 첫 출근 2027-01-04",
        "근무: 주5일(월~금) 10~19시(수요일 10~18시), 정규직 3개월 수습",
        "신입 지원자는 2021년 신입 공고('guga 작업에 대한 생각' 포함) 조건 참고 — 자사 홈페이지 구가소식에 2026 학생인턴 공고(04-23·10-22) 게시"
      ],
      "notes": "2000년 설립, 대표 조정구(서울대 건축학과·동 대학원, 일본 도쿄대학 박사과정 수료). '우리 삶과 가까운 보편적인 건축'을 주제로 도시 답사·실측·연구와 한옥 작업. 2010 베니스 비엔날레 국제건축전 한국관 전시 작가, 대한민국 목조건축대전 대상, 올해의 한옥 대상, 서울시 건축상, 한국건축문화대상 본상. 2025 '구가도시건축 25주년 건축전 fiction non fiction'. 근무지 서울 종로구 자하문로 139(청운동) 1층 / 청운동 30-13, 02-3789-3372.",
      "spec_basis": "구가도시건축 2026-12 경력직원 모집공고(월간 SPACE 게재, 2026-12-08~12-20) · 자사 홈페이지 구가소식 · 2021 신입사원 모집공고(참고)",
      "source_urls": [
        {
          "label": "월간 SPACE 구가도시건축 경력 사원 모집(2026-12)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM4OTE%3D"
        },
        {
          "label": "구가도시건축 구가소식 (1209 경력직원 모집공고)",
          "url": "http://guga.co.kr/items/view/guganews/1460"
        },
        {
          "label": "구가도시건축 구가소식 목록",
          "url": "http://guga.co.kr/items/view/guganews"
        },
        {
          "label": "월간 SPACE 구가도시건축 신입 사원 모집(2021, 참고)",
          "url": "https://vmspace.com/eng/job/job_view.html?base_seq=NTU2OA%3D%3D"
        }
      ],
      "notable_info": "대표 조정구 (2000년 설립) — 서울 북촌 도시한옥 40여 곳, 경주 한옥호텔(2007 대한민국 목조건축대전 대상), 천리포수목원방문자센터, 재동초등학교 한옥교실, 돈의동 주민공동이용시설; '수요답사' 도시 연구"
    },
    {
      "id": "hyperspandrel",
      "name": "하이퍼스팬드럴 (HYPERSPANDREL)",
      "short_name": "하이퍼스팬드럴",
      "aliases": [
        "하이퍼스팬드럴",
        "HYPERSPANDREL",
        "Hyperspandrel",
        "hyperspandrel",
        "전재우"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.hyperspandrel.com/",
      "notice_title": "공고 미확인 (공식 홈페이지에 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://www.hyperspandrel.com/tldr",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 홈페이지(tmi·tldr·shop·work)에 채용 공고 없음(2026-12-19 확인). 이메일 hyperspandrel@gmail.com로 문의.",
      "official_notice_url": "https://www.hyperspandrel.com/tldr",
      "career_home_url": "https://www.hyperspandrel.com/tldr",
      "recruit_season": "미확인 (공식 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 이메일로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 홈페이지 연락처 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 대표 이메일 hyperspandrel@gmail.com (공식 홈페이지 tldr 기준, 2026-12-19 확인)",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 홈페이지(tmi/tldr/shop/work)에 채용 공고 없음(2026-12-19)",
        "문의: hyperspandrel@gmail.com",
        "소재지: 서울특별시 동대문구 답십리로 56길 21 상가동 204호 (공식 홈페이지 tldr, 2026-11-05 갱신)",
        "공식 채널: hyperspandrel.com, 인스타그램, 유튜브 @hyperspandrel"
      ],
      "notes": "대표 전재우(1990년생, 워털루대 건축학사·하버드 GSD 석사, 전 PES Architects Shanghai; 현 한양대·인하대 겸임교수). 2021년 사업자등록(활동은 2020년부터), 공식 홈페이지에는 2022년부터 'speculative design studio'로 소개. 건축사무소이자 유튜브 채널('고품격 건축 소비채널'), 기념품·에코백·반지(이오니아 링) 등 제작. 2021·2023 서울도시건축비엔날레 참여, 2023 국가건축정책위원장상, 2025 세종시 국립도시건축박물관 국제 설계공모 당선(OPENHOUSE SEOUL 2025 프로필).",
      "spec_basis": "하이퍼스팬드럴 공식 홈페이지(tldr) · 월간 SPACE 2024년 2월호·2025년 2월호 기사 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "하이퍼스팬드럴 공식 홈페이지 tldr",
          "url": "https://www.hyperspandrel.com/tldr"
        },
        {
          "label": "하이퍼스팬드럴 공식 홈페이지",
          "url": "https://www.hyperspandrel.com/"
        },
        {
          "label": "월간 SPACE 2024년 2월호 [오늘의 건축가] 전재우",
          "url": "https://vmspace.com/project/project_view.html?base_seq=MjkwOQ%3D%3D"
        },
        {
          "label": "OPENHOUSE SEOUL OGJS 포럼 시리즈 01 (전재우 프로필)",
          "url": "https://www.ohseoul.org/2025/posts/programs/ogjs-poreom-sirijeu-01"
        }
      ],
      "notable_info": "대표 전재우 (1990년생, 하버드 GSD 석사) — 기념품·에코백·이오니아 링, (찐)그린루프, 가성비 바르셀로나 파빌리온, 국민평수; 2025 세종시 국립도시건축박물관 국제 설계공모 당선, 2023 국가건축정책위원장상"
    },
    {
      "id": "tru",
      "name": "TRU 건축사사무소 (TRU Architects)",
      "short_name": "TRU 건축",
      "aliases": [
        "TRU",
        "TRU 건축",
        "TRU 건축사사무소",
        "TRU Architects",
        "trugroup",
        "티알유건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.trugroup.co.kr/",
      "notice_title": "공고 미확인 (공식 홈페이지에 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://www.trugroup.co.kr/contact",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 홈페이지에 채용 공고 없음(2026-12-19 확인). 이메일 info@trugroup.co.kr / 02-735-2227로 문의.",
      "official_notice_url": "https://www.trugroup.co.kr/contact",
      "career_home_url": "https://www.trugroup.co.kr/contact",
      "recruit_season": "미확인 (공식 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 홈페이지 Contact·이메일로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 홈페이지 Contact 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 공식 홈페이지 Contact 문의 폼 / 이메일 info@trugroup.co.kr / 02-735-2227",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 홈페이지에 공고 없음(2026-12-19)",
        "문의: info@trugroup.co.kr / 02-735-2227 (공식 Contact)",
        "사무실: 서울시 마포구 서교동 468-15, 2층 (동교로15길 34)",
        "대표 조성익 — 홍익대 건축도시대학 교수, '매력도시 연구소' 운영"
      ],
      "notes": "2011년 1월 설립, 대표 조성익(서울대·예일대 대학원, 서울대 건축학과 박사, 전 뉴욕 SOM; 홍익대 건축도시대학 교수). 슬로건 '투래빗이즘(Two Rabbitism)'. 2021 한국건축문화대상 대통령상, 2018 서울특별시 건축상 우수상, 2016 제15회 베니스 비엔날레 국제건축전 전시, 2016 World Architecture Awards, 2015 대한민국 신진건축사 대상 장려상. 월간 SPACE 2024년 6월호 건축가의 아틀리에 소개(당시 직원 수 2).",
      "spec_basis": "TRU 건축사사무소 공식 홈페이지 About·Contact · 월간 SPACE 2024년 6월호 건축가의 아틀리에 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "TRU 건축사사무소 공식 홈페이지 Contact",
          "url": "https://www.trugroup.co.kr/contact"
        },
        {
          "label": "TRU 건축사사무소 About",
          "url": "https://www.trugroup.co.kr/about"
        },
        {
          "label": "월간 SPACE 2024년 6월호 TRU 건축사사무소 | 건축가의 아틀리에",
          "url": "https://vmspace.com/project/project_view.html?base_seq=MzA1Nw%3D%3D"
        }
      ],
      "notable_info": "대표 조성익 (2011년 설립) — 부암 북센터, 운중동 라일락 옥상집, 시몬느 0914, 진천 벚꽃집, 숭인 맹그로브, 부곡 프라이데이; 2021 한국건축문화대상 대통령상, 2018 서울시 건축상 우수상"
    },
    {
      "id": "nomal",
      "name": "(주)노말건축사사무소 (NOMAL)",
      "short_name": "노말건축",
      "aliases": [
        "노말건축",
        "노말",
        "NOMAL",
        "nomal",
        "노말건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.no-mal.com/",
      "notice_title": "NOMAL 경력, 신입사원 및 인턴 채용 공고",
      "notice_year": "2026년 시즌 채용 (2026년 5월 접수)",
      "notice_period": "2026-05-06 ~ 2026-05-15 (제출 접수순 검토; 인턴은 상시모집)",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTMyMDA%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-05-15) · 월간 SPACE 채용공고(채용포털 미러)와 OPENINGS에서 열람 가능. 경력·신입 접수 마감 2026-05-15(접수순 검토), 인턴은 상시모집.",
      "official_notice_url": "https://www.no-mal.com/about",
      "career_home_url": "https://www.no-mal.com/about",
      "recruit_season": "5월 초~중순 (2026-05-06~05-15 확인; 2023년 공고 2023-11-28~12-12, 2021년 공고는 신입 상시모집) — 인턴 상시모집",
      "stages": [
        "1차 서류심사",
        "2차 면접심사 (1차 서류 심사 후 2차 면접 대상자에 한해 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오 포함 제출서류 20MB 이하 파일 권장)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "미명시 (이메일 첨부, 20MB 이하 파일 권장)",
      "cover_rule": "미명시",
      "filename_rule": "이메일 제목에 '[경력]', '[신입]', '[인턴]' 후 성명 기재",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — info@no-mal.com (제출서류 20MB 이하 파일 권장; 제목에 [경력]/[신입]/[인턴] 후 성명 기재; 경력은 희망연봉 기재)",
      "required_docs": [
        "이력서",
        "포트폴리오",
        "자격 및 수상 관련서류",
        "자기소개서 (신입 지원 해당)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (자격 및 수상 관련서류 제출)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음 (자격 및 수상 관련서류는 제출서류로 안내).",
      "portfolio_competition_rule": "미명시 (포트폴리오 포함 제출서류 20MB 이하 권장 — 공모전 작품 수록·역할 표기 전용 규정 없음; 수상 관련서류는 제출서류로 안내)",
      "checklist": [
        "모집부문: 경력(3년차 이상) / 신입(정규직, 수습 3개월 후 정식채용 결정) / 인턴(상시모집)",
        "신입 자격: 건축관련학과 5년제(4년제) 졸업자 또는 졸업예정자, AutoCAD·Sketchup·D5·Revit 등 가능자",
        "제출: 이력서·포트폴리오·자격 및 수상 관련서류·자기소개서(신입) → info@no-mal.com (20MB 이하 권장)",
        "이메일 제목 '[경력]/[신입]/[인턴] 성명' 기재, 경력은 희망연봉 기재",
        "전형: 1차 서류심사 → 2차 면접심사 (대상자 개별 통보); 근무 09:30~18:30 주5일"
      ],
      "notes": "대표(소장) 이복기·조세연·최민욱 3인 체제(공식 홈페이지 About, 2026-12-19). 조세연(파슨스)·이복기(경희대)·최민욱(한예종) 모두 와이즈건축 등에서 실무를 익혀 설립. 2025 한옥디자인 국제공모전 대상(무우운), 2025 KAIST 국제교류관(영빈관) 신축 지명공모 1등. 근무지 서울 성동구 고산자로6가길 6 2층(행당동), 02-6409-6625.",
      "spec_basis": "NOMAL 경력, 신입사원 및 인턴 채용 공고(월간 SPACE 게재, 2026-05-06~05-15) + 공식 홈페이지 About",
      "source_urls": [
        {
          "label": "월간 SPACE NOMAL 경력, 신입사원 및 인턴 채용 공고(2026)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTMyMDA%3D"
        },
        {
          "label": "OPENINGS 노말건축사사무소 채용 공고(2026)",
          "url": "https://openings.kr/jobs/582"
        },
        {
          "label": "NOMAL 공식 홈페이지 About",
          "url": "https://www.no-mal.com/about"
        },
        {
          "label": "NOMAL 공식 홈페이지",
          "url": "https://www.no-mal.com/"
        }
      ],
      "notable_info": "공동 소장 이복기·조세연·최민욱 — 무우운(경주), 두꺼비집, 크래커(신촌), 콘크리트 샌드위치(강남), 과학자의 집, 적호재; 2025 한옥디자인 국제공모전 대상, KAIST 국제교류관(영빈관) 지명공모 당선"
    }
  ],
  "new_companies": [
    {
      "id": "massstudies",
      "name": "(주)건축사사무소 매스스터디스",
      "short_name": "매스스터디스",
      "aliases": [
        "매스스터디스",
        "MASS STUDIES",
        "Mass Studies",
        "massstudies"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://massstudies.com/",
      "notice_title": "2026 매스스터디스 채용공고 MASS STUDIES RECRUITMENT",
      "notice_year": "2026년 시즌 채용 (2026년 3월 접수) — 최신 공고는 건축 경력 4년차 이상 대상",
      "notice_period": "2026-03-16 ~ 2026-03-25",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTMwMDg%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-03-25) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 최신 공고는 건축 경력 4년차 이상 대상.",
      "official_notice_url": "https://massstudies.com/",
      "career_home_url": "https://massstudies.com/",
      "recruit_season": "3월 중순 (2026-03-16~03-25 확인); 2025년은 6월 4~20일 경력 공고, 신입 포함 공고는 2024-09-30~10-15",
      "stages": [
        "1차 서류심사(이력서·포트폴리오·자기소개서)",
        "2차 인터뷰(서류 심사 후 필요한 경우 개별 연락)",
        "심사 완료 후 결과 일괄 공지"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF 단일 파일 선호)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "지원 이메일 제목에 지원자 이름과 연락 가능한 전화번호 기재",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — office@massstudies.com (2024·2025년 공고 기준; 2026년 공고는 Google Form https://buly.kr/CB6JiAG). PDF 단일 파일 선호, 이메일 제목에 이름·전화번호 기재, 전화·방문 문의 불가",
      "required_docs": [
        "이력서",
        "포트폴리오(PDF 단일 파일 선호, 개인 작업 필수 포함)",
        "자기소개서"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "포트폴리오에 개인 작업을 필수 포함하고, 경력 사항 내 본인 업무를 명기(2026 공고). 공모전 작품 수록 전용 규정은 미명시.",
      "checklist": [
        "2026 공고는 건축 경력 4년차 이상 대상(신입 포함 공고는 2024-09-30~10-15, 월간 SPACE)",
        "포트폴리오는 PDF 단일 파일 선호, 개인 작업 필수 포함",
        "경력 사항 내 본인 업무 명기",
        "지원 메일 제목에 이름·연락 가능한 전화번호 기재 → office@massstudies.com (2026년은 Google Form https://buly.kr/CB6JiAG)",
        "전화·방문 문의 불가, 이메일 문의만 · 서류 심사 후 인터뷰 개별 연락"
      ],
      "notes": "대표 조민석(2003년 설립)·박기수(2024년 공고), 2026년 SPACE 공고 대표자 권경민. 2014 베니스비엔날레 한국관 커미셔너·황금사자상, 2024 서펜타인 갤러리 파빌리온 '군도의 여백'. 2026 공고는 경력 4년차 이상이며, 신입을 포함한 공고는 2024-09-30~10-15('신입 / 건축 경력 3년차 이상 / 인테리어 경력 5년차 이상'). 근무지 서울 용산구 회나무로44가길 46 1층.",
      "spec_basis": "2026 매스스터디스 채용공고(월간 SPACE 게재, 2026-03-16~03-25) + 2024-09-30~10-15 공고(신입 포함, 월간 SPACE)",
      "source_urls": [
        {
          "label": "월간 SPACE 2026 매스스터디스 채용공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTMwMDg%3D"
        },
        {
          "label": "월간 SPACE 매스스터디스 2024 공고(신입 포함)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTEzNjg%3D"
        },
        {
          "label": "매스스터디스 공식 홈페이지",
          "url": "https://massstudies.com/"
        }
      ],
      "notable_info": "대표 건축가 조민석 — 부띠크 모나코, 상하이 엑스포 2010 한국관, 페이스 갤러리 서울, 원불교 원남교당, 2024 서펜타인 파빌리온 '군도의 여백'; 2014 베니스비엔날레 황금사자상",
      "portfolio_required_note": "최신 공고는 건축 경력 4년차 이상 대상 — 신입을 포함한 공고는 2024-09-30~10-15"
    },
    {
      "id": "bcho",
      "name": "조병수건축연구소",
      "short_name": "조병수건축연구소",
      "aliases": [
        "BCHO",
        "BCHO Partners",
        "BCHO Architects",
        "bchoarchitects",
        "조병수"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.bchoarchitects.com/",
      "notice_title": "조병수건축연구소 신입사원 및 경력직(2~3년차) 모집공고",
      "notice_year": "2025년 시즌 채용 (2025년 2~3월 접수; 공고상 '~ 채용시')",
      "notice_period": "2025-02-17 ~ 2025-03-13 (공고문: ~ 채용시, 충원 시 조기 종료)",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTE3Nzc%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 게시 기간 종료(2025-03-13) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 공고문은 '1차 접수: ~ 채용시(인원충원시 조기 종료)' 표기.",
      "official_notice_url": "http://www.bchoarchitects.com/",
      "career_home_url": "http://www.bchoarchitects.com/",
      "recruit_season": "2월 중순~3월 중순 (2025-02-17~03-13 확인) — 공고상 '~ 채용시'",
      "stages": [
        "1차 전형: 서류심사(이력서·포트폴리오 이메일)",
        "2차 전형: 면접(포트폴리오 제본·이력서 출력물·발표자료 지참)"
      ],
      "portfolio_required": true,
      "max_pages": 20,
      "page_label": "PDF 20매 이내, 10MB 이내",
      "page_bucket": "16~20p",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 10,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "파일명 [Portfolio_본인이름], 이력서 [CV_본인이름], 메일 제목 [Work Inquiry_본인이름]",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — clpark.bcho@gmail.com (참조 bchoarch@gmail.com, jayoon.bcho@gmail.com); 메일 제목 [Work Inquiry_본인이름]; 2차 면접 시 포트폴리오 제본·이력서 출력물·발표자료(PDF, 당일 오전까지 송부)",
      "required_docs": [
        "이력서(A4 내 자유형식, 자기소개서·지원동기·장단기 계획 포함, 파일명 CV_이름)",
        "포트폴리오(PDF 20매 이내, 10MB 이내, 파일명 Portfolio_이름)",
        "2차 면접: 포트폴리오 제본 1부 이상, 이력서 출력물, 발표자료(PDF)"
      ],
      "language_score": "미명시 (우대: 외국어 능통자)",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (PDF 20매·10MB 이내, 파일명 Portfolio_이름 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오 PDF 20매 이내·10MB 이내, 파일명 Portfolio_이름",
        "이력서 A4 내 자유형식(자기소개서·지원동기·장단기 계획 포함), 파일명 CV_이름",
        "메일 제목 [Work Inquiry_본인이름] → clpark.bcho@gmail.com (참조 bchoarch@gmail.com, jayoon.bcho@gmail.com)",
        "2차 면접: 포트폴리오 제본 1부 이상·이력서 출력물·발표자료(PDF, 당일 오전까지 송부)",
        "전화 문의 불가, 이메일 문의만 · 2025년 공고는 신입 및 경력직(2~3년차) 동시 모집"
      ],
      "notes": "대표 조병수(1994년 개소, 하버드 GSD·몬태나대). 2023 서울도시건축비엔날레 총감독. 2025년 공고는 신입사원 및 경력직(2~3년차) 동시 모집이며 1차 접수는 '~ 채용시'. 전화 문의 불가, 이메일만. 근무지 서울 서초구 고무래로8길 4 sil빌딩 3층.",
      "spec_basis": "조병수건축연구소 신입사원 및 경력직 모집공고(월간 SPACE 게재, 2025-02-17~03-13)",
      "source_urls": [
        {
          "label": "월간 SPACE 조병수건축연구소 신입사원 및 경력직 모집공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTE3Nzc%3D"
        },
        {
          "label": "조병수건축연구소(BCHO Partners) 공식 홈페이지",
          "url": "http://www.bchoarchitects.com/"
        }
      ],
      "notable_info": "대표 건축가 조병수 — ㅁ자집·땅집·지평집, 남해 사우스케이프 호텔, 천안 현대자동차 글로벌러닝센터, 퀸마마 마켓; 2023 서울도시건축비엔날레 총감독"
    },
    {
      "id": "oneoone",
      "name": "건축사사무소 원오원아키텍스",
      "short_name": "원오원아키텍스",
      "aliases": [
        "원오원",
        "원오원아키텍스",
        "ONE O ONE",
        "ONE O ONE architects",
        "101 architects",
        "101-architects"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://101-architects.com/",
      "notice_title": "2027 원오원아키텍스 건축/인테리어 신입사원 공개 채용",
      "notice_year": "2027년도 공채 (2026년 9월 접수)",
      "notice_period": "2026-09-03 00:00 ~ 2026-09-06 23:59",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM2MTg%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-06 23:59) · 월간 SPACE·OPENINGS 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://101-architects.com/",
      "career_home_url": "http://101-architects.com/",
      "recruit_season": "9월 초 4일간 (2026-09-03~09-06 확인)",
      "stages": [
        "1차 서류심사(이력서·자기소개서·성적증명서·포트폴리오·추천서)",
        "실기시험 및 1차 면접(서류 합격자 대상, 일정 추후 공지)",
        "2차 면접(1차 면접 합격자 개별 연락)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF 형식, 양식·기준 없는 자유 형식)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "이메일 제목에 <2027 신입공채 지원> 말머리와 희망 분야(건축/인테리어) 필수 기재 — 예) <2027 신입공채 지원> 건축 분야 지원자 OOO 입니다",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — recruit@101-architects.com (제목에 <2027 신입공채 지원> 및 희망 분야 표기, 4일간만 접수)",
      "required_docs": [
        "이력서",
        "자기소개서",
        "성적증명서",
        "포트폴리오(PDF)",
        "추천서(가급적 제출)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF, 양식·기준 없는 자유 형식 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "2027 신입 공채 — 건축 또는 인테리어 분야, 2026-09-03 00:00~09-06 23:59 4일간만 접수",
        "메일 제목 <2027 신입공채 지원> + 희망 분야(건축/인테리어) 필수 → recruit@101-architects.com",
        "제출: 이력서·자기소개서·성적증명서·포트폴리오(PDF)·추천서(가급적)",
        "양식·기준 없는 자유 형식, 기간 내 제출만 인정",
        "1차 서류 → 실기시험 및 1차 면접 → 2차 면접, 채용 문의는 이메일만"
      ],
      "notes": "대표 최욱(2000년 설립). 2027 공고의 실기·1차 면접 일정이 '2025년 10월 17일'로 표기되어 있어 실제 일정은 서류 합격자 공지로 확인 필요. 채용 문의는 이메일만. 근무지 서울 서대문구 성산로 559 진솔빌딩 4층.",
      "spec_basis": "2027 원오원아키텍스 건축/인테리어 신입사원 공개 채용(월간 SPACE 게재 2026-09-03~09-06, OPENINGS 동일 공고)",
      "source_urls": [
        {
          "label": "월간 SPACE 2027 원오원아키텍스 건축/인테리어 신입사원 공개 채용",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM2MTg%3D"
        },
        {
          "label": "OPENINGS ONE O ONE architects 채용(마감)",
          "url": "https://openings.kr/jobs/1442"
        },
        {
          "label": "원오원아키텍스 공식 홈페이지",
          "url": "http://101-architects.com/"
        }
      ],
      "notable_info": "대표 건축가 최욱 — 학고재 갤러리, 현대카드 디자인 라이브러리, 국립중앙박물관 '사유의 방', 삼일빌딩 리노베이션, 설화수의 집(가회동 두 집); 2000년 설립"
    },
    {
      "id": "wise",
      "name": "와이즈건축사사무소",
      "short_name": "와이즈건축",
      "aliases": [
        "와이즈",
        "와이즈건축",
        "WISE",
        "WISE Architecture",
        "wisearchitecture"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.wisearchitecture.com",
      "notice_title": "[와이즈건축 - 신입사원 및 디자인인턴을 모집합니다]",
      "notice_year": "2025년 시즌 채용 (2025년 9~10월 접수); 2026-02 디자인인턴 공고 별도",
      "notice_period": "2025-09-10 ~ 2025-10-10 18:00",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTIzNDg%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-10-10 18:00) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 2026-02-06~02-25 디자인인턴 공고(청년디자이너 인턴십)도 확인됨.",
      "official_notice_url": "https://www.wisearchitecture.com",
      "career_home_url": "https://www.wisearchitecture.com",
      "recruit_season": "9월 초~10월 초 (2025-09-10~10-10 확인) + 2월 중순 디자인인턴(2026-02-06~02-25)",
      "stages": [
        "1차 전형: 서류 및 포트폴리오 심사(이메일)",
        "2차 전형: 인터뷰(대상자 전화 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 최대 20MB 이내)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "이메일 제목 [신입지원] ㅇㅇㅇ / [인턴지원] ㅇㅇㅇ; 포트폴리오 외 서류는 PDF 하나로 묶어 제출",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — job@wisearchitecture.com (이메일 제목에 신입/인턴 표기; 포트폴리오 외 서류는 PDF 하나로 제출)",
      "required_docs": [
        "이력서(서식 자유)",
        "포트폴리오(PDF, 최대 20MB)",
        "그 외 자기소개 자료(인터뷰 대상자에 한함)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "공동작업의 경우 본인 작업 내용을 명기해야 함(공모전 작품 수록 전용 규정은 미명시).",
      "checklist": [
        "포트폴리오 PDF 최대 20MB 이내, 공동작업은 본인 작업 내용 명기",
        "이메일 제목 [신입지원] 이름 / [인턴지원] 이름 → job@wisearchitecture.com",
        "포트폴리오 외 서류는 PDF 하나로 묶어 제출",
        "사용 가능 프로그램 명기(3D 능숙자 우대), 연락처·이메일 기재",
        "2025-09-10~10-10 18:00 접수 → 1차 서류·포트폴리오 → 2차 인터뷰(전화 개별 통보)"
      ],
      "notes": "대표 장영철·전숙희(2008년 개소, SPACE 2025 공고 대표자 표기 전숙희). 2026-02-06~02-25 디자인인턴 공고(2026년 청년디자이너 인턴십 참여기업, 인턴 4~6개월)도 확인됨. 근무지 서울 성동구 무수막18길 10(Y하우스).",
      "spec_basis": "와이즈건축 신입사원 및 디자인인턴 모집공고(월간 SPACE 게재, 2025-09-10~10-10) + 2026-02 디자인인턴 공고",
      "source_urls": [
        {
          "label": "월간 SPACE 와이즈건축 신입사원 및 디자인인턴 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTIzNDg%3D"
        },
        {
          "label": "월간 SPACE 와이즈건축 2026 디자인인턴 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTI4NzE%3D"
        },
        {
          "label": "와이즈건축 공식 홈페이지",
          "url": "https://www.wisearchitecture.com"
        }
      ],
      "notable_info": "대표 건축가 장영철·전숙희 — Y하우스, 전쟁과 여성인권 박물관, 아산나눔재단, 노무현시민센터, 이화여대 웰컴센터; 2011 젊은건축가상"
    },
    {
      "id": "djharch",
      "name": "(주)황두진건축사사무소",
      "short_name": "황두진건축",
      "aliases": [
        "황두진",
        "황두진건축",
        "DJHA",
        "Doojin Hwang Architects",
        "djharch"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://djharch.com",
      "notice_title": "2024 하반기 황두진건축사사무소 신입사원 모집",
      "notice_year": "2024년 하반기 공고 (2024년 8월 접수) — 2025 상반기 신입 선발 완료 공지(2025-06-01)",
      "notice_period": "2024-08-13 ~ 2024-08-25 23:59",
      "notice_2026_url": "https://djharch.com/home/2024-djha-recruit/",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2024-08-25 23:59) · 자사 홈페이지 news에 공고문 열람 가능. 2025-06-01 '2025 상반기 신입사원 선발 완료' 공지 확인(공고문은 미확인).",
      "official_notice_url": "https://djharch.com/home/2024-djha-recruit/",
      "career_home_url": "https://djharch.com/home/news/",
      "recruit_season": "8월 하순 (2024-08-13~08-25 확인) — 상·하반기 수시 공고 이력(2022 상반기 4월, 2021 하반기 10월)",
      "stages": [
        "1차 전형: 서류심사(자사 입사지원양식 2페이지·1개 PDF)",
        "2차 전형: 면접심사·실기시험(포트폴리오·지도교수 추천서 필수 지참, 실기 과제는 당일 공지)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (1차는 자사 입사지원양식 2페이지, 포트폴리오는 2차 전형 지참용)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF (1차 서류 1개 PDF)",
      "cover_rule": "미명시",
      "filename_rule": "1차 서류 파일명 '2024신입_○○○(성명)'",
      "blind_eval": true,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — djharch@djharch.com (1차 서류는 자사 입사지원양식 2페이지를 1개 PDF로 제출, 파일명 2024신입_성명)",
      "required_docs": [
        "입사지원양식 2페이지(홈페이지 다운로드, 연락처 필수, 성별·출신 학교 등 기재 절대 금지)",
        "2차 전형: 포트폴리오(필수), 지도교수 추천서(필수), 자격증 등 자기소개 자료"
      ],
      "language_score": "미명시 (한국어 능숙한 외국 국적자 지원 환영)",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (2차 전형 시 자격증 등 지참)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "포트폴리오는 2차 전형(면접·실기)에서 필수 지참. 1차 서류는 성별·출신 학교 등 기재를 금지하는 블라인드 규정. 공모전 작품 수록 전용 규정은 미명시.",
      "checklist": [
        "1차 서류: 자사 입사지원양식 2페이지를 1개 PDF로, 파일명 '2024신입_성명'",
        "1차 서류에는 성별·출신 학교 등 기재 절대 금지(블라인드)",
        "제출 이메일 djharch@djharch.com, 2024-08-13~08-25 23:59",
        "2차 전형: 포트폴리오(필수)·지도교수 추천서(필수) 지참, 실기 과제는 당일 공지",
        "2025-06-01 '2025 상반기 신입사원 선발 완료' 공지 확인 — 다음 공고는 홈페이지 news 확인"
      ],
      "notes": "대표 황두진(2000년 개업, 서울대·예일대, 미국건축사). 2024 하반기 공고는 1차 서류에 포트폴리오 없이 자사 양식만 제출하고 2차에서 포트폴리오 필수. 2025-06-01 '2025 상반기 신입사원 선발 완료' 공지(본문에 '2024 하반기'로 표기된 오류, 선발자 아나이스 로케). 근무지 서울 종로구 효자로7길 19 목련원.",
      "spec_basis": "2024 하반기 황두진건축사사무소 신입사원 모집(자사 홈페이지 news, 2024-08-13) + 2025 상반기 선발 완료 공지",
      "source_urls": [
        {
          "label": "황두진건축사사무소 2024 하반기 신입사원 모집(공식)",
          "url": "https://djharch.com/home/2024-djha-recruit/"
        },
        {
          "label": "황두진건축사사무소 news",
          "url": "https://djharch.com/home/news/"
        },
        {
          "label": "황두진건축사사무소 2025 상반기 신입사원 선발 완료",
          "url": "https://djharch.com/home/2025-%ec%83%81%eb%b0%98%ea%b8%b0-%ed%99%a9%eb%91%90%ec%a7%84%ea%b1%b4%ec%b6%95-%ec%8b%a0%ec%9e%85%ec%82%ac%ec%9b%90-%ec%84%a0%eb%b0%9c-%ec%99%84%eb%a3%8c/"
        }
      ],
      "notable_info": "대표 건축가 황두진 — 목련원, 캐슬 오브 스카이워커스, 북촌 한옥 무무헌·목경헌, 스톡홀름 동아시아박물관 한국관; '무지개떡 건축'",
      "portfolio_required_note": "1차 서류에는 포트폴리오 대신 자사 양식 제출, 2차 전형에서 포트폴리오 필수 지참"
    },
    {
      "id": "hyp",
      "name": "유현준앤파트너스건축사사무소",
      "short_name": "유현준앤파트너스(HYP)",
      "aliases": [
        "유현준",
        "유현준건축",
        "유현준건축사사무소",
        "유현준앤파트너스",
        "HYP",
        "Hyunjoon Yoo + Partners",
        "Hyunjoon Yoo Architects",
        "에이치와이피건축사사무소",
        "hyunjoonyoo"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://hyunjoonyoo.com",
      "notice_title": "2027 신입사원 공개채용 (HYP)",
      "notice_year": "2027년도 공채 (2026년 8~9월 접수)",
      "notice_period": "2026-08-24 ~ 2026-09-06",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM1Mzg%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-06) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "https://hyunjoonyoo.com/contact.html",
      "career_home_url": "https://hyunjoonyoo.com/contact.html",
      "recruit_season": "8월 말~9월 초 (2026-08-24~09-06 확인; 2025년도 8월 27일~9월 26일)",
      "stages": [
        "1차 서류심사(포트폴리오+이력서)",
        "2차 개별 인터뷰(서류 합격자 개별 통보 후 진행)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오+이력서 1개 PDF 파일, 100MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 100,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "포트폴리오+이력서를 1개의 PDF 파일로 제출",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — yoo@hyunjoonyoo.com (포트폴리오+이력서 1개 PDF 100MB 이하; 졸업(예정)증명서·수상 증빙은 해당자)",
      "required_docs": [
        "포트폴리오+이력서(1개 PDF, 100MB 이하)",
        "졸업(예정)증명서 및 수상 증빙자료(해당자)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격에 공모전 수상 요건 없음. '수상 증빙자료(해당자에 한함)'를 제출서류에 포함.",
      "portfolio_competition_rule": "미명시 (포트폴리오+이력서 1개 PDF 100MB 이하 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오+이력서를 1개 PDF 파일로, 100MB 이하",
        "이메일 접수 yoo@hyunjoonyoo.com (졸업(예정)증명서·수상 증빙은 해당자)",
        "제출기간 2026-08-24~09-06, 2027년 신입사원",
        "1차 서류심사 → 2차 개별 인터뷰(서류 합격자 개별 통보)",
        "수습기간 3개월, 문의 02-548-8508(내선 210)"
      ],
      "notes": "대표 유현준(홍익대 건축도시대학 교수), SPACE 공고 표기 대표자 전지영. 구 유현준건축사사무소 → 유현준앤파트너스 → 2026~2027 공고 '에이치와이피건축사사무소(HYP)'. 수습기간 3개월, 문의 02-548-8508(내선 210). 공식 홈페이지 contact에 'Job offer: Apply for Staff Position or Internship by yoo@hyunjoonyoo.com' 안내. 근무지 서울 강남구 도산대로54길 27.",
      "spec_basis": "2027 HYP(유현준앤파트너스) 신입사원 공개채용(월간 SPACE 게재, 2026-08-24~09-06) + 자사 contact 페이지",
      "source_urls": [
        {
          "label": "월간 SPACE 에이치와이피건축사사무소(HYP) 2027 신입사원 공개채용",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM1Mzg%3D"
        },
        {
          "label": "HYUNJOON YOO + PARTNERS 공식 contact(채용 안내)",
          "url": "https://hyunjoonyoo.com/contact.html"
        },
        {
          "label": "월간 SPACE 유현준앤파트너스 2026 신입사원 공개채용(참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTIzMDM%3D"
        }
      ],
      "notable_info": "대표 건축가 유현준 — 아페르 한강, 세종 산성교회, 압해읍 종합복지회관 'Void', 전주 첫 마중길; 저서 『도시는 무엇으로 사는가』·『어디서 살 것인가』"
    },
    {
      "id": "lifethings",
      "name": "(주)삶것건축사사무소",
      "short_name": "삶것",
      "aliases": [
        "삶것",
        "Lifethings",
        "LIFETHINGS",
        "lifethings"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://lifethings.in",
      "notice_title": "Lifethings/삶것 사람구함(27년 상반기 장기 인턴)",
      "notice_year": "2027년 상반기 장기 인턴 (2026년 12월 접수 중)",
      "notice_period": "2026-12-17 ~ 2026-12-31",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MTY%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-31 마감) · 월간 SPACE·OPENINGS 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://lifethings.in",
      "career_home_url": "http://lifethings.in",
      "recruit_season": "12월 중순~말 (2026-12-17~12-31 확인) — 2027년 상반기 장기 인턴(2027년 1~8월 근무)",
      "stages": [
        "서류 검토(포트폴리오·링크)",
        "개별 인터뷰(서류 검토 후 개별 연락)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 10MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 10,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — life@lifethings.in (포트폴리오 PDF 10MB 이하; 관련 인스타그램·유튜브·웹사이트 링크 첨부)",
      "required_docs": [
        "포트폴리오(PDF, 10MB 이하, 공동작업은 본인 역할 명확히 기재)",
        "작업 관련 인스타그램·유튜브·웹사이트 링크(있다면)",
        "힉스필드 활용 영상 링크(해당자)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "공동작업은 본인의 역할을 명확히 기재해야 함(공모전 작품 수록 전용 규정은 미명시). 2022년 신입 공고는 '공모·제안·사업성검토 작업은 포함하지 말 것, 실무작업은 1/4 이상 책임 참여분만' 규정.",
      "checklist": [
        "2027년 상반기 장기 인턴(2027-01~08, 계약직, 월 2,236,300원) — 컴퓨테이션·코딩 경험자 대상",
        "포트폴리오 PDF 10MB 이하 → life@lifethings.in, 공동작업은 본인 역할 명확히 기재",
        "작업 관련 인스타그램·유튜브·웹사이트 링크 첨부(힉스필드 영상 링크는 우대)",
        "접수 2026-12-17~12-31, 서류 검토 후 개별 인터뷰",
        "정규직 신입 공고는 2022년이 최신(학생 작품 필수 포함)"
      ],
      "notes": "대표 김지연(SPACE 표기), 설립자 양수인. 최신 공고는 2027년 상반기 장기 인턴(계약직, 2027-01~08, 월 2,236,300원)으로 컴퓨테이션·코딩 경험자 대상. 정규직 신입 공고는 2022년이 최신(포트폴리오 PDF 10MB 이하·학생 작품 필수·공모/제안/사업성검토 작업 제외·실무작업은 1/4 이상 책임 참여분만 포함·본인 역할 명확 표기). 근무지 서울 마포구 토정로9길 2 3층(상수동).",
      "spec_basis": "Lifethings/삶것 2027년 상반기 장기 인턴 공고(월간 SPACE 2026-12-17~12-31, OPENINGS 1412) + 2022년 신입 공고",
      "source_urls": [
        {
          "label": "월간 SPACE Lifethings/삶것 사람구함(27년 상반기 장기 인턴)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MTY%3D"
        },
        {
          "label": "OPENINGS (주)삶것건축사사무소 인턴 채용",
          "url": "https://openings.kr/jobs/1412"
        },
        {
          "label": "삶것 공식 홈페이지",
          "url": "http://lifethings.in"
        },
        {
          "label": "월간 SPACE 삶것 2022 신입·인턴 공고(참고)",
          "url": "https://vmspace.com/eng/job/job_view.html?base_seq=OTA2Mw%3D%3D"
        }
      ],
      "notable_info": "대표 건축가 양수인·김지연 — 헬리녹스 크리에이티브 센터 부산, 컬쳐랜드 사옥, PKM 갤러리, 코스모 40; 2017 MoMA·MMCA 젊은 건축가 프로그램 우승"
    },
    {
      "id": "fhhh",
      "name": "푸하하하프렌즈",
      "short_name": "푸하하하프렌즈",
      "aliases": [
        "푸하하하",
        "FHHH",
        "FHHH Friends",
        "FHHH friends",
        "푸하하하건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://fhhhfriends.com",
      "notice_title": "2026 신입사원모집",
      "notice_year": "2026년도 신입사원 모집 (2025년 9월 접수, 2026-01-02 입사)",
      "notice_period": "2025-09-10 10:00 ~ 23:59",
      "notice_2026_url": "https://fhhhfriends.com/2026-%E1%84%89%E1%85%B5%E1%86%AB%E1%84%8B%E1%85%B5%E1%86%B8%E1%84%89%E1%85%A1%E1%84%8B%E1%85%AF%E1%86%AB%E1%84%86%E1%85%A9%E1%84%8C%E1%85%B5%E1%86%B8",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2025-09-10 23:59) · 자사 홈페이지에 공고문 열람 가능.",
      "official_notice_url": "https://fhhhfriends.com/2026-%E1%84%89%E1%85%B5%E1%86%AB%E1%84%8B%E1%85%B5%E1%86%B8%E1%84%89%E1%85%A1%E1%84%8B%E1%85%AF%E1%86%AB%E1%84%86%E1%85%A9%E1%84%8C%E1%85%B5%E1%86%B8",
      "career_home_url": "https://fhhhfriends.com/news",
      "recruit_season": "9월 초 하루 접수 (2025-09-10 확인, 2026-01-02 입사) — 가을 모집 중심, 2024년 봄 모집도 있었음",
      "stages": [
        "1차 전형: 서류 및 포트폴리오 심사(2025-09-17 발표)",
        "2차 전형: 면접(2025-09-24)",
        "최종 발표(2025년 9월 중, 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 100MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 100,
      "dpi_min": null,
      "file_format": "PDF (zip 압축 제출)",
      "cover_rule": "미명시",
      "filename_rule": "제출서류를 zip으로 압축해 파일명 '전화번호.zip' (예: 010.1234.5897.zip)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — fhhh.recruit@gmail.com (모든 서류를 zip 압축, 파일명 전화번호.zip; 문의 fhhhs@naver.com)",
      "required_docs": [
        "포트폴리오(PDF, 100MB 이하)",
        "푸하하하프렌즈 입사지원서 v.2.6(지정 양식, dropbox 다운로드)",
        "졸업(예정)증명서",
        "성적증명서"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF 100MB 이하 — 공모전 작품 수록·역할 표기 전용 규정 없음). 디자인플러스 2025 인터뷰에서 공동작업의 역할 구분을 위해 포트폴리오와 함께 건축 관련 자유주제 에세이를 받는다고 소개(2026 공고문에는 에세이 항목 미표기).",
      "checklist": [
        "2026 신입 — 2025-09-10 10:00~23:59 하루 접수, 2026-01-02 입사",
        "포트폴리오 PDF 100MB 이하 + 입사지원서 v.2.6(지정 양식) + 졸업(예정)증명서 + 성적증명서",
        "모든 서류를 zip 압축, 파일명 '전화번호.zip' → fhhh.recruit@gmail.com",
        "1차 서류·포트폴리오(09-17) → 2차 면접(09-24) → 최종 발표(2025년 9월 중)",
        "문의는 이메일 fhhhs@naver.com"
      ],
      "notes": "공동 대표 윤한진·한승재·한양규(2013년 설립). 2026 신입은 2025-09-10 하루 접수·2026-01-02 입사. 2025 디자인플러스 인터뷰에서 공동작업의 역할 구분을 위해 포트폴리오와 함께 건축 관련 자유주제 에세이를 받는다고 소개(2026 공고문에는 에세이 항목 미표기). 2023 공고는 79명 지원 중 2차 전형 4명 선정.",
      "spec_basis": "푸하하하프렌즈 2026 신입사원모집(자사 홈페이지 공고, 2025-09-10 접수)",
      "source_urls": [
        {
          "label": "FHHH 2026 신입사원모집(공식)",
          "url": "https://fhhhfriends.com/2026-%E1%84%89%E1%85%B5%E1%86%AB%E1%84%8B%E1%85%B5%E1%86%B8%E1%84%89%E1%85%A1%E1%84%8B%E1%85%AF%E1%86%AB%E1%84%86%E1%85%A9%E1%84%8C%E1%85%B5%E1%86%B8"
        },
        {
          "label": "FHHH NEWS",
          "url": "https://fhhhfriends.com/news"
        },
        {
          "label": "디자인플러스 푸하하하 프렌즈 인터뷰(2025)",
          "url": "https://design.co.kr/article/133069/"
        }
      ],
      "notable_info": "공동 대표 윤한진·한승재·한양규 — 하이브 신사옥, 디스이즈네버댓 사옥(2025 서울시 건축상 대상), 성수연방, 오르오르; 2019 젊은건축가상"
    },
    {
      "id": "archium",
      "name": "(주)건축사사무소 아르키움",
      "short_name": "아르키움",
      "aliases": [
        "아르키움",
        "archium",
        "Archium",
        "ARCHIUM"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.archium.co.kr",
      "notice_title": "아르키움 인턴/신입/경력 모집",
      "notice_year": "2025년 시즌 채용 (2025년 3월 접수)",
      "notice_period": "2025-03-11 ~ 2025-03-23",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTE4MzM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-03-23) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://www.archium.co.kr",
      "career_home_url": "http://www.archium.co.kr",
      "recruit_season": "3월 중순 (2025-03-11~03-23 확인)",
      "stages": [
        "1차: 서류 및 포트폴리오 심사",
        "2차: 면접(개별 연락 후 일정 조율)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 30MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 30,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "모든 자료를 zip 압축, 파일명 '지원분야_본인이름_전화번호.zip' (예: 신입_김인철_01012341234.zip)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — archium1986@naver.com (모든 자료 zip 압축, 파일명 지원분야_이름_전화번호.zip)",
      "required_docs": [
        "포트폴리오(PDF, 30MB 이하)",
        "입사지원서(자기소개 대신 건축에 관한 자유 주제, A4 2장 이내)",
        "졸업증명서",
        "성적증명서(신입)",
        "각종 공모전 수상 증빙자료"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (공모전 수상 증빙자료 첨부)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "'각종 공모전 수상 증빙자료'를 제출서류에 포함하도록 안내(지원자격·우대 문구는 아님).",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF 30MB 이하 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오 PDF 30MB 이하",
        "입사지원서는 자기소개 대신 건축에 관한 자유 주제, A4 2장 이내",
        "모든 자료를 zip 압축, 파일명 '지원분야_이름_전화번호.zip' → archium1986@naver.com",
        "졸업증명서·성적증명서(신입)·공모전 수상 증빙자료 첨부",
        "1차 서류·포트폴리오 → 개별 연락 후 면접, 전화 문의 없이 이메일만"
      ],
      "notes": "대표 김인철(홍익대·국민대 대학원, 중앙대 교수 역임, 부산광역시 총괄건축가). 2022년 공고에서는 파일명 '본인이름_전화번호.zip'. 전화 문의 없이 이메일만. 근무지 서울 성동구 상원12길 21 6층(성수동1가).",
      "spec_basis": "아르키움 인턴/신입/경력 모집(월간 SPACE 게재, 2025-03-11~03-23)",
      "source_urls": [
        {
          "label": "월간 SPACE 아르키움 인턴/신입/경력 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTE4MzM%3D"
        },
        {
          "label": "아르키움 공식 홈페이지",
          "url": "http://www.archium.co.kr"
        }
      ],
      "notable_info": "대표 건축가 김인철 — 김옥길기념관, 웅진씽크빅 사옥, 어반 하이브, 호수로 가는 집, 캄보디아 바탐방 교당"
    },
    {
      "id": "leeon",
      "name": "(주)건축사사무소 리옹",
      "short_name": "리옹",
      "aliases": [
        "리옹",
        "아뜰리에 리옹 서울",
        "아뜰리에리옹서울",
        "Ateliers Lion Seoul",
        "LEEON Architects",
        "LEEON",
        "leeonarchitects"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://leeonarchitects.com",
      "notice_title": "㈜건축사사무소리옹 신입사원 채용",
      "notice_year": "2026년 시즌 채용 (2026년 9월 접수)",
      "notice_period": "2026-09-07 00:00 ~ 2026-09-10 23:59",
      "notice_2026_url": "https://openings.kr/jobs/1917",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-10 23:59) · OPENINGS 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "https://leeonarchitects.com",
      "career_home_url": "https://leeonarchitects.com",
      "recruit_season": "9월 초 4일간 (2026-09-07~09-10 확인), 입사 예정일 11월 2일 이후",
      "stages": [
        "1차 서류심사(2026-09-16 결과 발표)",
        "2차 면접(2026-09-21~22)",
        "최종 결과 발표(2026-09-29)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 자유 형식)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "이메일 제목에 기재(OPENINGS 미러에서 형식 마스킹)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — OPENINGS 미러에서 주소 마스킹(공식 공고문 확인 필요; 2021년 공고 기준 info@leeonarchitects.com). 면접 시 자신을 소개할 수 있는 자료 자유 지참",
      "required_docs": [
        "이력서",
        "간단한 자기소개서",
        "성적증명서",
        "포트폴리오(PDF)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF, 자유로운 형식 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "신입사원 — 2026-09-07 00:00~09-10 23:59 4일간만 접수",
        "제출: 이력서, 간단한 자기소개서, 성적증명서, 포트폴리오(PDF) — 자유 형식",
        "이메일 접수(주소는 OPENINGS 미러에서 마스킹, 공식 공고문 확인 필요)",
        "서류 결과 2026-09-16 → 면접 2026-09-21~22 → 최종 결과 2026-09-29 → 입사 11월 2일 이후",
        "면접 시 자신을 소개할 수 있는 자료 자유 지참"
      ],
      "notes": "대표 이소진(DPLG 프랑스 국가공인 건축사·대한민국 건축사). 2007년 '아뜰리에 리옹 서울(Ateliers Lion Seoul)'로 설립, 현재 상호 (주)건축사사무소 리옹(LEEON Architects). OPENINGS 미러에서 이메일이 마스킹되어 있고, 2021년 SPACE 공고 기준 info@leeonarchitects.com(제출 전 재확인 필요). 근무지 서울 마포구 독막로 33 3층(합정동).",
      "spec_basis": "건축사사무소 리옹 신입사원 채용 공고(OPENINGS 1917, 2026-09-07~09-10)",
      "source_urls": [
        {
          "label": "OPENINGS 건축사사무소 리옹 신입사원 채용(마감)",
          "url": "https://openings.kr/jobs/1917"
        },
        {
          "label": "LEEON Architects 공식 홈페이지 about",
          "url": "https://leeonarchitects.com/about"
        },
        {
          "label": "월간 SPACE 건축사사무소 리옹 공고(2021, 이메일 참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=NDI0Mw%3D%3D"
        }
      ],
      "notable_info": "대표 건축가 이소진 — 윤동주문학관(2014 서울시 건축상 대상), 강감찬 도시농업센터, 배봉산·삼청공원 숲속도서관; 건축+도시설계"
    },
    {
      "id": "nameless",
      "name": "네임리스건축사사무소",
      "short_name": "네임리스건축",
      "aliases": [
        "네임리스",
        "네임리스건축",
        "NAMELESS",
        "NAMELESS Architecture",
        "namelessarchitecture"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.namelessarchitecture.com",
      "notice_title": "신입사원, 경력사원 수시모집 (공식 홈페이지 Contact 안내)",
      "notice_year": "상시 모집 (2026-12-19 확인)",
      "notice_period": "상시 (Ongoing)",
      "notice_2026_url": "http://namelessarchitecture.com/nameless/contact.html",
      "notice_link_type": "direct_official",
      "notice_status": "공식 홈페이지 Contact에 '신입사원, 경력사원 수시모집' 안내 · 상시 접수.",
      "official_notice_url": "http://namelessarchitecture.com/nameless/contact.html",
      "career_home_url": "http://namelessarchitecture.com/nameless/contact.html",
      "recruit_season": "상시 채용 (공식 홈페이지 Contact 안내)",
      "stages": [
        "이메일 서류 접수(이력서·포트폴리오)",
        "서류 검토 후 개별 연락(상세 전형 미명시)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오 10MB 이내)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 10,
      "dpi_min": null,
      "file_format": "미명시 (이메일 첨부)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": false,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — namelessarchitecture@gmail.com (이력서, 포트폴리오 10MB 이내 이메일 접수)",
      "required_docs": [
        "이력서",
        "포트폴리오(10MB 이내)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공식 홈페이지 채용 안내에 공모전 수상 관련 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 10MB 이내 이메일 접수 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "상시 채용 — 신입사원·경력사원 수시모집",
        "이력서·포트폴리오를 10MB 이내로 이메일 접수 → namelessarchitecture@gmail.com",
        "전형 단계·파일 형식 등 상세 내용은 공식 홈페이지에 없어 이메일 문의 필요",
        "2단계·PT 등 추가 전형 여부는 공고문에 명시되지 않음"
      ],
      "notes": "공동 대표 나은중·유소래·이창수. 2010년 뉴욕 개소 후 서울로 확장. 전형 단계·파일 형식 등 상세 내용은 공식 홈페이지에 없어 이메일 문의 필요(2단계·PT 여부 미명시). 근무지 서울 중랑구 망우로 214 우도빌딩 6층.",
      "spec_basis": "NAMELESS 공식 홈페이지 Contact 채용 안내(상시) + About",
      "source_urls": [
        {
          "label": "NAMELESS contact(수시모집 안내)",
          "url": "http://namelessarchitecture.com/nameless/contact.html"
        },
        {
          "label": "NAMELESS about",
          "url": "http://www.namelessarchitecture.com/nameless/about.html"
        }
      ],
      "notable_info": "공동 대표 나은중·유소래·이창수 — S 라이브러리, 다이얼로그, 자라나는 숲, 달빛노들; 2011 미국건축연맹 젊은건축가상·2017 오늘의 젊은예술가상"
    },
    {
      "id": "studioheech",
      "name": "주건축사사무소 스튜디오 히치",
      "short_name": "스튜디오 히치",
      "aliases": [
        "스튜디오 히치",
        "스튜디오히치",
        "STUDIO HEECH",
        "Studio Heech",
        "studioheech"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.studioheech.com",
      "notice_title": "주건축사사무소 스튜디오히치 경력 채용공고 (2-4년차)",
      "notice_year": "2026년 시즌 채용 (2026년 12월 접수) — 자사 Work with Us 페이지 상시 안내 병행",
      "notice_period": "2026-12-14 ~ 2026-12-22",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MDM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-22 마감) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 자사 Work with Us 페이지 상시 안내.",
      "official_notice_url": "https://www.studioheech.com/index.php/practice/work-with-us/",
      "career_home_url": "https://www.studioheech.com/index.php/practice/work-with-us/",
      "recruit_season": "수시 (2026-12-14~12-22 공고 확인; 자사 페이지 상시 안내)",
      "stages": [
        "서류 검토(이력서 CV·워크샘플·커버레터)",
        "검토 후 개별 연락(면접 등 상세 일정 미명시)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (워크샘플·포트폴리오 10MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 10,
      "dpi_min": null,
      "file_format": "미명시 (이메일 첨부)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — jobs@studioheech.com (이력서 CV·워크샘플·커버레터; 메일 용량 10MB 이하)",
      "required_docs": [
        "이력서(CV)",
        "워크샘플/포트폴리오(10MB 이하)",
        "커버레터(자기소개)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (워크샘플·포트폴리오 10MB 이하 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "2026 공고는 경력 2-4년차 대상 — 자사 Work with Us 페이지는 '신입 및 경력 인재' 상시 안내",
        "제출: 이력서 CV, 워크샘플(포트폴리오), 커버레터 — 메일 용량 10MB 이하",
        "이메일 접수 jobs@studioheech.com (2026 공고 접수 12-14~12-22)",
        "문의 02-543-7919, 근무지 서울 용산구 한강대로62다길 11 2층",
        "검토 후 개별 연락(면접 등 상세 일정 미명시)"
      ],
      "notes": "대표 박희찬·최선우(2018년 설립, SPACE 2026 공고 표기 대표자 최선우·박희찬). 2026 공고는 경력 2-4년차 대상이나 자사 Work with Us 페이지는 '신입 및 경력 인재' 상시 모집 안내, 영어 안내(서울 근무 자격)도 병기. 건축·공간 실시설계 유경험자 우대. 근무지 서울 용산구 한강대로62다길 11 2층. 2026-12-21 재확인 시 모집기간이 12-22까지로 연장됐고(포털 모집분야 표기는 2-4년차 경력사원), 본문에는 경력 건축가 2-3년차로 적혀 있음.",
      "spec_basis": "스튜디오히치 경력 채용공고(월간 SPACE 게재, 2026-12-14~12-22) + 자사 Work with Us 페이지",
      "source_urls": [
        {
          "label": "월간 SPACE 스튜디오히치 경력 채용공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MDM%3D"
        },
        {
          "label": "STUDIO HEECH Work with Us(상시 안내)",
          "url": "https://www.studioheech.com/index.php/practice/work-with-us/"
        },
        {
          "label": "STUDIO HEECH 공식 홈페이지",
          "url": "https://www.studioheech.com"
        }
      ],
      "notable_info": "대표 건축가 박희찬 — 산양양조장, 제주 중문 포스리하우스, 2025 베니스비엔날레 한국관 <나무의 시간>, 서울어반핀볼머신; 2026 Architectural Record Design Vanguard"
    },
    {
      "id": "obba",
      "name": "OBBA",
      "short_name": "OBBA",
      "aliases": [
        "OBBA",
        "오비바",
        "Office for Beyond Boundaries Architecture",
        "o-bba"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.o-bba.com",
      "notice_title": "[OBBA] 신입 및 경력 사원 모집",
      "notice_year": "2025년 시즌 채용 (2025년 4~5월 접수, 2024-01-03 '채용완료시까지' 공고 이력)",
      "notice_period": "2025-04-21 ~ 2025-05-31",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTE5MzI%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-05-31) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 공고상 '접수 순서대로 심사, 채용시 모집 중단'.",
      "official_notice_url": "http://www.o-bba.com",
      "career_home_url": "http://www.o-bba.com",
      "recruit_season": "4월 하순~5월 말 (2025-04-21~05-31 확인); 2024-01-03~'채용완료시까지' 공고 이력",
      "stages": [
        "1차 서류심사(이력서·자기소개서·포트폴리오 PDF 이메일)",
        "2차 면접(서류 통과자 개별 공지)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF 파일)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — mailtoobba@gmail.com (이력서·자기소개서·포트폴리오 등 PDF)",
      "required_docs": [
        "이력서",
        "자기소개서",
        "포트폴리오(PDF) 등"
      ],
      "language_score": "미명시 (영어 능통자 우대)",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "2025 신입 및 경력 사원 — 접수 순서대로 심사, 채용 시 모집 중단",
        "제출: 이력서·자기소개서·포트폴리오 등 PDF → mailtoobba@gmail.com",
        "지원자격: 건축 관련 전공 4년제·5년제 대학/대학원 졸업 또는 졸업예정자",
        "우대: 각종 프로그램 활용, 운전 가능자, 영어 능통자, 주체적 프로젝트 참여",
        "1차 서류심사 → 2차 면접(1차 통과자 개별 공지)"
      ],
      "notes": "공동 대표 곽상준·이소정(2012년 설립). 우대: 운전 가능자, 영어 능통자, 각종 프로그램 활용 가능자, 주체적 프로젝트 참여. 근무지 서울 마포구 월드컵북로5길 29 3층(서교동).",
      "spec_basis": "OBBA 신입 및 경력 사원 모집(월간 SPACE 게재, 2025-04-21~05-31)",
      "source_urls": [
        {
          "label": "월간 SPACE [OBBA] 신입 및 경력 사원 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTE5MzI%3D"
        },
        {
          "label": "OBBA 공식 홈페이지",
          "url": "http://www.o-bba.com"
        }
      ],
      "notable_info": "공동 대표 곽상준·이소정 — The Vault House(하동), The Illusion, HWN HQ, Daehan Yeonhyang; 2026 C3KOREA 선정 한국 상위 30개 건축사무소 11위"
    },
    {
      "id": "bbkarchi",
      "name": "배병길도시건축연구소",
      "short_name": "배병길도시건축연구소",
      "aliases": [
        "배병길",
        "BBK ARCHI",
        "bbkarchi",
        "배병길 건축도시연구소",
        "배병길도시건축연구소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.bbkarchi.com",
      "notice_title": "배병길도시건축연구소 경력 및 신입 채용",
      "notice_year": "2026년 시즌 채용 (2026년 9월 접수, 충원 시까지)",
      "notice_period": "2026-09-08 ~ 충원 시까지",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM2MjQ%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 충원 시까지 접수(2026-09-08 게시) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://www.bbkarchi.com",
      "career_home_url": "http://www.bbkarchi.com",
      "recruit_season": "수시 — 2026-06-29·2026-08-13·2026-09-08 공고, 2026-11-11 경력 공고 게시(모두 충원 시까지)",
      "stages": [
        "1차 전형: 서류심사(이력서·포트폴리오 PDF 이메일)",
        "2차 전형: 개별면접(1차 합격자 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (Portfolio-PDF; 과거 공고 기준 20매 이내)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — bbkarchi@hanmail.net (이력서에 자기소개서·증명서 사본 포함, Portfolio PDF 첨부; 전화 문의 불가)",
      "required_docs": [
        "이력서(지원동기·자기소개서·성적·경력·수상 및 자격증 증명서 사본 포함)",
        "포트폴리오(PDF)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (특기: 건축사 자격증 소지·국내외 공모전 당선 유경험 특별우대)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "우대",
      "competition_rule_detail": "특기사항 — 건축사 자격증 소지, 국내외 공모전 당선 유경험 특별우대. 공통사항 — 공동주택 및 문화시설 공모전 당선 유경험 참가자.",
      "portfolio_competition_rule": "이력서에 수상 증명서 사본을 포함. 과거 공고 기준 '본인 작업 우선, 공동작업은 참여 부분 명기, PDF 20매 이내'(2026 공고에는 매수·역할 표기 문구 미명시).",
      "checklist": [
        "2026 채용 — 건축설계 및 도시디자인 신입·경력, 충원 시까지 접수",
        "이력서(지원동기·자기소개서·성적·경력·수상 및 자격증 증명서 사본 포함) + 포트폴리오 PDF",
        "이메일 bbkarchi@hanmail.net (전화 문의 불가, 결과 개별 통지 없음)",
        "건축사 자격증·국내외 공모전 당선 유경험자 특별우대",
        "1차 서류심사 → 2차 개별면접, 근무지 서울 종로구 자하문로4길 21-5 3층"
      ],
      "notes": "대표 배병길(김중업 제자, 한국건축가협회장·FIKA 대표회장·UIA 2017 세계건축대회 대회장 역임). 근무형태 정규직 및 계약직(최소 3개월). 2026-06-29·2026-08-13·2026-09-08 신입·경력 공고와 2026-11-11 경력 공고 모두 충원 시까지. 근무지 서울 종로구 자하문로4길 21-5 3층(경복궁역 도보 3분).",
      "spec_basis": "배병길도시건축연구소 경력 및 신입 채용(월간 SPACE 게재 2026-09-08~충원시) + 과거 공고(포트폴리오 20매 기준)",
      "source_urls": [
        {
          "label": "월간 SPACE 배병길도시건축연구소 경력 및 신입 채용",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM2MjQ%3D"
        },
        {
          "label": "월간 SPACE 배병길도시건축연구소 경력 및 신입 채용(2026-08-13)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM1NDk%3D"
        },
        {
          "label": "월간 SPACE 배병길도시건축연구소 경력 및 신입 채용(2026-06-29)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM0MTQ%3D"
        },
        {
          "label": "배병길도시건축연구소 공식 홈페이지",
          "url": "http://www.bbkarchi.com"
        }
      ],
      "notable_info": "대표 건축가 배병길 — 국제갤러리(1991, 한국 최초 해체주의 건축), 갤러리 현대, 학의재, 수도원 묵당, 김천역사문화박물관; '염치의 미학'"
    },
    {
      "id": "skm",
      "name": "에스케이엠건축사사무소",
      "short_name": "SKM Architects",
      "aliases": [
        "SKM",
        "SKM Architects",
        "skma",
        "에스케이엠",
        "에스케이엠건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.skma.com",
      "notice_title": "SKM Architects - 건축경력직 모집",
      "notice_year": "2026년 시즌 채용 (2026년 11~12월 접수) — 경력 5년 이상 대상; 신입 포함 공고는 2022년이 최신",
      "notice_period": "2026-11-27 ~ 2026-12-31",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM4NDY%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-31 마감) · 월간 SPACE·OPENINGS 채용공고(채용포털 미러)에서 열람 가능. 2026 공고는 건축설계 경력 5년 이상 경력직 대상(신입 포함 공고는 2022년이 최신).",
      "official_notice_url": "https://www.skma.com",
      "career_home_url": "https://www.skma.com",
      "recruit_season": "11월 말~12월 말 (2026-11-27~12-31 확인) — 건축설계 경력 5년 이상 수시채용",
      "stages": [
        "1차 전형: 서류 전형(이메일 접수)",
        "2차 전형: 면접 전형(포트폴리오 지참)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오 양식 제한 없음)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미명시",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — person@skma.com (원서는 이메일만 접수)",
      "required_docs": [
        "입사지원서 및 자기소개서",
        "포트폴리오(양식 제한 없음)",
        "졸업증명서 및 성적증명서(학부·대학원)",
        "입상증명서류(해당자)",
        "경력자는 프로젝트 담당 업무 명시",
        "지도교수 추천서"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (입상증명서류·지도교수 추천서 제출서류)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "'입상증명서류(해당자)'를 제출서류에 포함(지원자격·우대 문구는 아님).",
      "portfolio_competition_rule": "포트폴리오 양식 제한 없음. 경력자는 프로젝트의 담당 업무를 명시해야 함. 공모전 작품 수록 전용 규정은 미명시.",
      "checklist": [
        "2026 공고는 건축설계 경력 5년 이상 수시채용 — 신입 모집 아님(신입 포함 공고는 2022-06-13~06-30)",
        "제출: 입사지원서·자기소개서, 포트폴리오(양식 제한 없음), 졸업·성적증명서, 입상증명서류(해당자)",
        "경력자는 프로젝트 담당 업무 명시, 지도교수 추천서 제출",
        "이메일 접수 person@skma.com, 2026-11-27~12-31",
        "1차 서류 전형 → 2차 면접 전형(포트폴리오 지참)"
      ],
      "notes": "대표 민성진(1964년생, USC·하버드 GSD, 1995년 설립). 2026 공고는 건축설계 경력 5년 이상 수시채용으로 신입 모집이 아님. 최근 확인된 신입 포함 공고는 2022-06-13~06-30(신입 00명, 포트폴리오 양식 제한 없음, person@skma.com). 메인 툴 CAD/RHINO/SketchUp/Adobe/LUMION/Enscape. 근무지 서울 강남구 삼성로122길 33 SKM빌딩 1층.",
      "spec_basis": "SKM Architects 건축경력직 모집(월간 SPACE 2026-11-27~12-31, OPENINGS 3682·3683) + 2022년 신입 공고(참고)",
      "source_urls": [
        {
          "label": "월간 SPACE SKM Architects 건축경력직 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM4NDY%3D"
        },
        {
          "label": "OPENINGS SKM Architects 채용(신입 카테고리, 본문은 경력 5년 이상)",
          "url": "https://openings.kr/jobs/3682"
        },
        {
          "label": "SKM Architects 공식 홈페이지",
          "url": "https://www.skma.com"
        },
        {
          "label": "월간 SPACE SKM ARCHITECTS 2022 신입·경력 모집(참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=ODU5Ng%3D%3D"
        }
      ],
      "notable_info": "대표 건축가 민성진 — 빌리지 드 아난티, 클레이아크 김해미술관, 아난티 코브, SK본사 리노베이션, 준오아카데미; 1995년 설립",
      "portfolio_required_note": "2026 공고는 경력 5년 이상 대상 — 신입 포함 공고는 2022-06-13~06-30"
    },
    {
      "id": "acolab",
      "name": "(주)에이코랩건축사사무소",
      "short_name": "에이코랩",
      "aliases": [
        "에이코랩",
        "a.co.lab",
        "acolab",
        "A.CO.LAB",
        "a-co-lab",
        "Acolabb",
        "에이코랩건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.acolab.co.kr/",
      "notice_title": "에이코랩과 함께 할 젊은 건축가를 찾습니다! (상시 모집)",
      "notice_year": "상시 모집 (2026-12-19 확인)",
      "notice_period": "상시 (수시 모집)",
      "notice_2026_url": "https://acolab.co.kr/Information",
      "notice_link_type": "direct_official",
      "notice_status": "공식 홈페이지 Information의 [Job] 코너에 상시 모집 게시 · 수시 모집(2026-12-19 확인).",
      "official_notice_url": "https://acolab.co.kr/Information",
      "career_home_url": "https://acolab.co.kr/Information",
      "recruit_season": "수시 모집 (공식 홈페이지 [Job] 상시 게시)",
      "stages": [
        "1차: 서류 검토 (CV·포트폴리오)",
        "2차: 대면 면접 (개별 연락, 필요 시 작업물 지참 가능)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (CV·포트폴리오 자유 양식, 30MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 30,
      "dpi_min": null,
      "file_format": "자유 양식 (CV·포트폴리오, 30MB 이하)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — acolab@acolab.co.kr (CV·포트폴리오, 자유 양식, 30MB 이하)",
      "required_docs": [
        "CV (자유 양식)",
        "포트폴리오 (자유 양식, 30MB 이하)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (CV·포트폴리오 자유 양식, 30MB 이하 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "상시 모집 — 대상: 신입 / 경력 / 인턴 (대졸 이상, 인턴은 건축과 4~5년제 재학생)",
        "제출: CV(자유 양식) + 포트폴리오(자유 양식, 30MB 이하) → acolab@acolab.co.kr",
        "근무: 월~금 09:00~18:00 (습관성 야근 없음), 건축사 실무수련 신고·관리, 건설기술인 최초 교육비 지원, 4대 보험",
        "급여: 1~3년차 연봉 테이블 기준, 4년차 이상 협상, 인턴 내규",
        "전형: 1차 서류 검토 → 2차 대면 면접 (개별 연락, 필요 시 작업물 지참 가능)"
      ],
      "notes": "2013년 설립. 대표 건축가 정이삭·홍진표. 'a.co.lab'은 architecture collaboratory(건축 협동 연구소)의 약자. 2025 대한민국 젊은건축가상 수상, 2016 제15회 베니스 비엔날레 국제건축전 한국관 대표 작가. 근무지 서울 서대문구 연희동 132-25 웰컴센터 2층, 02-2272-7999. 과거 공고(2021~2023)는 접수 기간이 정해진 정기 공고였고, 2026-12-19 확인 기준 공식 홈페이지에는 '[Job] 상시 모집'으로 게시되어 있음.",
      "spec_basis": "에이코랩 공식 홈페이지 Information [Job] (상시 모집, 2026-12-19 확인)",
      "source_urls": [
        {
          "label": "에이코랩 공식 홈페이지 Information ([Job] 상시 모집)",
          "url": "https://acolab.co.kr/Information"
        },
        {
          "label": "에이코랩 공식 홈페이지",
          "url": "https://www.acolab.co.kr/"
        },
        {
          "label": "월간 SPACE 에이코랩 2022 신입/경력 공고(참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=OTI3Nw%3D%3D"
        }
      ],
      "notable_info": "대표 건축가 정이삭·홍진표 (2013년 설립) — 색동집, 아까시 집, 녹색 박공집, 부천 폴리크롬, 검은지도(우란문화재단), 나머지 유산; '나머지론(Rest-ism)'; 2025 대한민국 젊은건축가상, 2016 베니스 비엔날레 한국관 대표 작가"
    },
    {
      "id": "boundless",
      "name": "(주)경계없는작업실건축사사무소",
      "short_name": "경계없는작업실",
      "aliases": [
        "경계없는작업실",
        "BOUNDLESS",
        "Boundless",
        "Boundless Architects",
        "boundless",
        "B-Workshop",
        "Borderless Workshop"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.boundless.kr/",
      "notice_title": "경계없는작업실 건축설계 경력직 채용 (건축설계직, 관련 경력 3년 이상)",
      "notice_year": "2025년 시즌 채용 (2025년 1~2월 접수)",
      "notice_period": "2025-01-10 ~ 2025-02-25",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTA3ODY%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-02-25) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 2024~2026년 공고 중 최신은 2025년 경력직(경력 3년 이상) 공고이며, 2026-12-19 현재 신규 공고는 확인되지 않음.",
      "official_notice_url": "https://www.boundless.kr/about",
      "career_home_url": "https://www.boundless.kr/contact",
      "recruit_season": "1월 중순~2월 하순 (2025-01-10~02-25 확인) — 2025년 경력직 공고",
      "stages": [
        "서류 검토",
        "1차 면접: 온라인 진행",
        "2차 면접: 오프라인 대면 면접 (참여자에게 소정의 면접비 지급)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·포트폴리오 PDF)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — partners@boundless.kr (2025 공고; 이력서·포트폴리오 PDF, 이전 연봉·희망 연봉 함께 명시)",
      "required_docs": [
        "이력서 (PDF)",
        "포트폴리오 (PDF)",
        "이전 연봉·희망 연봉 명시"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (이력서·포트폴리오 PDF 제출 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "2025 공고 최신 — 건축설계직 경력 3년 이상 (신규 공고는 2026-12-19 현재 미확인)",
        "이력서 + 포트폴리오 PDF → partners@boundless.kr (이전 연봉·희망 연봉 함께 명시)",
        "우대: 재료·시공·디테일 이해, BIM 능숙",
        "전형: 서류 검토 → 1차 온라인 면접 → 2차 오프라인 면접(면접비 지급)",
        "근무지: 서울 성동구 상원1길 26 서울숲A타워 208호 (2026-12-19 공식 홈페이지 Contact 기준)"
      ],
      "notes": "2013년 설립. 대표 문주호(서울대 건축학과 출신), 파트너 이동민(공식 홈페이지 Partners). 2018 젊은건축가상, 2023 한국건축문화대상 대통령상·서울특별시 건축상 최우수상. 공식 홈페이지 연락처 a@boundless.kr / 02-6929-2888. 2025 공고상 주소는 성동구 왕십리로 38(홍성빌딩) 3층, 담당 이동민(recruit@boundless.kr)이었음.",
      "spec_basis": "경계없는작업실 건축설계 경력직 채용(월간 SPACE 게재, 2025-01-10~02-25) + 공식 홈페이지 Contact",
      "source_urls": [
        {
          "label": "월간 SPACE 경계없는작업실 경력직 건축설계직 채용(2025)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTA3ODY%3D"
        },
        {
          "label": "경계없는작업실 공식 홈페이지",
          "url": "https://www.boundless.kr/"
        },
        {
          "label": "경계없는작업실 About",
          "url": "https://www.boundless.kr/about"
        },
        {
          "label": "경계없는작업실 Contact",
          "url": "https://www.boundless.kr/contact"
        }
      ],
      "notable_info": "대표 문주호 — 테트리스 하우스, 후암동 복합주거, 그린램프 라이브러리, 식물관 PH, OBELISK; 2018 젊은건축가상, 2023 한국건축문화대상 대통령상·서울시 건축상 최우수상"
    },
    {
      "id": "soa",
      "name": "건축사사무소에스오에이주식회사 (SoA, Society of Architecture)",
      "short_name": "SoA",
      "aliases": [
        "SoA",
        "에스오에이",
        "Society of Architecture",
        "소사이어티 오브 아키텍처",
        "soaseoul"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://societyofarchitecture.com/",
      "notice_title": "공고 미확인 (공식 홈페이지 Job 페이지에 게시된 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://societyofarchitecture.com/info/job/",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 Job 페이지(info/job)에 게시된 채용 공고 없음(2026-12-19 확인). 이메일 soa@soaaos.com / 02-6407-0559로 문의.",
      "official_notice_url": "https://societyofarchitecture.com/info/job/",
      "career_home_url": "https://societyofarchitecture.com/info/contacts/",
      "recruit_season": "미확인 (상시 공고 게시 없음, 2026-12-19 확인)",
      "stages": [
        "공고 미확인 — 공식 홈페이지 Contacts·이메일로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 Job 페이지 게시물 없음)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 공식 대표 이메일 soa@soaaos.com / 02-6407-0559 (공식 홈페이지 Contacts 기준, 2026-12-19 확인)",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 Job 페이지에 게시물 없음(2026-12-19)",
        "문의: soa@soaaos.com / 02-6407-0559",
        "사무실: 서울특별시 종로구 경희궁1길 33-12 (공식 Contacts 기준)",
        "공식 채널: societyofarchitecture.com, instagram.com/soaseoul"
      ],
      "notes": "2010년 설립. 공동 대표 강예린·이치훈. 통의동 브릭웰(2020 서울시 건축상 최우수상, 2023 한국건축역사학회 작품상), 지붕감각(2015 MMCA·현대카드·MoMA 젊은 건축가 프로그램 우승, 2016 Architectural Review Emerging Architecture Award 파이널리스트), 2023 베니스비엔날레 한국관 초청작가, 2015 젊은건축가상. 2023~2026년 서울 종로구 경희궁1길 33-12 오피스(OPENHOUSE SEOUL 2026 기준). 공식 홈페이지 Job 페이지(info/job)는 열려 있으나 2026-12-19 현재 게시된 공고 없음.",
      "spec_basis": "SoA 공식 홈페이지 Job·Contacts 페이지 (2026-12-19 확인, 게시된 채용 공고 없음)",
      "source_urls": [
        {
          "label": "SoA 공식 홈페이지 Job",
          "url": "https://societyofarchitecture.com/info/job/"
        },
        {
          "label": "SoA 공식 홈페이지 Contacts",
          "url": "https://societyofarchitecture.com/info/contacts/"
        },
        {
          "label": "SoA 공식 홈페이지 News",
          "url": "https://societyofarchitecture.com/news/"
        },
        {
          "label": "브리크매거진 SoA 프로필",
          "url": "https://magazine.brique.co/brq-architects/soa/"
        }
      ],
      "notable_info": "공동 대표 강예린·이치훈 (2010년 설립) — 통의동 브릭웰(2020 서울시 건축상 최우수상), 지붕감각, 성수 사일로, 파-브릭; 2023 베니스비엔날레 한국관 초청작가, 2015 젊은건축가상"
    },
    {
      "id": "gubo",
      "name": "구보건축사사무소 유한회사 (GUBO Architects)",
      "short_name": "구보건축",
      "aliases": [
        "구보건축",
        "GUBO",
        "GUBO Architects",
        "gubo",
        "구보건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://gubo.kr/",
      "notice_title": "구보건축 2026년 신입/경력사원 모집",
      "notice_year": "2026년도 신입/경력 모집 (2025년 10월 접수, 2026-01-02 근무 시작)",
      "notice_period": "2025-10-10 ~ 2025-10-20",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTI0MTM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-10-20) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 신입 1명·경력 1명 모집 공고.",
      "official_notice_url": "https://gubo.kr/news/",
      "career_home_url": "https://gubo.kr/news/",
      "recruit_season": "10월 중순 10일간 (2025-10-10~10-20 확인; 2024년 2025 신입 공고 10-21~10-31, 2023년 2024 신입 공고 10-09~10-15) — 매년 10월 신입 공고",
      "stages": [
        "1차 서류접수 (2025-10-10~10-20)",
        "2차 면접 (2025-10-31~11-05, 면접 대상자 개별 연락; 면접 대상이 아니면 이메일로 결과 회신)",
        "최종합격자 결정 (2025년 11월 중순) — 근무 시작 2026-01-02"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·자기소개서·포트폴리오를 PDF 1개 파일, 50MB 미만)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 50,
      "dpi_min": null,
      "file_format": "PDF (1개 파일)",
      "cover_rule": "미명시",
      "filename_rule": "'[신입 or 경력]지원년월일_이름' (예: [신입]2025_1012_홍길동)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — info@gubo.kr (이력서·자기소개서·포트폴리오 PDF 1개 파일, 50MB 미만)",
      "required_docs": [
        "이력서",
        "자기소개서",
        "포트폴리오 (PDF 1개 파일, 50MB 미만)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오를 이력서·자기소개서와 함께 PDF 1개 파일·50MB 미만으로 제출 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "모집부문: 건축설계 신입 1명 / 경력 1명 (경력 3년차 이상, 감리 경험 우대)",
        "이력서·자기소개서·포트폴리오를 PDF 1개 파일, 50MB 미만으로 → info@gubo.kr",
        "파일명 '[신입 or 경력]지원년월일_이름' (예: [신입]2025_1012_홍길동)",
        "일정: 접수 2025-10-10~10-20 → 면접 2025-10-31~11-05 → 합격 2025년 11월 중순 → 2026-01-02 근무 시작",
        "3개월 인턴십 후 정규직 전환 협의 (인턴 기간 급여 100% 지급), 유급연차 15일"
      ],
      "notes": "2015년 홍지학·조윤희 설립. 대표 조윤희(서울대·MIT 건축대학원, 한국건축사·미국건축사), 디자인협력파트너 홍지학(충남대 부교수). 2021 젊은건축가상, 2023 서울시 건축상 최우수상. 근무지 서울 용산구 청파로93길 42-1 서계동 2층, 02-6448-8098. 2024년(2025 신입) 공고도 동일한 PDF 50MB·'지원년월일_이름' 파일명 조건이었음.",
      "spec_basis": "구보건축 2026년 신입/경력사원 모집(월간 SPACE 게재, 2025-10-10~10-20)",
      "source_urls": [
        {
          "label": "월간 SPACE 구보건축 2026년 신입/경력사원 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTI0MTM%3D"
        },
        {
          "label": "구보건축 공식 홈페이지",
          "url": "https://gubo.kr/"
        },
        {
          "label": "구보건축 Office (대표·연락처)",
          "url": "https://gubo.kr/office/"
        },
        {
          "label": "구보건축 News",
          "url": "https://gubo.kr/news/"
        }
      ],
      "notable_info": "대표 조윤희·디자인협력파트너 홍지학 (2015년 설립) — 일죽 안전목욕탕(2024), 신트리공원 통합 실내놀이터, 서울소방추모공원, 연의생태학습관, 가진 집; 2021 젊은건축가상·2023 서울시 건축상 최우수상"
    },
    {
      "id": "mundoehoje",
      "name": "문도호제 (mundo e hoje)",
      "short_name": "문도호제",
      "aliases": [
        "문도호제",
        "mundo e hoje",
        "mundoehoje",
        "문도호제(文圖戶製)",
        "임태병"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.instagram.com/mundoehoje_oficial/",
      "notice_title": "공고 미확인 (1인 사무실 — 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://www.instagram.com/mundoehoje_oficial/",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 홈페이지 없이 인스타그램 @mundoehoje_oficial 운영, 채용 공고 확인 안 됨(2026-12-19). 이메일 mundoehoje.01@gmail.com / 010-4843-7364로 문의.",
      "official_notice_url": "https://www.instagram.com/mundoehoje_oficial/",
      "career_home_url": "https://www.instagram.com/mundoehoje_oficial/",
      "recruit_season": "미확인 (1인 사무실, 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 채널(인스타그램·이메일)로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 채널·연락처 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 대표 이메일 mundoehoje.01@gmail.com / 010-4843-7364 (인스타그램 @mundoehoje_oficial DM)",
      "required_docs": [
        "공고 미확인 (공식 채널·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 홈페이지 없음, 인스타그램 @mundoehoje_oficial 운영",
        "문의: mundoehoje.01@gmail.com / 010-4843-7364 (브리크매거진 2020 게재 연락처)",
        "1인 사무실 — 임태병 대표 (SPACE 2024 건축가의 아틀리에: 직원 수 1, 자율 출근제)",
        "사무실: 서울 은평구 응암동 '여인숙' 2층"
      ],
      "notes": "대표 건축가 임태병의 1인 사무실(2016년 독립). 공식 홈페이지 없이 인스타그램(@mundoehoje_oficial)으로 소식 안내. 2024년 SPACE 「건축가의 아틀리에」에 여인숙(응암동) 사무실 소개: 업력 2016.7~, 직원 수 1, 자율 출근제. 2025·2026 OPENHOUSE SEOUL(서울건축문화축제) 참여. 연락처는 브리크매거진 2020 게재 값으로 이후 변경 여부 미확인.",
      "spec_basis": "문도호제 공식 인스타그램 · 브리크매거진 프로필(2020) · 월간 SPACE 2024년 6월호 건축가의 아틀리에 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "문도호제 공식 인스타그램",
          "url": "https://www.instagram.com/mundoehoje_oficial/"
        },
        {
          "label": "브리크매거진 문도호제 프로필",
          "url": "https://magazine.brique.co/brq-architects/%EB%AC%B8%EB%8F%84%ED%98%B8%EC%A0%9C-mundo-e-hoje/"
        },
        {
          "label": "월간 SPACE 2024년 6월호 문도호제 | 건축가의 아틀리에",
          "url": "https://vmspace.com/project/project_view.html?base_seq=MzA2NQ%3D%3D"
        },
        {
          "label": "OPENHOUSE SEOUL 2026 문도호제",
          "url": "https://www.ohseoul.org/2026/posts/programs/cejbtwrh4lrd6vbaxgyav6r2"
        }
      ],
      "notable_info": "대표 건축가 임태병 (1인 사무실, 2016년 독립) — 여인숙, 풍년빌라, 해방촌 해방구, 이미집, 이천 SKMS 연구소, 메종 키티버니포니, A.P.C 홍대; '중간주거' 실험"
    },
    {
      "id": "studiostuckyi",
      "name": "스튜디오스투키 건축사사무소 (Studio Stuckyi)",
      "short_name": "스튜디오스투키",
      "aliases": [
        "스튜디오스투키",
        "스튜디오 스투키",
        "Studio Stuckyi",
        "stustu",
        "스투키"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://stustu.work/",
      "notice_title": "공고 미확인 (2인 스튜디오 — 공식 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://stustu.work/about",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 2인 스튜디오로 공식 채용 공고 없음(2026-12-19 확인). 이메일 studiostuckyi@gmail.com / 02-2276-1883 문의.",
      "official_notice_url": "https://stustu.work/about",
      "career_home_url": "https://stustu.work/about",
      "recruit_season": "미확인 (2인 스튜디오, 공식 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 홈페이지 Contact로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 홈페이지 Contact 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 대표 이메일 studiostuckyi@gmail.com / 02-2276-1883 (공식 홈페이지 About Contact)",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 2인 스튜디오(김선아·이수빈 공동대표), 공식 채용 공고 없음(2026-12-19)",
        "문의: studiostuckyi@gmail.com / 02-2276-1883",
        "사무실: 서울시 마포구 신수동 88-9, 5층 (공식 홈페이지 About 기준)",
        "2025 SPACE 「오늘의 건축가」에서 '언제가 될지 모르겠지만 인원을 늘릴 생각이 있기는 하다'고 언급"
      ],
      "notes": "2019년 설립. 공동대표 김선아·이수빈(건축 전공 동기). 건축설계·공간디자인·브랜딩과 함께 공간개발회사 '띵크오브미(THINKofME)' 운영. 2025 SPACE 「오늘의 건축가」(2025년 5월호, 통권 690호)에 '2인 스튜디오'로 소개됨. 공식 홈페이지 기준 주소는 서울시 마포구 신수동 88-9 5층, 2026-12-19 공공데이터 기준 주소는 서울 마포구 만리재로 14 1612호(참고).",
      "spec_basis": "스튜디오스투키 공식 홈페이지 About(Contact) · 월간 SPACE 2025년 5월호 오늘의 건축가 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "스튜디오스투키 공식 홈페이지 About",
          "url": "https://stustu.work/about"
        },
        {
          "label": "스튜디오스투키 공식 홈페이지",
          "url": "https://stustu.work/"
        },
        {
          "label": "월간 SPACE 2025년 5월호 [오늘의 건축가] 김선아, 이수빈",
          "url": "https://vmspace.com/report/report_view.html?base_seq=MzQxNg%3D%3D"
        }
      ],
      "notable_info": "공동 대표 김선아·이수빈 (2019년 설립) — 레이키스(망원동, 2022), 오키드(신수동, 2025), 동백동 단독주택(2022), 신당동 증축; 공간개발사 띵크오브미 운영"
    },
    {
      "id": "zeroton",
      "name": "제로투엔건축사사무소종합건설(주) (Zero to N)",
      "short_name": "제로투엔",
      "aliases": [
        "제로투엔",
        "Zero to N",
        "zero-to-n",
        "ZEROTON",
        "02N"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://zero-to-n.com/",
      "notice_title": "2027 제로투엔 설계본부 건축 설계 디자이너 신입 채용 공고",
      "notice_year": "2027년도 공채 (2026년 8~9월 접수)",
      "notice_period": "2026-08-24 ~ 2026-09-13 24:00 (SPACE 게재 모집기간 표기: 2026-08-24 ~ 2026-09-23)",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM1NzA%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-13 24:00) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 제로투엔 채용 시스템(zip.zeroton.co/recruit)으로 접수.",
      "official_notice_url": "https://zero-to-n.com/career",
      "career_home_url": "https://zero-to-n.com/career",
      "recruit_season": "8월 하순~9월 중순 (2026-08-24~09-13 확인; 2026년 공고 2025-08-11~08-31) — 매년 8월 신입 공고",
      "stages": [
        "서류 전형",
        "1차 면접 (실무진)",
        "2차 면접 (임원진)",
        "최종 합격"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·포트폴리오 20MB 이하, 자유 형식 PDF)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF (모든 서류 자유 형식, PDF 변환 제출)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "제로투엔 채용 시스템 온라인 접수 — https://zip.zeroton.co/recruit/ (이력서/포트폴리오 20MB 이하 PDF, 이력서에 전화번호·이메일 표기; 문의 hr@zero-to-n.com)",
      "required_docs": [
        "이력서 (자유 형식, 전화번호·이메일 표기)",
        "포트폴리오 (20MB 이하, 자유 형식 PDF)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (이력서·포트폴리오 자유 형식, 20MB 이하 PDF — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "모집부문: 설계본부 건축 설계 디자이너 — 신입 및 경력 만 3년 이하",
        "지원 자격: 국내외 대학 및 대학원 건축관련 전공 졸업(예정)자",
        "제출: 이력서 + 포트폴리오(20MB 이하, 자유 형식 PDF) → https://zip.zeroton.co/recruit/",
        "전형: 서류 → 1차 면접(실무진) → 2차 면접(임원진) → 최종 합격",
        "일정: 접수 2026-08-24~09-13 24:00 → 1차 발표 09-21 이후 → 면접 10-12~10-16 → 최종 10월 하순"
      ],
      "notes": "2017년 창립, 대표 임지환(서울대 건축학과, 경계없는작업실 공동 창업). '개발-설계-시공-운영-브랜딩'을 인하우스로 수행하는 액티브 디벨로퍼 그룹(제로투엔건축사사무소종합건설(주)). 2018 젊은건축가상. 2026년 공고는 공간기획·설계·건설·재무·개발 부문 신입이었고, 2027년 공고는 설계본부 건축 설계 디자이너 신입. 근무지 서울 강남구 봉은사로 151 분데스 언주 4~8층. 2026-12-19 공식 채용 페이지에는 경력 위주 '채용중' 공고가 게시되어 있음.",
      "spec_basis": "2027 제로투엔 설계본부 건축 설계 디자이너 신입 채용 공고(월간 SPACE 게재, 2026-08-24~09-13) + 제로투엔 공식 채용 시스템",
      "source_urls": [
        {
          "label": "월간 SPACE 2027 제로투엔 설계본부 건축 설계 디자이너 신입 채용 공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM1NzA%3D"
        },
        {
          "label": "제로투엔 공식 채용 페이지",
          "url": "https://zero-to-n.com/career"
        },
        {
          "label": "제로투엔 채용 시스템",
          "url": "https://zip.zeroton.co/recruit/"
        },
        {
          "label": "제로투엔 공식 홈페이지",
          "url": "https://zero-to-n.com/"
        }
      ],
      "notable_info": "대표 임지환 (2017년 창립) — 분데스 언주(BUNDES), 청담MW, ESCAPE, PIVOT POINT; '개발-설계-시공-운영' 통합 액티브 디벨로퍼, 2018 젊은건축가상"
    },
    {
      "id": "dosigonggam",
      "name": "도시공감협동조합건축사사무소 (Urban Sympathy)",
      "short_name": "도시공감",
      "aliases": [
        "도시공감",
        "도시공감협동조합",
        "도시공감협동조합건축사사무소",
        "Urban Sympathy",
        "project-huam",
        "프로젝트 후암"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://project-huam.com/",
      "notice_title": "공고 미확인 (공식 홈페이지에 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://project-huam.com/contact_",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 홈페이지에 채용 공고 없음(2026-12-19 확인). 홈페이지 CONTACT 게시판 또는 이메일 dosi0gam@naver.com / 070-4129-6552로 문의.",
      "official_notice_url": "https://project-huam.com/architect",
      "career_home_url": "https://project-huam.com/contact_",
      "recruit_season": "미확인 (공식 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 홈페이지 CONTACT 게시판·이메일로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 홈페이지 CONTACT 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 공식 홈페이지 CONTACT 게시판 / 이메일 dosi0gam@naver.com / 070-4129-6552",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 홈페이지에 공고 없음(2026-12-19)",
        "문의: 홈페이지 CONTACT 게시판 / dosi0gam@naver.com / 070-4129-6552",
        "사무실: 서울특별시 용산구 두텁바위로 53-4, 1층",
        "대표 이준형, 2014년 설립 — 후암동 기반 마을건축·공유공간 운영"
      ],
      "notes": "2014년 설립, 2016년 건축사사무소 등록 후 서울 용산구 후암동 정착. 대표 이준형(성균관대 건축학과 졸업, 토문엔지니어링건축사사무소 실무 경력, KIRA 2016). '프로젝트 후암'으로 후암주방·후암서재·후암거실·후암별채 등 공유공간과 마을 아카이빙 '후암가록' 운영, 2021 후암연립 브랜딩, 2024 후암리트릿 스테이, 2026 후암소요. SPACE 2024년 6월호 건축가의 아틀리에 소개(당시 직원 수 2).",
      "spec_basis": "도시공감협동조합건축사사무소 공식 홈페이지(architect·contact) · 월간 SPACE 2024년 6월호 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "도시공감협동조합건축사사무소 공식 홈페이지",
          "url": "https://project-huam.com/"
        },
        {
          "label": "건축사사무소 소개",
          "url": "https://project-huam.com/architect"
        },
        {
          "label": "CONTACT",
          "url": "https://project-huam.com/contact_"
        },
        {
          "label": "월간 SPACE 2024년 6월호 건축가의 아틀리에",
          "url": "https://vmspace.com/project/project_view.html?base_seq=MzA2MA%3D%3D"
        }
      ],
      "notable_info": "대표 이준형 (2014년 설립) — 후암주방·후암서재·후암거실·후암별채(프로젝트 후암), 후암연립, 후암가록; 용산구 후암동 기반 마을건축가·공유공간 기획·운영"
    },
    {
      "id": "leehongkim",
      "name": "(주)건축사사무소 김이홍아키텍츠 (Leehong Kim Architects)",
      "short_name": "김이홍 아키텍츠",
      "aliases": [
        "김이홍 아키텍츠",
        "김이홍아키텍츠",
        "Leehong Kim Architects",
        "LKA",
        "leehongkim"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.leehongkim.com/",
      "notice_title": "건축사사무소 김이홍아키텍츠 경력사원/인턴 모집",
      "notice_year": "2026년 시즌 채용 (2026년 5~6월 접수) — 경력사원·인턴 대상; 신입 포함 공고는 2022년이 최신",
      "notice_period": "2026-05-28 ~ 2026-06-30",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTMzMDM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-06-30) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 2026년 공고는 경력사원·인턴 대상이며, 신입 포함 공고는 2022년(2022-07-29~08-31)이 최신.",
      "official_notice_url": "https://www.leehongkim.com/about",
      "career_home_url": "https://www.leehongkim.com/about",
      "recruit_season": "5월 말~6월 말 (2026-05-28~06-30 확인); 신입 포함 공고는 2022년 7~8월",
      "stages": [
        "1차 서류심사 (이력서·자기소개서·포트폴리오)",
        "2차 면접 (개별 연락)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·자기소개서·포트폴리오 PDF, 최대 20MB)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF (최대 20MB)",
      "cover_rule": "미명시",
      "filename_rule": "'인턴_입사지원_지원자이름' / '경력_입사지원_지원자이름' (예: 인턴_입사지원_김이홍 / 경력_입사지원_김이홍) — 2022년 신입 공고는 '신입_입사지원_지원자이름'",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — lka.employment@gmail.com (2026 공고; PDF 최대 20MB; 2022년 신입 공고는 leehong.kim@gmail.com)",
      "required_docs": [
        "이력서",
        "자기소개서",
        "포트폴리오 (PDF, 최대 20MB)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (이력서·자기소개서·포트폴리오 PDF 최대 20MB — 공모전 작품 수록·역할 표기 전용 규정 없음; 2022년 신입 공고는 모형제작을 중요한 디자인 프로세스로 고민하는 마인드 우대)",
      "checklist": [
        "2026 공고: 경력사원(계획·허가·실시설계·감리 유경험자, 관급 프로젝트 우대) / 인턴(3개월 이상 장기 인턴 환영, 모형제작 능숙자 우대)",
        "이력서·자기소개서·포트폴리오 PDF 최대 20MB → lka.employment@gmail.com",
        "파일명 '인턴_입사지원_이름' 또는 '경력_입사지원_이름'",
        "전형: 1차 서류심사 → 2차 면접 (개별 연락)",
        "신입 지원은 2022년 공고(신입직원 포함) 이후 별도 공고 미확인 — 이메일로 문의"
      ],
      "notes": "2014년 뉴욕 개소, 2016년 서울 사무실 확장(서울·뉴욕 기반). 대표 김이홍(연세대 건축공학과, 하버드 GSD, 전 Steven Holl Architects·Gehry Partners·삼우종합건축사사무소; 홍익대 건축도시대학원 교수). 2018 젊은건축가상. 압구정역 지하철 출입구 캐노피(Architizer A+Awards 2023), 수퍼빈 아이엠팩토리(iF DESIGN AWARD 2024). 2026년 공고 주소: 서울 용산구 이태원로45길 33-5(한남동) 지층, 02-6423-5200. 공식 홈페이지 About 기준 주소: 서울 용산구 독서당로 23, 407호.",
      "spec_basis": "건축사사무소 김이홍아키텍츠 경력사원/인턴 모집(월간 SPACE 게재, 2026-05-28~06-30) + 2022년 신입 포함 공고(참고)",
      "source_urls": [
        {
          "label": "월간 SPACE 김이홍아키텍츠 경력사원/인턴 모집(2026)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTMzMDM%3D"
        },
        {
          "label": "월간 SPACE 김이홍 아키텍츠 경력직원/신입직원/인턴 모집(2022, 참고)",
          "url": "https://vmspace.com/eng/job/job_view.html?base_seq=ODg3OQ%3D%3D"
        },
        {
          "label": "김이홍 아키텍츠 공식 홈페이지 About",
          "url": "https://www.leehongkim.com/about"
        }
      ],
      "notable_info": "대표 김이홍 (2014년 뉴욕 개소, 2016년 서울 확장) — 수퍼빈 아이엠팩토리(iF DESIGN AWARD 2024), 압구정역 지하철 출입구 캐노피(2023), DAN 사옥, 강릉 책문화센터; 2018 젊은건축가상"
    },
    {
      "id": "guga",
      "name": "(주)구가도시건축 건축사사무소 (guga urban architecture)",
      "short_name": "구가도시건축",
      "aliases": [
        "구가도시건축",
        "구가",
        "guga",
        "guga urban architecture",
        "조정구"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.guga.co.kr/",
      "notice_title": "구가도시건축에서 함께 근무할 경력 사원을 모집합니다 (2026-12 경력직원 모집공고)",
      "notice_year": "2026년 시즌 채용 (2026년 12월 접수) — 경력 5~10년 대상; 2026년 학생인턴 공고 2회(04-23·10-22); 최신 신입 공고는 2021년",
      "notice_period": "2026-12-08 ~ 2026-12-20 24:00",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM4OTE%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-12-20 24:00) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 자사 홈페이지 구가소식(1209 경력직원 모집공고)에도 게시. 2026년 공고는 경력직·학생인턴 대상이며, 신입 정규직 최신 공고는 2021-09.",
      "official_notice_url": "http://guga.co.kr/items/view/guganews/1460",
      "career_home_url": "http://guga.co.kr/items/view/guganews",
      "recruit_season": "12월 초~중순 경력직 공고(2026-12-08~12-20); 학생인턴 공고는 4~5월·10월 수시(2026-04-23·10-22); 신입 정규직 최신 공고 2021-09-06~09-30",
      "stages": [
        "1차 전형: 서류 (이력서·자기소개서·포트폴리오·guga 작업에 대한 생각)",
        "2차 전형: 면접심사 (2026-12-21~24 개별 연락)",
        "첫 출근 2027-01-04"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·자기소개서·포트폴리오 + 'guga 작업에 대한 생각' A4 1면 이내 자유양식)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미명시 (이메일 접수, PDF 여부 미명시)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — gugaua@hanmail.net (2026 경력 공고; 또는 방문제출 — 서울 종로구 청운동 30-13번지 1층)",
      "required_docs": [
        "이력서 (2026 경력 공고는 희망연봉 기재)",
        "자기소개서",
        "포트폴리오",
        "guga 작업에 대한 생각 (guga 작업 중 프로젝트 1개 선택, A4 한 면 이내 자유양식)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 외에 'guga 작업에 대한 생각' A4 1면 이내를 추가 제출 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "2026-12 공고: 경력 5~10년 (공공건축물·문화집회시설 등 중대규모 설계, 실시설계·인허가 경험자 우대)",
        "제출: 이력서(희망연봉)·자기소개서·포트폴리오 + guga 작업에 대한 생각(A4 1면 이내) → gugaua@hanmail.net",
        "일정: 2026-12-08~12-20 24:00 접수 → 면접 12-21~24 → 첫 출근 2027-01-04",
        "근무: 주5일(월~금) 10~19시(수요일 10~18시), 정규직 3개월 수습",
        "신입 지원자는 2021년 신입 공고('guga 작업에 대한 생각' 포함) 조건 참고 — 자사 홈페이지 구가소식에 2026 학생인턴 공고(04-23·10-22) 게시"
      ],
      "notes": "2000년 설립, 대표 조정구(서울대 건축학과·동 대학원, 일본 도쿄대학 박사과정 수료). '우리 삶과 가까운 보편적인 건축'을 주제로 도시 답사·실측·연구와 한옥 작업. 2010 베니스 비엔날레 국제건축전 한국관 전시 작가, 대한민국 목조건축대전 대상, 올해의 한옥 대상, 서울시 건축상, 한국건축문화대상 본상. 2025 '구가도시건축 25주년 건축전 fiction non fiction'. 근무지 서울 종로구 자하문로 139(청운동) 1층 / 청운동 30-13, 02-3789-3372.",
      "spec_basis": "구가도시건축 2026-12 경력직원 모집공고(월간 SPACE 게재, 2026-12-08~12-20) · 자사 홈페이지 구가소식 · 2021 신입사원 모집공고(참고)",
      "source_urls": [
        {
          "label": "월간 SPACE 구가도시건축 경력 사원 모집(2026-12)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM4OTE%3D"
        },
        {
          "label": "구가도시건축 구가소식 (1209 경력직원 모집공고)",
          "url": "http://guga.co.kr/items/view/guganews/1460"
        },
        {
          "label": "구가도시건축 구가소식 목록",
          "url": "http://guga.co.kr/items/view/guganews"
        },
        {
          "label": "월간 SPACE 구가도시건축 신입 사원 모집(2021, 참고)",
          "url": "https://vmspace.com/eng/job/job_view.html?base_seq=NTU2OA%3D%3D"
        }
      ],
      "notable_info": "대표 조정구 (2000년 설립) — 서울 북촌 도시한옥 40여 곳, 경주 한옥호텔(2007 대한민국 목조건축대전 대상), 천리포수목원방문자센터, 재동초등학교 한옥교실, 돈의동 주민공동이용시설; '수요답사' 도시 연구"
    },
    {
      "id": "hyperspandrel",
      "name": "하이퍼스팬드럴 (HYPERSPANDREL)",
      "short_name": "하이퍼스팬드럴",
      "aliases": [
        "하이퍼스팬드럴",
        "HYPERSPANDREL",
        "Hyperspandrel",
        "hyperspandrel",
        "전재우"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.hyperspandrel.com/",
      "notice_title": "공고 미확인 (공식 홈페이지에 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://www.hyperspandrel.com/tldr",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 홈페이지(tmi·tldr·shop·work)에 채용 공고 없음(2026-12-19 확인). 이메일 hyperspandrel@gmail.com로 문의.",
      "official_notice_url": "https://www.hyperspandrel.com/tldr",
      "career_home_url": "https://www.hyperspandrel.com/tldr",
      "recruit_season": "미확인 (공식 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 이메일로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 홈페이지 연락처 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 대표 이메일 hyperspandrel@gmail.com (공식 홈페이지 tldr 기준, 2026-12-19 확인)",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 홈페이지(tmi/tldr/shop/work)에 채용 공고 없음(2026-12-19)",
        "문의: hyperspandrel@gmail.com",
        "소재지: 서울특별시 동대문구 답십리로 56길 21 상가동 204호 (공식 홈페이지 tldr, 2026-11-05 갱신)",
        "공식 채널: hyperspandrel.com, 인스타그램, 유튜브 @hyperspandrel"
      ],
      "notes": "대표 전재우(1990년생, 워털루대 건축학사·하버드 GSD 석사, 전 PES Architects Shanghai; 현 한양대·인하대 겸임교수). 2021년 사업자등록(활동은 2020년부터), 공식 홈페이지에는 2022년부터 'speculative design studio'로 소개. 건축사무소이자 유튜브 채널('고품격 건축 소비채널'), 기념품·에코백·반지(이오니아 링) 등 제작. 2021·2023 서울도시건축비엔날레 참여, 2023 국가건축정책위원장상, 2025 세종시 국립도시건축박물관 국제 설계공모 당선(OPENHOUSE SEOUL 2025 프로필).",
      "spec_basis": "하이퍼스팬드럴 공식 홈페이지(tldr) · 월간 SPACE 2024년 2월호·2025년 2월호 기사 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "하이퍼스팬드럴 공식 홈페이지 tldr",
          "url": "https://www.hyperspandrel.com/tldr"
        },
        {
          "label": "하이퍼스팬드럴 공식 홈페이지",
          "url": "https://www.hyperspandrel.com/"
        },
        {
          "label": "월간 SPACE 2024년 2월호 [오늘의 건축가] 전재우",
          "url": "https://vmspace.com/project/project_view.html?base_seq=MjkwOQ%3D%3D"
        },
        {
          "label": "OPENHOUSE SEOUL OGJS 포럼 시리즈 01 (전재우 프로필)",
          "url": "https://www.ohseoul.org/2025/posts/programs/ogjs-poreom-sirijeu-01"
        }
      ],
      "notable_info": "대표 전재우 (1990년생, 하버드 GSD 석사) — 기념품·에코백·이오니아 링, (찐)그린루프, 가성비 바르셀로나 파빌리온, 국민평수; 2025 세종시 국립도시건축박물관 국제 설계공모 당선, 2023 국가건축정책위원장상"
    },
    {
      "id": "tru",
      "name": "TRU 건축사사무소 (TRU Architects)",
      "short_name": "TRU 건축",
      "aliases": [
        "TRU",
        "TRU 건축",
        "TRU 건축사사무소",
        "TRU Architects",
        "trugroup",
        "티알유건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.trugroup.co.kr/",
      "notice_title": "공고 미확인 (공식 홈페이지에 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://www.trugroup.co.kr/contact",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 홈페이지에 채용 공고 없음(2026-12-19 확인). 이메일 info@trugroup.co.kr / 02-735-2227로 문의.",
      "official_notice_url": "https://www.trugroup.co.kr/contact",
      "career_home_url": "https://www.trugroup.co.kr/contact",
      "recruit_season": "미확인 (공식 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 홈페이지 Contact·이메일로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 홈페이지 Contact 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 공식 홈페이지 Contact 문의 폼 / 이메일 info@trugroup.co.kr / 02-735-2227",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 홈페이지에 공고 없음(2026-12-19)",
        "문의: info@trugroup.co.kr / 02-735-2227 (공식 Contact)",
        "사무실: 서울시 마포구 서교동 468-15, 2층 (동교로15길 34)",
        "대표 조성익 — 홍익대 건축도시대학 교수, '매력도시 연구소' 운영"
      ],
      "notes": "2011년 1월 설립, 대표 조성익(서울대·예일대 대학원, 서울대 건축학과 박사, 전 뉴욕 SOM; 홍익대 건축도시대학 교수). 슬로건 '투래빗이즘(Two Rabbitism)'. 2021 한국건축문화대상 대통령상, 2018 서울특별시 건축상 우수상, 2016 제15회 베니스 비엔날레 국제건축전 전시, 2016 World Architecture Awards, 2015 대한민국 신진건축사 대상 장려상. 월간 SPACE 2024년 6월호 건축가의 아틀리에 소개(당시 직원 수 2).",
      "spec_basis": "TRU 건축사사무소 공식 홈페이지 About·Contact · 월간 SPACE 2024년 6월호 건축가의 아틀리에 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "TRU 건축사사무소 공식 홈페이지 Contact",
          "url": "https://www.trugroup.co.kr/contact"
        },
        {
          "label": "TRU 건축사사무소 About",
          "url": "https://www.trugroup.co.kr/about"
        },
        {
          "label": "월간 SPACE 2024년 6월호 TRU 건축사사무소 | 건축가의 아틀리에",
          "url": "https://vmspace.com/project/project_view.html?base_seq=MzA1Nw%3D%3D"
        }
      ],
      "notable_info": "대표 조성익 (2011년 설립) — 부암 북센터, 운중동 라일락 옥상집, 시몬느 0914, 진천 벚꽃집, 숭인 맹그로브, 부곡 프라이데이; 2021 한국건축문화대상 대통령상, 2018 서울시 건축상 우수상"
    },
    {
      "id": "nomal",
      "name": "(주)노말건축사사무소 (NOMAL)",
      "short_name": "노말건축",
      "aliases": [
        "노말건축",
        "노말",
        "NOMAL",
        "nomal",
        "노말건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.no-mal.com/",
      "notice_title": "NOMAL 경력, 신입사원 및 인턴 채용 공고",
      "notice_year": "2026년 시즌 채용 (2026년 5월 접수)",
      "notice_period": "2026-05-06 ~ 2026-05-15 (제출 접수순 검토; 인턴은 상시모집)",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTMyMDA%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-05-15) · 월간 SPACE 채용공고(채용포털 미러)와 OPENINGS에서 열람 가능. 경력·신입 접수 마감 2026-05-15(접수순 검토), 인턴은 상시모집.",
      "official_notice_url": "https://www.no-mal.com/about",
      "career_home_url": "https://www.no-mal.com/about",
      "recruit_season": "5월 초~중순 (2026-05-06~05-15 확인; 2023년 공고 2023-11-28~12-12, 2021년 공고는 신입 상시모집) — 인턴 상시모집",
      "stages": [
        "1차 서류심사",
        "2차 면접심사 (1차 서류 심사 후 2차 면접 대상자에 한해 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오 포함 제출서류 20MB 이하 파일 권장)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "미명시 (이메일 첨부, 20MB 이하 파일 권장)",
      "cover_rule": "미명시",
      "filename_rule": "이메일 제목에 '[경력]', '[신입]', '[인턴]' 후 성명 기재",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — info@no-mal.com (제출서류 20MB 이하 파일 권장; 제목에 [경력]/[신입]/[인턴] 후 성명 기재; 경력은 희망연봉 기재)",
      "required_docs": [
        "이력서",
        "포트폴리오",
        "자격 및 수상 관련서류",
        "자기소개서 (신입 지원 해당)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (자격 및 수상 관련서류 제출)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음 (자격 및 수상 관련서류는 제출서류로 안내).",
      "portfolio_competition_rule": "미명시 (포트폴리오 포함 제출서류 20MB 이하 권장 — 공모전 작품 수록·역할 표기 전용 규정 없음; 수상 관련서류는 제출서류로 안내)",
      "checklist": [
        "모집부문: 경력(3년차 이상) / 신입(정규직, 수습 3개월 후 정식채용 결정) / 인턴(상시모집)",
        "신입 자격: 건축관련학과 5년제(4년제) 졸업자 또는 졸업예정자, AutoCAD·Sketchup·D5·Revit 등 가능자",
        "제출: 이력서·포트폴리오·자격 및 수상 관련서류·자기소개서(신입) → info@no-mal.com (20MB 이하 권장)",
        "이메일 제목 '[경력]/[신입]/[인턴] 성명' 기재, 경력은 희망연봉 기재",
        "전형: 1차 서류심사 → 2차 면접심사 (대상자 개별 통보); 근무 09:30~18:30 주5일"
      ],
      "notes": "대표(소장) 이복기·조세연·최민욱 3인 체제(공식 홈페이지 About, 2026-12-19). 조세연(파슨스)·이복기(경희대)·최민욱(한예종) 모두 와이즈건축 등에서 실무를 익혀 설립. 2025 한옥디자인 국제공모전 대상(무우운), 2025 KAIST 국제교류관(영빈관) 신축 지명공모 1등. 근무지 서울 성동구 고산자로6가길 6 2층(행당동), 02-6409-6625.",
      "spec_basis": "NOMAL 경력, 신입사원 및 인턴 채용 공고(월간 SPACE 게재, 2026-05-06~05-15) + 공식 홈페이지 About",
      "source_urls": [
        {
          "label": "월간 SPACE NOMAL 경력, 신입사원 및 인턴 채용 공고(2026)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTMyMDA%3D"
        },
        {
          "label": "OPENINGS 노말건축사사무소 채용 공고(2026)",
          "url": "https://openings.kr/jobs/582"
        },
        {
          "label": "NOMAL 공식 홈페이지 About",
          "url": "https://www.no-mal.com/about"
        },
        {
          "label": "NOMAL 공식 홈페이지",
          "url": "https://www.no-mal.com/"
        }
      ],
      "notable_info": "공동 소장 이복기·조세연·최민욱 — 무우운(경주), 두꺼비집, 크래커(신촌), 콘크리트 샌드위치(강남), 과학자의 집, 적호재; 2025 한옥디자인 국제공모전 대상, KAIST 국제교류관(영빈관) 지명공모 당선"
    }
  ],
  "firms": [
    {
      "id": "gadepartment",
      "name": "(주)지에이건축사사무소",
      "short_name": "지에이건축",
      "aliases": [
        "지에이",
        "GA department",
        "GAdepartment",
        "ga-department"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.ga-department.com",
      "notice_title": "2027년 ㈜ 지에이건축사사무소 신입사원 공개채용",
      "notice_year": "2027년도 공채 (2026년 10~11월 접수)",
      "notice_period": "2026-10-01 ~ 2026-11-14",
      "notice_2026_url": "https://www.ga-department.com/news/2027-",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2026-11-14) · 자사 홈페이지 News에 '채용완료'로 열람 가능.",
      "official_notice_url": "https://www.ga-department.com/news/2027-",
      "career_home_url": "https://www.ga-department.com/news",
      "recruit_season": "10월 초~11월 중순 (2026-10-01~11-14 확인)",
      "stages": [
        "입사지원서 작성(자사 양식)",
        "이메일 송부",
        "개별면접",
        "최종 합격(단계별 합격자 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": 10,
      "page_label": "A4, 10장 이내 (PDF, 5MB 이하)",
      "page_bucket": "6~10p",
      "orientation": "미명시",
      "orientation_note": "A4",
      "max_size_mb": 5,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — gad1006@gad-aa.com (입사지원서.hwp는 PDF로 변환 제출, EXCEL 파일은 원본 제출)",
      "required_docs": [
        "입사지원서(홈페이지 News 공고문 하단에서 양식 다운로드)",
        "포트폴리오(A4 10장 이내, PDF 5MB 이하)",
        "증명서류(졸업증명서·성적증명서·수상증명서 등)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (BIM 설계 수행가능자 우대)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 건축 전공자(2027년 학위취득 예정자 및 기취득자)로 공모전 수상 요건 없음. 제출서류 '증명서류(졸업증명서·성적증명서·수상증명서 등)'에 수상 관련 증빙 포함.",
      "portfolio_competition_rule": "미명시 (포트폴리오 A4 10장 이내·PDF 5MB 이하 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오 A4 10장 이내, PDF 5MB 이하",
        "입사지원서는 자사 양식(hwp→PDF 변환), 엑셀 원본 제출",
        "이메일 gad1006@gad-aa.com 접수(2026-10-01~11-14)",
        "전형: 입사지원서 작성 → 이메일 송부 → 개별면접(일자 개별 통지)",
        "모집분야 일반부문 / 주거부문, BIM 설계 수행가능자 우대"
      ],
      "notes": "2026-12-19 기준 자사 홈페이지 News에 '2027 신입사원 공개채용(채용완료)'로 열람 가능. 모집분야 일반부문·주거부문. 근무지 서울 서초구 방배천로 132. 소규모 설계사무소(2023년 사원수 17명·매출 21.3억원, 인크루트).",
      "spec_basis": "2027년 신입사원 공개채용 공고(자사 홈페이지 News) + 월간 SPACE·대학 게시 전재",
      "source_urls": [
        {
          "label": "지에이건축 2027 신입사원 공개채용(공식)",
          "url": "https://www.ga-department.com/news/2027-"
        },
        {
          "label": "월간 SPACE 2027 지에이건축 신입사원 공개채용",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM2NzQ%3D&key=&page=1"
        }
      ]
    },
    {
      "id": "seearch",
      "name": "종합건축사사무소 시건축",
      "short_name": "시건축",
      "aliases": [
        "시건축",
        "seearch",
        "SEEARCH"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.seearch.co.kr",
      "notice_title": "2027 건축설계 신입사원 및 경력(3년 이하) 모집",
      "notice_year": "2027년도 공채 (2026년 10월 접수)",
      "notice_period": "2026-10-02 ~ 2026-10-31",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM2ODY%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-10-31) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "https://www.seearch.co.kr",
      "career_home_url": "https://www.seearch.co.kr",
      "recruit_season": "10월 (2026-10-02~10-31 확인) — 가을 공채",
      "stages": [
        "1차 전형: 서류 및 포트폴리오 심사",
        "2차 전형: 면접 (1차 합격자 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (30MB 이하만 명시)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 30,
      "dpi_min": null,
      "file_format": "미명시",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — seearch1992.see@gmail.com (메일 제목에 '건축설계_신입(경력)' 기재 필수)",
      "required_docs": [
        "이력서(기본정보·거주지·학력사항·희망연봉 등 기재) 및 자기소개서",
        "성적증명서",
        "포트폴리오(30MB 이하)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 30MB 이하 외 규격·공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오 30MB 이하 (페이지·판형·형식 미명시)",
        "이력서·자기소개서·성적증명서·포트폴리오 이메일 제출(2026-10-02~10-31)",
        "메일 제목에 '건축설계_신입(경력)' 기재 필수 → seearch1992.see@gmail.com",
        "모집부문: 건축설계 부문 / 인테리어설계 부문, 신입 및 경력(3년 이하)",
        "1차 서류·포트폴리오 심사 → 2차 면접, 근무지 서울 종로구 창덕궁길 130(원서동)"
      ],
      "notes": "1992년 설립, 서울 종로구 원서동 소재. 2026년 사원수 27명(잡코리아 기업정보). 모집부문은 건축설계·인테리어설계 신입 및 경력(3년 이하). 근무시간 08:00~17:00 또는 09:00~18:00 선택근로제, 금요일 점심시간 연장.",
      "spec_basis": "2027 건축설계 신입사원 및 경력(3년 이하) 모집(월간 SPACE 게재, 2026-10-02~10-31)",
      "source_urls": [
        {
          "label": "월간 SPACE 시건축 2027 신입·경력 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM2ODY%3D"
        },
        {
          "label": "시건축 공식 홈페이지",
          "url": "https://www.seearch.co.kr"
        }
      ]
    },
    {
      "id": "unsangdong",
      "name": "운생동건축사사무소(주)",
      "short_name": "운생동",
      "aliases": [
        "운생동",
        "운생동건축",
        "USD",
        "Unsangdong"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://usdspace.com",
      "notice_title": "2027 운생동건축사사무소 신입사원 공개채용 (추가모집)",
      "notice_year": "2027년도 공채 (2026년 8~9월 1차, 11~12월 추가모집)",
      "notice_period": "2026-11-30 ~ 2026-12-10 (추가모집; 1차 2026-08-19~09-04)",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM4NTk%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-12-10) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "https://usdspace.com",
      "career_home_url": "https://usdspace.com",
      "recruit_season": "8월 하순~9월 초 (1차 2026-08-19~09-04) + 11월 말~12월 초 추가모집(2026-11-30~12-10)",
      "stages": [
        "1차 전형: 서류 및 포트폴리오 심사 (이메일 접수)",
        "2차 전형: INTERVIEW (개별면접)"
      ],
      "portfolio_required": true,
      "max_pages": 10,
      "page_label": "표지 포함 A4 10장 이내 (PDF)",
      "page_bucket": "6~10p",
      "orientation": "미명시",
      "orientation_note": "A4",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "표지 포함 10장 이내",
      "filename_rule": "이메일 제목에 신입지원 표기 — '[신입사원지원] 홍길동' 형식",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — usdspace2007@naver.com (메일 제목 '[신입사원지원] 홍길동'; 포트폴리오 외 서류는 PDF 묶어 1개 파일로 제출)",
      "required_docs": [
        "이력서(서식 자유)",
        "졸업증명서 또는 졸업예정증명서",
        "공모전 수상 증빙자료 및 자격증 사본(해당자)",
        "포트폴리오(표지 포함 A4 10장 이내 PDF, 본인 작업 내용 명기)",
        "그 외 자기소개 자료(면접 시 지참)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (자격증 사본은 해당자에 한함)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 건축디자인 관련 전공 졸업자 및 2027년 건축대학 졸업예정자로 공모전 수상 요건 없음. '공모전 수상 증빙자료 및 자격증 사본(해당자에 한함)'을 제출서류에 포함.",
      "portfolio_competition_rule": "표지 포함 A4 10장 이내 PDF 제출, 본인 작업 내용 명기(공동·공모전 작품 포함 시 본인 작업 내용을 표기해야 함). 공모전 작품 수록 개수 제한은 명시되지 않음.",
      "checklist": [
        "포트폴리오 표지 포함 A4 10장 이내 PDF, 본인 작업 내용 명기",
        "이메일 제목 '[신입사원지원] 이름' → usdspace2007@naver.com",
        "이력서·졸업(예정)증명서·공모전 수상/자격증 증빙(해당자) 준비, 포트폴리오 외 서류는 1개 PDF로",
        "추가모집 접수 2026-11-30~12-10 (1차 2026-08-19~09-04)",
        "1차 서류·포트폴리오 → 2차 개별 인터뷰, 근무지 서울 성북구 창경궁로43길 41"
      ],
      "notes": "2027 공채는 2026년 8월 1차 모집 후 11월 30일~12월 10일 추가모집. 담당 이연우 / 02-764-8401. 2026년 국민연금 기준 사원수 41명(촘촘), 2025년 매출 85.2억원(인크루트).",
      "spec_basis": "2027 운생동건축사사무소 신입사원 공개채용 추가공고(월간 SPACE 게재) + OPENINGS 동일 공고",
      "source_urls": [
        {
          "label": "월간 SPACE 운생동 2027 신입사원 채용 추가모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM4NTk%3D"
        },
        {
          "label": "OPENINGS 운생동건축사사무소 채용",
          "url": "https://openings.kr/jobs/1645"
        },
        {
          "label": "운생동 공식 홈페이지",
          "url": "https://usdspace.com"
        }
      ]
    },
    {
      "id": "iroje",
      "name": "(주)종합건축사사무소 이로재",
      "short_name": "이로재",
      "aliases": [
        "이로재",
        "iroje",
        "IROJE"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://iroje.com",
      "notice_title": "이로재 2027년 신입사원 채용공고",
      "notice_year": "2027년도 공채 (2026년 10월 접수)",
      "notice_period": "2026-10-07 ~ 2026-10-20 23:59",
      "notice_2026_url": "https://openings.kr/jobs/2564",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-10-20 23:59) · OPENINGS 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "https://iroje.com",
      "career_home_url": "https://iroje.com",
      "recruit_season": "10월 초~중순 (2026-10-07~10-20 확인) — 매년 10월 공채",
      "stages": [
        "1차 서류심사",
        "2차 면접 (2026-11-02 예정)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (단일 PDF 50MB 이하로 이력서·증명서와 통합 제출)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 50,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "파일명 본인 성명으로 기입 (예: 홍길동.pdf) — 모든 서류를 단일 PDF로 통합",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — recruit@iroje.com (2026년도 공고 기준 주소; 2027 OPENINGS 미러에서는 이메일 주소가 마스킹되어 공식 공고문 확인 필요). 모든 서류를 단일 PDF 50MB 이하로 통합해 파일명 '성명.pdf'로 제출, 접수기간 외 이메일은 무효",
      "required_docs": [
        "이력서",
        "자기소개서",
        "졸업(예정)증명서",
        "성적증명서",
        "수상 증빙 등",
        "포트폴리오(위 서류와 단일 PDF 50MB 이하로 통합)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (수상 증빙 등 제출서류에 포함)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 건축 관련 대학·대학원 졸업자 또는 2027년 2월 졸업예정자로 공모전 수상 요건 없음. 제출서류에 '수상 증빙 등'을 포함해 단일 PDF로 통합.",
      "portfolio_competition_rule": "미명시 (이력서·자기소개서·졸업(예정)증명서·성적증명서·수상 증빙 등과 포트폴리오를 단일 PDF로 통합 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "이력서·자기소개서·졸업(예정)증명서·성적증명서·수상 증빙·포트폴리오를 단일 PDF(50MB 이하)로 통합",
        "파일명은 본인 성명 (예: 홍길동.pdf)",
        "접수 2026-10-07~10-20 23:59 — 기간 외 이메일은 무효",
        "1차 서류심사 → 2차 면접(2026-11-02 예정), 서류 합격자에 한해 개별 안내",
        "지원자격: 건축 관련 대학·대학원 졸업자 또는 2027년 2월 졸업예정자"
      ],
      "notes": "대표 승효상·승지후. 2027년 공고는 2026년도 공고와 달리 페이지 제한 없이 '단일 PDF 50MB 이하'만 명시(2026년도 공고는 포트폴리오 PDF 10쪽 이하·통합 20쪽 이하·20MB 이하). 이메일 주소는 2026년도 공고 기준 recruit@iroje.com이며 2027 OPENINGS 미러에서는 마스킹되어 있어 공식 공고문으로 재확인 필요. 근무지 서울 종로구 동숭4가길 20.",
      "spec_basis": "2027년 신입사원 채용공고(OPENINGS 미러) + 2026년도 공고(월간 SPACE) 비교",
      "source_urls": [
        {
          "label": "OPENINGS 이로재 2027년 신입사원 채용공고(마감)",
          "url": "https://openings.kr/jobs/2564"
        },
        {
          "label": "OPENINGS 이로재 2027년 신입사원 채용공고(충원시까지)",
          "url": "https://openings.kr/jobs/2570"
        },
        {
          "label": "월간 SPACE 이로재 2026년 신입사원 채용공고(규격 비교용)",
          "url": "https://vmspace.com/eng/job/job_view.html?base_seq=MTI0MjY%3D"
        },
        {
          "label": "이로재 공식 홈페이지",
          "url": "https://iroje.com"
        }
      ]
    },
    {
      "id": "atop",
      "name": "에이탑건축사사무소",
      "short_name": "에이탑건축",
      "aliases": [
        "에이탑",
        "ATOP",
        "atoparch"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.atoparch.co.kr",
      "notice_title": "에이탑건축사사무소 2027 신입 건축설계 직원 모집",
      "notice_year": "2027년도 공채 (2026년 12월 접수)",
      "notice_period": "2026-12-15 ~ 2026-12-21 (포털 표기; 공고문 1차 서류 2026-12-31까지, 조기채용 시 마감)",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MTE%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-31 마감) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 포털 모집기간 표기는 2026-12-15~12-21이고, 공고문에는 1차 서류 2026-12-31까지 제출(조기채용 시 마감)로 기재.",
      "official_notice_url": "http://www.atoparch.co.kr",
      "career_home_url": "http://www.atoparch.co.kr",
      "recruit_season": "12월 중순 (포털 2026-12-15~12-21, 공고문 1차 서류 2026-12-31까지·조기채용 시 마감)",
      "stages": [
        "1차 서류·포트폴리오 심사",
        "2차 면접",
        "최종 합격 발표 (개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": 15,
      "page_label": "표지 포함 A3 가로 15장 이내 PDF, 20MB 이하",
      "page_bucket": "11~15p",
      "orientation": "가로",
      "orientation_note": "A3 가로",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "표지 포함 15장 이내",
      "filename_rule": "포트폴리오는 따로 첨부, 나머지 서류는 PDF 하나로 — 메일 제목 '[2027 신입지원] 이름'",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — atoparch@atoparch.co.kr (메일 제목 '[2027 신입지원] 이름'; 포트폴리오는 따로, 나머지 서류는 PDF 하나로)",
      "required_docs": [
        "이력서(자유 양식 — 휴대전화 번호·이메일 주소 기재)",
        "자기소개서(자유 양식, A4 1~2장)",
        "졸업증명서 또는 졸업예정증명서",
        "수상 실적과 자격증 증빙(해당자)",
        "포트폴리오(표지 포함 A3 가로 15장 이내 PDF, 20MB 이하)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (자격증 증빙은 해당자만)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "우대",
      "competition_rule_detail": "우대사항 — 설계공모·공모전 수상 또는 참여 경험이 있는 분 (그 외 2D도면·3D모델링 프로그램 능숙자, AI 도구 활용에 관심이 많은 분).",
      "portfolio_competition_rule": "표지 포함 A3 가로 15장 이내 PDF·20MB 이하. 공동 작업(공모전 포함)은 본인이 맡은 부분을 꼭 적어 주세요.",
      "checklist": [
        "포트폴리오: 표지 포함 A3 가로 15장 이내 PDF, 20MB 이하 — 공동 작업은 본인 담당 부분 명시",
        "메일 제목 '[2027 신입지원] 이름', 포트폴리오 별도 첨부·나머지 서류 PDF 1개로",
        "이메일 atoparch@atoparch.co.kr, 포털 접수 2026-12-15~12-21·공고문 1차 서류 2026-12-31까지(조기채용 시 마감)",
        "우대: 설계공모·공모전 수상 또는 참여 경험, 2D·3D 프로그램 숙련, AI 도구 활용 관심",
        "1차 서류·포트폴리오 → 2차 면접 → 최종 합격, 정규직(수습 3개월)"
      ],
      "notes": "공공건축·교육시설 사전기획·공간재구조화·설계공모·공사감리를 주로 하는 설계사무소(ATOP Architects & Design Lab). 근무지 서울 강남구 강남대로112길 25 3층, 문의 02-902-3872. 소규모 사무소(고용보험 3명, 2026-09 기준). 월간 SPACE 게시 모집기간은 2026-12-15~12-21이지만, 공고문 본문에는 '1차 서류: 2026-12-31까지 이메일 제출(조기채용시 마감)'로 적혀 있음(2026-12-21 재확인).",
      "spec_basis": "에이탑건축사사무소 2027 신입 건축설계 직원 모집(월간 SPACE 게재, 포털 2026-12-15~12-21 / 공고문 1차 서류 2026-12-31까지)",
      "source_urls": [
        {
          "label": "월간 SPACE 에이탑건축사사무소 2027 신입 건축설계 직원 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MTE%3D"
        },
        {
          "label": "에이탑건축사사무소 공식 홈페이지",
          "url": "http://www.atoparch.co.kr"
        }
      ]
    },
    {
      "id": "thesystemlab",
      "name": "(주)더시스템랩건축사사무소",
      "short_name": "더시스템랩",
      "aliases": [
        "더시스템랩",
        "THE_SYSTEM LAB",
        "thesystemlab",
        "TSL"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.thesystemlab.com",
      "notice_title": "OPEN RECRUITMENT (ENTRY & EXPERIENCED) — Architectural Design",
      "notice_year": "상시 공개채용 (2026-12-19 확인)",
      "notice_period": "상시 (Ongoing)",
      "notice_2026_url": "https://www.thesystemlab.com/recruit",
      "notice_link_type": "direct_official",
      "notice_status": "공식 채용 페이지에서 상시 열람 가능 · 상시 접수(Application Period: Ongoing).",
      "official_notice_url": "https://www.thesystemlab.com/recruit",
      "career_home_url": "https://www.thesystemlab.com/recruit",
      "recruit_season": "상시 채용 (공식 RECRUIT 페이지 Ongoing)",
      "stages": [
        "서류심사 (Document screening)",
        "면접 (Interview) — 서류 통과자 개별 연락"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오 별도 PDF 파일 제출 · 건축 졸업작품 필수 포함)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "서류 합본 'Name_A.pdf', 포트폴리오 'Name_B.pdf' (예: Gildong Hong_A.pdf / Gildong Hong_B.pdf)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — recruit@thesystemlab.com (①~⑤ 합본 PDF 'Name_A.pdf' + 포트폴리오 'Name_B.pdf' 두 파일 제출)",
      "required_docs": [
        "이력서 및 자기소개서(지원동기 포함)",
        "성적증명서(편입자는 이전 학교 성적증명서 포함)",
        "경력증명서(경력자)",
        "졸업증명서",
        "기타 증빙서류(수상·어학·자격증 등 — 선택)",
        "포트폴리오(별도 PDF, 건축 졸업작품 필수)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (기타 증빙서류로 자격증 등 선택 제출)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공식 채용 페이지에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "포트폴리오는 별도 PDF 파일(Name_B.pdf)로 제출하며 건축 졸업작품을 반드시 포함(그 외 건축·관련 분야 작업 자유 구성). 경력자는 각 프로젝트에서 본인 역할을 명확히 기재. 공모전 작품 수록 전용 규정은 명시되지 않음.",
      "checklist": [
        "포트폴리오는 별도 PDF(Name_B.pdf)로 — 건축 졸업작품 반드시 포함",
        "①~⑤ 서류는 순서대로 합쳐 하나의 PDF(Name_A.pdf), 파일명 '이름_A.pdf'·'이름_B.pdf'",
        "경력자는 각 프로젝트 본인 역할 명확히 기재",
        "이메일 recruit@thesystemlab.com 상시 접수",
        "서류심사 → 면접(서류 통과자 개별 연락)"
      ],
      "notes": "공식 RECRUIT 페이지(영문) 기준 상시 공개채용(Entry & Experienced). 2024년도 공고(2023-08)에는 '주요 작품 3개만 선별, 졸업작품 필수 포함, 공동작품 1개만 포함·본인 역할 상세 표기, 포트폴리오 내 식별 정보 금지' 조건이 있었으나 2026-12-19 현재 공식 페이지에는 작품 수·블라인드 제한 문구가 없음. 2026년 사원수 49명(잡코리아 기업정보). 근무지 서울 성동구 연무장7길 11 우란문화재단 6층.",
      "spec_basis": "THE_SYSTEM LAB 공식 RECRUIT 페이지(상시) + 2024년도 신입 공개채용 공고(참고)",
      "source_urls": [
        {
          "label": "THE_SYSTEM LAB 공식 RECRUIT 페이지",
          "url": "https://www.thesystemlab.com/recruit"
        },
        {
          "label": "THE_SYSTEM LAB 공식 홈페이지",
          "url": "https://www.thesystemlab.com/"
        },
        {
          "label": "월간 SPACE 2024 더시스템랩 신입사원 공개채용(참고)",
          "url": "https://vmspace.com/eng/job/job_view.html?base_seq=MTAzMzY%3D"
        }
      ]
    },
    {
      "id": "massstudies",
      "name": "(주)건축사사무소 매스스터디스",
      "short_name": "매스스터디스",
      "aliases": [
        "매스스터디스",
        "MASS STUDIES",
        "Mass Studies",
        "massstudies"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://massstudies.com/",
      "notice_title": "2026 매스스터디스 채용공고 MASS STUDIES RECRUITMENT",
      "notice_year": "2026년 시즌 채용 (2026년 3월 접수) — 최신 공고는 건축 경력 4년차 이상 대상",
      "notice_period": "2026-03-16 ~ 2026-03-25",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTMwMDg%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-03-25) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 최신 공고는 건축 경력 4년차 이상 대상.",
      "official_notice_url": "https://massstudies.com/",
      "career_home_url": "https://massstudies.com/",
      "recruit_season": "3월 중순 (2026-03-16~03-25 확인); 2025년은 6월 4~20일 경력 공고, 신입 포함 공고는 2024-09-30~10-15",
      "stages": [
        "1차 서류심사(이력서·포트폴리오·자기소개서)",
        "2차 인터뷰(서류 심사 후 필요한 경우 개별 연락)",
        "심사 완료 후 결과 일괄 공지"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF 단일 파일 선호)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "지원 이메일 제목에 지원자 이름과 연락 가능한 전화번호 기재",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — office@massstudies.com (2024·2025년 공고 기준; 2026년 공고는 Google Form https://buly.kr/CB6JiAG). PDF 단일 파일 선호, 이메일 제목에 이름·전화번호 기재, 전화·방문 문의 불가",
      "required_docs": [
        "이력서",
        "포트폴리오(PDF 단일 파일 선호, 개인 작업 필수 포함)",
        "자기소개서"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "포트폴리오에 개인 작업을 필수 포함하고, 경력 사항 내 본인 업무를 명기(2026 공고). 공모전 작품 수록 전용 규정은 미명시.",
      "checklist": [
        "2026 공고는 건축 경력 4년차 이상 대상(신입 포함 공고는 2024-09-30~10-15, 월간 SPACE)",
        "포트폴리오는 PDF 단일 파일 선호, 개인 작업 필수 포함",
        "경력 사항 내 본인 업무 명기",
        "지원 메일 제목에 이름·연락 가능한 전화번호 기재 → office@massstudies.com (2026년은 Google Form https://buly.kr/CB6JiAG)",
        "전화·방문 문의 불가, 이메일 문의만 · 서류 심사 후 인터뷰 개별 연락"
      ],
      "notes": "대표 조민석(2003년 설립)·박기수(2024년 공고), 2026년 SPACE 공고 대표자 권경민. 2014 베니스비엔날레 한국관 커미셔너·황금사자상, 2024 서펜타인 갤러리 파빌리온 '군도의 여백'. 2026 공고는 경력 4년차 이상이며, 신입을 포함한 공고는 2024-09-30~10-15('신입 / 건축 경력 3년차 이상 / 인테리어 경력 5년차 이상'). 근무지 서울 용산구 회나무로44가길 46 1층.",
      "spec_basis": "2026 매스스터디스 채용공고(월간 SPACE 게재, 2026-03-16~03-25) + 2024-09-30~10-15 공고(신입 포함, 월간 SPACE)",
      "source_urls": [
        {
          "label": "월간 SPACE 2026 매스스터디스 채용공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTMwMDg%3D"
        },
        {
          "label": "월간 SPACE 매스스터디스 2024 공고(신입 포함)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTEzNjg%3D"
        },
        {
          "label": "매스스터디스 공식 홈페이지",
          "url": "https://massstudies.com/"
        }
      ],
      "notable_info": "대표 건축가 조민석 — 부띠크 모나코, 상하이 엑스포 2010 한국관, 페이스 갤러리 서울, 원불교 원남교당, 2024 서펜타인 파빌리온 '군도의 여백'; 2014 베니스비엔날레 황금사자상",
      "portfolio_required_note": "최신 공고는 건축 경력 4년차 이상 대상 — 신입을 포함한 공고는 2024-09-30~10-15"
    },
    {
      "id": "bcho",
      "name": "조병수건축연구소",
      "short_name": "조병수건축연구소",
      "aliases": [
        "BCHO",
        "BCHO Partners",
        "BCHO Architects",
        "bchoarchitects",
        "조병수"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.bchoarchitects.com/",
      "notice_title": "조병수건축연구소 신입사원 및 경력직(2~3년차) 모집공고",
      "notice_year": "2025년 시즌 채용 (2025년 2~3월 접수; 공고상 '~ 채용시')",
      "notice_period": "2025-02-17 ~ 2025-03-13 (공고문: ~ 채용시, 충원 시 조기 종료)",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTE3Nzc%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 게시 기간 종료(2025-03-13) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 공고문은 '1차 접수: ~ 채용시(인원충원시 조기 종료)' 표기.",
      "official_notice_url": "http://www.bchoarchitects.com/",
      "career_home_url": "http://www.bchoarchitects.com/",
      "recruit_season": "2월 중순~3월 중순 (2025-02-17~03-13 확인) — 공고상 '~ 채용시'",
      "stages": [
        "1차 전형: 서류심사(이력서·포트폴리오 이메일)",
        "2차 전형: 면접(포트폴리오 제본·이력서 출력물·발표자료 지참)"
      ],
      "portfolio_required": true,
      "max_pages": 20,
      "page_label": "PDF 20매 이내, 10MB 이내",
      "page_bucket": "16~20p",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 10,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "파일명 [Portfolio_본인이름], 이력서 [CV_본인이름], 메일 제목 [Work Inquiry_본인이름]",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — clpark.bcho@gmail.com (참조 bchoarch@gmail.com, jayoon.bcho@gmail.com); 메일 제목 [Work Inquiry_본인이름]; 2차 면접 시 포트폴리오 제본·이력서 출력물·발표자료(PDF, 당일 오전까지 송부)",
      "required_docs": [
        "이력서(A4 내 자유형식, 자기소개서·지원동기·장단기 계획 포함, 파일명 CV_이름)",
        "포트폴리오(PDF 20매 이내, 10MB 이내, 파일명 Portfolio_이름)",
        "2차 면접: 포트폴리오 제본 1부 이상, 이력서 출력물, 발표자료(PDF)"
      ],
      "language_score": "미명시 (우대: 외국어 능통자)",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (PDF 20매·10MB 이내, 파일명 Portfolio_이름 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오 PDF 20매 이내·10MB 이내, 파일명 Portfolio_이름",
        "이력서 A4 내 자유형식(자기소개서·지원동기·장단기 계획 포함), 파일명 CV_이름",
        "메일 제목 [Work Inquiry_본인이름] → clpark.bcho@gmail.com (참조 bchoarch@gmail.com, jayoon.bcho@gmail.com)",
        "2차 면접: 포트폴리오 제본 1부 이상·이력서 출력물·발표자료(PDF, 당일 오전까지 송부)",
        "전화 문의 불가, 이메일 문의만 · 2025년 공고는 신입 및 경력직(2~3년차) 동시 모집"
      ],
      "notes": "대표 조병수(1994년 개소, 하버드 GSD·몬태나대). 2023 서울도시건축비엔날레 총감독. 2025년 공고는 신입사원 및 경력직(2~3년차) 동시 모집이며 1차 접수는 '~ 채용시'. 전화 문의 불가, 이메일만. 근무지 서울 서초구 고무래로8길 4 sil빌딩 3층.",
      "spec_basis": "조병수건축연구소 신입사원 및 경력직 모집공고(월간 SPACE 게재, 2025-02-17~03-13)",
      "source_urls": [
        {
          "label": "월간 SPACE 조병수건축연구소 신입사원 및 경력직 모집공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTE3Nzc%3D"
        },
        {
          "label": "조병수건축연구소(BCHO Partners) 공식 홈페이지",
          "url": "http://www.bchoarchitects.com/"
        }
      ],
      "notable_info": "대표 건축가 조병수 — ㅁ자집·땅집·지평집, 남해 사우스케이프 호텔, 천안 현대자동차 글로벌러닝센터, 퀸마마 마켓; 2023 서울도시건축비엔날레 총감독"
    },
    {
      "id": "oneoone",
      "name": "건축사사무소 원오원아키텍스",
      "short_name": "원오원아키텍스",
      "aliases": [
        "원오원",
        "원오원아키텍스",
        "ONE O ONE",
        "ONE O ONE architects",
        "101 architects",
        "101-architects"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://101-architects.com/",
      "notice_title": "2027 원오원아키텍스 건축/인테리어 신입사원 공개 채용",
      "notice_year": "2027년도 공채 (2026년 9월 접수)",
      "notice_period": "2026-09-03 00:00 ~ 2026-09-06 23:59",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM2MTg%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-06 23:59) · 월간 SPACE·OPENINGS 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://101-architects.com/",
      "career_home_url": "http://101-architects.com/",
      "recruit_season": "9월 초 4일간 (2026-09-03~09-06 확인)",
      "stages": [
        "1차 서류심사(이력서·자기소개서·성적증명서·포트폴리오·추천서)",
        "실기시험 및 1차 면접(서류 합격자 대상, 일정 추후 공지)",
        "2차 면접(1차 면접 합격자 개별 연락)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF 형식, 양식·기준 없는 자유 형식)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "이메일 제목에 <2027 신입공채 지원> 말머리와 희망 분야(건축/인테리어) 필수 기재 — 예) <2027 신입공채 지원> 건축 분야 지원자 OOO 입니다",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — recruit@101-architects.com (제목에 <2027 신입공채 지원> 및 희망 분야 표기, 4일간만 접수)",
      "required_docs": [
        "이력서",
        "자기소개서",
        "성적증명서",
        "포트폴리오(PDF)",
        "추천서(가급적 제출)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF, 양식·기준 없는 자유 형식 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "2027 신입 공채 — 건축 또는 인테리어 분야, 2026-09-03 00:00~09-06 23:59 4일간만 접수",
        "메일 제목 <2027 신입공채 지원> + 희망 분야(건축/인테리어) 필수 → recruit@101-architects.com",
        "제출: 이력서·자기소개서·성적증명서·포트폴리오(PDF)·추천서(가급적)",
        "양식·기준 없는 자유 형식, 기간 내 제출만 인정",
        "1차 서류 → 실기시험 및 1차 면접 → 2차 면접, 채용 문의는 이메일만"
      ],
      "notes": "대표 최욱(2000년 설립). 2027 공고의 실기·1차 면접 일정이 '2025년 10월 17일'로 표기되어 있어 실제 일정은 서류 합격자 공지로 확인 필요. 채용 문의는 이메일만. 근무지 서울 서대문구 성산로 559 진솔빌딩 4층.",
      "spec_basis": "2027 원오원아키텍스 건축/인테리어 신입사원 공개 채용(월간 SPACE 게재 2026-09-03~09-06, OPENINGS 동일 공고)",
      "source_urls": [
        {
          "label": "월간 SPACE 2027 원오원아키텍스 건축/인테리어 신입사원 공개 채용",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM2MTg%3D"
        },
        {
          "label": "OPENINGS ONE O ONE architects 채용(마감)",
          "url": "https://openings.kr/jobs/1442"
        },
        {
          "label": "원오원아키텍스 공식 홈페이지",
          "url": "http://101-architects.com/"
        }
      ],
      "notable_info": "대표 건축가 최욱 — 학고재 갤러리, 현대카드 디자인 라이브러리, 국립중앙박물관 '사유의 방', 삼일빌딩 리노베이션, 설화수의 집(가회동 두 집); 2000년 설립"
    },
    {
      "id": "wise",
      "name": "와이즈건축사사무소",
      "short_name": "와이즈건축",
      "aliases": [
        "와이즈",
        "와이즈건축",
        "WISE",
        "WISE Architecture",
        "wisearchitecture"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.wisearchitecture.com",
      "notice_title": "[와이즈건축 - 신입사원 및 디자인인턴을 모집합니다]",
      "notice_year": "2025년 시즌 채용 (2025년 9~10월 접수); 2026-02 디자인인턴 공고 별도",
      "notice_period": "2025-09-10 ~ 2025-10-10 18:00",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTIzNDg%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-10-10 18:00) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 2026-02-06~02-25 디자인인턴 공고(청년디자이너 인턴십)도 확인됨.",
      "official_notice_url": "https://www.wisearchitecture.com",
      "career_home_url": "https://www.wisearchitecture.com",
      "recruit_season": "9월 초~10월 초 (2025-09-10~10-10 확인) + 2월 중순 디자인인턴(2026-02-06~02-25)",
      "stages": [
        "1차 전형: 서류 및 포트폴리오 심사(이메일)",
        "2차 전형: 인터뷰(대상자 전화 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 최대 20MB 이내)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "이메일 제목 [신입지원] ㅇㅇㅇ / [인턴지원] ㅇㅇㅇ; 포트폴리오 외 서류는 PDF 하나로 묶어 제출",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — job@wisearchitecture.com (이메일 제목에 신입/인턴 표기; 포트폴리오 외 서류는 PDF 하나로 제출)",
      "required_docs": [
        "이력서(서식 자유)",
        "포트폴리오(PDF, 최대 20MB)",
        "그 외 자기소개 자료(인터뷰 대상자에 한함)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "공동작업의 경우 본인 작업 내용을 명기해야 함(공모전 작품 수록 전용 규정은 미명시).",
      "checklist": [
        "포트폴리오 PDF 최대 20MB 이내, 공동작업은 본인 작업 내용 명기",
        "이메일 제목 [신입지원] 이름 / [인턴지원] 이름 → job@wisearchitecture.com",
        "포트폴리오 외 서류는 PDF 하나로 묶어 제출",
        "사용 가능 프로그램 명기(3D 능숙자 우대), 연락처·이메일 기재",
        "2025-09-10~10-10 18:00 접수 → 1차 서류·포트폴리오 → 2차 인터뷰(전화 개별 통보)"
      ],
      "notes": "대표 장영철·전숙희(2008년 개소, SPACE 2025 공고 대표자 표기 전숙희). 2026-02-06~02-25 디자인인턴 공고(2026년 청년디자이너 인턴십 참여기업, 인턴 4~6개월)도 확인됨. 근무지 서울 성동구 무수막18길 10(Y하우스).",
      "spec_basis": "와이즈건축 신입사원 및 디자인인턴 모집공고(월간 SPACE 게재, 2025-09-10~10-10) + 2026-02 디자인인턴 공고",
      "source_urls": [
        {
          "label": "월간 SPACE 와이즈건축 신입사원 및 디자인인턴 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTIzNDg%3D"
        },
        {
          "label": "월간 SPACE 와이즈건축 2026 디자인인턴 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTI4NzE%3D"
        },
        {
          "label": "와이즈건축 공식 홈페이지",
          "url": "https://www.wisearchitecture.com"
        }
      ],
      "notable_info": "대표 건축가 장영철·전숙희 — Y하우스, 전쟁과 여성인권 박물관, 아산나눔재단, 노무현시민센터, 이화여대 웰컴센터; 2011 젊은건축가상"
    },
    {
      "id": "djharch",
      "name": "(주)황두진건축사사무소",
      "short_name": "황두진건축",
      "aliases": [
        "황두진",
        "황두진건축",
        "DJHA",
        "Doojin Hwang Architects",
        "djharch"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://djharch.com",
      "notice_title": "2024 하반기 황두진건축사사무소 신입사원 모집",
      "notice_year": "2024년 하반기 공고 (2024년 8월 접수) — 2025 상반기 신입 선발 완료 공지(2025-06-01)",
      "notice_period": "2024-08-13 ~ 2024-08-25 23:59",
      "notice_2026_url": "https://djharch.com/home/2024-djha-recruit/",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2024-08-25 23:59) · 자사 홈페이지 news에 공고문 열람 가능. 2025-06-01 '2025 상반기 신입사원 선발 완료' 공지 확인(공고문은 미확인).",
      "official_notice_url": "https://djharch.com/home/2024-djha-recruit/",
      "career_home_url": "https://djharch.com/home/news/",
      "recruit_season": "8월 하순 (2024-08-13~08-25 확인) — 상·하반기 수시 공고 이력(2022 상반기 4월, 2021 하반기 10월)",
      "stages": [
        "1차 전형: 서류심사(자사 입사지원양식 2페이지·1개 PDF)",
        "2차 전형: 면접심사·실기시험(포트폴리오·지도교수 추천서 필수 지참, 실기 과제는 당일 공지)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (1차는 자사 입사지원양식 2페이지, 포트폴리오는 2차 전형 지참용)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF (1차 서류 1개 PDF)",
      "cover_rule": "미명시",
      "filename_rule": "1차 서류 파일명 '2024신입_○○○(성명)'",
      "blind_eval": true,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — djharch@djharch.com (1차 서류는 자사 입사지원양식 2페이지를 1개 PDF로 제출, 파일명 2024신입_성명)",
      "required_docs": [
        "입사지원양식 2페이지(홈페이지 다운로드, 연락처 필수, 성별·출신 학교 등 기재 절대 금지)",
        "2차 전형: 포트폴리오(필수), 지도교수 추천서(필수), 자격증 등 자기소개 자료"
      ],
      "language_score": "미명시 (한국어 능숙한 외국 국적자 지원 환영)",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (2차 전형 시 자격증 등 지참)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "포트폴리오는 2차 전형(면접·실기)에서 필수 지참. 1차 서류는 성별·출신 학교 등 기재를 금지하는 블라인드 규정. 공모전 작품 수록 전용 규정은 미명시.",
      "checklist": [
        "1차 서류: 자사 입사지원양식 2페이지를 1개 PDF로, 파일명 '2024신입_성명'",
        "1차 서류에는 성별·출신 학교 등 기재 절대 금지(블라인드)",
        "제출 이메일 djharch@djharch.com, 2024-08-13~08-25 23:59",
        "2차 전형: 포트폴리오(필수)·지도교수 추천서(필수) 지참, 실기 과제는 당일 공지",
        "2025-06-01 '2025 상반기 신입사원 선발 완료' 공지 확인 — 다음 공고는 홈페이지 news 확인"
      ],
      "notes": "대표 황두진(2000년 개업, 서울대·예일대, 미국건축사). 2024 하반기 공고는 1차 서류에 포트폴리오 없이 자사 양식만 제출하고 2차에서 포트폴리오 필수. 2025-06-01 '2025 상반기 신입사원 선발 완료' 공지(본문에 '2024 하반기'로 표기된 오류, 선발자 아나이스 로케). 근무지 서울 종로구 효자로7길 19 목련원.",
      "spec_basis": "2024 하반기 황두진건축사사무소 신입사원 모집(자사 홈페이지 news, 2024-08-13) + 2025 상반기 선발 완료 공지",
      "source_urls": [
        {
          "label": "황두진건축사사무소 2024 하반기 신입사원 모집(공식)",
          "url": "https://djharch.com/home/2024-djha-recruit/"
        },
        {
          "label": "황두진건축사사무소 news",
          "url": "https://djharch.com/home/news/"
        },
        {
          "label": "황두진건축사사무소 2025 상반기 신입사원 선발 완료",
          "url": "https://djharch.com/home/2025-%ec%83%81%eb%b0%98%ea%b8%b0-%ed%99%a9%eb%91%90%ec%a7%84%ea%b1%b4%ec%b6%95-%ec%8b%a0%ec%9e%85%ec%82%ac%ec%9b%90-%ec%84%a0%eb%b0%9c-%ec%99%84%eb%a3%8c/"
        }
      ],
      "notable_info": "대표 건축가 황두진 — 목련원, 캐슬 오브 스카이워커스, 북촌 한옥 무무헌·목경헌, 스톡홀름 동아시아박물관 한국관; '무지개떡 건축'",
      "portfolio_required_note": "1차 서류에는 포트폴리오 대신 자사 양식 제출, 2차 전형에서 포트폴리오 필수 지참"
    },
    {
      "id": "hyp",
      "name": "유현준앤파트너스건축사사무소",
      "short_name": "유현준앤파트너스(HYP)",
      "aliases": [
        "유현준",
        "유현준건축",
        "유현준건축사사무소",
        "유현준앤파트너스",
        "HYP",
        "Hyunjoon Yoo + Partners",
        "Hyunjoon Yoo Architects",
        "에이치와이피건축사사무소",
        "hyunjoonyoo"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://hyunjoonyoo.com",
      "notice_title": "2027 신입사원 공개채용 (HYP)",
      "notice_year": "2027년도 공채 (2026년 8~9월 접수)",
      "notice_period": "2026-08-24 ~ 2026-09-06",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM1Mzg%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-06) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "https://hyunjoonyoo.com/contact.html",
      "career_home_url": "https://hyunjoonyoo.com/contact.html",
      "recruit_season": "8월 말~9월 초 (2026-08-24~09-06 확인; 2025년도 8월 27일~9월 26일)",
      "stages": [
        "1차 서류심사(포트폴리오+이력서)",
        "2차 개별 인터뷰(서류 합격자 개별 통보 후 진행)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오+이력서 1개 PDF 파일, 100MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 100,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "포트폴리오+이력서를 1개의 PDF 파일로 제출",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — yoo@hyunjoonyoo.com (포트폴리오+이력서 1개 PDF 100MB 이하; 졸업(예정)증명서·수상 증빙은 해당자)",
      "required_docs": [
        "포트폴리오+이력서(1개 PDF, 100MB 이하)",
        "졸업(예정)증명서 및 수상 증빙자료(해당자)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격에 공모전 수상 요건 없음. '수상 증빙자료(해당자에 한함)'를 제출서류에 포함.",
      "portfolio_competition_rule": "미명시 (포트폴리오+이력서 1개 PDF 100MB 이하 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오+이력서를 1개 PDF 파일로, 100MB 이하",
        "이메일 접수 yoo@hyunjoonyoo.com (졸업(예정)증명서·수상 증빙은 해당자)",
        "제출기간 2026-08-24~09-06, 2027년 신입사원",
        "1차 서류심사 → 2차 개별 인터뷰(서류 합격자 개별 통보)",
        "수습기간 3개월, 문의 02-548-8508(내선 210)"
      ],
      "notes": "대표 유현준(홍익대 건축도시대학 교수), SPACE 공고 표기 대표자 전지영. 구 유현준건축사사무소 → 유현준앤파트너스 → 2026~2027 공고 '에이치와이피건축사사무소(HYP)'. 수습기간 3개월, 문의 02-548-8508(내선 210). 공식 홈페이지 contact에 'Job offer: Apply for Staff Position or Internship by yoo@hyunjoonyoo.com' 안내. 근무지 서울 강남구 도산대로54길 27.",
      "spec_basis": "2027 HYP(유현준앤파트너스) 신입사원 공개채용(월간 SPACE 게재, 2026-08-24~09-06) + 자사 contact 페이지",
      "source_urls": [
        {
          "label": "월간 SPACE 에이치와이피건축사사무소(HYP) 2027 신입사원 공개채용",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM1Mzg%3D"
        },
        {
          "label": "HYUNJOON YOO + PARTNERS 공식 contact(채용 안내)",
          "url": "https://hyunjoonyoo.com/contact.html"
        },
        {
          "label": "월간 SPACE 유현준앤파트너스 2026 신입사원 공개채용(참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTIzMDM%3D"
        }
      ],
      "notable_info": "대표 건축가 유현준 — 아페르 한강, 세종 산성교회, 압해읍 종합복지회관 'Void', 전주 첫 마중길; 저서 『도시는 무엇으로 사는가』·『어디서 살 것인가』"
    },
    {
      "id": "lifethings",
      "name": "(주)삶것건축사사무소",
      "short_name": "삶것",
      "aliases": [
        "삶것",
        "Lifethings",
        "LIFETHINGS",
        "lifethings"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://lifethings.in",
      "notice_title": "Lifethings/삶것 사람구함(27년 상반기 장기 인턴)",
      "notice_year": "2027년 상반기 장기 인턴 (2026년 12월 접수 중)",
      "notice_period": "2026-12-17 ~ 2026-12-31",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MTY%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-31 마감) · 월간 SPACE·OPENINGS 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://lifethings.in",
      "career_home_url": "http://lifethings.in",
      "recruit_season": "12월 중순~말 (2026-12-17~12-31 확인) — 2027년 상반기 장기 인턴(2027년 1~8월 근무)",
      "stages": [
        "서류 검토(포트폴리오·링크)",
        "개별 인터뷰(서류 검토 후 개별 연락)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 10MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 10,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — life@lifethings.in (포트폴리오 PDF 10MB 이하; 관련 인스타그램·유튜브·웹사이트 링크 첨부)",
      "required_docs": [
        "포트폴리오(PDF, 10MB 이하, 공동작업은 본인 역할 명확히 기재)",
        "작업 관련 인스타그램·유튜브·웹사이트 링크(있다면)",
        "힉스필드 활용 영상 링크(해당자)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "공동작업은 본인의 역할을 명확히 기재해야 함(공모전 작품 수록 전용 규정은 미명시). 2022년 신입 공고는 '공모·제안·사업성검토 작업은 포함하지 말 것, 실무작업은 1/4 이상 책임 참여분만' 규정.",
      "checklist": [
        "2027년 상반기 장기 인턴(2027-01~08, 계약직, 월 2,236,300원) — 컴퓨테이션·코딩 경험자 대상",
        "포트폴리오 PDF 10MB 이하 → life@lifethings.in, 공동작업은 본인 역할 명확히 기재",
        "작업 관련 인스타그램·유튜브·웹사이트 링크 첨부(힉스필드 영상 링크는 우대)",
        "접수 2026-12-17~12-31, 서류 검토 후 개별 인터뷰",
        "정규직 신입 공고는 2022년이 최신(학생 작품 필수 포함)"
      ],
      "notes": "대표 김지연(SPACE 표기), 설립자 양수인. 최신 공고는 2027년 상반기 장기 인턴(계약직, 2027-01~08, 월 2,236,300원)으로 컴퓨테이션·코딩 경험자 대상. 정규직 신입 공고는 2022년이 최신(포트폴리오 PDF 10MB 이하·학생 작품 필수·공모/제안/사업성검토 작업 제외·실무작업은 1/4 이상 책임 참여분만 포함·본인 역할 명확 표기). 근무지 서울 마포구 토정로9길 2 3층(상수동).",
      "spec_basis": "Lifethings/삶것 2027년 상반기 장기 인턴 공고(월간 SPACE 2026-12-17~12-31, OPENINGS 1412) + 2022년 신입 공고",
      "source_urls": [
        {
          "label": "월간 SPACE Lifethings/삶것 사람구함(27년 상반기 장기 인턴)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MTY%3D"
        },
        {
          "label": "OPENINGS (주)삶것건축사사무소 인턴 채용",
          "url": "https://openings.kr/jobs/1412"
        },
        {
          "label": "삶것 공식 홈페이지",
          "url": "http://lifethings.in"
        },
        {
          "label": "월간 SPACE 삶것 2022 신입·인턴 공고(참고)",
          "url": "https://vmspace.com/eng/job/job_view.html?base_seq=OTA2Mw%3D%3D"
        }
      ],
      "notable_info": "대표 건축가 양수인·김지연 — 헬리녹스 크리에이티브 센터 부산, 컬쳐랜드 사옥, PKM 갤러리, 코스모 40; 2017 MoMA·MMCA 젊은 건축가 프로그램 우승"
    },
    {
      "id": "fhhh",
      "name": "푸하하하프렌즈",
      "short_name": "푸하하하프렌즈",
      "aliases": [
        "푸하하하",
        "FHHH",
        "FHHH Friends",
        "FHHH friends",
        "푸하하하건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://fhhhfriends.com",
      "notice_title": "2026 신입사원모집",
      "notice_year": "2026년도 신입사원 모집 (2025년 9월 접수, 2026-01-02 입사)",
      "notice_period": "2025-09-10 10:00 ~ 23:59",
      "notice_2026_url": "https://fhhhfriends.com/2026-%E1%84%89%E1%85%B5%E1%86%AB%E1%84%8B%E1%85%B5%E1%86%B8%E1%84%89%E1%85%A1%E1%84%8B%E1%85%AF%E1%86%AB%E1%84%86%E1%85%A9%E1%84%8C%E1%85%B5%E1%86%B8",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2025-09-10 23:59) · 자사 홈페이지에 공고문 열람 가능.",
      "official_notice_url": "https://fhhhfriends.com/2026-%E1%84%89%E1%85%B5%E1%86%AB%E1%84%8B%E1%85%B5%E1%86%B8%E1%84%89%E1%85%A1%E1%84%8B%E1%85%AF%E1%86%AB%E1%84%86%E1%85%A9%E1%84%8C%E1%85%B5%E1%86%B8",
      "career_home_url": "https://fhhhfriends.com/news",
      "recruit_season": "9월 초 하루 접수 (2025-09-10 확인, 2026-01-02 입사) — 가을 모집 중심, 2024년 봄 모집도 있었음",
      "stages": [
        "1차 전형: 서류 및 포트폴리오 심사(2025-09-17 발표)",
        "2차 전형: 면접(2025-09-24)",
        "최종 발표(2025년 9월 중, 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 100MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 100,
      "dpi_min": null,
      "file_format": "PDF (zip 압축 제출)",
      "cover_rule": "미명시",
      "filename_rule": "제출서류를 zip으로 압축해 파일명 '전화번호.zip' (예: 010.1234.5897.zip)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — fhhh.recruit@gmail.com (모든 서류를 zip 압축, 파일명 전화번호.zip; 문의 fhhhs@naver.com)",
      "required_docs": [
        "포트폴리오(PDF, 100MB 이하)",
        "푸하하하프렌즈 입사지원서 v.2.6(지정 양식, dropbox 다운로드)",
        "졸업(예정)증명서",
        "성적증명서"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF 100MB 이하 — 공모전 작품 수록·역할 표기 전용 규정 없음). 디자인플러스 2025 인터뷰에서 공동작업의 역할 구분을 위해 포트폴리오와 함께 건축 관련 자유주제 에세이를 받는다고 소개(2026 공고문에는 에세이 항목 미표기).",
      "checklist": [
        "2026 신입 — 2025-09-10 10:00~23:59 하루 접수, 2026-01-02 입사",
        "포트폴리오 PDF 100MB 이하 + 입사지원서 v.2.6(지정 양식) + 졸업(예정)증명서 + 성적증명서",
        "모든 서류를 zip 압축, 파일명 '전화번호.zip' → fhhh.recruit@gmail.com",
        "1차 서류·포트폴리오(09-17) → 2차 면접(09-24) → 최종 발표(2025년 9월 중)",
        "문의는 이메일 fhhhs@naver.com"
      ],
      "notes": "공동 대표 윤한진·한승재·한양규(2013년 설립). 2026 신입은 2025-09-10 하루 접수·2026-01-02 입사. 2025 디자인플러스 인터뷰에서 공동작업의 역할 구분을 위해 포트폴리오와 함께 건축 관련 자유주제 에세이를 받는다고 소개(2026 공고문에는 에세이 항목 미표기). 2023 공고는 79명 지원 중 2차 전형 4명 선정.",
      "spec_basis": "푸하하하프렌즈 2026 신입사원모집(자사 홈페이지 공고, 2025-09-10 접수)",
      "source_urls": [
        {
          "label": "FHHH 2026 신입사원모집(공식)",
          "url": "https://fhhhfriends.com/2026-%E1%84%89%E1%85%B5%E1%86%AB%E1%84%8B%E1%85%B5%E1%86%B8%E1%84%89%E1%85%A1%E1%84%8B%E1%85%AF%E1%86%AB%E1%84%86%E1%85%A9%E1%84%8C%E1%85%B5%E1%86%B8"
        },
        {
          "label": "FHHH NEWS",
          "url": "https://fhhhfriends.com/news"
        },
        {
          "label": "디자인플러스 푸하하하 프렌즈 인터뷰(2025)",
          "url": "https://design.co.kr/article/133069/"
        }
      ],
      "notable_info": "공동 대표 윤한진·한승재·한양규 — 하이브 신사옥, 디스이즈네버댓 사옥(2025 서울시 건축상 대상), 성수연방, 오르오르; 2019 젊은건축가상"
    },
    {
      "id": "archium",
      "name": "(주)건축사사무소 아르키움",
      "short_name": "아르키움",
      "aliases": [
        "아르키움",
        "archium",
        "Archium",
        "ARCHIUM"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.archium.co.kr",
      "notice_title": "아르키움 인턴/신입/경력 모집",
      "notice_year": "2025년 시즌 채용 (2025년 3월 접수)",
      "notice_period": "2025-03-11 ~ 2025-03-23",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTE4MzM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-03-23) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://www.archium.co.kr",
      "career_home_url": "http://www.archium.co.kr",
      "recruit_season": "3월 중순 (2025-03-11~03-23 확인)",
      "stages": [
        "1차: 서류 및 포트폴리오 심사",
        "2차: 면접(개별 연락 후 일정 조율)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 30MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 30,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "모든 자료를 zip 압축, 파일명 '지원분야_본인이름_전화번호.zip' (예: 신입_김인철_01012341234.zip)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — archium1986@naver.com (모든 자료 zip 압축, 파일명 지원분야_이름_전화번호.zip)",
      "required_docs": [
        "포트폴리오(PDF, 30MB 이하)",
        "입사지원서(자기소개 대신 건축에 관한 자유 주제, A4 2장 이내)",
        "졸업증명서",
        "성적증명서(신입)",
        "각종 공모전 수상 증빙자료"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (공모전 수상 증빙자료 첨부)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "'각종 공모전 수상 증빙자료'를 제출서류에 포함하도록 안내(지원자격·우대 문구는 아님).",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF 30MB 이하 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오 PDF 30MB 이하",
        "입사지원서는 자기소개 대신 건축에 관한 자유 주제, A4 2장 이내",
        "모든 자료를 zip 압축, 파일명 '지원분야_이름_전화번호.zip' → archium1986@naver.com",
        "졸업증명서·성적증명서(신입)·공모전 수상 증빙자료 첨부",
        "1차 서류·포트폴리오 → 개별 연락 후 면접, 전화 문의 없이 이메일만"
      ],
      "notes": "대표 김인철(홍익대·국민대 대학원, 중앙대 교수 역임, 부산광역시 총괄건축가). 2022년 공고에서는 파일명 '본인이름_전화번호.zip'. 전화 문의 없이 이메일만. 근무지 서울 성동구 상원12길 21 6층(성수동1가).",
      "spec_basis": "아르키움 인턴/신입/경력 모집(월간 SPACE 게재, 2025-03-11~03-23)",
      "source_urls": [
        {
          "label": "월간 SPACE 아르키움 인턴/신입/경력 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTE4MzM%3D"
        },
        {
          "label": "아르키움 공식 홈페이지",
          "url": "http://www.archium.co.kr"
        }
      ],
      "notable_info": "대표 건축가 김인철 — 김옥길기념관, 웅진씽크빅 사옥, 어반 하이브, 호수로 가는 집, 캄보디아 바탐방 교당"
    },
    {
      "id": "leeon",
      "name": "(주)건축사사무소 리옹",
      "short_name": "리옹",
      "aliases": [
        "리옹",
        "아뜰리에 리옹 서울",
        "아뜰리에리옹서울",
        "Ateliers Lion Seoul",
        "LEEON Architects",
        "LEEON",
        "leeonarchitects"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://leeonarchitects.com",
      "notice_title": "㈜건축사사무소리옹 신입사원 채용",
      "notice_year": "2026년 시즌 채용 (2026년 9월 접수)",
      "notice_period": "2026-09-07 00:00 ~ 2026-09-10 23:59",
      "notice_2026_url": "https://openings.kr/jobs/1917",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-10 23:59) · OPENINGS 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "https://leeonarchitects.com",
      "career_home_url": "https://leeonarchitects.com",
      "recruit_season": "9월 초 4일간 (2026-09-07~09-10 확인), 입사 예정일 11월 2일 이후",
      "stages": [
        "1차 서류심사(2026-09-16 결과 발표)",
        "2차 면접(2026-09-21~22)",
        "최종 결과 발표(2026-09-29)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 자유 형식)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "이메일 제목에 기재(OPENINGS 미러에서 형식 마스킹)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — OPENINGS 미러에서 주소 마스킹(공식 공고문 확인 필요; 2021년 공고 기준 info@leeonarchitects.com). 면접 시 자신을 소개할 수 있는 자료 자유 지참",
      "required_docs": [
        "이력서",
        "간단한 자기소개서",
        "성적증명서",
        "포트폴리오(PDF)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF, 자유로운 형식 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "신입사원 — 2026-09-07 00:00~09-10 23:59 4일간만 접수",
        "제출: 이력서, 간단한 자기소개서, 성적증명서, 포트폴리오(PDF) — 자유 형식",
        "이메일 접수(주소는 OPENINGS 미러에서 마스킹, 공식 공고문 확인 필요)",
        "서류 결과 2026-09-16 → 면접 2026-09-21~22 → 최종 결과 2026-09-29 → 입사 11월 2일 이후",
        "면접 시 자신을 소개할 수 있는 자료 자유 지참"
      ],
      "notes": "대표 이소진(DPLG 프랑스 국가공인 건축사·대한민국 건축사). 2007년 '아뜰리에 리옹 서울(Ateliers Lion Seoul)'로 설립, 현재 상호 (주)건축사사무소 리옹(LEEON Architects). OPENINGS 미러에서 이메일이 마스킹되어 있고, 2021년 SPACE 공고 기준 info@leeonarchitects.com(제출 전 재확인 필요). 근무지 서울 마포구 독막로 33 3층(합정동).",
      "spec_basis": "건축사사무소 리옹 신입사원 채용 공고(OPENINGS 1917, 2026-09-07~09-10)",
      "source_urls": [
        {
          "label": "OPENINGS 건축사사무소 리옹 신입사원 채용(마감)",
          "url": "https://openings.kr/jobs/1917"
        },
        {
          "label": "LEEON Architects 공식 홈페이지 about",
          "url": "https://leeonarchitects.com/about"
        },
        {
          "label": "월간 SPACE 건축사사무소 리옹 공고(2021, 이메일 참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=NDI0Mw%3D%3D"
        }
      ],
      "notable_info": "대표 건축가 이소진 — 윤동주문학관(2014 서울시 건축상 대상), 강감찬 도시농업센터, 배봉산·삼청공원 숲속도서관; 건축+도시설계"
    },
    {
      "id": "nameless",
      "name": "네임리스건축사사무소",
      "short_name": "네임리스건축",
      "aliases": [
        "네임리스",
        "네임리스건축",
        "NAMELESS",
        "NAMELESS Architecture",
        "namelessarchitecture"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.namelessarchitecture.com",
      "notice_title": "신입사원, 경력사원 수시모집 (공식 홈페이지 Contact 안내)",
      "notice_year": "상시 모집 (2026-12-19 확인)",
      "notice_period": "상시 (Ongoing)",
      "notice_2026_url": "http://namelessarchitecture.com/nameless/contact.html",
      "notice_link_type": "direct_official",
      "notice_status": "공식 홈페이지 Contact에 '신입사원, 경력사원 수시모집' 안내 · 상시 접수.",
      "official_notice_url": "http://namelessarchitecture.com/nameless/contact.html",
      "career_home_url": "http://namelessarchitecture.com/nameless/contact.html",
      "recruit_season": "상시 채용 (공식 홈페이지 Contact 안내)",
      "stages": [
        "이메일 서류 접수(이력서·포트폴리오)",
        "서류 검토 후 개별 연락(상세 전형 미명시)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오 10MB 이내)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 10,
      "dpi_min": null,
      "file_format": "미명시 (이메일 첨부)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": false,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — namelessarchitecture@gmail.com (이력서, 포트폴리오 10MB 이내 이메일 접수)",
      "required_docs": [
        "이력서",
        "포트폴리오(10MB 이내)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공식 홈페이지 채용 안내에 공모전 수상 관련 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 10MB 이내 이메일 접수 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "상시 채용 — 신입사원·경력사원 수시모집",
        "이력서·포트폴리오를 10MB 이내로 이메일 접수 → namelessarchitecture@gmail.com",
        "전형 단계·파일 형식 등 상세 내용은 공식 홈페이지에 없어 이메일 문의 필요",
        "2단계·PT 등 추가 전형 여부는 공고문에 명시되지 않음"
      ],
      "notes": "공동 대표 나은중·유소래·이창수. 2010년 뉴욕 개소 후 서울로 확장. 전형 단계·파일 형식 등 상세 내용은 공식 홈페이지에 없어 이메일 문의 필요(2단계·PT 여부 미명시). 근무지 서울 중랑구 망우로 214 우도빌딩 6층.",
      "spec_basis": "NAMELESS 공식 홈페이지 Contact 채용 안내(상시) + About",
      "source_urls": [
        {
          "label": "NAMELESS contact(수시모집 안내)",
          "url": "http://namelessarchitecture.com/nameless/contact.html"
        },
        {
          "label": "NAMELESS about",
          "url": "http://www.namelessarchitecture.com/nameless/about.html"
        }
      ],
      "notable_info": "공동 대표 나은중·유소래·이창수 — S 라이브러리, 다이얼로그, 자라나는 숲, 달빛노들; 2011 미국건축연맹 젊은건축가상·2017 오늘의 젊은예술가상"
    },
    {
      "id": "studioheech",
      "name": "주건축사사무소 스튜디오 히치",
      "short_name": "스튜디오 히치",
      "aliases": [
        "스튜디오 히치",
        "스튜디오히치",
        "STUDIO HEECH",
        "Studio Heech",
        "studioheech"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.studioheech.com",
      "notice_title": "주건축사사무소 스튜디오히치 경력 채용공고 (2-4년차)",
      "notice_year": "2026년 시즌 채용 (2026년 12월 접수) — 자사 Work with Us 페이지 상시 안내 병행",
      "notice_period": "2026-12-14 ~ 2026-12-22",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MDM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-22 마감) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 자사 Work with Us 페이지 상시 안내.",
      "official_notice_url": "https://www.studioheech.com/index.php/practice/work-with-us/",
      "career_home_url": "https://www.studioheech.com/index.php/practice/work-with-us/",
      "recruit_season": "수시 (2026-12-14~12-22 공고 확인; 자사 페이지 상시 안내)",
      "stages": [
        "서류 검토(이력서 CV·워크샘플·커버레터)",
        "검토 후 개별 연락(면접 등 상세 일정 미명시)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (워크샘플·포트폴리오 10MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 10,
      "dpi_min": null,
      "file_format": "미명시 (이메일 첨부)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — jobs@studioheech.com (이력서 CV·워크샘플·커버레터; 메일 용량 10MB 이하)",
      "required_docs": [
        "이력서(CV)",
        "워크샘플/포트폴리오(10MB 이하)",
        "커버레터(자기소개)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (워크샘플·포트폴리오 10MB 이하 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "2026 공고는 경력 2-4년차 대상 — 자사 Work with Us 페이지는 '신입 및 경력 인재' 상시 안내",
        "제출: 이력서 CV, 워크샘플(포트폴리오), 커버레터 — 메일 용량 10MB 이하",
        "이메일 접수 jobs@studioheech.com (2026 공고 접수 12-14~12-22)",
        "문의 02-543-7919, 근무지 서울 용산구 한강대로62다길 11 2층",
        "검토 후 개별 연락(면접 등 상세 일정 미명시)"
      ],
      "notes": "대표 박희찬·최선우(2018년 설립, SPACE 2026 공고 표기 대표자 최선우·박희찬). 2026 공고는 경력 2-4년차 대상이나 자사 Work with Us 페이지는 '신입 및 경력 인재' 상시 모집 안내, 영어 안내(서울 근무 자격)도 병기. 건축·공간 실시설계 유경험자 우대. 근무지 서울 용산구 한강대로62다길 11 2층. 2026-12-21 재확인 시 모집기간이 12-22까지로 연장됐고(포털 모집분야 표기는 2-4년차 경력사원), 본문에는 경력 건축가 2-3년차로 적혀 있음.",
      "spec_basis": "스튜디오히치 경력 채용공고(월간 SPACE 게재, 2026-12-14~12-22) + 자사 Work with Us 페이지",
      "source_urls": [
        {
          "label": "월간 SPACE 스튜디오히치 경력 채용공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MDM%3D"
        },
        {
          "label": "STUDIO HEECH Work with Us(상시 안내)",
          "url": "https://www.studioheech.com/index.php/practice/work-with-us/"
        },
        {
          "label": "STUDIO HEECH 공식 홈페이지",
          "url": "https://www.studioheech.com"
        }
      ],
      "notable_info": "대표 건축가 박희찬 — 산양양조장, 제주 중문 포스리하우스, 2025 베니스비엔날레 한국관 <나무의 시간>, 서울어반핀볼머신; 2026 Architectural Record Design Vanguard"
    },
    {
      "id": "obba",
      "name": "OBBA",
      "short_name": "OBBA",
      "aliases": [
        "OBBA",
        "오비바",
        "Office for Beyond Boundaries Architecture",
        "o-bba"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.o-bba.com",
      "notice_title": "[OBBA] 신입 및 경력 사원 모집",
      "notice_year": "2025년 시즌 채용 (2025년 4~5월 접수, 2024-01-03 '채용완료시까지' 공고 이력)",
      "notice_period": "2025-04-21 ~ 2025-05-31",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTE5MzI%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-05-31) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 공고상 '접수 순서대로 심사, 채용시 모집 중단'.",
      "official_notice_url": "http://www.o-bba.com",
      "career_home_url": "http://www.o-bba.com",
      "recruit_season": "4월 하순~5월 말 (2025-04-21~05-31 확인); 2024-01-03~'채용완료시까지' 공고 이력",
      "stages": [
        "1차 서류심사(이력서·자기소개서·포트폴리오 PDF 이메일)",
        "2차 면접(서류 통과자 개별 공지)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF 파일)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — mailtoobba@gmail.com (이력서·자기소개서·포트폴리오 등 PDF)",
      "required_docs": [
        "이력서",
        "자기소개서",
        "포트폴리오(PDF) 등"
      ],
      "language_score": "미명시 (영어 능통자 우대)",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "2025 신입 및 경력 사원 — 접수 순서대로 심사, 채용 시 모집 중단",
        "제출: 이력서·자기소개서·포트폴리오 등 PDF → mailtoobba@gmail.com",
        "지원자격: 건축 관련 전공 4년제·5년제 대학/대학원 졸업 또는 졸업예정자",
        "우대: 각종 프로그램 활용, 운전 가능자, 영어 능통자, 주체적 프로젝트 참여",
        "1차 서류심사 → 2차 면접(1차 통과자 개별 공지)"
      ],
      "notes": "공동 대표 곽상준·이소정(2012년 설립). 우대: 운전 가능자, 영어 능통자, 각종 프로그램 활용 가능자, 주체적 프로젝트 참여. 근무지 서울 마포구 월드컵북로5길 29 3층(서교동).",
      "spec_basis": "OBBA 신입 및 경력 사원 모집(월간 SPACE 게재, 2025-04-21~05-31)",
      "source_urls": [
        {
          "label": "월간 SPACE [OBBA] 신입 및 경력 사원 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTE5MzI%3D"
        },
        {
          "label": "OBBA 공식 홈페이지",
          "url": "http://www.o-bba.com"
        }
      ],
      "notable_info": "공동 대표 곽상준·이소정 — The Vault House(하동), The Illusion, HWN HQ, Daehan Yeonhyang; 2026 C3KOREA 선정 한국 상위 30개 건축사무소 11위"
    },
    {
      "id": "bbkarchi",
      "name": "배병길도시건축연구소",
      "short_name": "배병길도시건축연구소",
      "aliases": [
        "배병길",
        "BBK ARCHI",
        "bbkarchi",
        "배병길 건축도시연구소",
        "배병길도시건축연구소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.bbkarchi.com",
      "notice_title": "배병길도시건축연구소 경력 및 신입 채용",
      "notice_year": "2026년 시즌 채용 (2026년 9월 접수, 충원 시까지)",
      "notice_period": "2026-09-08 ~ 충원 시까지",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM2MjQ%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 충원 시까지 접수(2026-09-08 게시) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://www.bbkarchi.com",
      "career_home_url": "http://www.bbkarchi.com",
      "recruit_season": "수시 — 2026-06-29·2026-08-13·2026-09-08 공고, 2026-11-11 경력 공고 게시(모두 충원 시까지)",
      "stages": [
        "1차 전형: 서류심사(이력서·포트폴리오 PDF 이메일)",
        "2차 전형: 개별면접(1차 합격자 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (Portfolio-PDF; 과거 공고 기준 20매 이내)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — bbkarchi@hanmail.net (이력서에 자기소개서·증명서 사본 포함, Portfolio PDF 첨부; 전화 문의 불가)",
      "required_docs": [
        "이력서(지원동기·자기소개서·성적·경력·수상 및 자격증 증명서 사본 포함)",
        "포트폴리오(PDF)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (특기: 건축사 자격증 소지·국내외 공모전 당선 유경험 특별우대)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "우대",
      "competition_rule_detail": "특기사항 — 건축사 자격증 소지, 국내외 공모전 당선 유경험 특별우대. 공통사항 — 공동주택 및 문화시설 공모전 당선 유경험 참가자.",
      "portfolio_competition_rule": "이력서에 수상 증명서 사본을 포함. 과거 공고 기준 '본인 작업 우선, 공동작업은 참여 부분 명기, PDF 20매 이내'(2026 공고에는 매수·역할 표기 문구 미명시).",
      "checklist": [
        "2026 채용 — 건축설계 및 도시디자인 신입·경력, 충원 시까지 접수",
        "이력서(지원동기·자기소개서·성적·경력·수상 및 자격증 증명서 사본 포함) + 포트폴리오 PDF",
        "이메일 bbkarchi@hanmail.net (전화 문의 불가, 결과 개별 통지 없음)",
        "건축사 자격증·국내외 공모전 당선 유경험자 특별우대",
        "1차 서류심사 → 2차 개별면접, 근무지 서울 종로구 자하문로4길 21-5 3층"
      ],
      "notes": "대표 배병길(김중업 제자, 한국건축가협회장·FIKA 대표회장·UIA 2017 세계건축대회 대회장 역임). 근무형태 정규직 및 계약직(최소 3개월). 2026-06-29·2026-08-13·2026-09-08 신입·경력 공고와 2026-11-11 경력 공고 모두 충원 시까지. 근무지 서울 종로구 자하문로4길 21-5 3층(경복궁역 도보 3분).",
      "spec_basis": "배병길도시건축연구소 경력 및 신입 채용(월간 SPACE 게재 2026-09-08~충원시) + 과거 공고(포트폴리오 20매 기준)",
      "source_urls": [
        {
          "label": "월간 SPACE 배병길도시건축연구소 경력 및 신입 채용",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM2MjQ%3D"
        },
        {
          "label": "월간 SPACE 배병길도시건축연구소 경력 및 신입 채용(2026-08-13)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM1NDk%3D"
        },
        {
          "label": "월간 SPACE 배병길도시건축연구소 경력 및 신입 채용(2026-06-29)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM0MTQ%3D"
        },
        {
          "label": "배병길도시건축연구소 공식 홈페이지",
          "url": "http://www.bbkarchi.com"
        }
      ],
      "notable_info": "대표 건축가 배병길 — 국제갤러리(1991, 한국 최초 해체주의 건축), 갤러리 현대, 학의재, 수도원 묵당, 김천역사문화박물관; '염치의 미학'"
    },
    {
      "id": "skm",
      "name": "에스케이엠건축사사무소",
      "short_name": "SKM Architects",
      "aliases": [
        "SKM",
        "SKM Architects",
        "skma",
        "에스케이엠",
        "에스케이엠건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.skma.com",
      "notice_title": "SKM Architects - 건축경력직 모집",
      "notice_year": "2026년 시즌 채용 (2026년 11~12월 접수) — 경력 5년 이상 대상; 신입 포함 공고는 2022년이 최신",
      "notice_period": "2026-11-27 ~ 2026-12-31",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM4NDY%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-31 마감) · 월간 SPACE·OPENINGS 채용공고(채용포털 미러)에서 열람 가능. 2026 공고는 건축설계 경력 5년 이상 경력직 대상(신입 포함 공고는 2022년이 최신).",
      "official_notice_url": "https://www.skma.com",
      "career_home_url": "https://www.skma.com",
      "recruit_season": "11월 말~12월 말 (2026-11-27~12-31 확인) — 건축설계 경력 5년 이상 수시채용",
      "stages": [
        "1차 전형: 서류 전형(이메일 접수)",
        "2차 전형: 면접 전형(포트폴리오 지참)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오 양식 제한 없음)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미명시",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — person@skma.com (원서는 이메일만 접수)",
      "required_docs": [
        "입사지원서 및 자기소개서",
        "포트폴리오(양식 제한 없음)",
        "졸업증명서 및 성적증명서(학부·대학원)",
        "입상증명서류(해당자)",
        "경력자는 프로젝트 담당 업무 명시",
        "지도교수 추천서"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (입상증명서류·지도교수 추천서 제출서류)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "'입상증명서류(해당자)'를 제출서류에 포함(지원자격·우대 문구는 아님).",
      "portfolio_competition_rule": "포트폴리오 양식 제한 없음. 경력자는 프로젝트의 담당 업무를 명시해야 함. 공모전 작품 수록 전용 규정은 미명시.",
      "checklist": [
        "2026 공고는 건축설계 경력 5년 이상 수시채용 — 신입 모집 아님(신입 포함 공고는 2022-06-13~06-30)",
        "제출: 입사지원서·자기소개서, 포트폴리오(양식 제한 없음), 졸업·성적증명서, 입상증명서류(해당자)",
        "경력자는 프로젝트 담당 업무 명시, 지도교수 추천서 제출",
        "이메일 접수 person@skma.com, 2026-11-27~12-31",
        "1차 서류 전형 → 2차 면접 전형(포트폴리오 지참)"
      ],
      "notes": "대표 민성진(1964년생, USC·하버드 GSD, 1995년 설립). 2026 공고는 건축설계 경력 5년 이상 수시채용으로 신입 모집이 아님. 최근 확인된 신입 포함 공고는 2022-06-13~06-30(신입 00명, 포트폴리오 양식 제한 없음, person@skma.com). 메인 툴 CAD/RHINO/SketchUp/Adobe/LUMION/Enscape. 근무지 서울 강남구 삼성로122길 33 SKM빌딩 1층.",
      "spec_basis": "SKM Architects 건축경력직 모집(월간 SPACE 2026-11-27~12-31, OPENINGS 3682·3683) + 2022년 신입 공고(참고)",
      "source_urls": [
        {
          "label": "월간 SPACE SKM Architects 건축경력직 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM4NDY%3D"
        },
        {
          "label": "OPENINGS SKM Architects 채용(신입 카테고리, 본문은 경력 5년 이상)",
          "url": "https://openings.kr/jobs/3682"
        },
        {
          "label": "SKM Architects 공식 홈페이지",
          "url": "https://www.skma.com"
        },
        {
          "label": "월간 SPACE SKM ARCHITECTS 2022 신입·경력 모집(참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=ODU5Ng%3D%3D"
        }
      ],
      "notable_info": "대표 건축가 민성진 — 빌리지 드 아난티, 클레이아크 김해미술관, 아난티 코브, SK본사 리노베이션, 준오아카데미; 1995년 설립",
      "portfolio_required_note": "2026 공고는 경력 5년 이상 대상 — 신입 포함 공고는 2022-06-13~06-30"
    },
    {
      "id": "acolab",
      "name": "(주)에이코랩건축사사무소",
      "short_name": "에이코랩",
      "aliases": [
        "에이코랩",
        "a.co.lab",
        "acolab",
        "A.CO.LAB",
        "a-co-lab",
        "Acolabb",
        "에이코랩건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.acolab.co.kr/",
      "notice_title": "에이코랩과 함께 할 젊은 건축가를 찾습니다! (상시 모집)",
      "notice_year": "상시 모집 (2026-12-19 확인)",
      "notice_period": "상시 (수시 모집)",
      "notice_2026_url": "https://acolab.co.kr/Information",
      "notice_link_type": "direct_official",
      "notice_status": "공식 홈페이지 Information의 [Job] 코너에 상시 모집 게시 · 수시 모집(2026-12-19 확인).",
      "official_notice_url": "https://acolab.co.kr/Information",
      "career_home_url": "https://acolab.co.kr/Information",
      "recruit_season": "수시 모집 (공식 홈페이지 [Job] 상시 게시)",
      "stages": [
        "1차: 서류 검토 (CV·포트폴리오)",
        "2차: 대면 면접 (개별 연락, 필요 시 작업물 지참 가능)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (CV·포트폴리오 자유 양식, 30MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 30,
      "dpi_min": null,
      "file_format": "자유 양식 (CV·포트폴리오, 30MB 이하)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — acolab@acolab.co.kr (CV·포트폴리오, 자유 양식, 30MB 이하)",
      "required_docs": [
        "CV (자유 양식)",
        "포트폴리오 (자유 양식, 30MB 이하)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (CV·포트폴리오 자유 양식, 30MB 이하 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "상시 모집 — 대상: 신입 / 경력 / 인턴 (대졸 이상, 인턴은 건축과 4~5년제 재학생)",
        "제출: CV(자유 양식) + 포트폴리오(자유 양식, 30MB 이하) → acolab@acolab.co.kr",
        "근무: 월~금 09:00~18:00 (습관성 야근 없음), 건축사 실무수련 신고·관리, 건설기술인 최초 교육비 지원, 4대 보험",
        "급여: 1~3년차 연봉 테이블 기준, 4년차 이상 협상, 인턴 내규",
        "전형: 1차 서류 검토 → 2차 대면 면접 (개별 연락, 필요 시 작업물 지참 가능)"
      ],
      "notes": "2013년 설립. 대표 건축가 정이삭·홍진표. 'a.co.lab'은 architecture collaboratory(건축 협동 연구소)의 약자. 2025 대한민국 젊은건축가상 수상, 2016 제15회 베니스 비엔날레 국제건축전 한국관 대표 작가. 근무지 서울 서대문구 연희동 132-25 웰컴센터 2층, 02-2272-7999. 과거 공고(2021~2023)는 접수 기간이 정해진 정기 공고였고, 2026-12-19 확인 기준 공식 홈페이지에는 '[Job] 상시 모집'으로 게시되어 있음.",
      "spec_basis": "에이코랩 공식 홈페이지 Information [Job] (상시 모집, 2026-12-19 확인)",
      "source_urls": [
        {
          "label": "에이코랩 공식 홈페이지 Information ([Job] 상시 모집)",
          "url": "https://acolab.co.kr/Information"
        },
        {
          "label": "에이코랩 공식 홈페이지",
          "url": "https://www.acolab.co.kr/"
        },
        {
          "label": "월간 SPACE 에이코랩 2022 신입/경력 공고(참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=OTI3Nw%3D%3D"
        }
      ],
      "notable_info": "대표 건축가 정이삭·홍진표 (2013년 설립) — 색동집, 아까시 집, 녹색 박공집, 부천 폴리크롬, 검은지도(우란문화재단), 나머지 유산; '나머지론(Rest-ism)'; 2025 대한민국 젊은건축가상, 2016 베니스 비엔날레 한국관 대표 작가"
    },
    {
      "id": "boundless",
      "name": "(주)경계없는작업실건축사사무소",
      "short_name": "경계없는작업실",
      "aliases": [
        "경계없는작업실",
        "BOUNDLESS",
        "Boundless",
        "Boundless Architects",
        "boundless",
        "B-Workshop",
        "Borderless Workshop"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.boundless.kr/",
      "notice_title": "경계없는작업실 건축설계 경력직 채용 (건축설계직, 관련 경력 3년 이상)",
      "notice_year": "2025년 시즌 채용 (2025년 1~2월 접수)",
      "notice_period": "2025-01-10 ~ 2025-02-25",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTA3ODY%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-02-25) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 2024~2026년 공고 중 최신은 2025년 경력직(경력 3년 이상) 공고이며, 2026-12-19 현재 신규 공고는 확인되지 않음.",
      "official_notice_url": "https://www.boundless.kr/about",
      "career_home_url": "https://www.boundless.kr/contact",
      "recruit_season": "1월 중순~2월 하순 (2025-01-10~02-25 확인) — 2025년 경력직 공고",
      "stages": [
        "서류 검토",
        "1차 면접: 온라인 진행",
        "2차 면접: 오프라인 대면 면접 (참여자에게 소정의 면접비 지급)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·포트폴리오 PDF)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — partners@boundless.kr (2025 공고; 이력서·포트폴리오 PDF, 이전 연봉·희망 연봉 함께 명시)",
      "required_docs": [
        "이력서 (PDF)",
        "포트폴리오 (PDF)",
        "이전 연봉·희망 연봉 명시"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (이력서·포트폴리오 PDF 제출 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "2025 공고 최신 — 건축설계직 경력 3년 이상 (신규 공고는 2026-12-19 현재 미확인)",
        "이력서 + 포트폴리오 PDF → partners@boundless.kr (이전 연봉·희망 연봉 함께 명시)",
        "우대: 재료·시공·디테일 이해, BIM 능숙",
        "전형: 서류 검토 → 1차 온라인 면접 → 2차 오프라인 면접(면접비 지급)",
        "근무지: 서울 성동구 상원1길 26 서울숲A타워 208호 (2026-12-19 공식 홈페이지 Contact 기준)"
      ],
      "notes": "2013년 설립. 대표 문주호(서울대 건축학과 출신), 파트너 이동민(공식 홈페이지 Partners). 2018 젊은건축가상, 2023 한국건축문화대상 대통령상·서울특별시 건축상 최우수상. 공식 홈페이지 연락처 a@boundless.kr / 02-6929-2888. 2025 공고상 주소는 성동구 왕십리로 38(홍성빌딩) 3층, 담당 이동민(recruit@boundless.kr)이었음.",
      "spec_basis": "경계없는작업실 건축설계 경력직 채용(월간 SPACE 게재, 2025-01-10~02-25) + 공식 홈페이지 Contact",
      "source_urls": [
        {
          "label": "월간 SPACE 경계없는작업실 경력직 건축설계직 채용(2025)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTA3ODY%3D"
        },
        {
          "label": "경계없는작업실 공식 홈페이지",
          "url": "https://www.boundless.kr/"
        },
        {
          "label": "경계없는작업실 About",
          "url": "https://www.boundless.kr/about"
        },
        {
          "label": "경계없는작업실 Contact",
          "url": "https://www.boundless.kr/contact"
        }
      ],
      "notable_info": "대표 문주호 — 테트리스 하우스, 후암동 복합주거, 그린램프 라이브러리, 식물관 PH, OBELISK; 2018 젊은건축가상, 2023 한국건축문화대상 대통령상·서울시 건축상 최우수상"
    },
    {
      "id": "soa",
      "name": "건축사사무소에스오에이주식회사 (SoA, Society of Architecture)",
      "short_name": "SoA",
      "aliases": [
        "SoA",
        "에스오에이",
        "Society of Architecture",
        "소사이어티 오브 아키텍처",
        "soaseoul"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://societyofarchitecture.com/",
      "notice_title": "공고 미확인 (공식 홈페이지 Job 페이지에 게시된 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://societyofarchitecture.com/info/job/",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 Job 페이지(info/job)에 게시된 채용 공고 없음(2026-12-19 확인). 이메일 soa@soaaos.com / 02-6407-0559로 문의.",
      "official_notice_url": "https://societyofarchitecture.com/info/job/",
      "career_home_url": "https://societyofarchitecture.com/info/contacts/",
      "recruit_season": "미확인 (상시 공고 게시 없음, 2026-12-19 확인)",
      "stages": [
        "공고 미확인 — 공식 홈페이지 Contacts·이메일로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 Job 페이지 게시물 없음)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 공식 대표 이메일 soa@soaaos.com / 02-6407-0559 (공식 홈페이지 Contacts 기준, 2026-12-19 확인)",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 Job 페이지에 게시물 없음(2026-12-19)",
        "문의: soa@soaaos.com / 02-6407-0559",
        "사무실: 서울특별시 종로구 경희궁1길 33-12 (공식 Contacts 기준)",
        "공식 채널: societyofarchitecture.com, instagram.com/soaseoul"
      ],
      "notes": "2010년 설립. 공동 대표 강예린·이치훈. 통의동 브릭웰(2020 서울시 건축상 최우수상, 2023 한국건축역사학회 작품상), 지붕감각(2015 MMCA·현대카드·MoMA 젊은 건축가 프로그램 우승, 2016 Architectural Review Emerging Architecture Award 파이널리스트), 2023 베니스비엔날레 한국관 초청작가, 2015 젊은건축가상. 2023~2026년 서울 종로구 경희궁1길 33-12 오피스(OPENHOUSE SEOUL 2026 기준). 공식 홈페이지 Job 페이지(info/job)는 열려 있으나 2026-12-19 현재 게시된 공고 없음.",
      "spec_basis": "SoA 공식 홈페이지 Job·Contacts 페이지 (2026-12-19 확인, 게시된 채용 공고 없음)",
      "source_urls": [
        {
          "label": "SoA 공식 홈페이지 Job",
          "url": "https://societyofarchitecture.com/info/job/"
        },
        {
          "label": "SoA 공식 홈페이지 Contacts",
          "url": "https://societyofarchitecture.com/info/contacts/"
        },
        {
          "label": "SoA 공식 홈페이지 News",
          "url": "https://societyofarchitecture.com/news/"
        },
        {
          "label": "브리크매거진 SoA 프로필",
          "url": "https://magazine.brique.co/brq-architects/soa/"
        }
      ],
      "notable_info": "공동 대표 강예린·이치훈 (2010년 설립) — 통의동 브릭웰(2020 서울시 건축상 최우수상), 지붕감각, 성수 사일로, 파-브릭; 2023 베니스비엔날레 한국관 초청작가, 2015 젊은건축가상"
    },
    {
      "id": "gubo",
      "name": "구보건축사사무소 유한회사 (GUBO Architects)",
      "short_name": "구보건축",
      "aliases": [
        "구보건축",
        "GUBO",
        "GUBO Architects",
        "gubo",
        "구보건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://gubo.kr/",
      "notice_title": "구보건축 2026년 신입/경력사원 모집",
      "notice_year": "2026년도 신입/경력 모집 (2025년 10월 접수, 2026-01-02 근무 시작)",
      "notice_period": "2025-10-10 ~ 2025-10-20",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTI0MTM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-10-20) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 신입 1명·경력 1명 모집 공고.",
      "official_notice_url": "https://gubo.kr/news/",
      "career_home_url": "https://gubo.kr/news/",
      "recruit_season": "10월 중순 10일간 (2025-10-10~10-20 확인; 2024년 2025 신입 공고 10-21~10-31, 2023년 2024 신입 공고 10-09~10-15) — 매년 10월 신입 공고",
      "stages": [
        "1차 서류접수 (2025-10-10~10-20)",
        "2차 면접 (2025-10-31~11-05, 면접 대상자 개별 연락; 면접 대상이 아니면 이메일로 결과 회신)",
        "최종합격자 결정 (2025년 11월 중순) — 근무 시작 2026-01-02"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·자기소개서·포트폴리오를 PDF 1개 파일, 50MB 미만)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 50,
      "dpi_min": null,
      "file_format": "PDF (1개 파일)",
      "cover_rule": "미명시",
      "filename_rule": "'[신입 or 경력]지원년월일_이름' (예: [신입]2025_1012_홍길동)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — info@gubo.kr (이력서·자기소개서·포트폴리오 PDF 1개 파일, 50MB 미만)",
      "required_docs": [
        "이력서",
        "자기소개서",
        "포트폴리오 (PDF 1개 파일, 50MB 미만)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오를 이력서·자기소개서와 함께 PDF 1개 파일·50MB 미만으로 제출 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "모집부문: 건축설계 신입 1명 / 경력 1명 (경력 3년차 이상, 감리 경험 우대)",
        "이력서·자기소개서·포트폴리오를 PDF 1개 파일, 50MB 미만으로 → info@gubo.kr",
        "파일명 '[신입 or 경력]지원년월일_이름' (예: [신입]2025_1012_홍길동)",
        "일정: 접수 2025-10-10~10-20 → 면접 2025-10-31~11-05 → 합격 2025년 11월 중순 → 2026-01-02 근무 시작",
        "3개월 인턴십 후 정규직 전환 협의 (인턴 기간 급여 100% 지급), 유급연차 15일"
      ],
      "notes": "2015년 홍지학·조윤희 설립. 대표 조윤희(서울대·MIT 건축대학원, 한국건축사·미국건축사), 디자인협력파트너 홍지학(충남대 부교수). 2021 젊은건축가상, 2023 서울시 건축상 최우수상. 근무지 서울 용산구 청파로93길 42-1 서계동 2층, 02-6448-8098. 2024년(2025 신입) 공고도 동일한 PDF 50MB·'지원년월일_이름' 파일명 조건이었음.",
      "spec_basis": "구보건축 2026년 신입/경력사원 모집(월간 SPACE 게재, 2025-10-10~10-20)",
      "source_urls": [
        {
          "label": "월간 SPACE 구보건축 2026년 신입/경력사원 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTI0MTM%3D"
        },
        {
          "label": "구보건축 공식 홈페이지",
          "url": "https://gubo.kr/"
        },
        {
          "label": "구보건축 Office (대표·연락처)",
          "url": "https://gubo.kr/office/"
        },
        {
          "label": "구보건축 News",
          "url": "https://gubo.kr/news/"
        }
      ],
      "notable_info": "대표 조윤희·디자인협력파트너 홍지학 (2015년 설립) — 일죽 안전목욕탕(2024), 신트리공원 통합 실내놀이터, 서울소방추모공원, 연의생태학습관, 가진 집; 2021 젊은건축가상·2023 서울시 건축상 최우수상"
    },
    {
      "id": "mundoehoje",
      "name": "문도호제 (mundo e hoje)",
      "short_name": "문도호제",
      "aliases": [
        "문도호제",
        "mundo e hoje",
        "mundoehoje",
        "문도호제(文圖戶製)",
        "임태병"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.instagram.com/mundoehoje_oficial/",
      "notice_title": "공고 미확인 (1인 사무실 — 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://www.instagram.com/mundoehoje_oficial/",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 홈페이지 없이 인스타그램 @mundoehoje_oficial 운영, 채용 공고 확인 안 됨(2026-12-19). 이메일 mundoehoje.01@gmail.com / 010-4843-7364로 문의.",
      "official_notice_url": "https://www.instagram.com/mundoehoje_oficial/",
      "career_home_url": "https://www.instagram.com/mundoehoje_oficial/",
      "recruit_season": "미확인 (1인 사무실, 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 채널(인스타그램·이메일)로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 채널·연락처 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 대표 이메일 mundoehoje.01@gmail.com / 010-4843-7364 (인스타그램 @mundoehoje_oficial DM)",
      "required_docs": [
        "공고 미확인 (공식 채널·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 홈페이지 없음, 인스타그램 @mundoehoje_oficial 운영",
        "문의: mundoehoje.01@gmail.com / 010-4843-7364 (브리크매거진 2020 게재 연락처)",
        "1인 사무실 — 임태병 대표 (SPACE 2024 건축가의 아틀리에: 직원 수 1, 자율 출근제)",
        "사무실: 서울 은평구 응암동 '여인숙' 2층"
      ],
      "notes": "대표 건축가 임태병의 1인 사무실(2016년 독립). 공식 홈페이지 없이 인스타그램(@mundoehoje_oficial)으로 소식 안내. 2024년 SPACE 「건축가의 아틀리에」에 여인숙(응암동) 사무실 소개: 업력 2016.7~, 직원 수 1, 자율 출근제. 2025·2026 OPENHOUSE SEOUL(서울건축문화축제) 참여. 연락처는 브리크매거진 2020 게재 값으로 이후 변경 여부 미확인.",
      "spec_basis": "문도호제 공식 인스타그램 · 브리크매거진 프로필(2020) · 월간 SPACE 2024년 6월호 건축가의 아틀리에 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "문도호제 공식 인스타그램",
          "url": "https://www.instagram.com/mundoehoje_oficial/"
        },
        {
          "label": "브리크매거진 문도호제 프로필",
          "url": "https://magazine.brique.co/brq-architects/%EB%AC%B8%EB%8F%84%ED%98%B8%EC%A0%9C-mundo-e-hoje/"
        },
        {
          "label": "월간 SPACE 2024년 6월호 문도호제 | 건축가의 아틀리에",
          "url": "https://vmspace.com/project/project_view.html?base_seq=MzA2NQ%3D%3D"
        },
        {
          "label": "OPENHOUSE SEOUL 2026 문도호제",
          "url": "https://www.ohseoul.org/2026/posts/programs/cejbtwrh4lrd6vbaxgyav6r2"
        }
      ],
      "notable_info": "대표 건축가 임태병 (1인 사무실, 2016년 독립) — 여인숙, 풍년빌라, 해방촌 해방구, 이미집, 이천 SKMS 연구소, 메종 키티버니포니, A.P.C 홍대; '중간주거' 실험"
    },
    {
      "id": "studiostuckyi",
      "name": "스튜디오스투키 건축사사무소 (Studio Stuckyi)",
      "short_name": "스튜디오스투키",
      "aliases": [
        "스튜디오스투키",
        "스튜디오 스투키",
        "Studio Stuckyi",
        "stustu",
        "스투키"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://stustu.work/",
      "notice_title": "공고 미확인 (2인 스튜디오 — 공식 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://stustu.work/about",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 2인 스튜디오로 공식 채용 공고 없음(2026-12-19 확인). 이메일 studiostuckyi@gmail.com / 02-2276-1883 문의.",
      "official_notice_url": "https://stustu.work/about",
      "career_home_url": "https://stustu.work/about",
      "recruit_season": "미확인 (2인 스튜디오, 공식 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 홈페이지 Contact로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 홈페이지 Contact 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 대표 이메일 studiostuckyi@gmail.com / 02-2276-1883 (공식 홈페이지 About Contact)",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 2인 스튜디오(김선아·이수빈 공동대표), 공식 채용 공고 없음(2026-12-19)",
        "문의: studiostuckyi@gmail.com / 02-2276-1883",
        "사무실: 서울시 마포구 신수동 88-9, 5층 (공식 홈페이지 About 기준)",
        "2025 SPACE 「오늘의 건축가」에서 '언제가 될지 모르겠지만 인원을 늘릴 생각이 있기는 하다'고 언급"
      ],
      "notes": "2019년 설립. 공동대표 김선아·이수빈(건축 전공 동기). 건축설계·공간디자인·브랜딩과 함께 공간개발회사 '띵크오브미(THINKofME)' 운영. 2025 SPACE 「오늘의 건축가」(2025년 5월호, 통권 690호)에 '2인 스튜디오'로 소개됨. 공식 홈페이지 기준 주소는 서울시 마포구 신수동 88-9 5층, 2026-12-19 공공데이터 기준 주소는 서울 마포구 만리재로 14 1612호(참고).",
      "spec_basis": "스튜디오스투키 공식 홈페이지 About(Contact) · 월간 SPACE 2025년 5월호 오늘의 건축가 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "스튜디오스투키 공식 홈페이지 About",
          "url": "https://stustu.work/about"
        },
        {
          "label": "스튜디오스투키 공식 홈페이지",
          "url": "https://stustu.work/"
        },
        {
          "label": "월간 SPACE 2025년 5월호 [오늘의 건축가] 김선아, 이수빈",
          "url": "https://vmspace.com/report/report_view.html?base_seq=MzQxNg%3D%3D"
        }
      ],
      "notable_info": "공동 대표 김선아·이수빈 (2019년 설립) — 레이키스(망원동, 2022), 오키드(신수동, 2025), 동백동 단독주택(2022), 신당동 증축; 공간개발사 띵크오브미 운영"
    },
    {
      "id": "zeroton",
      "name": "제로투엔건축사사무소종합건설(주) (Zero to N)",
      "short_name": "제로투엔",
      "aliases": [
        "제로투엔",
        "Zero to N",
        "zero-to-n",
        "ZEROTON",
        "02N"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://zero-to-n.com/",
      "notice_title": "2027 제로투엔 설계본부 건축 설계 디자이너 신입 채용 공고",
      "notice_year": "2027년도 공채 (2026년 8~9월 접수)",
      "notice_period": "2026-08-24 ~ 2026-09-13 24:00 (SPACE 게재 모집기간 표기: 2026-08-24 ~ 2026-09-23)",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM1NzA%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-13 24:00) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 제로투엔 채용 시스템(zip.zeroton.co/recruit)으로 접수.",
      "official_notice_url": "https://zero-to-n.com/career",
      "career_home_url": "https://zero-to-n.com/career",
      "recruit_season": "8월 하순~9월 중순 (2026-08-24~09-13 확인; 2026년 공고 2025-08-11~08-31) — 매년 8월 신입 공고",
      "stages": [
        "서류 전형",
        "1차 면접 (실무진)",
        "2차 면접 (임원진)",
        "최종 합격"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·포트폴리오 20MB 이하, 자유 형식 PDF)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF (모든 서류 자유 형식, PDF 변환 제출)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "제로투엔 채용 시스템 온라인 접수 — https://zip.zeroton.co/recruit/ (이력서/포트폴리오 20MB 이하 PDF, 이력서에 전화번호·이메일 표기; 문의 hr@zero-to-n.com)",
      "required_docs": [
        "이력서 (자유 형식, 전화번호·이메일 표기)",
        "포트폴리오 (20MB 이하, 자유 형식 PDF)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (이력서·포트폴리오 자유 형식, 20MB 이하 PDF — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "모집부문: 설계본부 건축 설계 디자이너 — 신입 및 경력 만 3년 이하",
        "지원 자격: 국내외 대학 및 대학원 건축관련 전공 졸업(예정)자",
        "제출: 이력서 + 포트폴리오(20MB 이하, 자유 형식 PDF) → https://zip.zeroton.co/recruit/",
        "전형: 서류 → 1차 면접(실무진) → 2차 면접(임원진) → 최종 합격",
        "일정: 접수 2026-08-24~09-13 24:00 → 1차 발표 09-21 이후 → 면접 10-12~10-16 → 최종 10월 하순"
      ],
      "notes": "2017년 창립, 대표 임지환(서울대 건축학과, 경계없는작업실 공동 창업). '개발-설계-시공-운영-브랜딩'을 인하우스로 수행하는 액티브 디벨로퍼 그룹(제로투엔건축사사무소종합건설(주)). 2018 젊은건축가상. 2026년 공고는 공간기획·설계·건설·재무·개발 부문 신입이었고, 2027년 공고는 설계본부 건축 설계 디자이너 신입. 근무지 서울 강남구 봉은사로 151 분데스 언주 4~8층. 2026-12-19 공식 채용 페이지에는 경력 위주 '채용중' 공고가 게시되어 있음.",
      "spec_basis": "2027 제로투엔 설계본부 건축 설계 디자이너 신입 채용 공고(월간 SPACE 게재, 2026-08-24~09-13) + 제로투엔 공식 채용 시스템",
      "source_urls": [
        {
          "label": "월간 SPACE 2027 제로투엔 설계본부 건축 설계 디자이너 신입 채용 공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM1NzA%3D"
        },
        {
          "label": "제로투엔 공식 채용 페이지",
          "url": "https://zero-to-n.com/career"
        },
        {
          "label": "제로투엔 채용 시스템",
          "url": "https://zip.zeroton.co/recruit/"
        },
        {
          "label": "제로투엔 공식 홈페이지",
          "url": "https://zero-to-n.com/"
        }
      ],
      "notable_info": "대표 임지환 (2017년 창립) — 분데스 언주(BUNDES), 청담MW, ESCAPE, PIVOT POINT; '개발-설계-시공-운영' 통합 액티브 디벨로퍼, 2018 젊은건축가상"
    },
    {
      "id": "dosigonggam",
      "name": "도시공감협동조합건축사사무소 (Urban Sympathy)",
      "short_name": "도시공감",
      "aliases": [
        "도시공감",
        "도시공감협동조합",
        "도시공감협동조합건축사사무소",
        "Urban Sympathy",
        "project-huam",
        "프로젝트 후암"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://project-huam.com/",
      "notice_title": "공고 미확인 (공식 홈페이지에 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://project-huam.com/contact_",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 홈페이지에 채용 공고 없음(2026-12-19 확인). 홈페이지 CONTACT 게시판 또는 이메일 dosi0gam@naver.com / 070-4129-6552로 문의.",
      "official_notice_url": "https://project-huam.com/architect",
      "career_home_url": "https://project-huam.com/contact_",
      "recruit_season": "미확인 (공식 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 홈페이지 CONTACT 게시판·이메일로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 홈페이지 CONTACT 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 공식 홈페이지 CONTACT 게시판 / 이메일 dosi0gam@naver.com / 070-4129-6552",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 홈페이지에 공고 없음(2026-12-19)",
        "문의: 홈페이지 CONTACT 게시판 / dosi0gam@naver.com / 070-4129-6552",
        "사무실: 서울특별시 용산구 두텁바위로 53-4, 1층",
        "대표 이준형, 2014년 설립 — 후암동 기반 마을건축·공유공간 운영"
      ],
      "notes": "2014년 설립, 2016년 건축사사무소 등록 후 서울 용산구 후암동 정착. 대표 이준형(성균관대 건축학과 졸업, 토문엔지니어링건축사사무소 실무 경력, KIRA 2016). '프로젝트 후암'으로 후암주방·후암서재·후암거실·후암별채 등 공유공간과 마을 아카이빙 '후암가록' 운영, 2021 후암연립 브랜딩, 2024 후암리트릿 스테이, 2026 후암소요. SPACE 2024년 6월호 건축가의 아틀리에 소개(당시 직원 수 2).",
      "spec_basis": "도시공감협동조합건축사사무소 공식 홈페이지(architect·contact) · 월간 SPACE 2024년 6월호 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "도시공감협동조합건축사사무소 공식 홈페이지",
          "url": "https://project-huam.com/"
        },
        {
          "label": "건축사사무소 소개",
          "url": "https://project-huam.com/architect"
        },
        {
          "label": "CONTACT",
          "url": "https://project-huam.com/contact_"
        },
        {
          "label": "월간 SPACE 2024년 6월호 건축가의 아틀리에",
          "url": "https://vmspace.com/project/project_view.html?base_seq=MzA2MA%3D%3D"
        }
      ],
      "notable_info": "대표 이준형 (2014년 설립) — 후암주방·후암서재·후암거실·후암별채(프로젝트 후암), 후암연립, 후암가록; 용산구 후암동 기반 마을건축가·공유공간 기획·운영"
    },
    {
      "id": "leehongkim",
      "name": "(주)건축사사무소 김이홍아키텍츠 (Leehong Kim Architects)",
      "short_name": "김이홍 아키텍츠",
      "aliases": [
        "김이홍 아키텍츠",
        "김이홍아키텍츠",
        "Leehong Kim Architects",
        "LKA",
        "leehongkim"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.leehongkim.com/",
      "notice_title": "건축사사무소 김이홍아키텍츠 경력사원/인턴 모집",
      "notice_year": "2026년 시즌 채용 (2026년 5~6월 접수) — 경력사원·인턴 대상; 신입 포함 공고는 2022년이 최신",
      "notice_period": "2026-05-28 ~ 2026-06-30",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTMzMDM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-06-30) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 2026년 공고는 경력사원·인턴 대상이며, 신입 포함 공고는 2022년(2022-07-29~08-31)이 최신.",
      "official_notice_url": "https://www.leehongkim.com/about",
      "career_home_url": "https://www.leehongkim.com/about",
      "recruit_season": "5월 말~6월 말 (2026-05-28~06-30 확인); 신입 포함 공고는 2022년 7~8월",
      "stages": [
        "1차 서류심사 (이력서·자기소개서·포트폴리오)",
        "2차 면접 (개별 연락)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·자기소개서·포트폴리오 PDF, 최대 20MB)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF (최대 20MB)",
      "cover_rule": "미명시",
      "filename_rule": "'인턴_입사지원_지원자이름' / '경력_입사지원_지원자이름' (예: 인턴_입사지원_김이홍 / 경력_입사지원_김이홍) — 2022년 신입 공고는 '신입_입사지원_지원자이름'",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — lka.employment@gmail.com (2026 공고; PDF 최대 20MB; 2022년 신입 공고는 leehong.kim@gmail.com)",
      "required_docs": [
        "이력서",
        "자기소개서",
        "포트폴리오 (PDF, 최대 20MB)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (이력서·자기소개서·포트폴리오 PDF 최대 20MB — 공모전 작품 수록·역할 표기 전용 규정 없음; 2022년 신입 공고는 모형제작을 중요한 디자인 프로세스로 고민하는 마인드 우대)",
      "checklist": [
        "2026 공고: 경력사원(계획·허가·실시설계·감리 유경험자, 관급 프로젝트 우대) / 인턴(3개월 이상 장기 인턴 환영, 모형제작 능숙자 우대)",
        "이력서·자기소개서·포트폴리오 PDF 최대 20MB → lka.employment@gmail.com",
        "파일명 '인턴_입사지원_이름' 또는 '경력_입사지원_이름'",
        "전형: 1차 서류심사 → 2차 면접 (개별 연락)",
        "신입 지원은 2022년 공고(신입직원 포함) 이후 별도 공고 미확인 — 이메일로 문의"
      ],
      "notes": "2014년 뉴욕 개소, 2016년 서울 사무실 확장(서울·뉴욕 기반). 대표 김이홍(연세대 건축공학과, 하버드 GSD, 전 Steven Holl Architects·Gehry Partners·삼우종합건축사사무소; 홍익대 건축도시대학원 교수). 2018 젊은건축가상. 압구정역 지하철 출입구 캐노피(Architizer A+Awards 2023), 수퍼빈 아이엠팩토리(iF DESIGN AWARD 2024). 2026년 공고 주소: 서울 용산구 이태원로45길 33-5(한남동) 지층, 02-6423-5200. 공식 홈페이지 About 기준 주소: 서울 용산구 독서당로 23, 407호.",
      "spec_basis": "건축사사무소 김이홍아키텍츠 경력사원/인턴 모집(월간 SPACE 게재, 2026-05-28~06-30) + 2022년 신입 포함 공고(참고)",
      "source_urls": [
        {
          "label": "월간 SPACE 김이홍아키텍츠 경력사원/인턴 모집(2026)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTMzMDM%3D"
        },
        {
          "label": "월간 SPACE 김이홍 아키텍츠 경력직원/신입직원/인턴 모집(2022, 참고)",
          "url": "https://vmspace.com/eng/job/job_view.html?base_seq=ODg3OQ%3D%3D"
        },
        {
          "label": "김이홍 아키텍츠 공식 홈페이지 About",
          "url": "https://www.leehongkim.com/about"
        }
      ],
      "notable_info": "대표 김이홍 (2014년 뉴욕 개소, 2016년 서울 확장) — 수퍼빈 아이엠팩토리(iF DESIGN AWARD 2024), 압구정역 지하철 출입구 캐노피(2023), DAN 사옥, 강릉 책문화센터; 2018 젊은건축가상"
    },
    {
      "id": "guga",
      "name": "(주)구가도시건축 건축사사무소 (guga urban architecture)",
      "short_name": "구가도시건축",
      "aliases": [
        "구가도시건축",
        "구가",
        "guga",
        "guga urban architecture",
        "조정구"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.guga.co.kr/",
      "notice_title": "구가도시건축에서 함께 근무할 경력 사원을 모집합니다 (2026-12 경력직원 모집공고)",
      "notice_year": "2026년 시즌 채용 (2026년 12월 접수) — 경력 5~10년 대상; 2026년 학생인턴 공고 2회(04-23·10-22); 최신 신입 공고는 2021년",
      "notice_period": "2026-12-08 ~ 2026-12-20 24:00",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM4OTE%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-12-20 24:00) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 자사 홈페이지 구가소식(1209 경력직원 모집공고)에도 게시. 2026년 공고는 경력직·학생인턴 대상이며, 신입 정규직 최신 공고는 2021-09.",
      "official_notice_url": "http://guga.co.kr/items/view/guganews/1460",
      "career_home_url": "http://guga.co.kr/items/view/guganews",
      "recruit_season": "12월 초~중순 경력직 공고(2026-12-08~12-20); 학생인턴 공고는 4~5월·10월 수시(2026-04-23·10-22); 신입 정규직 최신 공고 2021-09-06~09-30",
      "stages": [
        "1차 전형: 서류 (이력서·자기소개서·포트폴리오·guga 작업에 대한 생각)",
        "2차 전형: 면접심사 (2026-12-21~24 개별 연락)",
        "첫 출근 2027-01-04"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·자기소개서·포트폴리오 + 'guga 작업에 대한 생각' A4 1면 이내 자유양식)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미명시 (이메일 접수, PDF 여부 미명시)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — gugaua@hanmail.net (2026 경력 공고; 또는 방문제출 — 서울 종로구 청운동 30-13번지 1층)",
      "required_docs": [
        "이력서 (2026 경력 공고는 희망연봉 기재)",
        "자기소개서",
        "포트폴리오",
        "guga 작업에 대한 생각 (guga 작업 중 프로젝트 1개 선택, A4 한 면 이내 자유양식)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 외에 'guga 작업에 대한 생각' A4 1면 이내를 추가 제출 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "2026-12 공고: 경력 5~10년 (공공건축물·문화집회시설 등 중대규모 설계, 실시설계·인허가 경험자 우대)",
        "제출: 이력서(희망연봉)·자기소개서·포트폴리오 + guga 작업에 대한 생각(A4 1면 이내) → gugaua@hanmail.net",
        "일정: 2026-12-08~12-20 24:00 접수 → 면접 12-21~24 → 첫 출근 2027-01-04",
        "근무: 주5일(월~금) 10~19시(수요일 10~18시), 정규직 3개월 수습",
        "신입 지원자는 2021년 신입 공고('guga 작업에 대한 생각' 포함) 조건 참고 — 자사 홈페이지 구가소식에 2026 학생인턴 공고(04-23·10-22) 게시"
      ],
      "notes": "2000년 설립, 대표 조정구(서울대 건축학과·동 대학원, 일본 도쿄대학 박사과정 수료). '우리 삶과 가까운 보편적인 건축'을 주제로 도시 답사·실측·연구와 한옥 작업. 2010 베니스 비엔날레 국제건축전 한국관 전시 작가, 대한민국 목조건축대전 대상, 올해의 한옥 대상, 서울시 건축상, 한국건축문화대상 본상. 2025 '구가도시건축 25주년 건축전 fiction non fiction'. 근무지 서울 종로구 자하문로 139(청운동) 1층 / 청운동 30-13, 02-3789-3372.",
      "spec_basis": "구가도시건축 2026-12 경력직원 모집공고(월간 SPACE 게재, 2026-12-08~12-20) · 자사 홈페이지 구가소식 · 2021 신입사원 모집공고(참고)",
      "source_urls": [
        {
          "label": "월간 SPACE 구가도시건축 경력 사원 모집(2026-12)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM4OTE%3D"
        },
        {
          "label": "구가도시건축 구가소식 (1209 경력직원 모집공고)",
          "url": "http://guga.co.kr/items/view/guganews/1460"
        },
        {
          "label": "구가도시건축 구가소식 목록",
          "url": "http://guga.co.kr/items/view/guganews"
        },
        {
          "label": "월간 SPACE 구가도시건축 신입 사원 모집(2021, 참고)",
          "url": "https://vmspace.com/eng/job/job_view.html?base_seq=NTU2OA%3D%3D"
        }
      ],
      "notable_info": "대표 조정구 (2000년 설립) — 서울 북촌 도시한옥 40여 곳, 경주 한옥호텔(2007 대한민국 목조건축대전 대상), 천리포수목원방문자센터, 재동초등학교 한옥교실, 돈의동 주민공동이용시설; '수요답사' 도시 연구"
    },
    {
      "id": "hyperspandrel",
      "name": "하이퍼스팬드럴 (HYPERSPANDREL)",
      "short_name": "하이퍼스팬드럴",
      "aliases": [
        "하이퍼스팬드럴",
        "HYPERSPANDREL",
        "Hyperspandrel",
        "hyperspandrel",
        "전재우"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.hyperspandrel.com/",
      "notice_title": "공고 미확인 (공식 홈페이지에 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://www.hyperspandrel.com/tldr",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 홈페이지(tmi·tldr·shop·work)에 채용 공고 없음(2026-12-19 확인). 이메일 hyperspandrel@gmail.com로 문의.",
      "official_notice_url": "https://www.hyperspandrel.com/tldr",
      "career_home_url": "https://www.hyperspandrel.com/tldr",
      "recruit_season": "미확인 (공식 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 이메일로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 홈페이지 연락처 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 대표 이메일 hyperspandrel@gmail.com (공식 홈페이지 tldr 기준, 2026-12-19 확인)",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 홈페이지(tmi/tldr/shop/work)에 채용 공고 없음(2026-12-19)",
        "문의: hyperspandrel@gmail.com",
        "소재지: 서울특별시 동대문구 답십리로 56길 21 상가동 204호 (공식 홈페이지 tldr, 2026-11-05 갱신)",
        "공식 채널: hyperspandrel.com, 인스타그램, 유튜브 @hyperspandrel"
      ],
      "notes": "대표 전재우(1990년생, 워털루대 건축학사·하버드 GSD 석사, 전 PES Architects Shanghai; 현 한양대·인하대 겸임교수). 2021년 사업자등록(활동은 2020년부터), 공식 홈페이지에는 2022년부터 'speculative design studio'로 소개. 건축사무소이자 유튜브 채널('고품격 건축 소비채널'), 기념품·에코백·반지(이오니아 링) 등 제작. 2021·2023 서울도시건축비엔날레 참여, 2023 국가건축정책위원장상, 2025 세종시 국립도시건축박물관 국제 설계공모 당선(OPENHOUSE SEOUL 2025 프로필).",
      "spec_basis": "하이퍼스팬드럴 공식 홈페이지(tldr) · 월간 SPACE 2024년 2월호·2025년 2월호 기사 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "하이퍼스팬드럴 공식 홈페이지 tldr",
          "url": "https://www.hyperspandrel.com/tldr"
        },
        {
          "label": "하이퍼스팬드럴 공식 홈페이지",
          "url": "https://www.hyperspandrel.com/"
        },
        {
          "label": "월간 SPACE 2024년 2월호 [오늘의 건축가] 전재우",
          "url": "https://vmspace.com/project/project_view.html?base_seq=MjkwOQ%3D%3D"
        },
        {
          "label": "OPENHOUSE SEOUL OGJS 포럼 시리즈 01 (전재우 프로필)",
          "url": "https://www.ohseoul.org/2025/posts/programs/ogjs-poreom-sirijeu-01"
        }
      ],
      "notable_info": "대표 전재우 (1990년생, 하버드 GSD 석사) — 기념품·에코백·이오니아 링, (찐)그린루프, 가성비 바르셀로나 파빌리온, 국민평수; 2025 세종시 국립도시건축박물관 국제 설계공모 당선, 2023 국가건축정책위원장상"
    },
    {
      "id": "tru",
      "name": "TRU 건축사사무소 (TRU Architects)",
      "short_name": "TRU 건축",
      "aliases": [
        "TRU",
        "TRU 건축",
        "TRU 건축사사무소",
        "TRU Architects",
        "trugroup",
        "티알유건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.trugroup.co.kr/",
      "notice_title": "공고 미확인 (공식 홈페이지에 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://www.trugroup.co.kr/contact",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 홈페이지에 채용 공고 없음(2026-12-19 확인). 이메일 info@trugroup.co.kr / 02-735-2227로 문의.",
      "official_notice_url": "https://www.trugroup.co.kr/contact",
      "career_home_url": "https://www.trugroup.co.kr/contact",
      "recruit_season": "미확인 (공식 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 홈페이지 Contact·이메일로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 홈페이지 Contact 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 공식 홈페이지 Contact 문의 폼 / 이메일 info@trugroup.co.kr / 02-735-2227",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 홈페이지에 공고 없음(2026-12-19)",
        "문의: info@trugroup.co.kr / 02-735-2227 (공식 Contact)",
        "사무실: 서울시 마포구 서교동 468-15, 2층 (동교로15길 34)",
        "대표 조성익 — 홍익대 건축도시대학 교수, '매력도시 연구소' 운영"
      ],
      "notes": "2011년 1월 설립, 대표 조성익(서울대·예일대 대학원, 서울대 건축학과 박사, 전 뉴욕 SOM; 홍익대 건축도시대학 교수). 슬로건 '투래빗이즘(Two Rabbitism)'. 2021 한국건축문화대상 대통령상, 2018 서울특별시 건축상 우수상, 2016 제15회 베니스 비엔날레 국제건축전 전시, 2016 World Architecture Awards, 2015 대한민국 신진건축사 대상 장려상. 월간 SPACE 2024년 6월호 건축가의 아틀리에 소개(당시 직원 수 2).",
      "spec_basis": "TRU 건축사사무소 공식 홈페이지 About·Contact · 월간 SPACE 2024년 6월호 건축가의 아틀리에 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "TRU 건축사사무소 공식 홈페이지 Contact",
          "url": "https://www.trugroup.co.kr/contact"
        },
        {
          "label": "TRU 건축사사무소 About",
          "url": "https://www.trugroup.co.kr/about"
        },
        {
          "label": "월간 SPACE 2024년 6월호 TRU 건축사사무소 | 건축가의 아틀리에",
          "url": "https://vmspace.com/project/project_view.html?base_seq=MzA1Nw%3D%3D"
        }
      ],
      "notable_info": "대표 조성익 (2011년 설립) — 부암 북센터, 운중동 라일락 옥상집, 시몬느 0914, 진천 벚꽃집, 숭인 맹그로브, 부곡 프라이데이; 2021 한국건축문화대상 대통령상, 2018 서울시 건축상 우수상"
    },
    {
      "id": "nomal",
      "name": "(주)노말건축사사무소 (NOMAL)",
      "short_name": "노말건축",
      "aliases": [
        "노말건축",
        "노말",
        "NOMAL",
        "nomal",
        "노말건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.no-mal.com/",
      "notice_title": "NOMAL 경력, 신입사원 및 인턴 채용 공고",
      "notice_year": "2026년 시즌 채용 (2026년 5월 접수)",
      "notice_period": "2026-05-06 ~ 2026-05-15 (제출 접수순 검토; 인턴은 상시모집)",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTMyMDA%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-05-15) · 월간 SPACE 채용공고(채용포털 미러)와 OPENINGS에서 열람 가능. 경력·신입 접수 마감 2026-05-15(접수순 검토), 인턴은 상시모집.",
      "official_notice_url": "https://www.no-mal.com/about",
      "career_home_url": "https://www.no-mal.com/about",
      "recruit_season": "5월 초~중순 (2026-05-06~05-15 확인; 2023년 공고 2023-11-28~12-12, 2021년 공고는 신입 상시모집) — 인턴 상시모집",
      "stages": [
        "1차 서류심사",
        "2차 면접심사 (1차 서류 심사 후 2차 면접 대상자에 한해 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오 포함 제출서류 20MB 이하 파일 권장)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "미명시 (이메일 첨부, 20MB 이하 파일 권장)",
      "cover_rule": "미명시",
      "filename_rule": "이메일 제목에 '[경력]', '[신입]', '[인턴]' 후 성명 기재",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — info@no-mal.com (제출서류 20MB 이하 파일 권장; 제목에 [경력]/[신입]/[인턴] 후 성명 기재; 경력은 희망연봉 기재)",
      "required_docs": [
        "이력서",
        "포트폴리오",
        "자격 및 수상 관련서류",
        "자기소개서 (신입 지원 해당)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (자격 및 수상 관련서류 제출)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음 (자격 및 수상 관련서류는 제출서류로 안내).",
      "portfolio_competition_rule": "미명시 (포트폴리오 포함 제출서류 20MB 이하 권장 — 공모전 작품 수록·역할 표기 전용 규정 없음; 수상 관련서류는 제출서류로 안내)",
      "checklist": [
        "모집부문: 경력(3년차 이상) / 신입(정규직, 수습 3개월 후 정식채용 결정) / 인턴(상시모집)",
        "신입 자격: 건축관련학과 5년제(4년제) 졸업자 또는 졸업예정자, AutoCAD·Sketchup·D5·Revit 등 가능자",
        "제출: 이력서·포트폴리오·자격 및 수상 관련서류·자기소개서(신입) → info@no-mal.com (20MB 이하 권장)",
        "이메일 제목 '[경력]/[신입]/[인턴] 성명' 기재, 경력은 희망연봉 기재",
        "전형: 1차 서류심사 → 2차 면접심사 (대상자 개별 통보); 근무 09:30~18:30 주5일"
      ],
      "notes": "대표(소장) 이복기·조세연·최민욱 3인 체제(공식 홈페이지 About, 2026-12-19). 조세연(파슨스)·이복기(경희대)·최민욱(한예종) 모두 와이즈건축 등에서 실무를 익혀 설립. 2025 한옥디자인 국제공모전 대상(무우운), 2025 KAIST 국제교류관(영빈관) 신축 지명공모 1등. 근무지 서울 성동구 고산자로6가길 6 2층(행당동), 02-6409-6625.",
      "spec_basis": "NOMAL 경력, 신입사원 및 인턴 채용 공고(월간 SPACE 게재, 2026-05-06~05-15) + 공식 홈페이지 About",
      "source_urls": [
        {
          "label": "월간 SPACE NOMAL 경력, 신입사원 및 인턴 채용 공고(2026)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTMyMDA%3D"
        },
        {
          "label": "OPENINGS 노말건축사사무소 채용 공고(2026)",
          "url": "https://openings.kr/jobs/582"
        },
        {
          "label": "NOMAL 공식 홈페이지 About",
          "url": "https://www.no-mal.com/about"
        },
        {
          "label": "NOMAL 공식 홈페이지",
          "url": "https://www.no-mal.com/"
        }
      ],
      "notable_info": "공동 소장 이복기·조세연·최민욱 — 무우운(경주), 두꺼비집, 크래커(신촌), 콘크리트 샌드위치(강남), 과학자의 집, 적호재; 2025 한옥디자인 국제공모전 대상, KAIST 국제교류관(영빈관) 지명공모 당선"
    }
  ],
  "new_firms": [
    {
      "id": "massstudies",
      "name": "(주)건축사사무소 매스스터디스",
      "short_name": "매스스터디스",
      "aliases": [
        "매스스터디스",
        "MASS STUDIES",
        "Mass Studies",
        "massstudies"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://massstudies.com/",
      "notice_title": "2026 매스스터디스 채용공고 MASS STUDIES RECRUITMENT",
      "notice_year": "2026년 시즌 채용 (2026년 3월 접수) — 최신 공고는 건축 경력 4년차 이상 대상",
      "notice_period": "2026-03-16 ~ 2026-03-25",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTMwMDg%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-03-25) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 최신 공고는 건축 경력 4년차 이상 대상.",
      "official_notice_url": "https://massstudies.com/",
      "career_home_url": "https://massstudies.com/",
      "recruit_season": "3월 중순 (2026-03-16~03-25 확인); 2025년은 6월 4~20일 경력 공고, 신입 포함 공고는 2024-09-30~10-15",
      "stages": [
        "1차 서류심사(이력서·포트폴리오·자기소개서)",
        "2차 인터뷰(서류 심사 후 필요한 경우 개별 연락)",
        "심사 완료 후 결과 일괄 공지"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF 단일 파일 선호)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "지원 이메일 제목에 지원자 이름과 연락 가능한 전화번호 기재",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — office@massstudies.com (2024·2025년 공고 기준; 2026년 공고는 Google Form https://buly.kr/CB6JiAG). PDF 단일 파일 선호, 이메일 제목에 이름·전화번호 기재, 전화·방문 문의 불가",
      "required_docs": [
        "이력서",
        "포트폴리오(PDF 단일 파일 선호, 개인 작업 필수 포함)",
        "자기소개서"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "포트폴리오에 개인 작업을 필수 포함하고, 경력 사항 내 본인 업무를 명기(2026 공고). 공모전 작품 수록 전용 규정은 미명시.",
      "checklist": [
        "2026 공고는 건축 경력 4년차 이상 대상(신입 포함 공고는 2024-09-30~10-15, 월간 SPACE)",
        "포트폴리오는 PDF 단일 파일 선호, 개인 작업 필수 포함",
        "경력 사항 내 본인 업무 명기",
        "지원 메일 제목에 이름·연락 가능한 전화번호 기재 → office@massstudies.com (2026년은 Google Form https://buly.kr/CB6JiAG)",
        "전화·방문 문의 불가, 이메일 문의만 · 서류 심사 후 인터뷰 개별 연락"
      ],
      "notes": "대표 조민석(2003년 설립)·박기수(2024년 공고), 2026년 SPACE 공고 대표자 권경민. 2014 베니스비엔날레 한국관 커미셔너·황금사자상, 2024 서펜타인 갤러리 파빌리온 '군도의 여백'. 2026 공고는 경력 4년차 이상이며, 신입을 포함한 공고는 2024-09-30~10-15('신입 / 건축 경력 3년차 이상 / 인테리어 경력 5년차 이상'). 근무지 서울 용산구 회나무로44가길 46 1층.",
      "spec_basis": "2026 매스스터디스 채용공고(월간 SPACE 게재, 2026-03-16~03-25) + 2024-09-30~10-15 공고(신입 포함, 월간 SPACE)",
      "source_urls": [
        {
          "label": "월간 SPACE 2026 매스스터디스 채용공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTMwMDg%3D"
        },
        {
          "label": "월간 SPACE 매스스터디스 2024 공고(신입 포함)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTEzNjg%3D"
        },
        {
          "label": "매스스터디스 공식 홈페이지",
          "url": "https://massstudies.com/"
        }
      ],
      "notable_info": "대표 건축가 조민석 — 부띠크 모나코, 상하이 엑스포 2010 한국관, 페이스 갤러리 서울, 원불교 원남교당, 2024 서펜타인 파빌리온 '군도의 여백'; 2014 베니스비엔날레 황금사자상",
      "portfolio_required_note": "최신 공고는 건축 경력 4년차 이상 대상 — 신입을 포함한 공고는 2024-09-30~10-15"
    },
    {
      "id": "bcho",
      "name": "조병수건축연구소",
      "short_name": "조병수건축연구소",
      "aliases": [
        "BCHO",
        "BCHO Partners",
        "BCHO Architects",
        "bchoarchitects",
        "조병수"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.bchoarchitects.com/",
      "notice_title": "조병수건축연구소 신입사원 및 경력직(2~3년차) 모집공고",
      "notice_year": "2025년 시즌 채용 (2025년 2~3월 접수; 공고상 '~ 채용시')",
      "notice_period": "2025-02-17 ~ 2025-03-13 (공고문: ~ 채용시, 충원 시 조기 종료)",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTE3Nzc%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 게시 기간 종료(2025-03-13) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 공고문은 '1차 접수: ~ 채용시(인원충원시 조기 종료)' 표기.",
      "official_notice_url": "http://www.bchoarchitects.com/",
      "career_home_url": "http://www.bchoarchitects.com/",
      "recruit_season": "2월 중순~3월 중순 (2025-02-17~03-13 확인) — 공고상 '~ 채용시'",
      "stages": [
        "1차 전형: 서류심사(이력서·포트폴리오 이메일)",
        "2차 전형: 면접(포트폴리오 제본·이력서 출력물·발표자료 지참)"
      ],
      "portfolio_required": true,
      "max_pages": 20,
      "page_label": "PDF 20매 이내, 10MB 이내",
      "page_bucket": "16~20p",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 10,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "파일명 [Portfolio_본인이름], 이력서 [CV_본인이름], 메일 제목 [Work Inquiry_본인이름]",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — clpark.bcho@gmail.com (참조 bchoarch@gmail.com, jayoon.bcho@gmail.com); 메일 제목 [Work Inquiry_본인이름]; 2차 면접 시 포트폴리오 제본·이력서 출력물·발표자료(PDF, 당일 오전까지 송부)",
      "required_docs": [
        "이력서(A4 내 자유형식, 자기소개서·지원동기·장단기 계획 포함, 파일명 CV_이름)",
        "포트폴리오(PDF 20매 이내, 10MB 이내, 파일명 Portfolio_이름)",
        "2차 면접: 포트폴리오 제본 1부 이상, 이력서 출력물, 발표자료(PDF)"
      ],
      "language_score": "미명시 (우대: 외국어 능통자)",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (PDF 20매·10MB 이내, 파일명 Portfolio_이름 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오 PDF 20매 이내·10MB 이내, 파일명 Portfolio_이름",
        "이력서 A4 내 자유형식(자기소개서·지원동기·장단기 계획 포함), 파일명 CV_이름",
        "메일 제목 [Work Inquiry_본인이름] → clpark.bcho@gmail.com (참조 bchoarch@gmail.com, jayoon.bcho@gmail.com)",
        "2차 면접: 포트폴리오 제본 1부 이상·이력서 출력물·발표자료(PDF, 당일 오전까지 송부)",
        "전화 문의 불가, 이메일 문의만 · 2025년 공고는 신입 및 경력직(2~3년차) 동시 모집"
      ],
      "notes": "대표 조병수(1994년 개소, 하버드 GSD·몬태나대). 2023 서울도시건축비엔날레 총감독. 2025년 공고는 신입사원 및 경력직(2~3년차) 동시 모집이며 1차 접수는 '~ 채용시'. 전화 문의 불가, 이메일만. 근무지 서울 서초구 고무래로8길 4 sil빌딩 3층.",
      "spec_basis": "조병수건축연구소 신입사원 및 경력직 모집공고(월간 SPACE 게재, 2025-02-17~03-13)",
      "source_urls": [
        {
          "label": "월간 SPACE 조병수건축연구소 신입사원 및 경력직 모집공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTE3Nzc%3D"
        },
        {
          "label": "조병수건축연구소(BCHO Partners) 공식 홈페이지",
          "url": "http://www.bchoarchitects.com/"
        }
      ],
      "notable_info": "대표 건축가 조병수 — ㅁ자집·땅집·지평집, 남해 사우스케이프 호텔, 천안 현대자동차 글로벌러닝센터, 퀸마마 마켓; 2023 서울도시건축비엔날레 총감독"
    },
    {
      "id": "oneoone",
      "name": "건축사사무소 원오원아키텍스",
      "short_name": "원오원아키텍스",
      "aliases": [
        "원오원",
        "원오원아키텍스",
        "ONE O ONE",
        "ONE O ONE architects",
        "101 architects",
        "101-architects"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://101-architects.com/",
      "notice_title": "2027 원오원아키텍스 건축/인테리어 신입사원 공개 채용",
      "notice_year": "2027년도 공채 (2026년 9월 접수)",
      "notice_period": "2026-09-03 00:00 ~ 2026-09-06 23:59",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM2MTg%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-06 23:59) · 월간 SPACE·OPENINGS 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://101-architects.com/",
      "career_home_url": "http://101-architects.com/",
      "recruit_season": "9월 초 4일간 (2026-09-03~09-06 확인)",
      "stages": [
        "1차 서류심사(이력서·자기소개서·성적증명서·포트폴리오·추천서)",
        "실기시험 및 1차 면접(서류 합격자 대상, 일정 추후 공지)",
        "2차 면접(1차 면접 합격자 개별 연락)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF 형식, 양식·기준 없는 자유 형식)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "이메일 제목에 <2027 신입공채 지원> 말머리와 희망 분야(건축/인테리어) 필수 기재 — 예) <2027 신입공채 지원> 건축 분야 지원자 OOO 입니다",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — recruit@101-architects.com (제목에 <2027 신입공채 지원> 및 희망 분야 표기, 4일간만 접수)",
      "required_docs": [
        "이력서",
        "자기소개서",
        "성적증명서",
        "포트폴리오(PDF)",
        "추천서(가급적 제출)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF, 양식·기준 없는 자유 형식 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "2027 신입 공채 — 건축 또는 인테리어 분야, 2026-09-03 00:00~09-06 23:59 4일간만 접수",
        "메일 제목 <2027 신입공채 지원> + 희망 분야(건축/인테리어) 필수 → recruit@101-architects.com",
        "제출: 이력서·자기소개서·성적증명서·포트폴리오(PDF)·추천서(가급적)",
        "양식·기준 없는 자유 형식, 기간 내 제출만 인정",
        "1차 서류 → 실기시험 및 1차 면접 → 2차 면접, 채용 문의는 이메일만"
      ],
      "notes": "대표 최욱(2000년 설립). 2027 공고의 실기·1차 면접 일정이 '2025년 10월 17일'로 표기되어 있어 실제 일정은 서류 합격자 공지로 확인 필요. 채용 문의는 이메일만. 근무지 서울 서대문구 성산로 559 진솔빌딩 4층.",
      "spec_basis": "2027 원오원아키텍스 건축/인테리어 신입사원 공개 채용(월간 SPACE 게재 2026-09-03~09-06, OPENINGS 동일 공고)",
      "source_urls": [
        {
          "label": "월간 SPACE 2027 원오원아키텍스 건축/인테리어 신입사원 공개 채용",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM2MTg%3D"
        },
        {
          "label": "OPENINGS ONE O ONE architects 채용(마감)",
          "url": "https://openings.kr/jobs/1442"
        },
        {
          "label": "원오원아키텍스 공식 홈페이지",
          "url": "http://101-architects.com/"
        }
      ],
      "notable_info": "대표 건축가 최욱 — 학고재 갤러리, 현대카드 디자인 라이브러리, 국립중앙박물관 '사유의 방', 삼일빌딩 리노베이션, 설화수의 집(가회동 두 집); 2000년 설립"
    },
    {
      "id": "wise",
      "name": "와이즈건축사사무소",
      "short_name": "와이즈건축",
      "aliases": [
        "와이즈",
        "와이즈건축",
        "WISE",
        "WISE Architecture",
        "wisearchitecture"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.wisearchitecture.com",
      "notice_title": "[와이즈건축 - 신입사원 및 디자인인턴을 모집합니다]",
      "notice_year": "2025년 시즌 채용 (2025년 9~10월 접수); 2026-02 디자인인턴 공고 별도",
      "notice_period": "2025-09-10 ~ 2025-10-10 18:00",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTIzNDg%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-10-10 18:00) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 2026-02-06~02-25 디자인인턴 공고(청년디자이너 인턴십)도 확인됨.",
      "official_notice_url": "https://www.wisearchitecture.com",
      "career_home_url": "https://www.wisearchitecture.com",
      "recruit_season": "9월 초~10월 초 (2025-09-10~10-10 확인) + 2월 중순 디자인인턴(2026-02-06~02-25)",
      "stages": [
        "1차 전형: 서류 및 포트폴리오 심사(이메일)",
        "2차 전형: 인터뷰(대상자 전화 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 최대 20MB 이내)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "이메일 제목 [신입지원] ㅇㅇㅇ / [인턴지원] ㅇㅇㅇ; 포트폴리오 외 서류는 PDF 하나로 묶어 제출",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — job@wisearchitecture.com (이메일 제목에 신입/인턴 표기; 포트폴리오 외 서류는 PDF 하나로 제출)",
      "required_docs": [
        "이력서(서식 자유)",
        "포트폴리오(PDF, 최대 20MB)",
        "그 외 자기소개 자료(인터뷰 대상자에 한함)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "공동작업의 경우 본인 작업 내용을 명기해야 함(공모전 작품 수록 전용 규정은 미명시).",
      "checklist": [
        "포트폴리오 PDF 최대 20MB 이내, 공동작업은 본인 작업 내용 명기",
        "이메일 제목 [신입지원] 이름 / [인턴지원] 이름 → job@wisearchitecture.com",
        "포트폴리오 외 서류는 PDF 하나로 묶어 제출",
        "사용 가능 프로그램 명기(3D 능숙자 우대), 연락처·이메일 기재",
        "2025-09-10~10-10 18:00 접수 → 1차 서류·포트폴리오 → 2차 인터뷰(전화 개별 통보)"
      ],
      "notes": "대표 장영철·전숙희(2008년 개소, SPACE 2025 공고 대표자 표기 전숙희). 2026-02-06~02-25 디자인인턴 공고(2026년 청년디자이너 인턴십 참여기업, 인턴 4~6개월)도 확인됨. 근무지 서울 성동구 무수막18길 10(Y하우스).",
      "spec_basis": "와이즈건축 신입사원 및 디자인인턴 모집공고(월간 SPACE 게재, 2025-09-10~10-10) + 2026-02 디자인인턴 공고",
      "source_urls": [
        {
          "label": "월간 SPACE 와이즈건축 신입사원 및 디자인인턴 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTIzNDg%3D"
        },
        {
          "label": "월간 SPACE 와이즈건축 2026 디자인인턴 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTI4NzE%3D"
        },
        {
          "label": "와이즈건축 공식 홈페이지",
          "url": "https://www.wisearchitecture.com"
        }
      ],
      "notable_info": "대표 건축가 장영철·전숙희 — Y하우스, 전쟁과 여성인권 박물관, 아산나눔재단, 노무현시민센터, 이화여대 웰컴센터; 2011 젊은건축가상"
    },
    {
      "id": "djharch",
      "name": "(주)황두진건축사사무소",
      "short_name": "황두진건축",
      "aliases": [
        "황두진",
        "황두진건축",
        "DJHA",
        "Doojin Hwang Architects",
        "djharch"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://djharch.com",
      "notice_title": "2024 하반기 황두진건축사사무소 신입사원 모집",
      "notice_year": "2024년 하반기 공고 (2024년 8월 접수) — 2025 상반기 신입 선발 완료 공지(2025-06-01)",
      "notice_period": "2024-08-13 ~ 2024-08-25 23:59",
      "notice_2026_url": "https://djharch.com/home/2024-djha-recruit/",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2024-08-25 23:59) · 자사 홈페이지 news에 공고문 열람 가능. 2025-06-01 '2025 상반기 신입사원 선발 완료' 공지 확인(공고문은 미확인).",
      "official_notice_url": "https://djharch.com/home/2024-djha-recruit/",
      "career_home_url": "https://djharch.com/home/news/",
      "recruit_season": "8월 하순 (2024-08-13~08-25 확인) — 상·하반기 수시 공고 이력(2022 상반기 4월, 2021 하반기 10월)",
      "stages": [
        "1차 전형: 서류심사(자사 입사지원양식 2페이지·1개 PDF)",
        "2차 전형: 면접심사·실기시험(포트폴리오·지도교수 추천서 필수 지참, 실기 과제는 당일 공지)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (1차는 자사 입사지원양식 2페이지, 포트폴리오는 2차 전형 지참용)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF (1차 서류 1개 PDF)",
      "cover_rule": "미명시",
      "filename_rule": "1차 서류 파일명 '2024신입_○○○(성명)'",
      "blind_eval": true,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — djharch@djharch.com (1차 서류는 자사 입사지원양식 2페이지를 1개 PDF로 제출, 파일명 2024신입_성명)",
      "required_docs": [
        "입사지원양식 2페이지(홈페이지 다운로드, 연락처 필수, 성별·출신 학교 등 기재 절대 금지)",
        "2차 전형: 포트폴리오(필수), 지도교수 추천서(필수), 자격증 등 자기소개 자료"
      ],
      "language_score": "미명시 (한국어 능숙한 외국 국적자 지원 환영)",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (2차 전형 시 자격증 등 지참)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "포트폴리오는 2차 전형(면접·실기)에서 필수 지참. 1차 서류는 성별·출신 학교 등 기재를 금지하는 블라인드 규정. 공모전 작품 수록 전용 규정은 미명시.",
      "checklist": [
        "1차 서류: 자사 입사지원양식 2페이지를 1개 PDF로, 파일명 '2024신입_성명'",
        "1차 서류에는 성별·출신 학교 등 기재 절대 금지(블라인드)",
        "제출 이메일 djharch@djharch.com, 2024-08-13~08-25 23:59",
        "2차 전형: 포트폴리오(필수)·지도교수 추천서(필수) 지참, 실기 과제는 당일 공지",
        "2025-06-01 '2025 상반기 신입사원 선발 완료' 공지 확인 — 다음 공고는 홈페이지 news 확인"
      ],
      "notes": "대표 황두진(2000년 개업, 서울대·예일대, 미국건축사). 2024 하반기 공고는 1차 서류에 포트폴리오 없이 자사 양식만 제출하고 2차에서 포트폴리오 필수. 2025-06-01 '2025 상반기 신입사원 선발 완료' 공지(본문에 '2024 하반기'로 표기된 오류, 선발자 아나이스 로케). 근무지 서울 종로구 효자로7길 19 목련원.",
      "spec_basis": "2024 하반기 황두진건축사사무소 신입사원 모집(자사 홈페이지 news, 2024-08-13) + 2025 상반기 선발 완료 공지",
      "source_urls": [
        {
          "label": "황두진건축사사무소 2024 하반기 신입사원 모집(공식)",
          "url": "https://djharch.com/home/2024-djha-recruit/"
        },
        {
          "label": "황두진건축사사무소 news",
          "url": "https://djharch.com/home/news/"
        },
        {
          "label": "황두진건축사사무소 2025 상반기 신입사원 선발 완료",
          "url": "https://djharch.com/home/2025-%ec%83%81%eb%b0%98%ea%b8%b0-%ed%99%a9%eb%91%90%ec%a7%84%ea%b1%b4%ec%b6%95-%ec%8b%a0%ec%9e%85%ec%82%ac%ec%9b%90-%ec%84%a0%eb%b0%9c-%ec%99%84%eb%a3%8c/"
        }
      ],
      "notable_info": "대표 건축가 황두진 — 목련원, 캐슬 오브 스카이워커스, 북촌 한옥 무무헌·목경헌, 스톡홀름 동아시아박물관 한국관; '무지개떡 건축'",
      "portfolio_required_note": "1차 서류에는 포트폴리오 대신 자사 양식 제출, 2차 전형에서 포트폴리오 필수 지참"
    },
    {
      "id": "hyp",
      "name": "유현준앤파트너스건축사사무소",
      "short_name": "유현준앤파트너스(HYP)",
      "aliases": [
        "유현준",
        "유현준건축",
        "유현준건축사사무소",
        "유현준앤파트너스",
        "HYP",
        "Hyunjoon Yoo + Partners",
        "Hyunjoon Yoo Architects",
        "에이치와이피건축사사무소",
        "hyunjoonyoo"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://hyunjoonyoo.com",
      "notice_title": "2027 신입사원 공개채용 (HYP)",
      "notice_year": "2027년도 공채 (2026년 8~9월 접수)",
      "notice_period": "2026-08-24 ~ 2026-09-06",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM1Mzg%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-06) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "https://hyunjoonyoo.com/contact.html",
      "career_home_url": "https://hyunjoonyoo.com/contact.html",
      "recruit_season": "8월 말~9월 초 (2026-08-24~09-06 확인; 2025년도 8월 27일~9월 26일)",
      "stages": [
        "1차 서류심사(포트폴리오+이력서)",
        "2차 개별 인터뷰(서류 합격자 개별 통보 후 진행)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오+이력서 1개 PDF 파일, 100MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 100,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "포트폴리오+이력서를 1개의 PDF 파일로 제출",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — yoo@hyunjoonyoo.com (포트폴리오+이력서 1개 PDF 100MB 이하; 졸업(예정)증명서·수상 증빙은 해당자)",
      "required_docs": [
        "포트폴리오+이력서(1개 PDF, 100MB 이하)",
        "졸업(예정)증명서 및 수상 증빙자료(해당자)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격에 공모전 수상 요건 없음. '수상 증빙자료(해당자에 한함)'를 제출서류에 포함.",
      "portfolio_competition_rule": "미명시 (포트폴리오+이력서 1개 PDF 100MB 이하 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오+이력서를 1개 PDF 파일로, 100MB 이하",
        "이메일 접수 yoo@hyunjoonyoo.com (졸업(예정)증명서·수상 증빙은 해당자)",
        "제출기간 2026-08-24~09-06, 2027년 신입사원",
        "1차 서류심사 → 2차 개별 인터뷰(서류 합격자 개별 통보)",
        "수습기간 3개월, 문의 02-548-8508(내선 210)"
      ],
      "notes": "대표 유현준(홍익대 건축도시대학 교수), SPACE 공고 표기 대표자 전지영. 구 유현준건축사사무소 → 유현준앤파트너스 → 2026~2027 공고 '에이치와이피건축사사무소(HYP)'. 수습기간 3개월, 문의 02-548-8508(내선 210). 공식 홈페이지 contact에 'Job offer: Apply for Staff Position or Internship by yoo@hyunjoonyoo.com' 안내. 근무지 서울 강남구 도산대로54길 27.",
      "spec_basis": "2027 HYP(유현준앤파트너스) 신입사원 공개채용(월간 SPACE 게재, 2026-08-24~09-06) + 자사 contact 페이지",
      "source_urls": [
        {
          "label": "월간 SPACE 에이치와이피건축사사무소(HYP) 2027 신입사원 공개채용",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM1Mzg%3D"
        },
        {
          "label": "HYUNJOON YOO + PARTNERS 공식 contact(채용 안내)",
          "url": "https://hyunjoonyoo.com/contact.html"
        },
        {
          "label": "월간 SPACE 유현준앤파트너스 2026 신입사원 공개채용(참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTIzMDM%3D"
        }
      ],
      "notable_info": "대표 건축가 유현준 — 아페르 한강, 세종 산성교회, 압해읍 종합복지회관 'Void', 전주 첫 마중길; 저서 『도시는 무엇으로 사는가』·『어디서 살 것인가』"
    },
    {
      "id": "lifethings",
      "name": "(주)삶것건축사사무소",
      "short_name": "삶것",
      "aliases": [
        "삶것",
        "Lifethings",
        "LIFETHINGS",
        "lifethings"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://lifethings.in",
      "notice_title": "Lifethings/삶것 사람구함(27년 상반기 장기 인턴)",
      "notice_year": "2027년 상반기 장기 인턴 (2026년 12월 접수 중)",
      "notice_period": "2026-12-17 ~ 2026-12-31",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MTY%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-31 마감) · 월간 SPACE·OPENINGS 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://lifethings.in",
      "career_home_url": "http://lifethings.in",
      "recruit_season": "12월 중순~말 (2026-12-17~12-31 확인) — 2027년 상반기 장기 인턴(2027년 1~8월 근무)",
      "stages": [
        "서류 검토(포트폴리오·링크)",
        "개별 인터뷰(서류 검토 후 개별 연락)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 10MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 10,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — life@lifethings.in (포트폴리오 PDF 10MB 이하; 관련 인스타그램·유튜브·웹사이트 링크 첨부)",
      "required_docs": [
        "포트폴리오(PDF, 10MB 이하, 공동작업은 본인 역할 명확히 기재)",
        "작업 관련 인스타그램·유튜브·웹사이트 링크(있다면)",
        "힉스필드 활용 영상 링크(해당자)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "공동작업은 본인의 역할을 명확히 기재해야 함(공모전 작품 수록 전용 규정은 미명시). 2022년 신입 공고는 '공모·제안·사업성검토 작업은 포함하지 말 것, 실무작업은 1/4 이상 책임 참여분만' 규정.",
      "checklist": [
        "2027년 상반기 장기 인턴(2027-01~08, 계약직, 월 2,236,300원) — 컴퓨테이션·코딩 경험자 대상",
        "포트폴리오 PDF 10MB 이하 → life@lifethings.in, 공동작업은 본인 역할 명확히 기재",
        "작업 관련 인스타그램·유튜브·웹사이트 링크 첨부(힉스필드 영상 링크는 우대)",
        "접수 2026-12-17~12-31, 서류 검토 후 개별 인터뷰",
        "정규직 신입 공고는 2022년이 최신(학생 작품 필수 포함)"
      ],
      "notes": "대표 김지연(SPACE 표기), 설립자 양수인. 최신 공고는 2027년 상반기 장기 인턴(계약직, 2027-01~08, 월 2,236,300원)으로 컴퓨테이션·코딩 경험자 대상. 정규직 신입 공고는 2022년이 최신(포트폴리오 PDF 10MB 이하·학생 작품 필수·공모/제안/사업성검토 작업 제외·실무작업은 1/4 이상 책임 참여분만 포함·본인 역할 명확 표기). 근무지 서울 마포구 토정로9길 2 3층(상수동).",
      "spec_basis": "Lifethings/삶것 2027년 상반기 장기 인턴 공고(월간 SPACE 2026-12-17~12-31, OPENINGS 1412) + 2022년 신입 공고",
      "source_urls": [
        {
          "label": "월간 SPACE Lifethings/삶것 사람구함(27년 상반기 장기 인턴)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MTY%3D"
        },
        {
          "label": "OPENINGS (주)삶것건축사사무소 인턴 채용",
          "url": "https://openings.kr/jobs/1412"
        },
        {
          "label": "삶것 공식 홈페이지",
          "url": "http://lifethings.in"
        },
        {
          "label": "월간 SPACE 삶것 2022 신입·인턴 공고(참고)",
          "url": "https://vmspace.com/eng/job/job_view.html?base_seq=OTA2Mw%3D%3D"
        }
      ],
      "notable_info": "대표 건축가 양수인·김지연 — 헬리녹스 크리에이티브 센터 부산, 컬쳐랜드 사옥, PKM 갤러리, 코스모 40; 2017 MoMA·MMCA 젊은 건축가 프로그램 우승"
    },
    {
      "id": "fhhh",
      "name": "푸하하하프렌즈",
      "short_name": "푸하하하프렌즈",
      "aliases": [
        "푸하하하",
        "FHHH",
        "FHHH Friends",
        "FHHH friends",
        "푸하하하건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://fhhhfriends.com",
      "notice_title": "2026 신입사원모집",
      "notice_year": "2026년도 신입사원 모집 (2025년 9월 접수, 2026-01-02 입사)",
      "notice_period": "2025-09-10 10:00 ~ 23:59",
      "notice_2026_url": "https://fhhhfriends.com/2026-%E1%84%89%E1%85%B5%E1%86%AB%E1%84%8B%E1%85%B5%E1%86%B8%E1%84%89%E1%85%A1%E1%84%8B%E1%85%AF%E1%86%AB%E1%84%86%E1%85%A9%E1%84%8C%E1%85%B5%E1%86%B8",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2025-09-10 23:59) · 자사 홈페이지에 공고문 열람 가능.",
      "official_notice_url": "https://fhhhfriends.com/2026-%E1%84%89%E1%85%B5%E1%86%AB%E1%84%8B%E1%85%B5%E1%86%B8%E1%84%89%E1%85%A1%E1%84%8B%E1%85%AF%E1%86%AB%E1%84%86%E1%85%A9%E1%84%8C%E1%85%B5%E1%86%B8",
      "career_home_url": "https://fhhhfriends.com/news",
      "recruit_season": "9월 초 하루 접수 (2025-09-10 확인, 2026-01-02 입사) — 가을 모집 중심, 2024년 봄 모집도 있었음",
      "stages": [
        "1차 전형: 서류 및 포트폴리오 심사(2025-09-17 발표)",
        "2차 전형: 면접(2025-09-24)",
        "최종 발표(2025년 9월 중, 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 100MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 100,
      "dpi_min": null,
      "file_format": "PDF (zip 압축 제출)",
      "cover_rule": "미명시",
      "filename_rule": "제출서류를 zip으로 압축해 파일명 '전화번호.zip' (예: 010.1234.5897.zip)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — fhhh.recruit@gmail.com (모든 서류를 zip 압축, 파일명 전화번호.zip; 문의 fhhhs@naver.com)",
      "required_docs": [
        "포트폴리오(PDF, 100MB 이하)",
        "푸하하하프렌즈 입사지원서 v.2.6(지정 양식, dropbox 다운로드)",
        "졸업(예정)증명서",
        "성적증명서"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF 100MB 이하 — 공모전 작품 수록·역할 표기 전용 규정 없음). 디자인플러스 2025 인터뷰에서 공동작업의 역할 구분을 위해 포트폴리오와 함께 건축 관련 자유주제 에세이를 받는다고 소개(2026 공고문에는 에세이 항목 미표기).",
      "checklist": [
        "2026 신입 — 2025-09-10 10:00~23:59 하루 접수, 2026-01-02 입사",
        "포트폴리오 PDF 100MB 이하 + 입사지원서 v.2.6(지정 양식) + 졸업(예정)증명서 + 성적증명서",
        "모든 서류를 zip 압축, 파일명 '전화번호.zip' → fhhh.recruit@gmail.com",
        "1차 서류·포트폴리오(09-17) → 2차 면접(09-24) → 최종 발표(2025년 9월 중)",
        "문의는 이메일 fhhhs@naver.com"
      ],
      "notes": "공동 대표 윤한진·한승재·한양규(2013년 설립). 2026 신입은 2025-09-10 하루 접수·2026-01-02 입사. 2025 디자인플러스 인터뷰에서 공동작업의 역할 구분을 위해 포트폴리오와 함께 건축 관련 자유주제 에세이를 받는다고 소개(2026 공고문에는 에세이 항목 미표기). 2023 공고는 79명 지원 중 2차 전형 4명 선정.",
      "spec_basis": "푸하하하프렌즈 2026 신입사원모집(자사 홈페이지 공고, 2025-09-10 접수)",
      "source_urls": [
        {
          "label": "FHHH 2026 신입사원모집(공식)",
          "url": "https://fhhhfriends.com/2026-%E1%84%89%E1%85%B5%E1%86%AB%E1%84%8B%E1%85%B5%E1%86%B8%E1%84%89%E1%85%A1%E1%84%8B%E1%85%AF%E1%86%AB%E1%84%86%E1%85%A9%E1%84%8C%E1%85%B5%E1%86%B8"
        },
        {
          "label": "FHHH NEWS",
          "url": "https://fhhhfriends.com/news"
        },
        {
          "label": "디자인플러스 푸하하하 프렌즈 인터뷰(2025)",
          "url": "https://design.co.kr/article/133069/"
        }
      ],
      "notable_info": "공동 대표 윤한진·한승재·한양규 — 하이브 신사옥, 디스이즈네버댓 사옥(2025 서울시 건축상 대상), 성수연방, 오르오르; 2019 젊은건축가상"
    },
    {
      "id": "archium",
      "name": "(주)건축사사무소 아르키움",
      "short_name": "아르키움",
      "aliases": [
        "아르키움",
        "archium",
        "Archium",
        "ARCHIUM"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.archium.co.kr",
      "notice_title": "아르키움 인턴/신입/경력 모집",
      "notice_year": "2025년 시즌 채용 (2025년 3월 접수)",
      "notice_period": "2025-03-11 ~ 2025-03-23",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTE4MzM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-03-23) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://www.archium.co.kr",
      "career_home_url": "http://www.archium.co.kr",
      "recruit_season": "3월 중순 (2025-03-11~03-23 확인)",
      "stages": [
        "1차: 서류 및 포트폴리오 심사",
        "2차: 면접(개별 연락 후 일정 조율)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 30MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 30,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "모든 자료를 zip 압축, 파일명 '지원분야_본인이름_전화번호.zip' (예: 신입_김인철_01012341234.zip)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — archium1986@naver.com (모든 자료 zip 압축, 파일명 지원분야_이름_전화번호.zip)",
      "required_docs": [
        "포트폴리오(PDF, 30MB 이하)",
        "입사지원서(자기소개 대신 건축에 관한 자유 주제, A4 2장 이내)",
        "졸업증명서",
        "성적증명서(신입)",
        "각종 공모전 수상 증빙자료"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (공모전 수상 증빙자료 첨부)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "'각종 공모전 수상 증빙자료'를 제출서류에 포함하도록 안내(지원자격·우대 문구는 아님).",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF 30MB 이하 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오 PDF 30MB 이하",
        "입사지원서는 자기소개 대신 건축에 관한 자유 주제, A4 2장 이내",
        "모든 자료를 zip 압축, 파일명 '지원분야_이름_전화번호.zip' → archium1986@naver.com",
        "졸업증명서·성적증명서(신입)·공모전 수상 증빙자료 첨부",
        "1차 서류·포트폴리오 → 개별 연락 후 면접, 전화 문의 없이 이메일만"
      ],
      "notes": "대표 김인철(홍익대·국민대 대학원, 중앙대 교수 역임, 부산광역시 총괄건축가). 2022년 공고에서는 파일명 '본인이름_전화번호.zip'. 전화 문의 없이 이메일만. 근무지 서울 성동구 상원12길 21 6층(성수동1가).",
      "spec_basis": "아르키움 인턴/신입/경력 모집(월간 SPACE 게재, 2025-03-11~03-23)",
      "source_urls": [
        {
          "label": "월간 SPACE 아르키움 인턴/신입/경력 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTE4MzM%3D"
        },
        {
          "label": "아르키움 공식 홈페이지",
          "url": "http://www.archium.co.kr"
        }
      ],
      "notable_info": "대표 건축가 김인철 — 김옥길기념관, 웅진씽크빅 사옥, 어반 하이브, 호수로 가는 집, 캄보디아 바탐방 교당"
    },
    {
      "id": "leeon",
      "name": "(주)건축사사무소 리옹",
      "short_name": "리옹",
      "aliases": [
        "리옹",
        "아뜰리에 리옹 서울",
        "아뜰리에리옹서울",
        "Ateliers Lion Seoul",
        "LEEON Architects",
        "LEEON",
        "leeonarchitects"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://leeonarchitects.com",
      "notice_title": "㈜건축사사무소리옹 신입사원 채용",
      "notice_year": "2026년 시즌 채용 (2026년 9월 접수)",
      "notice_period": "2026-09-07 00:00 ~ 2026-09-10 23:59",
      "notice_2026_url": "https://openings.kr/jobs/1917",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-10 23:59) · OPENINGS 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "https://leeonarchitects.com",
      "career_home_url": "https://leeonarchitects.com",
      "recruit_season": "9월 초 4일간 (2026-09-07~09-10 확인), 입사 예정일 11월 2일 이후",
      "stages": [
        "1차 서류심사(2026-09-16 결과 발표)",
        "2차 면접(2026-09-21~22)",
        "최종 결과 발표(2026-09-29)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF, 자유 형식)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "이메일 제목에 기재(OPENINGS 미러에서 형식 마스킹)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — OPENINGS 미러에서 주소 마스킹(공식 공고문 확인 필요; 2021년 공고 기준 info@leeonarchitects.com). 면접 시 자신을 소개할 수 있는 자료 자유 지참",
      "required_docs": [
        "이력서",
        "간단한 자기소개서",
        "성적증명서",
        "포트폴리오(PDF)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF, 자유로운 형식 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "신입사원 — 2026-09-07 00:00~09-10 23:59 4일간만 접수",
        "제출: 이력서, 간단한 자기소개서, 성적증명서, 포트폴리오(PDF) — 자유 형식",
        "이메일 접수(주소는 OPENINGS 미러에서 마스킹, 공식 공고문 확인 필요)",
        "서류 결과 2026-09-16 → 면접 2026-09-21~22 → 최종 결과 2026-09-29 → 입사 11월 2일 이후",
        "면접 시 자신을 소개할 수 있는 자료 자유 지참"
      ],
      "notes": "대표 이소진(DPLG 프랑스 국가공인 건축사·대한민국 건축사). 2007년 '아뜰리에 리옹 서울(Ateliers Lion Seoul)'로 설립, 현재 상호 (주)건축사사무소 리옹(LEEON Architects). OPENINGS 미러에서 이메일이 마스킹되어 있고, 2021년 SPACE 공고 기준 info@leeonarchitects.com(제출 전 재확인 필요). 근무지 서울 마포구 독막로 33 3층(합정동).",
      "spec_basis": "건축사사무소 리옹 신입사원 채용 공고(OPENINGS 1917, 2026-09-07~09-10)",
      "source_urls": [
        {
          "label": "OPENINGS 건축사사무소 리옹 신입사원 채용(마감)",
          "url": "https://openings.kr/jobs/1917"
        },
        {
          "label": "LEEON Architects 공식 홈페이지 about",
          "url": "https://leeonarchitects.com/about"
        },
        {
          "label": "월간 SPACE 건축사사무소 리옹 공고(2021, 이메일 참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=NDI0Mw%3D%3D"
        }
      ],
      "notable_info": "대표 건축가 이소진 — 윤동주문학관(2014 서울시 건축상 대상), 강감찬 도시농업센터, 배봉산·삼청공원 숲속도서관; 건축+도시설계"
    },
    {
      "id": "nameless",
      "name": "네임리스건축사사무소",
      "short_name": "네임리스건축",
      "aliases": [
        "네임리스",
        "네임리스건축",
        "NAMELESS",
        "NAMELESS Architecture",
        "namelessarchitecture"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.namelessarchitecture.com",
      "notice_title": "신입사원, 경력사원 수시모집 (공식 홈페이지 Contact 안내)",
      "notice_year": "상시 모집 (2026-12-19 확인)",
      "notice_period": "상시 (Ongoing)",
      "notice_2026_url": "http://namelessarchitecture.com/nameless/contact.html",
      "notice_link_type": "direct_official",
      "notice_status": "공식 홈페이지 Contact에 '신입사원, 경력사원 수시모집' 안내 · 상시 접수.",
      "official_notice_url": "http://namelessarchitecture.com/nameless/contact.html",
      "career_home_url": "http://namelessarchitecture.com/nameless/contact.html",
      "recruit_season": "상시 채용 (공식 홈페이지 Contact 안내)",
      "stages": [
        "이메일 서류 접수(이력서·포트폴리오)",
        "서류 검토 후 개별 연락(상세 전형 미명시)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오 10MB 이내)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 10,
      "dpi_min": null,
      "file_format": "미명시 (이메일 첨부)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": false,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — namelessarchitecture@gmail.com (이력서, 포트폴리오 10MB 이내 이메일 접수)",
      "required_docs": [
        "이력서",
        "포트폴리오(10MB 이내)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공식 홈페이지 채용 안내에 공모전 수상 관련 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 10MB 이내 이메일 접수 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "상시 채용 — 신입사원·경력사원 수시모집",
        "이력서·포트폴리오를 10MB 이내로 이메일 접수 → namelessarchitecture@gmail.com",
        "전형 단계·파일 형식 등 상세 내용은 공식 홈페이지에 없어 이메일 문의 필요",
        "2단계·PT 등 추가 전형 여부는 공고문에 명시되지 않음"
      ],
      "notes": "공동 대표 나은중·유소래·이창수. 2010년 뉴욕 개소 후 서울로 확장. 전형 단계·파일 형식 등 상세 내용은 공식 홈페이지에 없어 이메일 문의 필요(2단계·PT 여부 미명시). 근무지 서울 중랑구 망우로 214 우도빌딩 6층.",
      "spec_basis": "NAMELESS 공식 홈페이지 Contact 채용 안내(상시) + About",
      "source_urls": [
        {
          "label": "NAMELESS contact(수시모집 안내)",
          "url": "http://namelessarchitecture.com/nameless/contact.html"
        },
        {
          "label": "NAMELESS about",
          "url": "http://www.namelessarchitecture.com/nameless/about.html"
        }
      ],
      "notable_info": "공동 대표 나은중·유소래·이창수 — S 라이브러리, 다이얼로그, 자라나는 숲, 달빛노들; 2011 미국건축연맹 젊은건축가상·2017 오늘의 젊은예술가상"
    },
    {
      "id": "studioheech",
      "name": "주건축사사무소 스튜디오 히치",
      "short_name": "스튜디오 히치",
      "aliases": [
        "스튜디오 히치",
        "스튜디오히치",
        "STUDIO HEECH",
        "Studio Heech",
        "studioheech"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.studioheech.com",
      "notice_title": "주건축사사무소 스튜디오히치 경력 채용공고 (2-4년차)",
      "notice_year": "2026년 시즌 채용 (2026년 12월 접수) — 자사 Work with Us 페이지 상시 안내 병행",
      "notice_period": "2026-12-14 ~ 2026-12-22",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MDM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-22 마감) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 자사 Work with Us 페이지 상시 안내.",
      "official_notice_url": "https://www.studioheech.com/index.php/practice/work-with-us/",
      "career_home_url": "https://www.studioheech.com/index.php/practice/work-with-us/",
      "recruit_season": "수시 (2026-12-14~12-22 공고 확인; 자사 페이지 상시 안내)",
      "stages": [
        "서류 검토(이력서 CV·워크샘플·커버레터)",
        "검토 후 개별 연락(면접 등 상세 일정 미명시)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (워크샘플·포트폴리오 10MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 10,
      "dpi_min": null,
      "file_format": "미명시 (이메일 첨부)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — jobs@studioheech.com (이력서 CV·워크샘플·커버레터; 메일 용량 10MB 이하)",
      "required_docs": [
        "이력서(CV)",
        "워크샘플/포트폴리오(10MB 이하)",
        "커버레터(자기소개)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (워크샘플·포트폴리오 10MB 이하 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "2026 공고는 경력 2-4년차 대상 — 자사 Work with Us 페이지는 '신입 및 경력 인재' 상시 안내",
        "제출: 이력서 CV, 워크샘플(포트폴리오), 커버레터 — 메일 용량 10MB 이하",
        "이메일 접수 jobs@studioheech.com (2026 공고 접수 12-14~12-22)",
        "문의 02-543-7919, 근무지 서울 용산구 한강대로62다길 11 2층",
        "검토 후 개별 연락(면접 등 상세 일정 미명시)"
      ],
      "notes": "대표 박희찬·최선우(2018년 설립, SPACE 2026 공고 표기 대표자 최선우·박희찬). 2026 공고는 경력 2-4년차 대상이나 자사 Work with Us 페이지는 '신입 및 경력 인재' 상시 모집 안내, 영어 안내(서울 근무 자격)도 병기. 건축·공간 실시설계 유경험자 우대. 근무지 서울 용산구 한강대로62다길 11 2층. 2026-12-21 재확인 시 모집기간이 12-22까지로 연장됐고(포털 모집분야 표기는 2-4년차 경력사원), 본문에는 경력 건축가 2-3년차로 적혀 있음.",
      "spec_basis": "스튜디오히치 경력 채용공고(월간 SPACE 게재, 2026-12-14~12-22) + 자사 Work with Us 페이지",
      "source_urls": [
        {
          "label": "월간 SPACE 스튜디오히치 경력 채용공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MDM%3D"
        },
        {
          "label": "STUDIO HEECH Work with Us(상시 안내)",
          "url": "https://www.studioheech.com/index.php/practice/work-with-us/"
        },
        {
          "label": "STUDIO HEECH 공식 홈페이지",
          "url": "https://www.studioheech.com"
        }
      ],
      "notable_info": "대표 건축가 박희찬 — 산양양조장, 제주 중문 포스리하우스, 2025 베니스비엔날레 한국관 <나무의 시간>, 서울어반핀볼머신; 2026 Architectural Record Design Vanguard"
    },
    {
      "id": "obba",
      "name": "OBBA",
      "short_name": "OBBA",
      "aliases": [
        "OBBA",
        "오비바",
        "Office for Beyond Boundaries Architecture",
        "o-bba"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.o-bba.com",
      "notice_title": "[OBBA] 신입 및 경력 사원 모집",
      "notice_year": "2025년 시즌 채용 (2025년 4~5월 접수, 2024-01-03 '채용완료시까지' 공고 이력)",
      "notice_period": "2025-04-21 ~ 2025-05-31",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTE5MzI%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-05-31) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 공고상 '접수 순서대로 심사, 채용시 모집 중단'.",
      "official_notice_url": "http://www.o-bba.com",
      "career_home_url": "http://www.o-bba.com",
      "recruit_season": "4월 하순~5월 말 (2025-04-21~05-31 확인); 2024-01-03~'채용완료시까지' 공고 이력",
      "stages": [
        "1차 서류심사(이력서·자기소개서·포트폴리오 PDF 이메일)",
        "2차 면접(서류 통과자 개별 공지)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (PDF 파일)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — mailtoobba@gmail.com (이력서·자기소개서·포트폴리오 등 PDF)",
      "required_docs": [
        "이력서",
        "자기소개서",
        "포트폴리오(PDF) 등"
      ],
      "language_score": "미명시 (영어 능통자 우대)",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "2025 신입 및 경력 사원 — 접수 순서대로 심사, 채용 시 모집 중단",
        "제출: 이력서·자기소개서·포트폴리오 등 PDF → mailtoobba@gmail.com",
        "지원자격: 건축 관련 전공 4년제·5년제 대학/대학원 졸업 또는 졸업예정자",
        "우대: 각종 프로그램 활용, 운전 가능자, 영어 능통자, 주체적 프로젝트 참여",
        "1차 서류심사 → 2차 면접(1차 통과자 개별 공지)"
      ],
      "notes": "공동 대표 곽상준·이소정(2012년 설립). 우대: 운전 가능자, 영어 능통자, 각종 프로그램 활용 가능자, 주체적 프로젝트 참여. 근무지 서울 마포구 월드컵북로5길 29 3층(서교동).",
      "spec_basis": "OBBA 신입 및 경력 사원 모집(월간 SPACE 게재, 2025-04-21~05-31)",
      "source_urls": [
        {
          "label": "월간 SPACE [OBBA] 신입 및 경력 사원 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTE5MzI%3D"
        },
        {
          "label": "OBBA 공식 홈페이지",
          "url": "http://www.o-bba.com"
        }
      ],
      "notable_info": "공동 대표 곽상준·이소정 — The Vault House(하동), The Illusion, HWN HQ, Daehan Yeonhyang; 2026 C3KOREA 선정 한국 상위 30개 건축사무소 11위"
    },
    {
      "id": "bbkarchi",
      "name": "배병길도시건축연구소",
      "short_name": "배병길도시건축연구소",
      "aliases": [
        "배병길",
        "BBK ARCHI",
        "bbkarchi",
        "배병길 건축도시연구소",
        "배병길도시건축연구소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.bbkarchi.com",
      "notice_title": "배병길도시건축연구소 경력 및 신입 채용",
      "notice_year": "2026년 시즌 채용 (2026년 9월 접수, 충원 시까지)",
      "notice_period": "2026-09-08 ~ 충원 시까지",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM2MjQ%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 충원 시까지 접수(2026-09-08 게시) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://www.bbkarchi.com",
      "career_home_url": "http://www.bbkarchi.com",
      "recruit_season": "수시 — 2026-06-29·2026-08-13·2026-09-08 공고, 2026-11-11 경력 공고 게시(모두 충원 시까지)",
      "stages": [
        "1차 전형: 서류심사(이력서·포트폴리오 PDF 이메일)",
        "2차 전형: 개별면접(1차 합격자 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (Portfolio-PDF; 과거 공고 기준 20매 이내)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — bbkarchi@hanmail.net (이력서에 자기소개서·증명서 사본 포함, Portfolio PDF 첨부; 전화 문의 불가)",
      "required_docs": [
        "이력서(지원동기·자기소개서·성적·경력·수상 및 자격증 증명서 사본 포함)",
        "포트폴리오(PDF)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (특기: 건축사 자격증 소지·국내외 공모전 당선 유경험 특별우대)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "우대",
      "competition_rule_detail": "특기사항 — 건축사 자격증 소지, 국내외 공모전 당선 유경험 특별우대. 공통사항 — 공동주택 및 문화시설 공모전 당선 유경험 참가자.",
      "portfolio_competition_rule": "이력서에 수상 증명서 사본을 포함. 과거 공고 기준 '본인 작업 우선, 공동작업은 참여 부분 명기, PDF 20매 이내'(2026 공고에는 매수·역할 표기 문구 미명시).",
      "checklist": [
        "2026 채용 — 건축설계 및 도시디자인 신입·경력, 충원 시까지 접수",
        "이력서(지원동기·자기소개서·성적·경력·수상 및 자격증 증명서 사본 포함) + 포트폴리오 PDF",
        "이메일 bbkarchi@hanmail.net (전화 문의 불가, 결과 개별 통지 없음)",
        "건축사 자격증·국내외 공모전 당선 유경험자 특별우대",
        "1차 서류심사 → 2차 개별면접, 근무지 서울 종로구 자하문로4길 21-5 3층"
      ],
      "notes": "대표 배병길(김중업 제자, 한국건축가협회장·FIKA 대표회장·UIA 2017 세계건축대회 대회장 역임). 근무형태 정규직 및 계약직(최소 3개월). 2026-06-29·2026-08-13·2026-09-08 신입·경력 공고와 2026-11-11 경력 공고 모두 충원 시까지. 근무지 서울 종로구 자하문로4길 21-5 3층(경복궁역 도보 3분).",
      "spec_basis": "배병길도시건축연구소 경력 및 신입 채용(월간 SPACE 게재 2026-09-08~충원시) + 과거 공고(포트폴리오 20매 기준)",
      "source_urls": [
        {
          "label": "월간 SPACE 배병길도시건축연구소 경력 및 신입 채용",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM2MjQ%3D"
        },
        {
          "label": "월간 SPACE 배병길도시건축연구소 경력 및 신입 채용(2026-08-13)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM1NDk%3D"
        },
        {
          "label": "월간 SPACE 배병길도시건축연구소 경력 및 신입 채용(2026-06-29)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM0MTQ%3D"
        },
        {
          "label": "배병길도시건축연구소 공식 홈페이지",
          "url": "http://www.bbkarchi.com"
        }
      ],
      "notable_info": "대표 건축가 배병길 — 국제갤러리(1991, 한국 최초 해체주의 건축), 갤러리 현대, 학의재, 수도원 묵당, 김천역사문화박물관; '염치의 미학'"
    },
    {
      "id": "skm",
      "name": "에스케이엠건축사사무소",
      "short_name": "SKM Architects",
      "aliases": [
        "SKM",
        "SKM Architects",
        "skma",
        "에스케이엠",
        "에스케이엠건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.skma.com",
      "notice_title": "SKM Architects - 건축경력직 모집",
      "notice_year": "2026년 시즌 채용 (2026년 11~12월 접수) — 경력 5년 이상 대상; 신입 포함 공고는 2022년이 최신",
      "notice_period": "2026-11-27 ~ 2026-12-31",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM4NDY%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-31 마감) · 월간 SPACE·OPENINGS 채용공고(채용포털 미러)에서 열람 가능. 2026 공고는 건축설계 경력 5년 이상 경력직 대상(신입 포함 공고는 2022년이 최신).",
      "official_notice_url": "https://www.skma.com",
      "career_home_url": "https://www.skma.com",
      "recruit_season": "11월 말~12월 말 (2026-11-27~12-31 확인) — 건축설계 경력 5년 이상 수시채용",
      "stages": [
        "1차 전형: 서류 전형(이메일 접수)",
        "2차 전형: 면접 전형(포트폴리오 지참)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오 양식 제한 없음)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미명시",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — person@skma.com (원서는 이메일만 접수)",
      "required_docs": [
        "입사지원서 및 자기소개서",
        "포트폴리오(양식 제한 없음)",
        "졸업증명서 및 성적증명서(학부·대학원)",
        "입상증명서류(해당자)",
        "경력자는 프로젝트 담당 업무 명시",
        "지도교수 추천서"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (입상증명서류·지도교수 추천서 제출서류)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "'입상증명서류(해당자)'를 제출서류에 포함(지원자격·우대 문구는 아님).",
      "portfolio_competition_rule": "포트폴리오 양식 제한 없음. 경력자는 프로젝트의 담당 업무를 명시해야 함. 공모전 작품 수록 전용 규정은 미명시.",
      "checklist": [
        "2026 공고는 건축설계 경력 5년 이상 수시채용 — 신입 모집 아님(신입 포함 공고는 2022-06-13~06-30)",
        "제출: 입사지원서·자기소개서, 포트폴리오(양식 제한 없음), 졸업·성적증명서, 입상증명서류(해당자)",
        "경력자는 프로젝트 담당 업무 명시, 지도교수 추천서 제출",
        "이메일 접수 person@skma.com, 2026-11-27~12-31",
        "1차 서류 전형 → 2차 면접 전형(포트폴리오 지참)"
      ],
      "notes": "대표 민성진(1964년생, USC·하버드 GSD, 1995년 설립). 2026 공고는 건축설계 경력 5년 이상 수시채용으로 신입 모집이 아님. 최근 확인된 신입 포함 공고는 2022-06-13~06-30(신입 00명, 포트폴리오 양식 제한 없음, person@skma.com). 메인 툴 CAD/RHINO/SketchUp/Adobe/LUMION/Enscape. 근무지 서울 강남구 삼성로122길 33 SKM빌딩 1층.",
      "spec_basis": "SKM Architects 건축경력직 모집(월간 SPACE 2026-11-27~12-31, OPENINGS 3682·3683) + 2022년 신입 공고(참고)",
      "source_urls": [
        {
          "label": "월간 SPACE SKM Architects 건축경력직 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM4NDY%3D"
        },
        {
          "label": "OPENINGS SKM Architects 채용(신입 카테고리, 본문은 경력 5년 이상)",
          "url": "https://openings.kr/jobs/3682"
        },
        {
          "label": "SKM Architects 공식 홈페이지",
          "url": "https://www.skma.com"
        },
        {
          "label": "월간 SPACE SKM ARCHITECTS 2022 신입·경력 모집(참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=ODU5Ng%3D%3D"
        }
      ],
      "notable_info": "대표 건축가 민성진 — 빌리지 드 아난티, 클레이아크 김해미술관, 아난티 코브, SK본사 리노베이션, 준오아카데미; 1995년 설립",
      "portfolio_required_note": "2026 공고는 경력 5년 이상 대상 — 신입 포함 공고는 2022-06-13~06-30"
    },
    {
      "id": "acolab",
      "name": "(주)에이코랩건축사사무소",
      "short_name": "에이코랩",
      "aliases": [
        "에이코랩",
        "a.co.lab",
        "acolab",
        "A.CO.LAB",
        "a-co-lab",
        "Acolabb",
        "에이코랩건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.acolab.co.kr/",
      "notice_title": "에이코랩과 함께 할 젊은 건축가를 찾습니다! (상시 모집)",
      "notice_year": "상시 모집 (2026-12-19 확인)",
      "notice_period": "상시 (수시 모집)",
      "notice_2026_url": "https://acolab.co.kr/Information",
      "notice_link_type": "direct_official",
      "notice_status": "공식 홈페이지 Information의 [Job] 코너에 상시 모집 게시 · 수시 모집(2026-12-19 확인).",
      "official_notice_url": "https://acolab.co.kr/Information",
      "career_home_url": "https://acolab.co.kr/Information",
      "recruit_season": "수시 모집 (공식 홈페이지 [Job] 상시 게시)",
      "stages": [
        "1차: 서류 검토 (CV·포트폴리오)",
        "2차: 대면 면접 (개별 연락, 필요 시 작업물 지참 가능)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (CV·포트폴리오 자유 양식, 30MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 30,
      "dpi_min": null,
      "file_format": "자유 양식 (CV·포트폴리오, 30MB 이하)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — acolab@acolab.co.kr (CV·포트폴리오, 자유 양식, 30MB 이하)",
      "required_docs": [
        "CV (자유 양식)",
        "포트폴리오 (자유 양식, 30MB 이하)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (CV·포트폴리오 자유 양식, 30MB 이하 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "상시 모집 — 대상: 신입 / 경력 / 인턴 (대졸 이상, 인턴은 건축과 4~5년제 재학생)",
        "제출: CV(자유 양식) + 포트폴리오(자유 양식, 30MB 이하) → acolab@acolab.co.kr",
        "근무: 월~금 09:00~18:00 (습관성 야근 없음), 건축사 실무수련 신고·관리, 건설기술인 최초 교육비 지원, 4대 보험",
        "급여: 1~3년차 연봉 테이블 기준, 4년차 이상 협상, 인턴 내규",
        "전형: 1차 서류 검토 → 2차 대면 면접 (개별 연락, 필요 시 작업물 지참 가능)"
      ],
      "notes": "2013년 설립. 대표 건축가 정이삭·홍진표. 'a.co.lab'은 architecture collaboratory(건축 협동 연구소)의 약자. 2025 대한민국 젊은건축가상 수상, 2016 제15회 베니스 비엔날레 국제건축전 한국관 대표 작가. 근무지 서울 서대문구 연희동 132-25 웰컴센터 2층, 02-2272-7999. 과거 공고(2021~2023)는 접수 기간이 정해진 정기 공고였고, 2026-12-19 확인 기준 공식 홈페이지에는 '[Job] 상시 모집'으로 게시되어 있음.",
      "spec_basis": "에이코랩 공식 홈페이지 Information [Job] (상시 모집, 2026-12-19 확인)",
      "source_urls": [
        {
          "label": "에이코랩 공식 홈페이지 Information ([Job] 상시 모집)",
          "url": "https://acolab.co.kr/Information"
        },
        {
          "label": "에이코랩 공식 홈페이지",
          "url": "https://www.acolab.co.kr/"
        },
        {
          "label": "월간 SPACE 에이코랩 2022 신입/경력 공고(참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=OTI3Nw%3D%3D"
        }
      ],
      "notable_info": "대표 건축가 정이삭·홍진표 (2013년 설립) — 색동집, 아까시 집, 녹색 박공집, 부천 폴리크롬, 검은지도(우란문화재단), 나머지 유산; '나머지론(Rest-ism)'; 2025 대한민국 젊은건축가상, 2016 베니스 비엔날레 한국관 대표 작가"
    },
    {
      "id": "boundless",
      "name": "(주)경계없는작업실건축사사무소",
      "short_name": "경계없는작업실",
      "aliases": [
        "경계없는작업실",
        "BOUNDLESS",
        "Boundless",
        "Boundless Architects",
        "boundless",
        "B-Workshop",
        "Borderless Workshop"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.boundless.kr/",
      "notice_title": "경계없는작업실 건축설계 경력직 채용 (건축설계직, 관련 경력 3년 이상)",
      "notice_year": "2025년 시즌 채용 (2025년 1~2월 접수)",
      "notice_period": "2025-01-10 ~ 2025-02-25",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTA3ODY%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-02-25) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 2024~2026년 공고 중 최신은 2025년 경력직(경력 3년 이상) 공고이며, 2026-12-19 현재 신규 공고는 확인되지 않음.",
      "official_notice_url": "https://www.boundless.kr/about",
      "career_home_url": "https://www.boundless.kr/contact",
      "recruit_season": "1월 중순~2월 하순 (2025-01-10~02-25 확인) — 2025년 경력직 공고",
      "stages": [
        "서류 검토",
        "1차 면접: 온라인 진행",
        "2차 면접: 오프라인 대면 면접 (참여자에게 소정의 면접비 지급)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·포트폴리오 PDF)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — partners@boundless.kr (2025 공고; 이력서·포트폴리오 PDF, 이전 연봉·희망 연봉 함께 명시)",
      "required_docs": [
        "이력서 (PDF)",
        "포트폴리오 (PDF)",
        "이전 연봉·희망 연봉 명시"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (이력서·포트폴리오 PDF 제출 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "2025 공고 최신 — 건축설계직 경력 3년 이상 (신규 공고는 2026-12-19 현재 미확인)",
        "이력서 + 포트폴리오 PDF → partners@boundless.kr (이전 연봉·희망 연봉 함께 명시)",
        "우대: 재료·시공·디테일 이해, BIM 능숙",
        "전형: 서류 검토 → 1차 온라인 면접 → 2차 오프라인 면접(면접비 지급)",
        "근무지: 서울 성동구 상원1길 26 서울숲A타워 208호 (2026-12-19 공식 홈페이지 Contact 기준)"
      ],
      "notes": "2013년 설립. 대표 문주호(서울대 건축학과 출신), 파트너 이동민(공식 홈페이지 Partners). 2018 젊은건축가상, 2023 한국건축문화대상 대통령상·서울특별시 건축상 최우수상. 공식 홈페이지 연락처 a@boundless.kr / 02-6929-2888. 2025 공고상 주소는 성동구 왕십리로 38(홍성빌딩) 3층, 담당 이동민(recruit@boundless.kr)이었음.",
      "spec_basis": "경계없는작업실 건축설계 경력직 채용(월간 SPACE 게재, 2025-01-10~02-25) + 공식 홈페이지 Contact",
      "source_urls": [
        {
          "label": "월간 SPACE 경계없는작업실 경력직 건축설계직 채용(2025)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTA3ODY%3D"
        },
        {
          "label": "경계없는작업실 공식 홈페이지",
          "url": "https://www.boundless.kr/"
        },
        {
          "label": "경계없는작업실 About",
          "url": "https://www.boundless.kr/about"
        },
        {
          "label": "경계없는작업실 Contact",
          "url": "https://www.boundless.kr/contact"
        }
      ],
      "notable_info": "대표 문주호 — 테트리스 하우스, 후암동 복합주거, 그린램프 라이브러리, 식물관 PH, OBELISK; 2018 젊은건축가상, 2023 한국건축문화대상 대통령상·서울시 건축상 최우수상"
    },
    {
      "id": "soa",
      "name": "건축사사무소에스오에이주식회사 (SoA, Society of Architecture)",
      "short_name": "SoA",
      "aliases": [
        "SoA",
        "에스오에이",
        "Society of Architecture",
        "소사이어티 오브 아키텍처",
        "soaseoul"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://societyofarchitecture.com/",
      "notice_title": "공고 미확인 (공식 홈페이지 Job 페이지에 게시된 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://societyofarchitecture.com/info/job/",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 Job 페이지(info/job)에 게시된 채용 공고 없음(2026-12-19 확인). 이메일 soa@soaaos.com / 02-6407-0559로 문의.",
      "official_notice_url": "https://societyofarchitecture.com/info/job/",
      "career_home_url": "https://societyofarchitecture.com/info/contacts/",
      "recruit_season": "미확인 (상시 공고 게시 없음, 2026-12-19 확인)",
      "stages": [
        "공고 미확인 — 공식 홈페이지 Contacts·이메일로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 Job 페이지 게시물 없음)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 공식 대표 이메일 soa@soaaos.com / 02-6407-0559 (공식 홈페이지 Contacts 기준, 2026-12-19 확인)",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 Job 페이지에 게시물 없음(2026-12-19)",
        "문의: soa@soaaos.com / 02-6407-0559",
        "사무실: 서울특별시 종로구 경희궁1길 33-12 (공식 Contacts 기준)",
        "공식 채널: societyofarchitecture.com, instagram.com/soaseoul"
      ],
      "notes": "2010년 설립. 공동 대표 강예린·이치훈. 통의동 브릭웰(2020 서울시 건축상 최우수상, 2023 한국건축역사학회 작품상), 지붕감각(2015 MMCA·현대카드·MoMA 젊은 건축가 프로그램 우승, 2016 Architectural Review Emerging Architecture Award 파이널리스트), 2023 베니스비엔날레 한국관 초청작가, 2015 젊은건축가상. 2023~2026년 서울 종로구 경희궁1길 33-12 오피스(OPENHOUSE SEOUL 2026 기준). 공식 홈페이지 Job 페이지(info/job)는 열려 있으나 2026-12-19 현재 게시된 공고 없음.",
      "spec_basis": "SoA 공식 홈페이지 Job·Contacts 페이지 (2026-12-19 확인, 게시된 채용 공고 없음)",
      "source_urls": [
        {
          "label": "SoA 공식 홈페이지 Job",
          "url": "https://societyofarchitecture.com/info/job/"
        },
        {
          "label": "SoA 공식 홈페이지 Contacts",
          "url": "https://societyofarchitecture.com/info/contacts/"
        },
        {
          "label": "SoA 공식 홈페이지 News",
          "url": "https://societyofarchitecture.com/news/"
        },
        {
          "label": "브리크매거진 SoA 프로필",
          "url": "https://magazine.brique.co/brq-architects/soa/"
        }
      ],
      "notable_info": "공동 대표 강예린·이치훈 (2010년 설립) — 통의동 브릭웰(2020 서울시 건축상 최우수상), 지붕감각, 성수 사일로, 파-브릭; 2023 베니스비엔날레 한국관 초청작가, 2015 젊은건축가상"
    },
    {
      "id": "gubo",
      "name": "구보건축사사무소 유한회사 (GUBO Architects)",
      "short_name": "구보건축",
      "aliases": [
        "구보건축",
        "GUBO",
        "GUBO Architects",
        "gubo",
        "구보건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://gubo.kr/",
      "notice_title": "구보건축 2026년 신입/경력사원 모집",
      "notice_year": "2026년도 신입/경력 모집 (2025년 10월 접수, 2026-01-02 근무 시작)",
      "notice_period": "2025-10-10 ~ 2025-10-20",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTI0MTM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2025-10-20) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 신입 1명·경력 1명 모집 공고.",
      "official_notice_url": "https://gubo.kr/news/",
      "career_home_url": "https://gubo.kr/news/",
      "recruit_season": "10월 중순 10일간 (2025-10-10~10-20 확인; 2024년 2025 신입 공고 10-21~10-31, 2023년 2024 신입 공고 10-09~10-15) — 매년 10월 신입 공고",
      "stages": [
        "1차 서류접수 (2025-10-10~10-20)",
        "2차 면접 (2025-10-31~11-05, 면접 대상자 개별 연락; 면접 대상이 아니면 이메일로 결과 회신)",
        "최종합격자 결정 (2025년 11월 중순) — 근무 시작 2026-01-02"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·자기소개서·포트폴리오를 PDF 1개 파일, 50MB 미만)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 50,
      "dpi_min": null,
      "file_format": "PDF (1개 파일)",
      "cover_rule": "미명시",
      "filename_rule": "'[신입 or 경력]지원년월일_이름' (예: [신입]2025_1012_홍길동)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — info@gubo.kr (이력서·자기소개서·포트폴리오 PDF 1개 파일, 50MB 미만)",
      "required_docs": [
        "이력서",
        "자기소개서",
        "포트폴리오 (PDF 1개 파일, 50MB 미만)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오를 이력서·자기소개서와 함께 PDF 1개 파일·50MB 미만으로 제출 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "모집부문: 건축설계 신입 1명 / 경력 1명 (경력 3년차 이상, 감리 경험 우대)",
        "이력서·자기소개서·포트폴리오를 PDF 1개 파일, 50MB 미만으로 → info@gubo.kr",
        "파일명 '[신입 or 경력]지원년월일_이름' (예: [신입]2025_1012_홍길동)",
        "일정: 접수 2025-10-10~10-20 → 면접 2025-10-31~11-05 → 합격 2025년 11월 중순 → 2026-01-02 근무 시작",
        "3개월 인턴십 후 정규직 전환 협의 (인턴 기간 급여 100% 지급), 유급연차 15일"
      ],
      "notes": "2015년 홍지학·조윤희 설립. 대표 조윤희(서울대·MIT 건축대학원, 한국건축사·미국건축사), 디자인협력파트너 홍지학(충남대 부교수). 2021 젊은건축가상, 2023 서울시 건축상 최우수상. 근무지 서울 용산구 청파로93길 42-1 서계동 2층, 02-6448-8098. 2024년(2025 신입) 공고도 동일한 PDF 50MB·'지원년월일_이름' 파일명 조건이었음.",
      "spec_basis": "구보건축 2026년 신입/경력사원 모집(월간 SPACE 게재, 2025-10-10~10-20)",
      "source_urls": [
        {
          "label": "월간 SPACE 구보건축 2026년 신입/경력사원 모집",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTI0MTM%3D"
        },
        {
          "label": "구보건축 공식 홈페이지",
          "url": "https://gubo.kr/"
        },
        {
          "label": "구보건축 Office (대표·연락처)",
          "url": "https://gubo.kr/office/"
        },
        {
          "label": "구보건축 News",
          "url": "https://gubo.kr/news/"
        }
      ],
      "notable_info": "대표 조윤희·디자인협력파트너 홍지학 (2015년 설립) — 일죽 안전목욕탕(2024), 신트리공원 통합 실내놀이터, 서울소방추모공원, 연의생태학습관, 가진 집; 2021 젊은건축가상·2023 서울시 건축상 최우수상"
    },
    {
      "id": "mundoehoje",
      "name": "문도호제 (mundo e hoje)",
      "short_name": "문도호제",
      "aliases": [
        "문도호제",
        "mundo e hoje",
        "mundoehoje",
        "문도호제(文圖戶製)",
        "임태병"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.instagram.com/mundoehoje_oficial/",
      "notice_title": "공고 미확인 (1인 사무실 — 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://www.instagram.com/mundoehoje_oficial/",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 홈페이지 없이 인스타그램 @mundoehoje_oficial 운영, 채용 공고 확인 안 됨(2026-12-19). 이메일 mundoehoje.01@gmail.com / 010-4843-7364로 문의.",
      "official_notice_url": "https://www.instagram.com/mundoehoje_oficial/",
      "career_home_url": "https://www.instagram.com/mundoehoje_oficial/",
      "recruit_season": "미확인 (1인 사무실, 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 채널(인스타그램·이메일)로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 채널·연락처 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 대표 이메일 mundoehoje.01@gmail.com / 010-4843-7364 (인스타그램 @mundoehoje_oficial DM)",
      "required_docs": [
        "공고 미확인 (공식 채널·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 홈페이지 없음, 인스타그램 @mundoehoje_oficial 운영",
        "문의: mundoehoje.01@gmail.com / 010-4843-7364 (브리크매거진 2020 게재 연락처)",
        "1인 사무실 — 임태병 대표 (SPACE 2024 건축가의 아틀리에: 직원 수 1, 자율 출근제)",
        "사무실: 서울 은평구 응암동 '여인숙' 2층"
      ],
      "notes": "대표 건축가 임태병의 1인 사무실(2016년 독립). 공식 홈페이지 없이 인스타그램(@mundoehoje_oficial)으로 소식 안내. 2024년 SPACE 「건축가의 아틀리에」에 여인숙(응암동) 사무실 소개: 업력 2016.7~, 직원 수 1, 자율 출근제. 2025·2026 OPENHOUSE SEOUL(서울건축문화축제) 참여. 연락처는 브리크매거진 2020 게재 값으로 이후 변경 여부 미확인.",
      "spec_basis": "문도호제 공식 인스타그램 · 브리크매거진 프로필(2020) · 월간 SPACE 2024년 6월호 건축가의 아틀리에 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "문도호제 공식 인스타그램",
          "url": "https://www.instagram.com/mundoehoje_oficial/"
        },
        {
          "label": "브리크매거진 문도호제 프로필",
          "url": "https://magazine.brique.co/brq-architects/%EB%AC%B8%EB%8F%84%ED%98%B8%EC%A0%9C-mundo-e-hoje/"
        },
        {
          "label": "월간 SPACE 2024년 6월호 문도호제 | 건축가의 아틀리에",
          "url": "https://vmspace.com/project/project_view.html?base_seq=MzA2NQ%3D%3D"
        },
        {
          "label": "OPENHOUSE SEOUL 2026 문도호제",
          "url": "https://www.ohseoul.org/2026/posts/programs/cejbtwrh4lrd6vbaxgyav6r2"
        }
      ],
      "notable_info": "대표 건축가 임태병 (1인 사무실, 2016년 독립) — 여인숙, 풍년빌라, 해방촌 해방구, 이미집, 이천 SKMS 연구소, 메종 키티버니포니, A.P.C 홍대; '중간주거' 실험"
    },
    {
      "id": "studiostuckyi",
      "name": "스튜디오스투키 건축사사무소 (Studio Stuckyi)",
      "short_name": "스튜디오스투키",
      "aliases": [
        "스튜디오스투키",
        "스튜디오 스투키",
        "Studio Stuckyi",
        "stustu",
        "스투키"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://stustu.work/",
      "notice_title": "공고 미확인 (2인 스튜디오 — 공식 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://stustu.work/about",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 2인 스튜디오로 공식 채용 공고 없음(2026-12-19 확인). 이메일 studiostuckyi@gmail.com / 02-2276-1883 문의.",
      "official_notice_url": "https://stustu.work/about",
      "career_home_url": "https://stustu.work/about",
      "recruit_season": "미확인 (2인 스튜디오, 공식 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 홈페이지 Contact로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 홈페이지 Contact 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 대표 이메일 studiostuckyi@gmail.com / 02-2276-1883 (공식 홈페이지 About Contact)",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 2인 스튜디오(김선아·이수빈 공동대표), 공식 채용 공고 없음(2026-12-19)",
        "문의: studiostuckyi@gmail.com / 02-2276-1883",
        "사무실: 서울시 마포구 신수동 88-9, 5층 (공식 홈페이지 About 기준)",
        "2025 SPACE 「오늘의 건축가」에서 '언제가 될지 모르겠지만 인원을 늘릴 생각이 있기는 하다'고 언급"
      ],
      "notes": "2019년 설립. 공동대표 김선아·이수빈(건축 전공 동기). 건축설계·공간디자인·브랜딩과 함께 공간개발회사 '띵크오브미(THINKofME)' 운영. 2025 SPACE 「오늘의 건축가」(2025년 5월호, 통권 690호)에 '2인 스튜디오'로 소개됨. 공식 홈페이지 기준 주소는 서울시 마포구 신수동 88-9 5층, 2026-12-19 공공데이터 기준 주소는 서울 마포구 만리재로 14 1612호(참고).",
      "spec_basis": "스튜디오스투키 공식 홈페이지 About(Contact) · 월간 SPACE 2025년 5월호 오늘의 건축가 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "스튜디오스투키 공식 홈페이지 About",
          "url": "https://stustu.work/about"
        },
        {
          "label": "스튜디오스투키 공식 홈페이지",
          "url": "https://stustu.work/"
        },
        {
          "label": "월간 SPACE 2025년 5월호 [오늘의 건축가] 김선아, 이수빈",
          "url": "https://vmspace.com/report/report_view.html?base_seq=MzQxNg%3D%3D"
        }
      ],
      "notable_info": "공동 대표 김선아·이수빈 (2019년 설립) — 레이키스(망원동, 2022), 오키드(신수동, 2025), 동백동 단독주택(2022), 신당동 증축; 공간개발사 띵크오브미 운영"
    },
    {
      "id": "zeroton",
      "name": "제로투엔건축사사무소종합건설(주) (Zero to N)",
      "short_name": "제로투엔",
      "aliases": [
        "제로투엔",
        "Zero to N",
        "zero-to-n",
        "ZEROTON",
        "02N"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://zero-to-n.com/",
      "notice_title": "2027 제로투엔 설계본부 건축 설계 디자이너 신입 채용 공고",
      "notice_year": "2027년도 공채 (2026년 8~9월 접수)",
      "notice_period": "2026-08-24 ~ 2026-09-13 24:00 (SPACE 게재 모집기간 표기: 2026-08-24 ~ 2026-09-23)",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM1NzA%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-13 24:00) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 제로투엔 채용 시스템(zip.zeroton.co/recruit)으로 접수.",
      "official_notice_url": "https://zero-to-n.com/career",
      "career_home_url": "https://zero-to-n.com/career",
      "recruit_season": "8월 하순~9월 중순 (2026-08-24~09-13 확인; 2026년 공고 2025-08-11~08-31) — 매년 8월 신입 공고",
      "stages": [
        "서류 전형",
        "1차 면접 (실무진)",
        "2차 면접 (임원진)",
        "최종 합격"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·포트폴리오 20MB 이하, 자유 형식 PDF)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF (모든 서류 자유 형식, PDF 변환 제출)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "제로투엔 채용 시스템 온라인 접수 — https://zip.zeroton.co/recruit/ (이력서/포트폴리오 20MB 이하 PDF, 이력서에 전화번호·이메일 표기; 문의 hr@zero-to-n.com)",
      "required_docs": [
        "이력서 (자유 형식, 전화번호·이메일 표기)",
        "포트폴리오 (20MB 이하, 자유 형식 PDF)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (이력서·포트폴리오 자유 형식, 20MB 이하 PDF — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "모집부문: 설계본부 건축 설계 디자이너 — 신입 및 경력 만 3년 이하",
        "지원 자격: 국내외 대학 및 대학원 건축관련 전공 졸업(예정)자",
        "제출: 이력서 + 포트폴리오(20MB 이하, 자유 형식 PDF) → https://zip.zeroton.co/recruit/",
        "전형: 서류 → 1차 면접(실무진) → 2차 면접(임원진) → 최종 합격",
        "일정: 접수 2026-08-24~09-13 24:00 → 1차 발표 09-21 이후 → 면접 10-12~10-16 → 최종 10월 하순"
      ],
      "notes": "2017년 창립, 대표 임지환(서울대 건축학과, 경계없는작업실 공동 창업). '개발-설계-시공-운영-브랜딩'을 인하우스로 수행하는 액티브 디벨로퍼 그룹(제로투엔건축사사무소종합건설(주)). 2018 젊은건축가상. 2026년 공고는 공간기획·설계·건설·재무·개발 부문 신입이었고, 2027년 공고는 설계본부 건축 설계 디자이너 신입. 근무지 서울 강남구 봉은사로 151 분데스 언주 4~8층. 2026-12-19 공식 채용 페이지에는 경력 위주 '채용중' 공고가 게시되어 있음.",
      "spec_basis": "2027 제로투엔 설계본부 건축 설계 디자이너 신입 채용 공고(월간 SPACE 게재, 2026-08-24~09-13) + 제로투엔 공식 채용 시스템",
      "source_urls": [
        {
          "label": "월간 SPACE 2027 제로투엔 설계본부 건축 설계 디자이너 신입 채용 공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM1NzA%3D"
        },
        {
          "label": "제로투엔 공식 채용 페이지",
          "url": "https://zero-to-n.com/career"
        },
        {
          "label": "제로투엔 채용 시스템",
          "url": "https://zip.zeroton.co/recruit/"
        },
        {
          "label": "제로투엔 공식 홈페이지",
          "url": "https://zero-to-n.com/"
        }
      ],
      "notable_info": "대표 임지환 (2017년 창립) — 분데스 언주(BUNDES), 청담MW, ESCAPE, PIVOT POINT; '개발-설계-시공-운영' 통합 액티브 디벨로퍼, 2018 젊은건축가상"
    },
    {
      "id": "dosigonggam",
      "name": "도시공감협동조합건축사사무소 (Urban Sympathy)",
      "short_name": "도시공감",
      "aliases": [
        "도시공감",
        "도시공감협동조합",
        "도시공감협동조합건축사사무소",
        "Urban Sympathy",
        "project-huam",
        "프로젝트 후암"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://project-huam.com/",
      "notice_title": "공고 미확인 (공식 홈페이지에 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://project-huam.com/contact_",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 홈페이지에 채용 공고 없음(2026-12-19 확인). 홈페이지 CONTACT 게시판 또는 이메일 dosi0gam@naver.com / 070-4129-6552로 문의.",
      "official_notice_url": "https://project-huam.com/architect",
      "career_home_url": "https://project-huam.com/contact_",
      "recruit_season": "미확인 (공식 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 홈페이지 CONTACT 게시판·이메일로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 홈페이지 CONTACT 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 공식 홈페이지 CONTACT 게시판 / 이메일 dosi0gam@naver.com / 070-4129-6552",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 홈페이지에 공고 없음(2026-12-19)",
        "문의: 홈페이지 CONTACT 게시판 / dosi0gam@naver.com / 070-4129-6552",
        "사무실: 서울특별시 용산구 두텁바위로 53-4, 1층",
        "대표 이준형, 2014년 설립 — 후암동 기반 마을건축·공유공간 운영"
      ],
      "notes": "2014년 설립, 2016년 건축사사무소 등록 후 서울 용산구 후암동 정착. 대표 이준형(성균관대 건축학과 졸업, 토문엔지니어링건축사사무소 실무 경력, KIRA 2016). '프로젝트 후암'으로 후암주방·후암서재·후암거실·후암별채 등 공유공간과 마을 아카이빙 '후암가록' 운영, 2021 후암연립 브랜딩, 2024 후암리트릿 스테이, 2026 후암소요. SPACE 2024년 6월호 건축가의 아틀리에 소개(당시 직원 수 2).",
      "spec_basis": "도시공감협동조합건축사사무소 공식 홈페이지(architect·contact) · 월간 SPACE 2024년 6월호 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "도시공감협동조합건축사사무소 공식 홈페이지",
          "url": "https://project-huam.com/"
        },
        {
          "label": "건축사사무소 소개",
          "url": "https://project-huam.com/architect"
        },
        {
          "label": "CONTACT",
          "url": "https://project-huam.com/contact_"
        },
        {
          "label": "월간 SPACE 2024년 6월호 건축가의 아틀리에",
          "url": "https://vmspace.com/project/project_view.html?base_seq=MzA2MA%3D%3D"
        }
      ],
      "notable_info": "대표 이준형 (2014년 설립) — 후암주방·후암서재·후암거실·후암별채(프로젝트 후암), 후암연립, 후암가록; 용산구 후암동 기반 마을건축가·공유공간 기획·운영"
    },
    {
      "id": "leehongkim",
      "name": "(주)건축사사무소 김이홍아키텍츠 (Leehong Kim Architects)",
      "short_name": "김이홍 아키텍츠",
      "aliases": [
        "김이홍 아키텍츠",
        "김이홍아키텍츠",
        "Leehong Kim Architects",
        "LKA",
        "leehongkim"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.leehongkim.com/",
      "notice_title": "건축사사무소 김이홍아키텍츠 경력사원/인턴 모집",
      "notice_year": "2026년 시즌 채용 (2026년 5~6월 접수) — 경력사원·인턴 대상; 신입 포함 공고는 2022년이 최신",
      "notice_period": "2026-05-28 ~ 2026-06-30",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTMzMDM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-06-30) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 2026년 공고는 경력사원·인턴 대상이며, 신입 포함 공고는 2022년(2022-07-29~08-31)이 최신.",
      "official_notice_url": "https://www.leehongkim.com/about",
      "career_home_url": "https://www.leehongkim.com/about",
      "recruit_season": "5월 말~6월 말 (2026-05-28~06-30 확인); 신입 포함 공고는 2022년 7~8월",
      "stages": [
        "1차 서류심사 (이력서·자기소개서·포트폴리오)",
        "2차 면접 (개별 연락)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·자기소개서·포트폴리오 PDF, 최대 20MB)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF (최대 20MB)",
      "cover_rule": "미명시",
      "filename_rule": "'인턴_입사지원_지원자이름' / '경력_입사지원_지원자이름' (예: 인턴_입사지원_김이홍 / 경력_입사지원_김이홍) — 2022년 신입 공고는 '신입_입사지원_지원자이름'",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — lka.employment@gmail.com (2026 공고; PDF 최대 20MB; 2022년 신입 공고는 leehong.kim@gmail.com)",
      "required_docs": [
        "이력서",
        "자기소개서",
        "포트폴리오 (PDF, 최대 20MB)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (이력서·자기소개서·포트폴리오 PDF 최대 20MB — 공모전 작품 수록·역할 표기 전용 규정 없음; 2022년 신입 공고는 모형제작을 중요한 디자인 프로세스로 고민하는 마인드 우대)",
      "checklist": [
        "2026 공고: 경력사원(계획·허가·실시설계·감리 유경험자, 관급 프로젝트 우대) / 인턴(3개월 이상 장기 인턴 환영, 모형제작 능숙자 우대)",
        "이력서·자기소개서·포트폴리오 PDF 최대 20MB → lka.employment@gmail.com",
        "파일명 '인턴_입사지원_이름' 또는 '경력_입사지원_이름'",
        "전형: 1차 서류심사 → 2차 면접 (개별 연락)",
        "신입 지원은 2022년 공고(신입직원 포함) 이후 별도 공고 미확인 — 이메일로 문의"
      ],
      "notes": "2014년 뉴욕 개소, 2016년 서울 사무실 확장(서울·뉴욕 기반). 대표 김이홍(연세대 건축공학과, 하버드 GSD, 전 Steven Holl Architects·Gehry Partners·삼우종합건축사사무소; 홍익대 건축도시대학원 교수). 2018 젊은건축가상. 압구정역 지하철 출입구 캐노피(Architizer A+Awards 2023), 수퍼빈 아이엠팩토리(iF DESIGN AWARD 2024). 2026년 공고 주소: 서울 용산구 이태원로45길 33-5(한남동) 지층, 02-6423-5200. 공식 홈페이지 About 기준 주소: 서울 용산구 독서당로 23, 407호.",
      "spec_basis": "건축사사무소 김이홍아키텍츠 경력사원/인턴 모집(월간 SPACE 게재, 2026-05-28~06-30) + 2022년 신입 포함 공고(참고)",
      "source_urls": [
        {
          "label": "월간 SPACE 김이홍아키텍츠 경력사원/인턴 모집(2026)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTMzMDM%3D"
        },
        {
          "label": "월간 SPACE 김이홍 아키텍츠 경력직원/신입직원/인턴 모집(2022, 참고)",
          "url": "https://vmspace.com/eng/job/job_view.html?base_seq=ODg3OQ%3D%3D"
        },
        {
          "label": "김이홍 아키텍츠 공식 홈페이지 About",
          "url": "https://www.leehongkim.com/about"
        }
      ],
      "notable_info": "대표 김이홍 (2014년 뉴욕 개소, 2016년 서울 확장) — 수퍼빈 아이엠팩토리(iF DESIGN AWARD 2024), 압구정역 지하철 출입구 캐노피(2023), DAN 사옥, 강릉 책문화센터; 2018 젊은건축가상"
    },
    {
      "id": "guga",
      "name": "(주)구가도시건축 건축사사무소 (guga urban architecture)",
      "short_name": "구가도시건축",
      "aliases": [
        "구가도시건축",
        "구가",
        "guga",
        "guga urban architecture",
        "조정구"
      ],
      "scale": "아뜰리에",
      "homepage_url": "http://www.guga.co.kr/",
      "notice_title": "구가도시건축에서 함께 근무할 경력 사원을 모집합니다 (2026-12 경력직원 모집공고)",
      "notice_year": "2026년 시즌 채용 (2026년 12월 접수) — 경력 5~10년 대상; 2026년 학생인턴 공고 2회(04-23·10-22); 최신 신입 공고는 2021년",
      "notice_period": "2026-12-08 ~ 2026-12-20 24:00",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM4OTE%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-12-20 24:00) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 자사 홈페이지 구가소식(1209 경력직원 모집공고)에도 게시. 2026년 공고는 경력직·학생인턴 대상이며, 신입 정규직 최신 공고는 2021-09.",
      "official_notice_url": "http://guga.co.kr/items/view/guganews/1460",
      "career_home_url": "http://guga.co.kr/items/view/guganews",
      "recruit_season": "12월 초~중순 경력직 공고(2026-12-08~12-20); 학생인턴 공고는 4~5월·10월 수시(2026-04-23·10-22); 신입 정규직 최신 공고 2021-09-06~09-30",
      "stages": [
        "1차 전형: 서류 (이력서·자기소개서·포트폴리오·guga 작업에 대한 생각)",
        "2차 전형: 면접심사 (2026-12-21~24 개별 연락)",
        "첫 출근 2027-01-04"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (이력서·자기소개서·포트폴리오 + 'guga 작업에 대한 생각' A4 1면 이내 자유양식)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미명시 (이메일 접수, PDF 여부 미명시)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — gugaua@hanmail.net (2026 경력 공고; 또는 방문제출 — 서울 종로구 청운동 30-13번지 1층)",
      "required_docs": [
        "이력서 (2026 경력 공고는 희망연봉 기재)",
        "자기소개서",
        "포트폴리오",
        "guga 작업에 대한 생각 (guga 작업 중 프로젝트 1개 선택, A4 한 면 이내 자유양식)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 외에 'guga 작업에 대한 생각' A4 1면 이내를 추가 제출 — 공모전 작품 수록·역할 표기 전용 규정 없음)",
      "checklist": [
        "2026-12 공고: 경력 5~10년 (공공건축물·문화집회시설 등 중대규모 설계, 실시설계·인허가 경험자 우대)",
        "제출: 이력서(희망연봉)·자기소개서·포트폴리오 + guga 작업에 대한 생각(A4 1면 이내) → gugaua@hanmail.net",
        "일정: 2026-12-08~12-20 24:00 접수 → 면접 12-21~24 → 첫 출근 2027-01-04",
        "근무: 주5일(월~금) 10~19시(수요일 10~18시), 정규직 3개월 수습",
        "신입 지원자는 2021년 신입 공고('guga 작업에 대한 생각' 포함) 조건 참고 — 자사 홈페이지 구가소식에 2026 학생인턴 공고(04-23·10-22) 게시"
      ],
      "notes": "2000년 설립, 대표 조정구(서울대 건축학과·동 대학원, 일본 도쿄대학 박사과정 수료). '우리 삶과 가까운 보편적인 건축'을 주제로 도시 답사·실측·연구와 한옥 작업. 2010 베니스 비엔날레 국제건축전 한국관 전시 작가, 대한민국 목조건축대전 대상, 올해의 한옥 대상, 서울시 건축상, 한국건축문화대상 본상. 2025 '구가도시건축 25주년 건축전 fiction non fiction'. 근무지 서울 종로구 자하문로 139(청운동) 1층 / 청운동 30-13, 02-3789-3372.",
      "spec_basis": "구가도시건축 2026-12 경력직원 모집공고(월간 SPACE 게재, 2026-12-08~12-20) · 자사 홈페이지 구가소식 · 2021 신입사원 모집공고(참고)",
      "source_urls": [
        {
          "label": "월간 SPACE 구가도시건축 경력 사원 모집(2026-12)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM4OTE%3D"
        },
        {
          "label": "구가도시건축 구가소식 (1209 경력직원 모집공고)",
          "url": "http://guga.co.kr/items/view/guganews/1460"
        },
        {
          "label": "구가도시건축 구가소식 목록",
          "url": "http://guga.co.kr/items/view/guganews"
        },
        {
          "label": "월간 SPACE 구가도시건축 신입 사원 모집(2021, 참고)",
          "url": "https://vmspace.com/eng/job/job_view.html?base_seq=NTU2OA%3D%3D"
        }
      ],
      "notable_info": "대표 조정구 (2000년 설립) — 서울 북촌 도시한옥 40여 곳, 경주 한옥호텔(2007 대한민국 목조건축대전 대상), 천리포수목원방문자센터, 재동초등학교 한옥교실, 돈의동 주민공동이용시설; '수요답사' 도시 연구"
    },
    {
      "id": "hyperspandrel",
      "name": "하이퍼스팬드럴 (HYPERSPANDREL)",
      "short_name": "하이퍼스팬드럴",
      "aliases": [
        "하이퍼스팬드럴",
        "HYPERSPANDREL",
        "Hyperspandrel",
        "hyperspandrel",
        "전재우"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.hyperspandrel.com/",
      "notice_title": "공고 미확인 (공식 홈페이지에 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://www.hyperspandrel.com/tldr",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 홈페이지(tmi·tldr·shop·work)에 채용 공고 없음(2026-12-19 확인). 이메일 hyperspandrel@gmail.com로 문의.",
      "official_notice_url": "https://www.hyperspandrel.com/tldr",
      "career_home_url": "https://www.hyperspandrel.com/tldr",
      "recruit_season": "미확인 (공식 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 이메일로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 홈페이지 연락처 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 대표 이메일 hyperspandrel@gmail.com (공식 홈페이지 tldr 기준, 2026-12-19 확인)",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 홈페이지(tmi/tldr/shop/work)에 채용 공고 없음(2026-12-19)",
        "문의: hyperspandrel@gmail.com",
        "소재지: 서울특별시 동대문구 답십리로 56길 21 상가동 204호 (공식 홈페이지 tldr, 2026-11-05 갱신)",
        "공식 채널: hyperspandrel.com, 인스타그램, 유튜브 @hyperspandrel"
      ],
      "notes": "대표 전재우(1990년생, 워털루대 건축학사·하버드 GSD 석사, 전 PES Architects Shanghai; 현 한양대·인하대 겸임교수). 2021년 사업자등록(활동은 2020년부터), 공식 홈페이지에는 2022년부터 'speculative design studio'로 소개. 건축사무소이자 유튜브 채널('고품격 건축 소비채널'), 기념품·에코백·반지(이오니아 링) 등 제작. 2021·2023 서울도시건축비엔날레 참여, 2023 국가건축정책위원장상, 2025 세종시 국립도시건축박물관 국제 설계공모 당선(OPENHOUSE SEOUL 2025 프로필).",
      "spec_basis": "하이퍼스팬드럴 공식 홈페이지(tldr) · 월간 SPACE 2024년 2월호·2025년 2월호 기사 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "하이퍼스팬드럴 공식 홈페이지 tldr",
          "url": "https://www.hyperspandrel.com/tldr"
        },
        {
          "label": "하이퍼스팬드럴 공식 홈페이지",
          "url": "https://www.hyperspandrel.com/"
        },
        {
          "label": "월간 SPACE 2024년 2월호 [오늘의 건축가] 전재우",
          "url": "https://vmspace.com/project/project_view.html?base_seq=MjkwOQ%3D%3D"
        },
        {
          "label": "OPENHOUSE SEOUL OGJS 포럼 시리즈 01 (전재우 프로필)",
          "url": "https://www.ohseoul.org/2025/posts/programs/ogjs-poreom-sirijeu-01"
        }
      ],
      "notable_info": "대표 전재우 (1990년생, 하버드 GSD 석사) — 기념품·에코백·이오니아 링, (찐)그린루프, 가성비 바르셀로나 파빌리온, 국민평수; 2025 세종시 국립도시건축박물관 국제 설계공모 당선, 2023 국가건축정책위원장상"
    },
    {
      "id": "tru",
      "name": "TRU 건축사사무소 (TRU Architects)",
      "short_name": "TRU 건축",
      "aliases": [
        "TRU",
        "TRU 건축",
        "TRU 건축사사무소",
        "TRU Architects",
        "trugroup",
        "티알유건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.trugroup.co.kr/",
      "notice_title": "공고 미확인 (공식 홈페이지에 채용 공고 없음)",
      "notice_year": "공고 미확인 (2026-12-19 확인)",
      "notice_period": "미확인",
      "notice_2026_url": "https://www.trugroup.co.kr/contact",
      "notice_link_type": "official_page_fallback",
      "notice_status": "공고 미확인 (공식 홈페이지·연락처 참고) — 공식 홈페이지에 채용 공고 없음(2026-12-19 확인). 이메일 info@trugroup.co.kr / 02-735-2227로 문의.",
      "official_notice_url": "https://www.trugroup.co.kr/contact",
      "career_home_url": "https://www.trugroup.co.kr/contact",
      "recruit_season": "미확인 (공식 채용 공고 없음)",
      "stages": [
        "공고 미확인 — 공식 홈페이지 Contact·이메일로 문의"
      ],
      "portfolio_required": null,
      "max_pages": null,
      "page_label": "미확인 (채용 공고 없음 — 공식 홈페이지 Contact 참고)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고 미확인",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미확인",
      "cover_rule": "미확인",
      "filename_rule": "미확인",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": null,
      "submit_channel": "이메일",
      "submit_method": "공고 미확인 — 공식 홈페이지 Contact 문의 폼 / 이메일 info@trugroup.co.kr / 02-735-2227",
      "required_docs": [
        "공고 미확인 (공식 홈페이지·연락처 참고)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고 미확인 — 공모전 수상 관련 지원자격·우대 문구 확인 불가.",
      "portfolio_competition_rule": "미확인 (채용 공고 없음 — 포트폴리오 규격·공모전 작품 수록 규정 확인 불가)",
      "checklist": [
        "채용 공고 미확인 — 공식 홈페이지에 공고 없음(2026-12-19)",
        "문의: info@trugroup.co.kr / 02-735-2227 (공식 Contact)",
        "사무실: 서울시 마포구 서교동 468-15, 2층 (동교로15길 34)",
        "대표 조성익 — 홍익대 건축도시대학 교수, '매력도시 연구소' 운영"
      ],
      "notes": "2011년 1월 설립, 대표 조성익(서울대·예일대 대학원, 서울대 건축학과 박사, 전 뉴욕 SOM; 홍익대 건축도시대학 교수). 슬로건 '투래빗이즘(Two Rabbitism)'. 2021 한국건축문화대상 대통령상, 2018 서울특별시 건축상 우수상, 2016 제15회 베니스 비엔날레 국제건축전 전시, 2016 World Architecture Awards, 2015 대한민국 신진건축사 대상 장려상. 월간 SPACE 2024년 6월호 건축가의 아틀리에 소개(당시 직원 수 2).",
      "spec_basis": "TRU 건축사사무소 공식 홈페이지 About·Contact · 월간 SPACE 2024년 6월호 건축가의 아틀리에 (채용 공고 없음)",
      "source_urls": [
        {
          "label": "TRU 건축사사무소 공식 홈페이지 Contact",
          "url": "https://www.trugroup.co.kr/contact"
        },
        {
          "label": "TRU 건축사사무소 About",
          "url": "https://www.trugroup.co.kr/about"
        },
        {
          "label": "월간 SPACE 2024년 6월호 TRU 건축사사무소 | 건축가의 아틀리에",
          "url": "https://vmspace.com/project/project_view.html?base_seq=MzA1Nw%3D%3D"
        }
      ],
      "notable_info": "대표 조성익 (2011년 설립) — 부암 북센터, 운중동 라일락 옥상집, 시몬느 0914, 진천 벚꽃집, 숭인 맹그로브, 부곡 프라이데이; 2021 한국건축문화대상 대통령상, 2018 서울시 건축상 우수상"
    },
    {
      "id": "nomal",
      "name": "(주)노말건축사사무소 (NOMAL)",
      "short_name": "노말건축",
      "aliases": [
        "노말건축",
        "노말",
        "NOMAL",
        "nomal",
        "노말건축사사무소"
      ],
      "scale": "아뜰리에",
      "homepage_url": "https://www.no-mal.com/",
      "notice_title": "NOMAL 경력, 신입사원 및 인턴 채용 공고",
      "notice_year": "2026년 시즌 채용 (2026년 5월 접수)",
      "notice_period": "2026-05-06 ~ 2026-05-15 (제출 접수순 검토; 인턴은 상시모집)",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTMyMDA%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-05-15) · 월간 SPACE 채용공고(채용포털 미러)와 OPENINGS에서 열람 가능. 경력·신입 접수 마감 2026-05-15(접수순 검토), 인턴은 상시모집.",
      "official_notice_url": "https://www.no-mal.com/about",
      "career_home_url": "https://www.no-mal.com/about",
      "recruit_season": "5월 초~중순 (2026-05-06~05-15 확인; 2023년 공고 2023-11-28~12-12, 2021년 공고는 신입 상시모집) — 인턴 상시모집",
      "stages": [
        "1차 서류심사",
        "2차 면접심사 (1차 서류 심사 후 2차 면접 대상자에 한해 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (포트폴리오 포함 제출서류 20MB 이하 파일 권장)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "미명시 (이메일 첨부, 20MB 이하 파일 권장)",
      "cover_rule": "미명시",
      "filename_rule": "이메일 제목에 '[경력]', '[신입]', '[인턴]' 후 성명 기재",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — info@no-mal.com (제출서류 20MB 이하 파일 권장; 제목에 [경력]/[신입]/[인턴] 후 성명 기재; 경력은 희망연봉 기재)",
      "required_docs": [
        "이력서",
        "포트폴리오",
        "자격 및 수상 관련서류",
        "자기소개서 (신입 지원 해당)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (자격 및 수상 관련서류 제출)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음 (자격 및 수상 관련서류는 제출서류로 안내).",
      "portfolio_competition_rule": "미명시 (포트폴리오 포함 제출서류 20MB 이하 권장 — 공모전 작품 수록·역할 표기 전용 규정 없음; 수상 관련서류는 제출서류로 안내)",
      "checklist": [
        "모집부문: 경력(3년차 이상) / 신입(정규직, 수습 3개월 후 정식채용 결정) / 인턴(상시모집)",
        "신입 자격: 건축관련학과 5년제(4년제) 졸업자 또는 졸업예정자, AutoCAD·Sketchup·D5·Revit 등 가능자",
        "제출: 이력서·포트폴리오·자격 및 수상 관련서류·자기소개서(신입) → info@no-mal.com (20MB 이하 권장)",
        "이메일 제목 '[경력]/[신입]/[인턴] 성명' 기재, 경력은 희망연봉 기재",
        "전형: 1차 서류심사 → 2차 면접심사 (대상자 개별 통보); 근무 09:30~18:30 주5일"
      ],
      "notes": "대표(소장) 이복기·조세연·최민욱 3인 체제(공식 홈페이지 About, 2026-12-19). 조세연(파슨스)·이복기(경희대)·최민욱(한예종) 모두 와이즈건축 등에서 실무를 익혀 설립. 2025 한옥디자인 국제공모전 대상(무우운), 2025 KAIST 국제교류관(영빈관) 신축 지명공모 1등. 근무지 서울 성동구 고산자로6가길 6 2층(행당동), 02-6409-6625.",
      "spec_basis": "NOMAL 경력, 신입사원 및 인턴 채용 공고(월간 SPACE 게재, 2026-05-06~05-15) + 공식 홈페이지 About",
      "source_urls": [
        {
          "label": "월간 SPACE NOMAL 경력, 신입사원 및 인턴 채용 공고(2026)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTMyMDA%3D"
        },
        {
          "label": "OPENINGS 노말건축사사무소 채용 공고(2026)",
          "url": "https://openings.kr/jobs/582"
        },
        {
          "label": "NOMAL 공식 홈페이지 About",
          "url": "https://www.no-mal.com/about"
        },
        {
          "label": "NOMAL 공식 홈페이지",
          "url": "https://www.no-mal.com/"
        }
      ],
      "notable_info": "공동 소장 이복기·조세연·최민욱 — 무우운(경주), 두꺼비집, 크래커(신촌), 콘크리트 샌드위치(강남), 과학자의 집, 적호재; 2025 한옥디자인 국제공모전 대상, KAIST 국제교류관(영빈관) 지명공모 당선"
    }
  ]
};
