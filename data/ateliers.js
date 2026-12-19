window.ARCH_ATELIERS_DATA = {
  "meta": {
    "title": "2027 국내 건축설계 아뜰리에 신입공채 지원 정보 (AI Studio 웹앱용 데이터 — 아뜰리에 탭)",
    "subtitle": "아뜰리에 21곳 (기존 6곳 + 신규 15곳) — 2024~2027년 채용 공고와 상시 채용 기준",
    "created_at": "2026-12-19",
    "timezone": "Asia/Seoul",
    "basis": "2026-12-19 웹 검색·공식 페이지 확인 기준. 기존 30개사 파일(2027_건축설계_30개사_AI스튜디오_데이터.json)의 아뜰리에 6곳은 그대로 유지하고, 저명한 국내 아뜰리에 15곳을 신규로 추가했습니다. 신규 15곳은 월간 SPACE·OPENINGS 채용공고, 자사 홈페이지 채용 페이지에서 2024~2027년 공고(또는 상시 채용)를 확인한 곳만 수록했습니다. 매스스터디스·SKM은 최신 공고가 경력 대상이어서 portfolio_required_note·notes에 신입 포함 공고 시점을 병기했습니다.",
    "disclaimer": "수록된 공고는 이미 접수가 끝난 과거 공고, 현재 접수 중인 공고(2026-12-19 기준), 또는 상시 공개채용입니다. 페이지·용량·전형·공모전 요건은 채용 시즌마다 달라질 수 있으므로 실제 지원 전 해당 연도 공식 공고문으로 다시 확인해야 합니다.",
    "data_rules": [
      "확인된 값만 기입했고, 확인되지 않은 값은 null(숫자) 또는 \"미명시\" 문자열입니다.",
      "blind_eval: true=블라인드 평가 명시, false=실명(학교·이름 기재 요구), null=공고문에 블라인드 규정 미확인.",
      "max_pages·max_size_mb·dpi_min이 null이면 '미명시'로 표시하고 정렬 시 항상 맨 뒤로 둡니다.",
      "모든 외부 링크는 새 탭(target=_blank, rel=noopener noreferrer)으로 엽니다.",
      "scale은 기존 \"대형\"/\"중견\"에 \"아뜰리에\"를 추가한 3단계 편집 구분(대형 약 250명 이상 / 중견 약 50~250명 / 아뜰리에 약 50명 미만 또는 소규모 작가 중심 사무소 — 공개 기업정보의 임직원 규모 참고, 공식 순위 아님).",
      "competition_eligibility: 필수=공모전 수상이 지원 필수조건, 대체가능=다른 자격 요건 중 하나로 충족, 우대=공고문에 공모전 수상자 우대·가점 명시, 미명시=공모전 수상 관련 지원자격·우대 문구 미확인(수상 증빙이 \"해당자 제출서류\"로만 안내된 경우도 미명시로 두고 competition_rule_detail에 기재).",
      "competition_rule_detail: 공고문의 공모전 수상 관련 지원자격·가점·대체 조건 실제 문구 요약(없으면 \"미명시\").",
      "portfolio_competition_rule: 포트폴리오에 공모전 작품을 수록할 때의 제한·역할/기여도 표기 규칙. 공모전 전용 규정이 없고 공동작품 공통 규정만 있으면 그 공통 규정을 기재하며, team_work_rule과 함께 읽어야 합니다.",
      "submit_channel의 \"우편\"은 기존 30개사 파일의 엄앤드이건축에서 추가된 값입니다(이 파일의 아뜰리에 21곳은 모두 이메일 접수).",
      "이 파일의 companies 배열은 기존 아뜰리에 6곳 + 신규 15곳 = 21곳 통합 목록이고, new_companies 배열은 신규 15곳 목록입니다. 두 배열의 항목 스키마는 기존 30개사 파일의 companies 항목과 동일합니다(기존 6곳은 원본과 100% 동일).",
      "notable_info: 신규 15곳에만 추가한 대표 건축가·대표작 참고 한 줄 메모입니다(기존 6곳에는 없음, notes 참고). 기존 필수 44개 필드는 그대로 유지했습니다.",
      "has_pt_or_2nd_step: true=공고문에 면접·2차 전형 또는 PT가 명시됨, false=면접·2차 전형이 명시되지 않음(서류 접수만 안내).",
      "notice_status·notes는 2026-12-19 기준 접수 상태입니다. '접수 중'은 2026-12-19 현재 접수 가능하다는 뜻이며, 마감일은 notice_period 참고.",
      "신규 아뜰리에 15곳 중 매스스터디스(최신 2026 공고: 경력 4년차 이상)·SKM(최신 2026 공고: 경력 5년 이상)은 최신 공고가 경력 대상이므로 portfolio_required_note에 신입 포함 공고 시점을 병기했습니다."
    ],
    "counts": {
      "total": 21,
      "atelier": 21,
      "existing_atelier": 6,
      "new_atelier": 15,
      "notice_link_direct_total": 21,
      "notice_link_direct_official_live": 5,
      "notice_link_direct_mirror": 16,
      "notice_link_official_page_fallback": 0
    },
    "notice_link_type_labels": {
      "direct_official": "자사 공식 공고 페이지(현재 열람 가능)",
      "direct_mirror": "채용포털 공고 미러(자사 공고 종료 후에도 열람 가능)",
      "official_page_fallback": "2026 개별 공고 링크 확인 불가(공식 채용 페이지로 대체)"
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
    "atelier_count": 21,
    "new_atelier_count": 15,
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
      "skm"
    ],
    "array_keys": {
      "companies": "전체 아뜰리에 통합 목록 (기존 6 + 신규 15 = 21곳) — 기존 30개사 파일과 같은 키",
      "new_companies": "신규 아뜰리에 목록 (15곳)",
      "firms": "companies와 동일한 통합 목록의 별칭(요청서의 'firms' 표기에 대응)",
      "new_firms": "new_companies와 동일한 신규 목록의 별칭",
      "note": "기존 30개사 파일의 기업 목록 배열 키는 companies입니다. 같은 내용을 firms/new_firms에도 복제해 두었으니 앱에서는 companies(+new_companies)만 사용하면 됩니다."
    }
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
      "notice_period": "2026-12-15 ~ 2026-12-21",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MTE%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-12-21) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://www.atoparch.co.kr",
      "career_home_url": "http://www.atoparch.co.kr",
      "recruit_season": "12월 중순 (2026-12-15~12-21 확인)",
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
        "이메일 atoparch@atoparch.co.kr, 접수 2026-12-15~12-21",
        "우대: 설계공모·공모전 수상 또는 참여 경험, 2D·3D 프로그램 숙련, AI 도구 활용 관심",
        "1차 서류·포트폴리오 → 2차 면접 → 최종 합격, 정규직(수습 3개월)"
      ],
      "notes": "공공건축·교육시설 사전기획·공간재구조화·설계공모·공사감리를 주로 하는 설계사무소(ATOP Architects & Design Lab). 근무지 서울 강남구 강남대로112길 25 3층, 문의 02-902-3872. 소규모 사무소(고용보험 3명, 2026-09 기준). 모집공고에는 '서류 접수: 충원시까지'로 적혀 있으나 월간 SPACE 게시 모집기간은 2026-12-15~12-21.",
      "spec_basis": "에이탑건축사사무소 2027 신입 건축설계 직원 모집(월간 SPACE 게재, 2026-12-15~12-21)",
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
      "notice_period": "2026-12-14 ~ 2026-12-20",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MDM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-20 마감) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 자사 Work with Us 페이지 상시 안내.",
      "official_notice_url": "https://www.studioheech.com/index.php/practice/work-with-us/",
      "career_home_url": "https://www.studioheech.com/index.php/practice/work-with-us/",
      "recruit_season": "수시 (2026-12-14~12-20 공고 확인; 자사 페이지 상시 안내)",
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
        "이메일 접수 jobs@studioheech.com (2026 공고 접수 12-14~12-20)",
        "문의 02-543-7919, 근무지 서울 용산구 한강대로62다길 11 2층",
        "검토 후 개별 연락(면접 등 상세 일정 미명시)"
      ],
      "notes": "대표 박희찬·최선우(2018년 설립, SPACE 2026 공고 표기 대표자 최선우·박희찬). 2026 공고는 경력 2-4년차 대상이나 자사 Work with Us 페이지는 '신입 및 경력 인재' 상시 모집 안내, 영어 안내(서울 근무 자격)도 병기. 건축·공간 실시설계 유경험자 우대. 근무지 서울 용산구 한강대로62다길 11 2층.",
      "spec_basis": "스튜디오히치 경력 채용공고(월간 SPACE 게재, 2026-12-14~12-20) + 자사 Work with Us 페이지",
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
      "notice_period": "2026-12-14 ~ 2026-12-20",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MDM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-20 마감) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 자사 Work with Us 페이지 상시 안내.",
      "official_notice_url": "https://www.studioheech.com/index.php/practice/work-with-us/",
      "career_home_url": "https://www.studioheech.com/index.php/practice/work-with-us/",
      "recruit_season": "수시 (2026-12-14~12-20 공고 확인; 자사 페이지 상시 안내)",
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
        "이메일 접수 jobs@studioheech.com (2026 공고 접수 12-14~12-20)",
        "문의 02-543-7919, 근무지 서울 용산구 한강대로62다길 11 2층",
        "검토 후 개별 연락(면접 등 상세 일정 미명시)"
      ],
      "notes": "대표 박희찬·최선우(2018년 설립, SPACE 2026 공고 표기 대표자 최선우·박희찬). 2026 공고는 경력 2-4년차 대상이나 자사 Work with Us 페이지는 '신입 및 경력 인재' 상시 모집 안내, 영어 안내(서울 근무 자격)도 병기. 건축·공간 실시설계 유경험자 우대. 근무지 서울 용산구 한강대로62다길 11 2층.",
      "spec_basis": "스튜디오히치 경력 채용공고(월간 SPACE 게재, 2026-12-14~12-20) + 자사 Work with Us 페이지",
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
      "notice_period": "2026-12-15 ~ 2026-12-21",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MTE%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-12-21) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://www.atoparch.co.kr",
      "career_home_url": "http://www.atoparch.co.kr",
      "recruit_season": "12월 중순 (2026-12-15~12-21 확인)",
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
        "이메일 atoparch@atoparch.co.kr, 접수 2026-12-15~12-21",
        "우대: 설계공모·공모전 수상 또는 참여 경험, 2D·3D 프로그램 숙련, AI 도구 활용 관심",
        "1차 서류·포트폴리오 → 2차 면접 → 최종 합격, 정규직(수습 3개월)"
      ],
      "notes": "공공건축·교육시설 사전기획·공간재구조화·설계공모·공사감리를 주로 하는 설계사무소(ATOP Architects & Design Lab). 근무지 서울 강남구 강남대로112길 25 3층, 문의 02-902-3872. 소규모 사무소(고용보험 3명, 2026-09 기준). 모집공고에는 '서류 접수: 충원시까지'로 적혀 있으나 월간 SPACE 게시 모집기간은 2026-12-15~12-21.",
      "spec_basis": "에이탑건축사사무소 2027 신입 건축설계 직원 모집(월간 SPACE 게재, 2026-12-15~12-21)",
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
      "notice_period": "2026-12-14 ~ 2026-12-20",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MDM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-20 마감) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 자사 Work with Us 페이지 상시 안내.",
      "official_notice_url": "https://www.studioheech.com/index.php/practice/work-with-us/",
      "career_home_url": "https://www.studioheech.com/index.php/practice/work-with-us/",
      "recruit_season": "수시 (2026-12-14~12-20 공고 확인; 자사 페이지 상시 안내)",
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
        "이메일 접수 jobs@studioheech.com (2026 공고 접수 12-14~12-20)",
        "문의 02-543-7919, 근무지 서울 용산구 한강대로62다길 11 2층",
        "검토 후 개별 연락(면접 등 상세 일정 미명시)"
      ],
      "notes": "대표 박희찬·최선우(2018년 설립, SPACE 2026 공고 표기 대표자 최선우·박희찬). 2026 공고는 경력 2-4년차 대상이나 자사 Work with Us 페이지는 '신입 및 경력 인재' 상시 모집 안내, 영어 안내(서울 근무 자격)도 병기. 건축·공간 실시설계 유경험자 우대. 근무지 서울 용산구 한강대로62다길 11 2층.",
      "spec_basis": "스튜디오히치 경력 채용공고(월간 SPACE 게재, 2026-12-14~12-20) + 자사 Work with Us 페이지",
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
      "notice_period": "2026-12-14 ~ 2026-12-20",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MDM%3D",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-20 마감) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능. 자사 Work with Us 페이지 상시 안내.",
      "official_notice_url": "https://www.studioheech.com/index.php/practice/work-with-us/",
      "career_home_url": "https://www.studioheech.com/index.php/practice/work-with-us/",
      "recruit_season": "수시 (2026-12-14~12-20 공고 확인; 자사 페이지 상시 안내)",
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
        "이메일 접수 jobs@studioheech.com (2026 공고 접수 12-14~12-20)",
        "문의 02-543-7919, 근무지 서울 용산구 한강대로62다길 11 2층",
        "검토 후 개별 연락(면접 등 상세 일정 미명시)"
      ],
      "notes": "대표 박희찬·최선우(2018년 설립, SPACE 2026 공고 표기 대표자 최선우·박희찬). 2026 공고는 경력 2-4년차 대상이나 자사 Work with Us 페이지는 '신입 및 경력 인재' 상시 모집 안내, 영어 안내(서울 근무 자격)도 병기. 건축·공간 실시설계 유경험자 우대. 근무지 서울 용산구 한강대로62다길 11 2층.",
      "spec_basis": "스튜디오히치 경력 채용공고(월간 SPACE 게재, 2026-12-14~12-20) + 자사 Work with Us 페이지",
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
    }
  ]
};
