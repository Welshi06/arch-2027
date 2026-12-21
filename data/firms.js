window.ARCH_FIRMS_DATA = {
  "meta": {
    "title": "2027 국내 건축설계사무소 30개사 신입공채 지원 정보 (AI Studio 웹앱용 데이터)",
    "subtitle": "대형 8곳 · 중견 16곳 · 아뜰리에 6곳 — 2026년에 진행된 2027년도 신입공채 공고와 최신 공고 기준 (일부는 2026-12-21 기준 접수 중)",
    "created_at": "2026-12-21",
    "timezone": "Asia/Seoul",
    "basis": "2026-12-19 웹 검색·공식 페이지 확인 기준. 기존 15개사(대형 5·중견 10)는 그대로 유지하고 신규 15개사(대형 3·중견 6·아뜰리에 6)를 추가. 신규 15개사는 2026년에 접수가 끝난 2027년도 신입공채 공고를 우선 수록(유선엔지니어링은 2026년도 공채가 최신, 더시스템랩은 상시 공개채용 페이지). 기존 15개사는 공고문에 확인된 범위에서 공모전 관련 필드 3종을 추가하고, 기존 값은 변경하지 않았습니다. / 2026-12-21 주간 점검(첫 실행): 이가플랜 접수 상태 정정(마감→접수 중, 2026-12-30 마감)과 에이탑건축 접수 상태·공고문 마감일(포털 12-21, 공고문 1차 서류 12-31까지) 보완. 그 외 24개사 신규 신입·인턴 공고와 규격 변경은 확인되지 않았고, 운생동·상지·정림은 경력사원 공고만 새로 확인됨.",
    "disclaimer": "수록된 공고는 대부분 이미 접수가 마감된 과거 공고이거나 상시 공개채용이며, 이가플랜(2026-12-30 마감)·에이탑건축(공고문 2026-12-31까지, 조기채용 시 마감)은 2026-12-21 기준 접수 중입니다. 페이지·용량·전형·공모전 요건은 공채 시즌마다 달라질 수 있으므로 실제 지원 전 해당 연도 공식 공고문으로 다시 확인해야 합니다.",
    "data_rules": [
      "확인된 값만 기입했고, 확인되지 않은 값은 null(숫자) 또는 \"미명시\" 문자열입니다.",
      "blind_eval: true=블라인드 평가 명시, false=실명(학교·이름 기재 요구), null=공고문에 블라인드 규정 미확인.",
      "max_pages·max_size_mb·dpi_min이 null이면 '미명시'로 표시하고 정렬 시 항상 맨 뒤로 둡니다.",
      "모든 외부 링크는 새 탭(target=_blank, rel=noopener noreferrer)으로 엽니다.",
      "간삼건축의 max_size_mb(20)와 orientation(가로)은 포트폴리오가 아닌 자기소개 PT 기준입니다(pt_spec 참고, portfolio_required=false).",
      "dmp의 max_pages(40)·max_size_mb(50)는 1차 합격 후 제출하는 본 포트폴리오 기준이고, 1차 워크샘플은 10p 내외·5MB 내외입니다.",
      "정림건축의 max_pages(15)·max_size_mb(20)는 1차 제출 기준이며, 1차 합격 후 40p 이상·50MB 이하의 확장판을 추가 제출합니다.",
      "신규 15개사(대형 3·중견 6·아뜰리에 6)는 2026년에 접수가 끝난 2027년도 신입공채 공고를 우선 수록(유선엔지니어링은 2026년도 공채가 최신, 더시스템랩은 상시 공개채용 페이지). 일부 사무소는 2027년도 공고문에 포트폴리오 세부 규격이 없어 null/\"미명시\"로 두고, 이전 연도 공고 기준은 notes·page_label에 병기했습니다.",
      "scale은 기존 \"대형\"/\"중견\"에 \"아뜰리에\"를 추가한 3단계 편집 구분(대형 약 250명 이상 / 중견 약 50~250명 / 아뜰리에 약 50명 미만 또는 소규모 작가 중심 사무소 — 공개 기업정보의 임직원 규모 참고, 공식 순위 아님).",
      "competition_eligibility: 필수=공모전 수상이 지원 필수조건, 대체가능=다른 자격 요건 중 하나로 충족, 우대=공고문에 공모전 수상자 우대·가점 명시, 미명시=공모전 수상 관련 지원자격·우대 문구 미확인(수상 증빙이 \"해당자 제출서류\"로만 안내된 경우도 미명시로 두고 competition_rule_detail에 기재).",
      "competition_rule_detail: 공고문의 공모전 수상 관련 지원자격·가점·대체 조건 실제 문구 요약(없으면 \"미명시\").",
      "portfolio_competition_rule: 포트폴리오에 공모전 작품을 수록할 때의 제한·역할/기여도 표기 규칙. 공모전 전용 규정이 없고 공동작품 공통 규정만 있으면 그 공통 규정을 기재하며, team_work_rule과 함께 읽어야 합니다.",
      "submit_channel의 \"우편\"은 엄앤드이건축(2027 공채 우편 접수)에 추가된 값입니다."
    ],
    "counts": {
      "total": 30,
      "large": 8,
      "mid": 16,
      "atelier": 6,
      "notice_link_direct_total": 30,
      "notice_link_direct_official_live": 17,
      "notice_link_direct_mirror": 13,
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
    ]
  },
  "companies": [
    {
      "id": "samoo",
      "name": "삼우종합건축사사무소",
      "short_name": "삼우종합건축",
      "aliases": [
        "삼우",
        "삼우종합건축",
        "samoo",
        "Samoo"
      ],
      "scale": "대형",
      "homepage_url": "https://www.samoo.com",
      "notice_title": "2027 삼우종합건축사사무소 신입사원 채용",
      "notice_year": "2027년도 공채 (2026년 11월 접수)",
      "notice_period": "2026-11-10 ~ 2026-11-19 17:00",
      "notice_2026_url": "https://www.invione.com/jobs/recruitment/open/detail/184883",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-11-19 17:00) · 인바이온 채용공고로 열람 가능(자사 공고 페이지는 마감 후 종료됨).",
      "official_notice_url": "https://samoo.recruiter.co.kr/career/jobs/133482",
      "career_home_url": "https://samoo.recruiter.co.kr/career/job",
      "recruit_season": "11월 중순 (2026-11-10~11-19 확인) — 15개사 중 가장 늦은 하반기 공채",
      "stages": [
        "지원서 접수·영상면접 응시",
        "GSAT(직무적성검사)",
        "기술면접",
        "인성면접·채용검진",
        "학위검증",
        "최종 합격/입사"
      ],
      "portfolio_required": true,
      "portfolio_required_note": "건축설계직(반도체시설설계·DX 설계)에 한해 필수",
      "max_pages": 20,
      "page_label": "표지 포함 20장 이내 (가로 양식)",
      "page_bucket": "16~20p",
      "orientation": "가로",
      "orientation_note": "가로양식 PDF",
      "max_size_mb": 50,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "표지 포함 20장 이내",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "온라인 업로드 — 자사 채용사이트(samoo.recruiter.co.kr) 접수, 지원서 접수와 영상면접 응시를 마감 전 모두 완료",
      "required_docs": [
        "입사지원서(온라인)",
        "영상면접(접수 시 응시)",
        "포트폴리오(건축설계직 반도체시설·DX 설계 한함)",
        "기타 증빙서류(채용사이트 안내 기준)"
      ],
      "language_score": "필수 — OPIc IM 이상 또는 TOEIC Speaking 130점 이상 (건축·ENG 설계직) / 경영지원직은 OPIc IH·TOEIC Speaking 160점 이상",
      "language_requirement_level": "필수",
      "certifications": "미명시 (DX 설계직 우대: 컴퓨터·소프트웨어·AI 관련 복수전공/석사)",
      "certification_requirement_level": "미명시",
      "checklist": [
        "건축설계직(반도체시설·DX)만 포트폴리오 필수 — 50MB 이하·표지 포함 20장 이내·가로 PDF",
        "OPIc IM 이상 또는 TOEIC Speaking 130점 이상 성적 보유(설계직 기준)",
        "지원서 접수와 영상면접 응시를 마감(17:00) 전 모두 완료",
        "GSAT → 기술면접 → 인성면접·채용검진 → 학위검증 일정 확인"
      ],
      "notes": "2027년 공채는 2026년 11월 10일~19일에 진행됨(8월 아님). 포트폴리오는 반도체시설설계·DX(디지털 전환) 설계 직무에 한해 필수. 공동작품·블라인드 관련 규정은 공고문에 명시되지 않음. 자사 채용공고 목록에는 게시 시작 2026-11-09로 표기.",
      "spec_basis": "2027년도 공채 공고(인바이온 184883 / 자사 채용사이트 133482)",
      "source_urls": [
        {
          "label": "인바이온 2027 신입사원 채용 공고",
          "url": "https://www.invione.com/jobs/recruitment/open/detail/184883"
        },
        {
          "label": "삼우종합건축 채용사이트 공고(마감 후 종료)",
          "url": "https://samoo.recruiter.co.kr/career/jobs/133482"
        },
        {
          "label": "잡포스트 보도(2026-11-18)",
          "url": "https://www.job-post.co.kr/news/articleView.html?idxno=239211"
        }
      ],
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음. 제출서류는 포트폴리오(건축설계직 한정)와 채용 홈페이지 기준 기타 서류.",
      "portfolio_competition_rule": "미명시 (공동작품·공모전 작품 수록 관련 규정은 공고문에 명시되지 않음)"
    },
    {
      "id": "junglim",
      "name": "정림건축종합건축사사무소",
      "short_name": "정림건축",
      "aliases": [
        "정림",
        "정림건축",
        "junglim",
        "Junglim"
      ],
      "scale": "대형",
      "homepage_url": "https://junglim.com/home/",
      "notice_title": "2027년도 신입사원 공개채용",
      "notice_year": "2027년도 공채 (2026년 7~8월 접수)",
      "notice_period": "2026-07-27 ~ 2026-08-07",
      "notice_2026_url": "https://comento.kr/career/recruit/%EC%A0%95%EB%A6%BC%EA%B1%B4%EC%B6%95%EC%A2%85%ED%95%A9%EA%B1%B4%EC%B6%95%EC%82%AC%EC%82%AC%EB%AC%B4%EC%86%8C-171032",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-08-07) · 코멘토 채용공고로 열람 가능(자사 공고 122020은 마감 후 종료 페이지). 세부 포트폴리오 규격은 2026년도 공고 기준.",
      "official_notice_url": "https://junglim.recruiter.co.kr/career/jobs/122020",
      "career_home_url": "https://junglim.recruiter.co.kr/career/joining-guide",
      "recruit_season": "7월 말~8월 초 (2026-07-27~08-07 확인)",
      "stages": [
        "1차 전형: 서류심사",
        "2차 전형: 포트폴리오 PT·인성면접",
        "채용검진",
        "최종합격자 선정"
      ],
      "portfolio_required": true,
      "max_pages": 15,
      "page_label": "1차 15페이지 이내(표지 포함·20MB) / 1차 합격 후 40페이지 이상(50MB 이하) 추가 제출",
      "page_bucket": "11~15p",
      "orientation": "미명시",
      "orientation_note": "A4 size (가로/세로 명시 없음)",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "표지 포함 15p 이내 (1차)",
      "filename_rule": "포트폴리오_지원자 성명.PDF (예: 포트폴리오_홍길동.PDF) / 기타 첨부서류는 '서류명_성명.PDF'",
      "blind_eval": true,
      "team_work_rule": "개수제한",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "온라인 업로드 — 자사 채용 홈페이지(junglim.recruiter.co.kr) 지원, 모든 첨부서류 PDF",
      "required_docs": [
        "입사지원서",
        "자기소개서",
        "포트폴리오",
        "졸업(예정)증명서",
        "성적증명서",
        "기타 증빙서류(해당자: 수상·어학·자격·실습 등)"
      ],
      "language_score": "미명시 (어학 성적은 해당자만 제출)",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (자격·실습 증명서는 해당자만 제출)",
      "certification_requirement_level": "미명시",
      "checklist": [
        "블라인드 평가 — 포트폴리오에 성명·학교·Extra work·개인활동 등 표현 금지",
        "공동작품 최대 1개, 우측 상단에 '공동작품' 표기 필수",
        "1차: A4 15p 이내(표지 포함)·20MB 이하·파일명 '포트폴리오_성명.PDF'",
        "1차 합격 시 40p 이상·50MB 이내 확장판 추가 제출",
        "모든 첨부서류 PDF, 파일명 '서류명_성명.PDF'"
      ],
      "notes": "포트폴리오 세부 규격(15p·20MB·블라인드·공동 1개·2차 40p/50MB)은 2026년도 공고(2025-08-25) 기준이며, 2027년도 공고도 전형은 1차 서류심사 → 2차 포트폴리오 PT·인성면접으로 동일하게 확인됨. 2027년도 공고문의 세부 수치는 지원 전 재확인 권장.",
      "spec_basis": "2026년도 공고(마실와이드·인하대 게시) + 2027년도 공고(코멘토)",
      "source_urls": [
        {
          "label": "코멘토 2027년도 신입사원 공개채용",
          "url": "https://comento.kr/career/recruit/%EC%A0%95%EB%A6%BC%EA%B1%B4%EC%B6%95%EC%A2%85%ED%95%A9%EA%B1%B4%EC%B6%95%EC%82%AC%EC%82%AC%EB%AC%B4%EC%86%8C-171032"
        },
        {
          "label": "2026년도 정림건축 신입사원 채용공고(마실와이드)",
          "url": "https://masilwide.com/recruit_junglim250825/"
        },
        {
          "label": "정림건축 채용 절차",
          "url": "https://junglim.recruiter.co.kr/career/joining-guide"
        }
      ],
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 건축학·관련학과 학사·석사(예정)자로 공모전 수상 요건 없음. '수상경력'은 해당자만 제출하는 기타서류(수상경력·국가보훈·장애인·어학·자격·실습 증명서 등)에 포함.",
      "portfolio_competition_rule": "공모전 작품 전용 문구는 없음. 공동작품 최대 1개·우측 상단 '공동작품' 표기, 블라인드 평가(성명·학교·개인활동 표기 금지) 규정이 모든 포트폴리오 작품에 적용됨."
    },
    {
      "id": "haeahn",
      "name": "해안종합건축사사무소",
      "short_name": "해안건축",
      "aliases": [
        "해안",
        "해안건축",
        "haeahn",
        "Haeahn"
      ],
      "scale": "대형",
      "homepage_url": "https://www.haeahn.com",
      "notice_title": "2027년 (주)해안건축 신입사원 공개채용",
      "notice_year": "2027년도 공채 (2026년 8월 접수)",
      "notice_period": "2026-08-21 15:00 ~ 2026-08-28 15:00",
      "notice_2026_url": "https://www.haeahn.com/ko/about/newsDetail.do?noticeSeq=2132",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2026-08-28 15:00) · 해안건축 공식 뉴스 공지(현재 열람 가능).",
      "official_notice_url": null,
      "career_home_url": "https://haeahn.recruiter.co.kr",
      "recruit_season": "8월 하순 (2026-08-21~08-28 확인)",
      "stages": [
        "서류심사",
        "실무진 면접",
        "인적성 검사",
        "실기 워크샵·임원 면접",
        "채용검진",
        "최종 합격"
      ],
      "portfolio_required": true,
      "max_pages": 20,
      "page_label": "A4 20p 이하(표지 포함)",
      "page_bucket": "16~20p",
      "orientation": "미명시",
      "orientation_note": "A4 size (가로/세로 명시 없음)",
      "max_size_mb": 20,
      "dpi_min": 150,
      "file_format": "PDF",
      "cover_rule": "표지 포함 20p 이하",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "개수제한",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "온라인 업로드 — 자사 채용사이트(haeahn.recruiter.co.kr) 접수 (모집분야별 중복 지원 불가)",
      "required_docs": [
        "입사지원서",
        "자기소개서",
        "성적증명서(대학·대학원, 편입 전 학교 포함)",
        "졸업(예정)증명서",
        "포트폴리오",
        "기타 증빙서류(해당자: 교외 공모전 수상·공인 외국어 성적·자격증 등)"
      ],
      "language_score": "우대 — 원활한 외국어 커뮤니케이션 가능자 (기준 성적 미명시)",
      "language_requirement_level": "우대",
      "certifications": "미명시 (해당자 자격 등 기타 증빙 제출)",
      "certification_requirement_level": "미명시",
      "checklist": [
        "A4 20p 이하(표지 포함)·150dpi 이상·20MB 이하 PDF",
        "공모전 공동작품 최대 2개(초과분은 심사 단계에서 제외) — 학교 스튜디오 공동작품은 제한 없음",
        "성적증명서·졸업(예정)증명서 포함, 모든 제출서류 PDF 변환",
        "모집분야(건축설계 등) 중복 지원 불가",
        "실기 워크샵·임원 면접 일정 확인"
      ],
      "notes": "모집 분야별 공고 URL이 따로 있음(건축설계 / 개발기획·전략기획·친환경설계 / 도시설계). 2027 공채 접수는 2026-08-21 15시~08-28 15시. 블라인드 규정은 공고문에 명시되지 않음.",
      "spec_basis": "2027년도 공채 공고(해안건축 뉴스 2132 / 인바이온 175013)",
      "source_urls": [
        {
          "label": "해안건축 공식 공지(noticeSeq=2132)",
          "url": "https://www.haeahn.com/ko/about/newsDetail.do?noticeSeq=2132"
        },
        {
          "label": "인바이온 2027년 신입공채_건축설계",
          "url": "https://www.invione.com/jobs/recruitment/open/detail/175013"
        }
      ],
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구는 없음. '교외 공모전 수상 증빙'은 해당자에 한해 제출하는 기타 증빙서류에 포함.",
      "portfolio_competition_rule": "공모전에 참여한 공동작품 수는 최대 2개로 제한(초과분은 심사 단계에서 제외). 학교에서 작업한 공동작품 수는 제한 없음. 교외 공모전 수상 증빙은 해당자에 한해 기타 증빙서류로 제출."
    },
    {
      "id": "heerim",
      "name": "희림종합건축사사무소",
      "short_name": "희림건축",
      "aliases": [
        "희림",
        "희림건축",
        "heerim",
        "Heerim"
      ],
      "scale": "대형",
      "homepage_url": "https://www.heerim.co.kr",
      "notice_title": "2027년 건축설계/도시&조경 신입사원 공개채용",
      "notice_year": "2027년도 공채 (2026년 8~9월 접수)",
      "notice_period": "2026-08-27 ~ 2026-09-02 18:00",
      "notice_2026_url": "https://www.invione.com/jobs/recruitment/open/detail/175803",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-02 18:00) · 인바이온 채용공고로 열람 가능(자사 공고 123192는 마감 후 종료됨).",
      "official_notice_url": "https://heerim.recruiter.co.kr/career/jobs/123192",
      "career_home_url": "https://heerim.recruiter.co.kr/career/jobs",
      "recruit_season": "8월 말~9월 초 (2026-08-27~09-02 확인)",
      "stages": [
        "1차 전형: 서류 및 포트폴리오",
        "2차 전형: 실기 및 면접전형·어학테스트",
        "신체검사",
        "최종합격자 확정"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "페이지 수 미명시 (PDF 제출 필수)",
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
      "submit_channel": "온라인 업로드",
      "submit_method": "온라인 업로드 — 자사 채용사이트(heerim.recruiter.co.kr) 접수",
      "required_docs": [
        "입사지원서",
        "포트폴리오",
        "성적증명서 및 최종학교 졸업(예정)증명서(학·석사 포함, 설계수업 별도 표기)",
        "기타증빙서류(어학성적표·수상증명서·자격증 사본 등)"
      ],
      "language_score": "조건부 필수 — 아래 가~라 중 1개 이상 충족. 가. 어학: TOEIC 600 / TOEIC Speaking 110 / OPIc IM1 / TOEFL iBT 68 / TEPS 228 / IELTS 6 이상(2024-09-02 이후 취득) 또는 해외 학위·해외 4년 이상 체류",
      "language_requirement_level": "조건부(대체가능)",
      "certifications": "라. BIM 자격증(빌딩스마트협회 BIM Technician/Coordinator, 한국BIM학회 BIM운용전문가 1·2급) 보유 시 어학 요건 대체 가능",
      "certification_requirement_level": "우대/대체가능",
      "checklist": [
        "지원 자격 4개 요건(어학 / 건축 공모전 동상 이상 / 5년제 설계 스튜디오 평균 A(4.0) 이상 / BIM 자격증) 중 1개 이상 충족",
        "포트폴리오·성적증명서·졸업(예정)증명서(설계수업 별도 표기)·기타증빙 PDF 업로드",
        "포트폴리오 페이지·용량 제한은 공고문 미명시 — 채용 홈페이지 첨부 안내 확인",
        "2차 전형에 실기·면접·어학테스트가 있음",
        "어학성적은 2024-09-02 이후 취득분만 인정"
      ],
      "notes": "포트폴리오 페이지·용량·판형 제한은 이번 공고문에 명시되지 않음(채용사이트 업로드 기준). 채용사이트 내 첨부 안내 확인 필요. 어학·공모전 수상·설계학점·BIM 자격 중 하나로 지원 자격을 충족하는 구조.",
      "spec_basis": "2027년도 공채 공고(인바이온 175803 / 렉터스 / 자사 채용사이트 123192)",
      "source_urls": [
        {
          "label": "인바이온 2027년 건축설계/도시&조경 신입사원 공개채용",
          "url": "https://www.invione.com/jobs/recruitment/open/detail/175803"
        },
        {
          "label": "렉터스 2027년 공고 요약",
          "url": "https://lectus.kr/2026-heerim/"
        },
        {
          "label": "희림건축 채용공고",
          "url": "https://heerim.recruiter.co.kr/career/jobs"
        }
      ],
      "competition_eligibility": "대체가능",
      "competition_rule_detail": "지원 자격 요건 가~라 중 1가지 이상 충족: 나. 디자인 능력 — 재학기간 중 건축관련 대외(교외) 공모전 3위(동상) 이상 수상실적 보유(입선·가작은 해당하지 않음). 나머지 요건: 가. 어학, 다. 5년제 설계 스튜디오 최종 5학기 평균 A(4.0 이상), 라. BIM 자격증.",
      "portfolio_competition_rule": "미명시 (포트폴리오 내 공모전 작품 수록·역할 표기 규정은 공고문에 없음 — 수상증명서는 기타증빙서류로 제출)"
    },
    {
      "id": "gansam",
      "name": "간삼건축종합건축사사무소",
      "short_name": "간삼건축",
      "aliases": [
        "간삼",
        "간삼건축",
        "gansam",
        "Gansam"
      ],
      "scale": "대형",
      "homepage_url": "https://www.gansam.com",
      "notice_title": "2027년도 신입사원 공개채용",
      "notice_year": "2027년도 공채 (2026년 8월 접수)",
      "notice_period": "2026-08-14 ~ 2026-08-21 18:00",
      "notice_2026_url": "https://www.gansam.com/about/opening.php?code=opening&idx=4445&page=1&ptype=view",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2026-08-21 18:00) · 간삼건축 공식 JOB OPENING(현재 열람 가능).",
      "official_notice_url": null,
      "career_home_url": "https://www.gansam.com/recruit/",
      "recruit_season": "8월 중순 (2026-08-14~08-21 확인) — 매년 8월경 공채",
      "stages": [
        "서류전형",
        "인적성검사",
        "실기시험",
        "실무면접",
        "임원면접",
        "채용검진",
        "최종합격"
      ],
      "portfolio_required": false,
      "portfolio_required_note": "건축설계 지원은 포트폴리오 대신 '자기소개 PT' 제출 (인테리어설계는 포트폴리오 제출)",
      "max_pages": null,
      "page_label": "포트폴리오 미제출 — 자기소개 PT 중심 (A4 가로, 표지 포함 6p 이내, 20MB)",
      "page_bucket": "미제출(PT·2차 지참)",
      "orientation": "가로",
      "orientation_note": "자기소개 PT 기준 A4 가로방향 (2025년도 공고 규격)",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "자기소개 PT 표지 포함 최대 6p 이내 (2025년도 공고 기준)",
      "filename_rule": "성명_생년월일_자기소개 PT (예: 홍길동_960901_자기소개 PT)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "온라인 입사지원 — 간삼건축 홈페이지 ABOUT → RECRUIT → JOB OPENING → 입사지원",
      "required_docs": [
        "입사지원서(온라인 작성)",
        "자기소개 PT",
        "성적증명서",
        "기타 해당 서류"
      ],
      "language_score": "미명시 (FAQ: 영어성적으로 인한 지원자격 제한 없음)",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (FAQ: 학점·연령·영어성적 제한 없음)",
      "certification_requirement_level": "미명시",
      "checklist": [
        "건축설계 지원은 포트폴리오 대신 '자기소개 PT' 제출(2026·2027 공고 기준)",
        "자기소개 PT: PDF·A4 가로·표지 포함 6p 이내·20MB 이내(2025년도 공고 기준)",
        "입사지원서·자기소개 PT·성적증명서·기타서류 제출",
        "서류 → 인적성 → 실기 → 실무면접 → 임원면접 → 채용검진 순서",
        "8월 중순 접수, 마감 18:00"
      ],
      "notes": "2027년도(2026-08) 건축설계 서류는 포트폴리오가 아닌 자기소개 PT 중심이며 2026년도 공채도 동일함. 2024년도 공채(2023-08)까지는 포트폴리오(A4 가로 20p 이내·20MB)를 요구했고, 인테리어설계는 포트폴리오 제출. 자기소개 PT 상세 규격(6p·20MB)은 2025년도 공채 공고 기준이므로 2027년도 공고문 이미지로 재확인 필요.",
      "spec_basis": "2027년도 공채 공지(간삼 JOB OPENING idx=4445) + 2026년도 공고(인바이온 130874) + 2025년도 공고 PT 규격(코멘토)",
      "pt_spec": {
        "required": true,
        "max_pages": 6,
        "orientation": "가로",
        "max_size_mb": 20,
        "file_format": "PDF",
        "cover_rule": "표지 포함 최대 6p 이내",
        "filename_rule": "성명_생년월일_자기소개 PT",
        "basis": "2025년도 공채 공고 기준"
      },
      "source_urls": [
        {
          "label": "간삼건축 JOB OPENING 2027년도 신입사원 공개채용",
          "url": "https://www.gansam.com/about/opening.php?code=opening&idx=4445&page=1&ptype=view"
        },
        {
          "label": "간삼건축 온라인 입사지원(모집공고 현황)",
          "url": "https://www.gansam.com/recruit/"
        },
        {
          "label": "인바이온 2026년도 신입사원 공개채용(제출서류)",
          "url": "https://www.invione.com/jobs/recruitment/open/detail/130874"
        },
        {
          "label": "간삼건축 FAQ",
          "url": "https://www.gansam.com/about/inquiry.php"
        }
      ],
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 건축 관련 학과 학사·석사 학위 취득(예정)자로 공모전 수상 요건 없음. 2027년 서류는 입사지원서·자기소개 PT·성적증명서·기타 해당 서류.",
      "portfolio_competition_rule": "미명시 (2027년 건축설계 서류 단계는 자기소개 PT로 포트폴리오 미제출 — 공모전 작품 수록 규정 없음)"
    },
    {
      "id": "dagroup",
      "name": "디에이그룹 (DA)",
      "short_name": "디에이그룹",
      "aliases": [
        "디에이",
        "디에이그룹",
        "DA",
        "dA",
        "dagroup",
        "디에이건축"
      ],
      "scale": "중견",
      "homepage_url": "https://dagroup.kr",
      "notice_title": "2027년 디에이건축 신입사원 공개채용",
      "notice_year": "2027년도 공채 (2026년 8월 접수)",
      "notice_period": "2026-08-24 ~ 2026-08-30 24:00",
      "notice_2026_url": "https://dagroup.kr/inside/zoomin/2027%EB%85%84-%EB%94%94%EC%97%90%EC%9D%B4%EA%B1%B4%EC%B6%95-%EC%8B%A0%EC%9E%85%EC%82%AC%EC%9B%90-%EA%B3%B5%EA%B0%9C%EC%B1%84%EC%9A%A9",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2026-08-30 자정) · 디에이건축 공식 공지(현재 열람 가능).",
      "official_notice_url": null,
      "career_home_url": "https://da.recruiter.co.kr/appsite/company/index",
      "recruit_season": "8월 하순 (2026-08-24~08-30 확인)",
      "stages": [
        "원서접수",
        "1차 전형(서류 및 포트폴리오)",
        "AI 인적성검사",
        "2차 전형(실기 및 면접)",
        "최종 합격자 확정"
      ],
      "portfolio_required": true,
      "max_pages": 10,
      "page_label": "10페이지 이내",
      "page_bucket": "6~10p",
      "orientation": "미명시",
      "orientation_note": "A4 size (가로/세로 명시 없음)",
      "max_size_mb": 20,
      "dpi_min": 150,
      "file_format": "PDF",
      "cover_rule": "미명시 (10페이지 이내)",
      "filename_rule": "이름_생년월일(6자리)_포트폴리오 (예: 홍길동_960901_포트폴리오)",
      "blind_eval": null,
      "team_work_rule": "개수제한",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "온라인 업로드 — 자사 입사지원 사이트(da.recruiter.co.kr) 접수, 모든 제출서류 PDF·첨부 총 20MB 이내",
      "required_docs": [
        "지원서 및 자기소개서(온라인 작성)",
        "포트폴리오",
        "성적증명서(학·석사, 편입 전 학교 포함)",
        "졸업(예정)증명서(미발급 시 재학증명서)",
        "수상내역 증명서",
        "기타 증빙서류 사본(해당자: 어학능력·업무 유관 자격증 등)"
      ],
      "language_score": "미명시 (어학능력 증빙은 해당자 제출)",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (업무 유관 자격증은 해당자 제출)",
      "certification_requirement_level": "미명시",
      "checklist": [
        "A4 10페이지 이내·150dpi 이상·20MB 이하 PDF",
        "공동작품 최대 1개(본인 작업 위주) — 건축학과 커리큘럼 또는 개인 공모전 제출작",
        "파일명 '이름_생년월일(6자리)_포트폴리오'",
        "모든 서류 PDF, 첨부파일 총 20MB 이내",
        "AI 인적성검사 → 2차 실기·면접 있음"
      ],
      "notes": "모집부문: 건축설계/도시/CM. 공동작품은 최대 1개 작품만 수록 가능하며 본인이 직접 작업한 내용 위주로 구성. 블라인드 규정은 공고문에 명시되지 않음.",
      "spec_basis": "2027년도 공채 공고(디에이건축 공식 공지)",
      "source_urls": [
        {
          "label": "디에이건축 2027년 신입사원 공개채용 공지",
          "url": "https://dagroup.kr/inside/zoomin/2027%EB%85%84-%EB%94%94%EC%97%90%EC%9D%B4%EA%B1%B4%EC%B6%95-%EC%8B%A0%EC%9E%85%EC%82%AC%EC%9B%90-%EA%B3%B5%EA%B0%9C%EC%B1%84%EC%9A%A9"
        },
        {
          "label": "디에이 입사지원 사이트",
          "url": "https://da.recruiter.co.kr/appsite/company/index"
        }
      ],
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 건축 관련 학과 학사·석사 학위(예정)자로 공모전 수상 요건 없음. 제출서류에 '수상내역 증명서'가 포함됨.",
      "portfolio_competition_rule": "공동작품(건축학과 커리큘럼 또는 개인 공모전 제출작)은 최대 1개 작품만 수록 가능하며 본인이 직접 작업한 내용 위주로 구성. 파일명 '이름_생년월일(6자리)_포트폴리오'."
    },
    {
      "id": "dmp",
      "name": "디엠피건축 (dmp)",
      "short_name": "디엠피건축",
      "aliases": [
        "디엠피",
        "dmp",
        "DMP",
        "디자인캠프 문박 디엠피",
        "dmppartners"
      ],
      "scale": "중견",
      "homepage_url": "http://www.dmppartners.com",
      "notice_title": "2027년도 디엠피건축 신입사원 공개채용",
      "notice_year": "2027년도 공채 (2026년 8월 접수)",
      "notice_period": "2026-08-18 09:00 ~ 2026-08-20 18:00",
      "notice_2026_url": "https://dmp.recruiter.co.kr/app/jobnotice/view?systemKindCode=MRS2&jobnoticeSn=257473",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2026-08-20 18:00) · 자사 채용사이트 공고(현재 열람 가능).",
      "official_notice_url": null,
      "career_home_url": "https://dmp.recruiter.co.kr/",
      "recruit_season": "8월 중순 (2026-08-18~08-20 확인)",
      "stages": [
        "예비전형: 서류 및 프로젝트 워크샘플",
        "1차 전형: 포트폴리오 심사(1차 합격 후 제출)",
        "2차 전형: 과제전형 및 면접",
        "최종"
      ],
      "portfolio_required": true,
      "portfolio_required_note": "1차는 워크샘플 제출, 1차 합격 후 본 포트폴리오 제출",
      "max_pages": 40,
      "page_label": "본 포트폴리오 40p 이내·50MB(표지·간지 제외) / 1차 워크샘플 10p 내외·5MB 내외",
      "page_bucket": "21p 이상",
      "orientation": "세로",
      "orientation_note": "1차 프로젝트 워크샘플은 A4 세로 고정, 1차 합격 후 본 포트폴리오는 가로/세로 자유",
      "max_size_mb": 50,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "본 40p: 표지·간지 제외 / 워크샘플: 10p 내외(세로)",
      "filename_rule": "성명+서류명 (예: 홍길동워크샘플 / 홍길동포트폴리오)",
      "blind_eval": null,
      "team_work_rule": "개수제한",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "온라인 접수 — 자사 채용사이트(dmp.recruiter.co.kr), 항목별 PDF 1개 파일로 첨부",
      "required_docs": [
        "입사지원서",
        "개인정보 동의서",
        "자기소개서(문항별 500~1,000자)",
        "프로젝트 워크샘플(3작품 이내)",
        "졸업(예정)증명서",
        "성적증명서(4.5 기준 권장)",
        "수상경력증명서(해당자)",
        "포트폴리오(1차 합격 후)",
        "기타서류·추가정보(해당자)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "checklist": [
        "1차 워크샘플: A4 세로·10p 내외·PDF·5MB 내외·프로젝트 3개 이내",
        "본 포트폴리오(1차 합격 후): 5작품 이내·단독작품 1개 이상 필수·표지·간지 제외 40p 이내·50MB 이하",
        "개인/공동 여부 우측 상단 표기, 공동작품은 본인 역할 기재",
        "파일명 '성명워크샘플', '성명포트폴리오'",
        "자기소개서 각 문항 500~1,000자"
      ],
      "notes": "2단계 제출: 예비전형(서류+워크샘플) → 1차 합격 후 본 포트폴리오 → 과제전형 및 면접. 본 포트폴리오는 건축 프로젝트 수록 페이지만 40p 이내(표지·간지 제외)이고 건축 외 작업은 페이지 제한 없음. 워크샘플은 A4 규격이 아니어도 제출 가능하나 5MB를 넘지 않아야 함.",
      "spec_basis": "2027년도 공채 공고(자사 채용사이트 257473) + 2027년도 지원서류 작성·제출서류 안내 PDF",
      "source_urls": [
        {
          "label": "dmp 채용공고 2027년도 신입사원 공개채용",
          "url": "https://dmp.recruiter.co.kr/app/jobnotice/view?systemKindCode=MRS2&jobnoticeSn=257473"
        },
        {
          "label": "2027년도 디엠피건축 지원서류 작성 및 제출서류 안내(PDF)",
          "url": "https://dmp.recruiter.co.kr/mrs2/attachFile/downloadFile?fileUid=ef3e4cd6-3f13-48f4-b622-574a1d35b65e.pdf"
        },
        {
          "label": "dmp 채용 홈페이지",
          "url": "https://dmp.recruiter.co.kr/"
        }
      ],
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공모전 수상 관련 지원자격·우대 문구는 없음. 1차 프로젝트 워크샘플은 '학교에서 진행한 프로젝트 및 공모전 참여 작품 중 개인이 진행한 프로젝트 3개 이내'로 구성 가능. 수상경력증명서는 해당자 제출.",
      "portfolio_competition_rule": "개인 또는 공동작품 여부를 우측 상단에 표기하고 공동작품은 본인 역할을 반드시 표기. 1차 워크샘플은 공모전 참여 작품 중 개인이 진행한 프로젝트를 3개 이내로 선별(공동 진행 시 역할 구분 기재), 본 포트폴리오는 건축 프로젝트 5개 이내(개인 단독 1개 이상)·공동작품 역할 표기."
    },
    {
      "id": "anudg",
      "name": "에이앤유디자인그룹 (ANU)",
      "short_name": "에이앤유",
      "aliases": [
        "에이앤유",
        "ANU",
        "anudg",
        "에이앤유디자인그룹",
        "ANU디자인그룹"
      ],
      "scale": "중견",
      "homepage_url": "https://www.anudg.com",
      "notice_title": "2027년 ANU 대졸 신입사원 공개채용",
      "notice_year": "2027년도 공채 (2026년 9월 접수)",
      "notice_period": "2026-09-14 ~ 2026-09-20",
      "notice_2026_url": "https://www.catch.co.kr/NCS/RecruitInfoDetails/569173",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-09-20) · 캐치 채용포털 공고(자사 상세 공고 페이지는 종료·비공개). 세부 규격은 2026년도 공고 기준.",
      "official_notice_url": null,
      "career_home_url": "https://anudg.recruiter.co.kr/career/joining",
      "recruit_season": "9월 중순 (2026-09-14~09-20 확인)",
      "stages": [
        "1차: 서류전형",
        "2차: 역량검사 및 실기면접",
        "건강검진",
        "최종합격"
      ],
      "portfolio_required": true,
      "max_pages": 21,
      "page_label": "A4 단면 기준 21매 이내 — 첫 페이지는 백지, 중앙에 학교와 이름 기재",
      "page_bucket": "21p 이상",
      "orientation": "단면",
      "orientation_note": "A4 단면 기준 21매 이내",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "첫 페이지는 백지, 중앙에 학교와 이름 기재 (별도 표지 없음)",
      "filename_rule": "미명시",
      "blind_eval": false,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "온라인 입사지원 — 자사 채용 홈페이지(anudg.recruiter.co.kr)에서 입사지원서 작성·포트폴리오 업로드",
      "required_docs": [
        "입사지원서(온라인)",
        "성적증명서",
        "포트폴리오",
        "1차 합격 후: 최종학교 졸업증명서",
        "1차 합격 후: 어학 및 각종 수상실적 증빙서류"
      ],
      "language_score": "미명시 (1차 합격 후 어학 증빙 제출)",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (1차 합격 후 수상실적 증빙 제출)",
      "certification_requirement_level": "미명시",
      "checklist": [
        "포트폴리오 A4 단면 21매 이내, PDF, 20MB 이하",
        "첫 페이지는 백지에 학교명·이름만 중앙에 기재(실명)",
        "온라인 입사지원서에 성적증명서·포트폴리오 업로드",
        "1차 합격 후 졸업증명서·어학·수상 증빙 제출",
        "1차 서류 → 2차 역량검사·실기면접 → 건강검진"
      ],
      "notes": "2027년도 공채는 접수기간(2026-09-14~09-20)만 확인되고 자사 상세 공고는 비공개임. 위 세부 규격·전형(1차 서류 → 2차 역량검사 및 실기면접 → 건강검진)은 2026년도 공고(2025-08, 창원대·신라대 게시) 기준이므로 2027년도 공고문으로 재확인 필요. 2026년도 공고에는 모집부문이 설계(건축, 도시)·부동산(개발, 금융)으로 표기됨.",
      "spec_basis": "2027년도 공채(캐치 569173, 접수기간만 확인) + 2026년도 공고(창원대·신라대 게시) 세부 규격",
      "source_urls": [
        {
          "label": "캐치 2027년 ANU 대졸 신입사원 공개채용",
          "url": "https://www.catch.co.kr/NCS/RecruitInfoDetails/569173"
        },
        {
          "label": "2026년도 대졸 신입사원 공개 채용(신라대 게시)",
          "url": "https://archi.silla.ac.kr/archi/index.php?idx=5938&mode=view&pCode=SUB4000006&pg=1"
        },
        {
          "label": "2026년도 공고(창원대 게시)",
          "url": "https://www.changwon.ac.kr/archi/na/ntt/selectNttInfo.do?mi=11545&nttSn=1376482"
        },
        {
          "label": "ANU 채용 홈페이지",
          "url": "https://anudg.recruiter.co.kr/career/joining"
        }
      ],
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 건축설계 관련학과 졸업(예정)자로 공모전 수상 요건 없음. 1차 합격자 추가 제출서류에 '어학 및 각종 수상실적 증빙서류' 포함.",
      "portfolio_competition_rule": "미명시 (포트폴리오 내 공모전 작품 수록·역할 표기 규정 없음)"
    },
    {
      "id": "mooyoung",
      "name": "무영건축",
      "short_name": "무영건축",
      "aliases": [
        "무영",
        "무영건축",
        "mooyoung",
        "Mooyoung",
        "MOOYOUNG"
      ],
      "scale": "중견",
      "homepage_url": "http://mooyoung.com",
      "notice_title": "2027 무영건축 신입사원 공개채용",
      "notice_year": "2027년도 공채 (2026년 9월 접수)",
      "notice_period": "2026-09-28 ~ 2026-09-30 17:00 (도착분)",
      "notice_2026_url": "http://www.mooyoung.com/board/news/board_view.asp?num=2054",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2026-09-30 17:00 도착) · 무영건축 공식 공지(현재 열람 가능).",
      "official_notice_url": null,
      "career_home_url": "http://mooyoung.com/news/recruit.asp",
      "recruit_season": "9월 말 (2026-09-28~09-30 확인)",
      "stages": [
        "1차: 서류 및 포트폴리오 심사",
        "2차: 면접 심사",
        "최종합격자 발표(2026년 11월 중 예정)"
      ],
      "portfolio_required": true,
      "max_pages": 20,
      "page_label": "20페이지 이내 (A4 가로 방향)",
      "page_bucket": "16~20p",
      "orientation": "가로",
      "orientation_note": "A4 가로 방향",
      "max_size_mb": 20,
      "dpi_min": 150,
      "file_format": "PDF",
      "cover_rule": "미명시 (20페이지 이내)",
      "filename_rule": "성명_생년월일_서류명 (예: 김무영_030101_입사지원서.docx / 김무영_030101_기타증빙서류.pdf) · 전체 ZIP명 '성명_생년월일.zip'",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수(recruit27@mooyoung.com) — 전체 파일 ZIP 1건 첨부, 메일 제목 '[2027 신입사원 공채] 성명_생년월일'",
      "required_docs": [
        "입사지원서 및 자기소개서(당사 양식 .docx 원본)",
        "증명사진(JPG/PNG, 150dpi 이상)",
        "졸업(예정)증명서(전체 학위 과정)",
        "성적증명서(전체 학위 과정, 편입 전 학교 포함)",
        "포트폴리오 PDF",
        "기타 증빙서류(해당자: 수상경력·어학성적표·자격증·실습·인턴 확인서)"
      ],
      "language_score": "미명시 (어학성적표는 해당자 제출)",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (자격증은 해당자 제출)",
      "certification_requirement_level": "미명시",
      "checklist": [
        "포트폴리오: PDF·A4 가로·20페이지 이내·150dpi 이상·20MB 이하",
        "개인/공동 여부 페이지 우측 상단 표기, 공동작품은 본인 역할·기여도 상세 기재",
        "설계교과(3학년 1학기 이후) 평균 B+ 이상(4.5 만점 3.5 이상) 확인",
        "이메일 제목 '[2027 신입사원 공채] 성명_생년월일', ZIP 1건 첨부",
        "입사지원서는 워드(.docx) 작성원본, 파일명 '성명_생년월일_서류명'"
      ],
      "notes": "접수는 이메일(recruit27@mooyoung.com). 공고문에 '제출 방식과 다르면 전형 불가 또는 감점 처리' 명시. 지원 자격에 설계교과 성적 요건(3학년 1학기 이후, B+ 이상)이 있음. 회사 인재채용 페이지의 일반 전형 안내에는 '2차 실기시험 및 면접, 3차 신체검사'로 기재되어 있으나 2027 공고문은 1차 서류·포트폴리오 → 2차 면접으로 표기.",
      "spec_basis": "2027년도 공채 공고(무영건축 공지 2054)",
      "source_urls": [
        {
          "label": "2027 무영건축 신입사원 공개채용(공식 공지)",
          "url": "http://www.mooyoung.com/board/news/board_view.asp?num=2054"
        },
        {
          "label": "무영건축 인재채용 안내",
          "url": "http://mooyoung.com/news/recruit.asp"
        }
      ],
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 건축(공)학과 학사 이상(예정)자·설계교과 평균 B+ 이상으로 공모전 수상 요건 없음. 기타 증빙서류(해당자)에 '건축설계 수상 경력' 포함.",
      "portfolio_competition_rule": "개인 또는 공동작품 여부를 규격 페이지 우측 상단에 반드시 표기하고, 공동작품은 본인의 역할 및 기여도를 상세히 기재(공모전 작품 포함 공동작품에 동일 적용)."
    },
    {
      "id": "nowarch",
      "name": "나우동인건축사사무소",
      "short_name": "나우동인건축",
      "aliases": [
        "나우동인",
        "나우동인건축",
        "nowarch",
        "NOW Architects",
        "나우건축"
      ],
      "scale": "중견",
      "homepage_url": "https://www.nowarch.com",
      "notice_title": "2027년 신입사원 모집공고",
      "notice_year": "2027년도 공채 (2026년 8월 접수)",
      "notice_period": "2026-08-24 ~ 2026-08-28 18:00",
      "notice_2026_url": "https://www.nowarch.com/news/notice/?type=view&idx=292",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2026-08-28 18:00) · 나우동인 공식 NEWS 공지(현재 열람 가능).",
      "official_notice_url": null,
      "career_home_url": "https://www.nowarch.com/recruit",
      "recruit_season": "8월 하순 (2026-08-24~08-28 확인) — 서류발표 9/22, PT·임원면접 10/2, 최종발표 10/8",
      "stages": [
        "1차: 서류심사",
        "2차: PT 및 임원면접",
        "3차: 신체검사",
        "최종 합격자 발표(2026-10-08)"
      ],
      "portfolio_required": true,
      "max_pages": 15,
      "page_label": "최대 15페이지 (A4 가로/세로 배치 자유)",
      "page_bucket": "11~15p",
      "orientation": "미명시",
      "orientation_note": "A4 Size(210*297) 기준, 가로/세로 배치 자유",
      "max_size_mb": 30,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "성명 핸드폰번호 포트폴리오 (예: 김나우 01070195097 포트폴리오) · ZIP명 '이름 핸드폰번호.zip'",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수(recruit2027@nowarch.com) — 입사지원서.xlsx·포트폴리오.pdf·증명서류.pdf 3개 파일을 ZIP으로 압축해 첨부, 메일 제목은 파일명과 동일",
      "required_docs": [
        "입사지원서 및 개인정보 수집·이용 동의서(당사 Excel 양식)",
        "포트폴리오 PDF",
        "증명서류 PDF(졸업(예정)증명서·성적증명서 등을 1개 파일로 병합)",
        "해당자: 공모전 수상증명서·실습·인턴 확인서·보훈·장애 증명 등"
      ],
      "language_score": "미명시 (외국어능력 성적은 본인 기재·증빙, 채용 기준 미명시)",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (전공 관련 설계 자격증 기재, 우대 기준 미명시)",
      "certification_requirement_level": "미명시",
      "checklist": [
        "포트폴리오 PDF·최대 15페이지·30MB 이하, A4 가로/세로 자유",
        "개인/공동 여부 우측 상단 표기, 공동작품은 본인 역할 필수",
        "2차 면접 PT는 1차에서 제출한 포트폴리오로 진행",
        "입사지원서(Excel)·포트폴리오·증명서류 3개 파일을 ZIP으로 압축해 이메일 접수",
        "총 용량 50MB 이상은 접수 제한, 파일명 '성명 핸드폰번호 …'"
      ],
      "notes": "입사지원서 사진 부착 금지, 자기소개서 글자 수 제한 없음(맑은 고딕 10pt). 증명서류는 제출일 기준 1개월 이내 발급분. 포트폴리오가 타 지원자와 유사하거나 제출 형식을 지키지 않으면 전형에서 제외될 수 있음.",
      "spec_basis": "2027년도 공채 공고(나우동인 NEWS idx=292)",
      "source_urls": [
        {
          "label": "2027년 신입사원 모집공고(공식 NEWS)",
          "url": "https://www.nowarch.com/news/notice/?type=view&idx=292"
        },
        {
          "label": "나우동인 채용 안내",
          "url": "https://www.nowarch.com/recruit"
        }
      ],
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 건축 관련 학과 졸업예정자·기졸업자로 공모전 수상 요건 없음. 해당자 제출서류(증명서류)에 공모전 수상증명서 포함.",
      "portfolio_competition_rule": "개인 또는 공동작품 여부를 우측 상단에 표기하고 공동작품은 본인 역할을 반드시 표기. 포트폴리오 구성·내용이 타 지원자와 유사하거나 제출 형식을 지키지 않으면 전형에서 제외될 수 있음."
    },
    {
      "id": "tomoon",
      "name": "토문건축사사무소",
      "short_name": "토문건축",
      "aliases": [
        "토문",
        "토문건축",
        "tomoon",
        "Tomoon"
      ],
      "scale": "중견",
      "homepage_url": "http://tomoon25.designpixel.or.kr",
      "notice_title": "2027 신입사원 공개채용 (건축, 도시)",
      "notice_year": "2027년도 공채 (2026년 9월 접수)",
      "notice_period": "2026-09-14 ~ 2026-09-18 17:00",
      "notice_2026_url": "http://tomoon25.designpixel.or.kr/career_recruit_view.php?idx=6",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2026-09-18 17:00) · 토문건축 공식 채용 페이지(현재 열람 가능).",
      "official_notice_url": null,
      "career_home_url": "http://tomoon25.designpixel.or.kr/",
      "recruit_season": "9월 중순 (2026-09-14~09-18 확인)",
      "stages": [
        "1차: 서류 심사",
        "2차: PT면접 및 임원면접",
        "최종합격자 발표(개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": 20,
      "page_label": "A4 가로 20매 이내 (단면, 표지 포함)",
      "page_bucket": "16~20p",
      "orientation": "가로",
      "orientation_note": "A4 사이즈 가로포맷, 단면(2장 이상 페이지를 좌우·상하로 연결하는 편집 불가)",
      "max_size_mb": 30,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "표지 포함 20매 이내, 단면",
      "filename_rule": "성명_생년월일_파일1 (예: 김토문_020911_파일1)",
      "blind_eval": true,
      "team_work_rule": "개수제한",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "온라인 지원(채용페이지 우측 상단 '지원하기') — PDF 파일 최대 3개 첨부, 전체 용량 30MB 이하",
      "required_docs": [
        "입사지원서(온라인 작성)",
        "파일1: 학위증빙자료(성적증명서·졸업(예정)증명서·재학증명서)",
        "파일2: 수상·자격·공인외국어성적 등 기타 증빙(해당자)",
        "파일3: 포트폴리오"
      ],
      "language_score": "미명시 (공인외국어성적표는 해당자 제출)",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (자격증은 해당자 제출)",
      "certification_requirement_level": "미명시",
      "checklist": [
        "A4 가로 20매 이내(단면·표지 포함) PDF, 2장 이상 연결 편집 불가",
        "2~5학년 순차 구성, 단독작품 위주, 공동작업 최대 2작품",
        "지원자 성명·학교·개인활동 표기 금지(블라인드) — 단독/공동 구분은 우측 상단, 공동 역할은 우측 하단",
        "PDF 3개 첨부·전체 30MB 이하, 파일명 '성명_생년월일_파일1'",
        "2차 PT면접·임원면접 대비"
      ],
      "notes": "2027 공채는 건축설계·도시설계 부문. 포트폴리오 내 지원자 성명·학교·개인활동이 표기되면 임의 삭제 후 평가. 각종 추천서는 제출 불가.",
      "spec_basis": "2027년도 공채 공고(토문건축 채용 페이지 idx=6)",
      "source_urls": [
        {
          "label": "토문건축 2027 신입사원 공개채용(공식)",
          "url": "http://tomoon25.designpixel.or.kr/career_recruit_view.php?idx=6"
        }
      ],
      "competition_eligibility": "우대",
      "competition_rule_detail": "우대사항 — 현상설계(전국대상 공모전에 한함) 수상자 / 취업보호대상자(보훈대상자)·장애인 복지카드 소지자.",
      "portfolio_competition_rule": "단독작품 위주로 작성하고 공동작업은 최대 2작품까지 수록 가능. 단독/공동 구분은 우측 상단, 공동작업은 우측 하단에 본인 역할 상세 기재. 공모전 수상·공인외국어성적·자격증 등 기타 증빙서류 사본은 해당자에 한해 별도 파일로 제출."
    },
    {
      "id": "kunwon",
      "name": "건원건축",
      "short_name": "건원건축",
      "aliases": [
        "건원",
        "건원건축",
        "kunwon",
        "Kunwon",
        "종합건축사사무소 건원"
      ],
      "scale": "중견",
      "homepage_url": "https://recruiter.kunwon.com",
      "notice_title": "2027 건원건축 신입사원 공개채용",
      "notice_year": "2027년도 공채 (2026년 8월 접수)",
      "notice_period": "2026-08-10 09:00 ~ 2026-08-14 17:00",
      "notice_2026_url": "https://lectus.kr/2026-konwon/",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-08-14 17:00) · 렉터스 채용공고로 열람 가능(자사 공고는 접수 종료 후 비공개).",
      "official_notice_url": null,
      "career_home_url": "https://recruiter.kunwon.com/",
      "recruit_season": "8월 중순 (2026-08-10~08-14 확인)",
      "stages": [
        "1차 전형: 서류 전형 및 포트폴리오 평가",
        "2차 전형: 기 제출 포트폴리오 프리젠테이션 및 구술면접",
        "최종합격자 공고(개별 통보)",
        "채용일 2027-01-01"
      ],
      "portfolio_required": true,
      "max_pages": 5,
      "page_label": "A4 5페이지(갑지 포함) — 2~5학년별 구성, 자사 제출양식",
      "page_bucket": "5p 이하",
      "orientation": "미명시",
      "orientation_note": "A4 사이즈, 자사 제출양식(PPT→PDF 변환)",
      "max_size_mb": 15,
      "dpi_min": null,
      "file_format": "PDF (자사 양식 PPT를 PDF로 변환)",
      "cover_rule": "갑지 포함 5페이지, 자사 포트폴리오 제출양식 필수",
      "filename_rule": "생년월일6자리_본인이름 (예: 010201_김건원.pdf)",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "온라인 입사지원 — 자사 채용 홈페이지(recruiter.kunwon.com)에서 응시원서 작성, 첨부서류는 PDF 변환 후 등록",
      "required_docs": [
        "응시원서(자사 채용 홈페이지 온라인 작성)",
        "각 학년별 포트폴리오(자사 양식)",
        "최종학교 졸업(예정)증명서",
        "성적증명서(편입 전 학교 포함)",
        "대외공모전 수상실적(보유자)",
        "공인외국어성적증명",
        "보유 자격증 사본"
      ],
      "language_score": "우대 — 외국어 가능자 (공인외국어성적 증명 첨부)",
      "language_requirement_level": "우대",
      "certifications": "미명시 (보유 자격증 사본 첨부)",
      "certification_requirement_level": "미명시",
      "checklist": [
        "자사 포트폴리오 제출양식 다운로드 후 작성 — A4 5페이지(갑지 포함)·15MB 이하 PDF",
        "각 학년별(2~5학년) 구성, 좌측 상단 학년·우측 상단 단독/공동 표기",
        "공동작품은 본인 역할 상세 기재",
        "파일명 '생년월일6자리_이름.pdf'",
        "5년제 건축학과 전공자만 지원 가능(4년제 건축학과·건축공학과 제외)"
      ],
      "notes": "2차 전형은 1차 제출 포트폴리오로 프리젠테이션·구술면접. 2027년 1월 1일 채용 예정. 포트폴리오 제출양식은 원서 접수기간에 맞춰 채용 홈페이지에 업로드.",
      "spec_basis": "2027년도 공채 공고(렉터스 2026-konwon — 자사 공고 내용 전재)",
      "source_urls": [
        {
          "label": "렉터스 2027 건원건축 신입사원 공개채용(공고 전문)",
          "url": "https://lectus.kr/2026-konwon/"
        },
        {
          "label": "건원건축 채용 홈페이지",
          "url": "https://recruiter.kunwon.com/"
        }
      ],
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 5년제 건축학과 학사·석사(예정)자로 공모전 수상 요건 없음. 제출서류에 '대외공모전 수상실적 보유자(교내 수상실적 제외)'의 수상실적 첨부가 포함됨.",
      "portfolio_competition_rule": "각 학년별(2~5학년) 단독·공동 작품을 자사 양식으로 구성. 제출양식 우측 상단에 작업수행여부(단독 또는 공동)를 반드시 기재하고 공동인 경우 본인 역할을 상세히 기재. 공모전 작품 전용 문구는 없음."
    },
    {
      "id": "changjo",
      "name": "창조건축",
      "short_name": "창조건축",
      "aliases": [
        "창조",
        "창조건축",
        "cja",
        "Changjo",
        "창조종합건축사사무소"
      ],
      "scale": "중견",
      "homepage_url": "https://www.cja.co.kr",
      "notice_title": "창조건축 2027년 건축설계 신입사원 채용 (공채 37기)",
      "notice_year": "2027년도 공채 37기 (2026년 4~5월 접수)",
      "notice_period": "2026-04-01 ~ 2026-05-06 24:00 (해외대학 졸업예정자 별도: 2026-07-01~08-25)",
      "notice_2026_url": "https://www.worker.co.kr/job/view.asp?no=1402221",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-05-06 24:00) · 건설워커 채용공고로 열람 가능(자사 고용사이트 공고 종료).",
      "official_notice_url": null,
      "career_home_url": "https://cja.recruiter.co.kr",
      "recruit_season": "4월 초~5월 초 (2026-04-01~05-06 확인) — 15개사 중 가장 이른 공채. 해외대학 졸업예정자는 7~8월 별도 전형",
      "stages": [
        "서류전형",
        "면접",
        "실기워크샵",
        "인턴(8주)",
        "채용검진",
        "최종합격"
      ],
      "portfolio_required": true,
      "max_pages": 6,
      "page_label": "표지 포함 총 6페이지 이내 (A4 가로/세로 자유)",
      "page_bucket": "6~10p",
      "orientation": "미명시",
      "orientation_note": "A4 Size(210*297), 가로/세로 자유",
      "max_size_mb": 30,
      "dpi_min": 200,
      "file_format": "PDF",
      "cover_rule": "표지 포함 총 6페이지 이내",
      "filename_rule": "성명_포트폴리오 (예: 홍길동_포트폴리오)",
      "blind_eval": null,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "온라인 지원 — 자사 채용 홈페이지(cja.recruiter.co.kr)에서 입사지원서 작성, 포트폴리오·증명서류 PDF 업로드(기타서류는 JPG/PDF, 파일당 2MB 이하)",
      "required_docs": [
        "입사지원서(자사 온라인 양식)",
        "포트폴리오",
        "졸업(예정)증명서 또는 재학증명서",
        "성적증명서(편입 전 학교 포함)",
        "어학성적증명서(최근 2년 이내, 보유자)",
        "건축관련 수상증명서·자격증(보유자)",
        "취업보호대상자 증명서(해당자)"
      ],
      "language_score": "미명시 (어학성적증명서는 보유자 제출, 최근 2년 이내)",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (건축관련 자격증은 보유자 제출)",
      "certification_requirement_level": "미명시",
      "checklist": [
        "A4(가로/세로 자유)·PDF·200dpi·30MB 이하·표지 포함 6페이지 이내",
        "100% 본인 창작물 원칙 — 공동작품 포함 시 본인 담당 역할 상세 기재 필수",
        "파일명 '성명_포트폴리오'",
        "1차 합격자 인턴 8주 근무 필수(재학생 6/29~8/21)",
        "면접 2026-05-16~17, 해외대학 졸업예정자는 7/1~8/25 별도 접수"
      ],
      "notes": "2027년 공채(37기)는 4월에 시작해 5월 6일 마감된 이른 공채. 연봉 5,000만원+성과·업무격려·팀빌딩격려금+퇴직금. 모집 직무는 건축설계(디자인/공학). 공동작품은 포함 가능하나 본인 역할 상세 기재 필수(2027 공고문 기준).",
      "spec_basis": "2027년도 공채 37기 공고(건설워커 1402221 / 사람인 53408428)",
      "source_urls": [
        {
          "label": "건설워커 창조건축 2027년 건축설계 신입사원 채용",
          "url": "https://www.worker.co.kr/job/view.asp?no=1402221"
        },
        {
          "label": "사람인 같은 공고",
          "url": "https://www.saramin.co.kr/zf_user/jobs/view?rec_idx=53408428"
        },
        {
          "label": "창조건축 인재채용",
          "url": "https://www.cja.co.kr/ko-kr/careers"
        }
      ],
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 건축 전공 학사 이상(예정)자로 공모전 수상 요건 없음. '건축관련 수상증명서·자격증(보유자)'은 제출서류에 포함.",
      "portfolio_competition_rule": "100% 본인 창작물 원칙 — 공동작품 포함 시 본인 담당 역할 상세 기재 필수. 공모전 작품 수록 전용 규정은 없음(표지 포함 6페이지 이내·30MB·200dpi)."
    },
    {
      "id": "haenglim",
      "name": "행림종합건축사사무소",
      "short_name": "행림건축",
      "aliases": [
        "행림",
        "행림건축",
        "haenglim",
        "Haenglim"
      ],
      "scale": "중견",
      "homepage_url": "https://www.haenglim.com",
      "notice_title": "2027 행림건축 CM파트 신입사원 공개채용 (건축설계 미모집)",
      "notice_year": "2027년도 상반기 공채 (2026년 11월 접수)",
      "notice_period": "2026-11-02 ~ 2026-11-22 (일부 대학 게시 기준 ~11-23 00:00)",
      "notice_2026_url": "https://m.jobkorea.co.kr/Recruit/GI_Read/50279804?sc=640",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-11-22) · 2027년 상반기 공채는 CM(건설관리) 파트만 모집, 건축설계 미모집. 설계 파트 규격은 채용 홈페이지 FAQ 기준.",
      "official_notice_url": null,
      "career_home_url": "https://haenglim.ninehire.site/faq",
      "recruit_season": "11월 초~하순 (2026-11-02~11-22 확인) — 최근 2개년(2026·2027 상반기) 공채는 CM파트만 실시",
      "stages": [
        "1차 전형: 서류심사",
        "2차 전형: 면접",
        "최종 합격"
      ],
      "portfolio_required": true,
      "portfolio_required_note": "설계 파트 지원 시 필수(타 파트 선택) — 최근 설계 공채는 2023년도 기준",
      "max_pages": 20,
      "page_label": "20장 이내 (FAQ: 설계 파트 포트폴리오 필수, PDF)",
      "page_bucket": "16~20p",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": false,
      "submit_channel": "온라인 업로드",
      "submit_method": "온라인 접수 — 자사 채용 홈페이지(haenglim.ninehire.site)에서 입사지원서(이력서·자기소개서) 작성·제출",
      "required_docs": [
        "입사지원서(이력서·자기소개서, 온라인 작성)",
        "포트폴리오(설계 파트 필수)",
        "졸업(예정)증명서(CM 공고 기준 필수)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "checklist": [
        "설계 파트 지원 시 포트폴리오 PDF 필수(20장 이내) — 그 외 파트는 선택",
        "2027년 상반기 공채는 CM(건설관리) 파트만 모집 — 건축설계는 모집하지 않음",
        "채용 홈페이지(ninehire)에서 입사지원서 작성·제출",
        "전형: 서류 → 1차 면접(오프라인 30분~1시간) → 최종, 서류 결과는 영업일 10일 이내 안내",
        "CM 지원 자격: 건설 관련 회사 근무 경력이 없는 자"
      ],
      "notes": "2026년도·2027년도 상반기 공채 공고 모두 CM(건설관리) 파트만 모집하며 '건축설계는 모집하지 않습니다'라고 명시. 설계 파트 공채는 2023년도(2022-08 접수)가 마지막으로 확인됨. 설계 파트 포트폴리오 규격은 채용 FAQ(설계 파트 필수, PDF 20장 이내) 기준이며 페이지 외 용량·판형 규정은 미명시.",
      "spec_basis": "채용 홈페이지 FAQ + 2027년 상반기 CM파트 공고(세명대·울산대 게시) + 2023년도 설계 공고",
      "source_urls": [
        {
          "label": "행림건축 채용 홈페이지 FAQ",
          "url": "https://haenglim.ninehire.site/faq"
        },
        {
          "label": "잡코리아 2027 행림건축 CM파트 신입사원 공개채용",
          "url": "https://m.jobkorea.co.kr/Recruit/GI_Read/50279804?sc=640"
        },
        {
          "label": "세명대 게시 2027년 상반기 CM파트 공고",
          "url": "http://www.semyung.ac.kr/cop/bbs/BBSMSTR_000000000085/selectBoardArticle.do?bbsId=BBSMSTR_000000000085&nttId=487356"
        },
        {
          "label": "인하대 게시 2023년 신입사원 공개채용(설계)",
          "url": "https://arch.inha.ac.kr/arch/2162/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGYXJjaCUyRjU0OCUyRjc3NzU1JTJGYXJ0Y2xWaWV3LmRvJTNG"
        }
      ],
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문·채용 FAQ에 공모전 수상 관련 지원자격·우대 문구 없음(2027년 상반기 공채는 CM 파트만 모집, 설계 파트 포트폴리오는 FAQ 기준 PDF 20장 이내).",
      "portfolio_competition_rule": "미명시 (공모전 작품 수록·역할 표기 규정 없음 — 설계 파트 포트폴리오 PDF 20장 이내)"
    },
    {
      "id": "baum",
      "name": "범건축",
      "short_name": "범건축",
      "aliases": [
        "범",
        "범건축",
        "baum",
        "BAUM",
        "범건축종합건축사사무소"
      ],
      "scale": "중견",
      "homepage_url": "http://recruit.baum.co.kr",
      "notice_title": "2026년 범건축 신입사원 공개 채용",
      "notice_year": "2026년도 공채 (2025년 9월 접수) — 2027년도 공채 공고 미확인",
      "notice_period": "2025-09-01 ~ 2025-09-05 18:00",
      "notice_2026_url": "http://recruit.baum.co.kr/notice1.php",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2025-09-05 18:00) · 범건축 공식 채용 페이지(현재 열람 가능). 2026-12-19 기준 2027년도 신입 공채 공고는 확인되지 않음.",
      "official_notice_url": null,
      "career_home_url": "http://recruit.baum.co.kr/notice1.php",
      "recruit_season": "9월 초 (2025-09-01~09-05 확인) — 2026년에는 신입 공채 공고가 확인되지 않음",
      "stages": [
        "1차: 서류 심사(결과 10-01)",
        "2차: 실기 시험 및 면접(10-25, 서류 합격자)",
        "최종 합격자 통보(11-10)"
      ],
      "portfolio_required": false,
      "portfolio_required_note": "1차 서류 단계 미제출 — 1차 합격 후 2차 실기·면접 당일 지참(자유 형식)",
      "max_pages": null,
      "page_label": "포트폴리오 1차 미제출 — 1차 서류 합격 후 2차 실기·면접 당일 지참(형식·페이지 미명시)",
      "page_bucket": "미제출(PT·2차 지참)",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시 (2차 당일 지참)",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미명시",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인+2차 지참",
      "submit_method": "1차: 자사 채용 홈페이지에서 입사지원서 온라인 업로드 / 2차: 포트폴리오는 1차 서류 합격자에 한해 2차 실기·면접 당일 지참",
      "required_docs": [
        "입사지원서(자사 양식 다운로드 후 온라인 업로드)",
        "포트폴리오(1차 서류 합격자에 한해 2차 당일 지참)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "checklist": [
        "1차 서류 단계에서는 포트폴리오 미제출 — 입사지원서만 온라인 업로드",
        "1차 합격 시 2차 실기시험·면접(토요일) 당일 포트폴리오 지참",
        "지원 자격: 건축 관련학 전공 학사·석사(2026년 2월 28일 이전 취득·예정자 기준)",
        "병역특례자 미채용",
        "실기 시험 세부 일정은 합격자 확인 메뉴에서 확인"
      ],
      "notes": "공고 내용은 2026년도 공채(2025년 9월 접수) 기준 최신이며, 2027년도 공채 공고는 2026-12-19 기준 확인되지 않음. 포트폴리오 규격(페이지·용량·형식)은 공고문에 미명시(2차 당일 지참).",
      "spec_basis": "2026년도 공채 공고(범건축 공식 채용 페이지 notice1.php)",
      "source_urls": [
        {
          "label": "범건축 채용 공고(공식)",
          "url": "http://recruit.baum.co.kr/notice1.php"
        }
      ],
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오는 1차 합격 후 2차 실기·면접 당일 지참, 형식 자유 — 공모전 작품 수록 규정 없음)"
    },
    {
      "id": "space",
      "name": "(주)공간종합건축사사무소",
      "short_name": "공간건축",
      "aliases": [
        "공간",
        "공간건축",
        "공간종합건축",
        "SPACE",
        "SPACE GROUP",
        "spacea"
      ],
      "scale": "중견",
      "homepage_url": "http://www.spacea.com",
      "notice_title": "2027 공간건축 신입사원 공개채용",
      "notice_year": "2027년도 공채 (2026년 9월 접수)",
      "notice_period": "2026-09-14 00:00 ~ 2026-09-16 24:00",
      "notice_2026_url": "http://www.spacea.com/renew/jobs_detail.asp?idx=58",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2026-09-16 24:00) · 자사 공식 채용공고 페이지에서 제목·기간 열람 가능(2027 공채 포스터는 대학 게시판 첨부로 확인).",
      "official_notice_url": "http://www.spacea.com/renew/jobs_detail.asp?idx=58",
      "career_home_url": "http://www.spacea.com/renew/jobs_list.asp",
      "recruit_season": "9월 중순 (2026-09-14~09-16 확인) — 매년 9월 초·중순 3일간 접수",
      "stages": [
        "1차 전형: 서류심사(지원서·포트폴리오)",
        "2차 전형: 면접심사(Presentation 및 면접)"
      ],
      "portfolio_required": true,
      "portfolio_required_note": "2024년도 공고 기준 서류심사 시 포트폴리오 제출 — 2027년도 포스터에는 제출서류·규격 미명시",
      "max_pages": null,
      "page_label": "미명시 (2027 포스터에 규격 없음 · 2024년도 공고 기준 PDF 30p 이내·100MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "2024년도 공고 기준 PDF·30p 이내 (판형 표기 없음)",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시 (2024년도 공고 기준 '성명(주민등록번호 앞자리)-포트폴리오')",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "온라인 접수 — www.spaceA.com > 공간소식 > 인재모집 > 채용공고에서 지원 (2024년도 공고 기준 경로와 동일)",
      "required_docs": [
        "입사지원서(온라인 접수)",
        "포트폴리오(2024년도 공고 기준 — 2027 포스터 미명시)",
        "졸업(예정)증명서·성적증명서·수상증빙·자격증빙 등 증빙서류(2024년도 공고 기준)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (2024년도 공고 기준 BIM 프로그램 활용 가능자 우대)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "2027 포스터에 공모전 관련 지원자격·우대 문구 없음. 2024년도 공고 기준 수상증빙(주최측 발급 상장)을 증빙서류에 포함(공모전 수상을 우대로 명시한 문구는 없음).",
      "portfolio_competition_rule": "2027 포스터·공고 페이지에는 포트폴리오 규격이 없음. 2024년도 공고 기준: 공동작품은 '공동-본인의 역할', 개인작품은 '개인' 표기, 지원자 개인정보(성명·학교 등) 표기 금지, 수상증빙(주최측 발급 상장)은 증빙서류에 포함.",
      "checklist": [
        "2026-09-14~09-16 24:00 온라인 접수(spaceA.com > 공간소식 > 인재모집 > 채용공고)",
        "모집부문: 건축설계(일반/주거) 신입 — 건축 또는 도시 관련학과 5년제 학부 졸업(2027년 2월 예정) 또는 석사 취득(예정)자",
        "2027 포스터에 포트폴리오 규격 미명시 — 2024년도 공고 기준 PDF 30p 이내·100MB 이하, 성명·학교 등 개인정보 표기 금지, 공동작품은 '공동-본인의 역할' 표기",
        "2024년도 공고 기준 전형: 1차 서류심사(지원서·포트폴리오) → 2차 면접심사(Presentation·면접)",
        "증빙서류(졸업(예정)증명서·성적증명서·수상증빙 등) PDF 50MB 이하(2024년도 공고 기준)"
      ],
      "notes": "2027 공채 포스터(2026-08-07 작성)에는 모집부문·응시자격·접수기간만 안내되어 포트폴리오 페이지·용량·블라인드 등 세부 규격은 확인되지 않음. 위 세부 사항은 2024년도 공고(월간 SPACE 게재) 기준이므로 지원 전 2027년도 상세 모집요강을 공식 채용 페이지에서 재확인 필요. 2024년도 공고에는 BIM 활용 가능자 우대, 국가보훈대상자·장애인 우대 문구가 있었음. 자사 채용 목록에는 2027 공채 외 '공간건축 건축설계 경력직 모집(2026-03-16~2027-06-30 진행중)'도 게시됨. 2025년 매출 117.8억원·사원수 64~85명(잡코리아·국민연금).",
      "spec_basis": "2027년도 공채 공식 공고(jobs_detail idx=58) + 2027 공채 포스터(인하대 게시) + 2024년도 공고 세부 규격(월간 SPACE)",
      "source_urls": [
        {
          "label": "공간그룹 인재모집 채용공고(2027)",
          "url": "http://www.spacea.com/renew/jobs_detail.asp?idx=58"
        },
        {
          "label": "공간그룹 인재모집 목록",
          "url": "http://www.spacea.com/renew/jobs_list.asp"
        },
        {
          "label": "인하대 건축학부 2027 공간건축 신입사원 공개채용 안내",
          "url": "https://arch.inha.ac.kr/bbs/arch/548/188347/artclView.do"
        },
        {
          "label": "월간 SPACE 2024 공간건축 신입사원 공개채용(세부 규격 참고)",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTAzNDI%3D"
        }
      ]
    },
    {
      "id": "sunjin",
      "name": "선진엔지니어링종합건축사사무소",
      "short_name": "선진엔지니어링",
      "aliases": [
        "선진",
        "선진엔지니어링",
        "SUNJIN"
      ],
      "scale": "대형",
      "homepage_url": "https://www.sunjin.co.kr",
      "notice_title": "[신입] 2027년 신입사원 공개채용",
      "notice_year": "2027년도 상반기 공채 (2026년 12월 접수)",
      "notice_period": "2026-12-01 00:00 ~ 2026-12-13 23:59",
      "notice_2026_url": "https://www.sunjin.co.kr/careers/recruit/post/2027%eb%85%84-%ec%8b%a0%ec%9e%85%ec%82%ac%ec%9b%90-%ea%b3%b5%ea%b0%9c%ec%b1%84%ec%9a%a9/",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2026-12-13 23:59) · 자사 채용 사이트에서 열람 가능.",
      "official_notice_url": "https://www.sunjin.co.kr/careers/recruit/post/2027%eb%85%84-%ec%8b%a0%ec%9e%85%ec%82%ac%ec%9b%90-%ea%b3%b5%ea%b0%9c%ec%b1%84%ec%9a%a9/",
      "career_home_url": "https://www.sunjin.co.kr/recruitment/recruit/page/1/",
      "recruit_season": "12월 초 (2026-12-01~12-13 확인) — 상반기 신입사원 공채",
      "stages": [
        "서류전형",
        "면접전형",
        "최종 입사 (수습 3개월, 급여 100% 지급)"
      ],
      "portfolio_required": true,
      "portfolio_required_note": "건축 모집부문에 한해 포트폴리오 제출 필수(A4 Size PDF파일)",
      "max_pages": null,
      "page_label": "미명시 (건축: A4 Size PDF 파일 필수)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "A4 Size PDF",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "온라인 지원 — 당사 홈페이지(www.sunjin.co.kr) Recruitment > 채용공고에서 지원",
      "required_docs": [
        "입사지원서(온라인)",
        "최종학교 졸업(예정)증명서",
        "최종학교 성적증명서(편입 시 전적대학 포함)",
        "자격증 사본",
        "공인어학성적증명서",
        "포트폴리오(건축 부문 필수, A4 Size PDF)",
        "공모전 수상 증빙자료(해당자)",
        "기타 증빙서류"
      ],
      "language_score": "미명시 (공인어학성적증명서는 제출서류에 포함되나 별도 기준·필수 여부 미명시)",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (자격증 사본 제출, 모집분야별 우대 자격은 채용 홈페이지 참조)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음. 건축 지원자는 제출서류에 '공모전 수상 증빙자료(해당자)'를 포함.",
      "portfolio_competition_rule": "미명시 (포트폴리오는 A4 Size PDF 파일만 명시 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "건축 모집부문 포트폴리오 필수 — A4 Size PDF파일(페이지·용량 제한 미명시)",
        "지원 자격: 4년제 대학 기졸업자 또는 2027년 2월 졸업예정자, 건설기술인협회 최초 등록 가능자",
        "접수 2026-12-01~12-13 23:59, 홈페이지 Recruitment > 채용공고에서 온라인 지원",
        "전형: 서류전형 → 면접전형 → 최종 입사, 수습 3개월(급여 100% 지급)",
        "모집분야: 건축(건축설계 일반·주거 / 건축디자인) 외 토목·환경·도시·CM(토목) 등"
      ],
      "notes": "2027년 상반기 신입사원 공채로 건축 외 토목·도시·환경·건설사업관리 등 6개 분야 모집. 건축 지원자는 포트폴리오 A4 Size PDF 제출 필수 외 페이지·용량·판형 규격은 공고문에 미명시. 직원 1,000명 이상(잡코리아 기업정보), 공공·엔지니어링 성격이 강한 종합건축사사무소.",
      "spec_basis": "2027년도 신입사원 공개채용 공고(자사 채용 사이트) + 코멘토 2027 공고 전재 + 대한경제 보도(2026-12-03)",
      "source_urls": [
        {
          "label": "선진엔지니어링 2027년 신입사원 공개채용(공식)",
          "url": "https://www.sunjin.co.kr/careers/recruit/post/2027%eb%85%84-%ec%8b%a0%ec%9e%85%ec%82%ac%ec%9b%90-%ea%b3%b5%ea%b0%9c%ec%b1%84%ec%9a%a9/"
        },
        {
          "label": "코멘토 2027년 신입사원 공개채용 전재",
          "url": "https://comento.kr/career/recruit/%EC%84%A0%EC%A7%84%EC%97%94%EC%A7%80%EB%8B%88%EC%96%B4%EB%A7%81%EC%A2%85%ED%95%A9%EA%B1%B4%EC%B6%95%EC%82%AC%EC%82%AC%EB%AC%B4%EC%86%8C-187761"
        },
        {
          "label": "대한경제 2026-12-03 보도",
          "url": "http://kcms.cnews.co.kr/uhtml/view.jsp?idxno=202612010036528950327"
        }
      ]
    },
    {
      "id": "sangji",
      "name": "(주)상지엔지니어링건축사사무소",
      "short_name": "상지건축",
      "aliases": [
        "상지",
        "상지건축",
        "상지엔지니어링",
        "SANGJI"
      ],
      "scale": "대형",
      "homepage_url": "https://www.sangji21c.co.kr",
      "notice_title": "2027년도 설계신입사원 채용공고",
      "notice_year": "2027년도 공채 (2026년 9월 접수)",
      "notice_period": "2026-09-14 ~ 2026-09-21 18:00",
      "notice_2026_url": "https://www.sangji21c.co.kr/kor/CMS/Board/Board.do?mCode=MN039&&mode=view&board_seq=2439&",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2026-09-21 18:00) · 자사 홈페이지 채용 게시판에서 열람 가능.",
      "official_notice_url": "https://www.sangji21c.co.kr/kor/CMS/Board/Board.do?mCode=MN039&&mode=view&board_seq=2439&",
      "career_home_url": "https://www.sangji21c.co.kr/kor/CMS/Board/Board.do?mCode=MN039",
      "recruit_season": "9월 중순 (2026-09-14~09-21 확인) — 매년 9월 초 공고",
      "stages": [
        "1차 전형: 입사지원서 및 포트폴리오 적격심사",
        "2차 전형: 직무역량평가(건축소양평가·PT발표·대면면접)",
        "최종 합격"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "A3 가로형 자유구성, 페이지 수 제한 미명시 (표지·목차·간지 포함)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "가로",
      "orientation_note": "A3 size 가로형 자유구성",
      "max_size_mb": 30,
      "dpi_min": 150,
      "file_format": "PDF",
      "cover_rule": "표지·목차·간지 포함",
      "filename_rule": "서류명_이름 (예: 성적증명서_홍길동) — 모든 첨부서류 PDF",
      "blind_eval": true,
      "team_work_rule": "기여도표기",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인 업로드",
      "submit_method": "온라인 입사지원 — 잡코리아 온라인 입사지원 시스템을 통해 지원",
      "required_docs": [
        "입사지원서(자사 양식)",
        "포트폴리오(A3 가로형 PDF)",
        "졸업(예정)증명서",
        "성적증명서(대학교 및 대학원)",
        "각종 공모전 등 수상증빙 사본(수상자에 한함)",
        "자격증 사본(보유자에 한함)",
        "기타 증빙서류"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (자격증 사본은 보유자에 한해 첨부)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 건축 또는 관련학과 학위 취득(예정)자로 공모전 수상 요건 없음. '각종 공모전 등 수상증빙 사본(수상자에 한함)'을 첨부서류로 제출.",
      "portfolio_competition_rule": "개인작품 위주로 구성하되 공동작품은 본인이 작업한 내용 위주로 구성하고 '공동작품'을 우측 상단에 표기. 2장 이상 페이지를 좌우·상하로 연결하는 편집 지양. 블라인드 평가(성명·학교 등 표현 금지). 공모전 수상 증빙은 수상자에 한해 별도 첨부.",
      "checklist": [
        "A3 가로형 자유구성 PDF, 150dpi 이상, 30MB 이내(표지·목차·간지 포함)",
        "2장 이상 페이지 좌우·상하 연결 레이아웃 지양, 개인작품 위주·공동작품은 우측 상단 '공동작품' 표기",
        "블라인드 평가 — 포트폴리오에 성명·학교 등 지원자 식별 표현 금지",
        "모든 첨부서류 PDF, 파일명 '서류명_이름' (예: 성적증명서_홍길동)",
        "2026-09-14~09-21 18:00 잡코리아 온라인 입사지원, 2차 전형은 부산 직무역량평가(건축소양평가·PT·면접)"
      ],
      "notes": "모집부문은 건축설계_부산본사(부산 중구 남포동). 1차 서류·포트폴리오 적격심사 후 2차 직무역량평가는 2026년 10월 중순 예정. 2025년 말 사원수 479명·매출 541.9억원(잡코리아 기업정보).",
      "spec_basis": "2027년도 설계신입사원 채용공고(자사 게시판 board_seq=2439) + 공고문 PDF(대학 게시판)",
      "source_urls": [
        {
          "label": "상지건축 2027년도 설계신입사원 채용공고(공식)",
          "url": "https://www.sangji21c.co.kr/kor/CMS/Board/Board.do?mCode=MN039&&mode=view&board_seq=2439&"
        },
        {
          "label": "상지건축 채용 안내(공식)",
          "url": "https://www.sangji21c.co.kr/kor/CMS/Contents/Contents.do?mCode=MN041"
        },
        {
          "label": "2027년도 상지건축 신입사원 공개채용 공고문 PDF",
          "url": "https://www.hknu.ac.kr/bbs/hkdesignarch/297/115147/download.do"
        }
      ]
    },
    {
      "id": "aumlee",
      "name": "엄앤드이종합건축사사무소",
      "short_name": "엄앤드이",
      "aliases": [
        "엄앤드이",
        "엄이건축",
        "AUM&LEE",
        "aumlee"
      ],
      "scale": "중견",
      "homepage_url": "https://www.aumlee.co.kr",
      "notice_title": "2027년도 엄이건축 신입사원 공개채용",
      "notice_year": "2027년도 공채 (2026년 10월 접수)",
      "notice_period": "2026-10-15 ~ 2026-10-28 (우편 접수)",
      "notice_2026_url": "https://www.aumlee.co.kr/aumlee/info_view.php3?code=recruit&uid=121",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2026-10-28) · 자사 홈페이지 RECRUIT에서 열람 가능.",
      "official_notice_url": "https://www.aumlee.co.kr/aumlee/info_view.php3?code=recruit&uid=121",
      "career_home_url": "https://www.aumlee.co.kr/aumlee/info_recruit.php3?code=recruit",
      "recruit_season": "10월 중순~하순 (2026-10-15~10-28 확인) — 매년 10월 중순 공채",
      "stages": [
        "1차: 서류 및 포트폴리오 심사 (2026-11-16 발표)",
        "2차: 면접 (2026-11-20)",
        "최종합격자 발표 (2026-12-01)"
      ],
      "portfolio_required": true,
      "portfolio_required_note": "신입은 포트폴리오 자유양식(별도 페이지·용량 규격 미명시) — 경력 지원은 PDF 20장 이내",
      "max_pages": null,
      "page_label": "미명시 (신입 자유양식 — 경력 지원은 PDF 20장 이내)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미명시 (신입 자유양식 — 경력 PDF)",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "우편",
      "submit_method": "우편 접수 — 서울시 종로구 삼일대로 451 라이온스회관 3층 (주)엄앤드이종합건축사사무소 인사팀 (전형 후 포트폴리오 우편 반환, 수령주소 별도 표기)",
      "required_docs": [
        "입사지원서(당사 양식 — 홈페이지 INFO > Recruit에서 신입지원 양식 다운로드)",
        "졸업(예정)증명서(대학·대학원)",
        "성적증명서(대학·대학원)",
        "포트폴리오(자유양식)",
        "자격·어학·공모전 수상경력 등 기타 증빙서류(해당자에 한함)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (자격·어학·공모전 수상경력 등 기타 증빙은 해당자에 한함)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 건축 관련학과 대학(5년제) 또는 대학원 졸업예정자·졸업자로 공모전 수상 요건 없음. '자격, 어학, 공모전 수상경력 등 기타 증빙서류(해당자에 한함)'를 제출서류에 포함.",
      "portfolio_competition_rule": "미명시 (신입 포트폴리오는 자유양식 — 공모전 작품 수록 제한·역할 표기 전용 규정 없음. 공모전 수상경력은 기타 증빙서류로 제출)",
      "checklist": [
        "포트폴리오 자유양식(신입) — 규격·용량 미명시, 우편 접수(2026-10-15~10-28)",
        "입사지원서는 당사 양식(홈페이지 INFO > Recruit에서 신입지원 양식 다운로드)",
        "졸업(예정)증명서·성적증명서(대학·대학원), 자격·어학·공모전 수상경력 등 기타 증빙(해당자)",
        "1차 합격자 발표 2026-11-16 / 2차 면접 2026-11-20 / 최종 합격자 발표 2026-12-01",
        "제출된 포트폴리오는 전형 후 우편 반환 — 반환 받을 주소 별도 표기"
      ],
      "notes": "2027년도 공채는 2026년 10월 15일~28일 우편 접수만 가능(문의 recruit@aumlee.co.kr / 02-2200-0700~2). 신입 포트폴리오는 자유양식이며, 경력 지원은 설계에 국한해 PDF 20장 이내. 2025년 말 사원수 235명·매출 248.9억원(인크루트).",
      "spec_basis": "2027년도 엄이건축 신입사원 공개채용 공고(자사 홈페이지 uid=121) + 채용 안내 페이지",
      "source_urls": [
        {
          "label": "엄앤드이 2027년도 신입사원 공개채용(공식)",
          "url": "https://www.aumlee.co.kr/aumlee/info_view.php3?code=recruit&uid=121"
        },
        {
          "label": "엄앤드이 인재채용 안내(공식)",
          "url": "https://www.aumlee.co.kr/aumlee/info_recruit.php3?code=recruit"
        },
        {
          "label": "건국대 건축대학 공지(2026-10-01)",
          "url": "https://www.konkuk.ac.kr/bbs/caku/748/1208987/artclView.do"
        }
      ]
    },
    {
      "id": "wonyang",
      "name": "(주)원양건축사사무소",
      "short_name": "원양건축",
      "aliases": [
        "원양",
        "원양건축",
        "WONYANG"
      ],
      "scale": "중견",
      "homepage_url": "http://www.wonyang.net",
      "notice_title": "2027년도 원양건축 신입사원 공채",
      "notice_year": "2027년도 공채 (2026년 10월 접수)",
      "notice_period": "2026-10-14 ~ 2026-10-21",
      "notice_2026_url": "http://www.wonyang.net/_about_view.php?bo_table=notice&idx=32",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2026-10-21) · 자사 홈페이지 공지사항에서 열람 가능.",
      "official_notice_url": "http://www.wonyang.net/_about_view.php?bo_table=notice&idx=32",
      "career_home_url": "http://www.wonyang.net/_about_list1.php",
      "recruit_season": "10월 중순 (2026-10-14~10-21 확인) — 매년 10월 중순 공채",
      "stages": [
        "1차: 서류심사",
        "2차: 심층 PT 면접 (1차 합격자는 접수 후 일주일 이내 개별 통보)"
      ],
      "portfolio_required": true,
      "max_pages": 15,
      "page_label": "A4 Size, 15매 이내 (PDF)",
      "page_bucket": "11~15p",
      "orientation": "미명시",
      "orientation_note": "A4 Size PDF",
      "max_size_mb": 20,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "파일명 예시: '박한국 포트폴리오.pdf' (이력서·증명서류와 함께 이메일 제출)",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — wonyang@wonyang.net (파일명 예시: '박한국 입사지원서.hwp', '박한국 포트폴리오.pdf', '박한국 증명서류.pdf' — 예시 외 양식은 접수되지 않을 수 있음)",
      "required_docs": [
        "이력서 1부(학력·성적·어학·입상경력·경력사항 기재)",
        "자기소개서 1부(A4 2장 내외)",
        "개인정보 수집·이용 제공 동의서(당사 입사지원서 양식 내 첨부)",
        "포트폴리오 1부(PDF, A4, 15매 이내, 20MB 이내)",
        "증명서류(1개 PDF로 병합)"
      ],
      "language_score": "미명시 (이력서에 어학능력 기재)",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (이력서에 입상경력 기재)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음(제출서류 5종에도 수상 증빙 미포함).",
      "portfolio_competition_rule": "미명시 (A4 15매 이내·20MB 이내 PDF 외 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오 PDF·A4 Size·15매 이내·20MB 이내",
        "이력서·자기소개서(A4 2장 내외)·개인정보 동의서·증명서류(PDF 병합) 준비",
        "파일명은 '이름 입사지원서.hwp / 이름 포트폴리오.pdf / 이름 증명서류.pdf' 형식으로",
        "이메일 wonyang@wonyang.net 접수(2026-10-14~10-21)",
        "1차 서류심사 → 2차 심층 PT 면접"
      ],
      "notes": "모집 대상: 국내외 건축(공)학과 또는 관련 학과 학사 이상, 2027년 2월 학위 취득 예정자 및 기취득자. 2025년 재직인원 약 117명·매출 280억원(주택폴리오). 1차 합격자는 접수 후 일주일 이내 개별 통보.",
      "spec_basis": "2027년도 원양건축 신입사원 공채 공고(자사 홈페이지 idx=32)",
      "source_urls": [
        {
          "label": "원양건축 2027년도 신입사원 공채(공식)",
          "url": "http://www.wonyang.net/_about_view.php?bo_table=notice&idx=32"
        },
        {
          "label": "원양건축 공지사항 목록",
          "url": "http://www.wonyang.net/_about_list1.php"
        }
      ]
    },
    {
      "id": "usun",
      "name": "(주)유선엔지니어링건축사사무소",
      "short_name": "유선엔지니어링",
      "aliases": [
        "유선",
        "유선엔지니어링",
        "USUN"
      ],
      "scale": "대형",
      "homepage_url": "https://www.usun.co.kr",
      "notice_title": "유선 2026년 신입사원 모집공고",
      "notice_year": "2026년도 공채 (2025년 9월 접수) — 2027년도 공고 미확인",
      "notice_period": "2025-09-15 ~ 2025-09-30",
      "notice_2026_url": "https://www.usun.co.kr/",
      "notice_link_type": "direct_official",
      "notice_status": "자사 홈페이지 RECRUIT 영역에서 열람 가능 · 마감(2025-09-30) · 2026년도 공고가 최신이며 2027년도 신입 공고는 2026-12-19 기준 미확인.",
      "official_notice_url": "https://www.usun.co.kr/",
      "career_home_url": "https://www.usun.co.kr/",
      "recruit_season": "9월 중순~하순 (2025-09-15~09-30 확인) — 매년 9월 공채",
      "stages": [
        "1차 전형: 서류 전형 및 포트폴리오 심사",
        "2차 전형: 제출 포트폴리오 발표 및 면접",
        "최종 합격 (1차 합격자 10월 17일 개별 통보 예정)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "미명시 (A4 Size, PDF, 30MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "A4 Size PDF",
      "max_size_mb": 30,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — recruit2026@usun.co.kr (2026년도 공고 기준)",
      "required_docs": [
        "입사지원서(당사 양식 — 홈페이지에서 다운로드)",
        "포트폴리오(A4 Size, PDF, 30MB 이하, 우측 상단 개인/공동 표기 필수)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "개인 또는 공동 여부를 포트폴리오 우측 상단에 표기 필수(공모전 작품 포함 공동작품에 동일 적용). 공모전 전용 수록 제한·역할 표기 규정은 명시되지 않음.",
      "checklist": [
        "포트폴리오 A4 Size PDF·30MB 이하, 우측 상단 개인/공동 표기 필수",
        "입사지원서는 당사 양식 다운로드 후 작성",
        "이메일 recruit2026@usun.co.kr 제출(2026년도 공고 기준)",
        "1차 서류·포트폴리오 심사 → 2차 포트폴리오 발표 및 면접",
        "2027년도 신입 공고는 미확인 — 매년 9월 공채이므로 2027년 9월 전후 공식 홈페이지 확인"
      ],
      "notes": "2026-12-19 기준 2027년도 신입사원 공고는 확인되지 않아 2026년도 공고(2025-09-15~09-30)를 최신으로 수록. 모집부문 건축설계(전문연구요원 지원가능). 2025년 말 사원수 251명(캐치). 2027년도 공고가 나오면 규격이 바뀔 수 있음.",
      "spec_basis": "2026년도 신입사원 모집공고(자사 홈페이지 RECRUIT) — 2027년도 공고 미확인",
      "source_urls": [
        {
          "label": "유선엔지니어링 공식 홈페이지(RECRUIT)",
          "url": "https://www.usun.co.kr/"
        },
        {
          "label": "캐치 기업정보(사원수 251명)",
          "url": "https://www.catch.co.kr/Comp/CompSummary/128618"
        }
      ]
    },
    {
      "id": "jtm",
      "name": "제이티엠종합건축사사무소",
      "short_name": "제이티엠",
      "aliases": [
        "제이티엠",
        "JTM",
        "jtmarchi"
      ],
      "scale": "중견",
      "homepage_url": "http://www.jtmarchi.com",
      "notice_title": "2027년 제이티엠건축 신입 경력 공개채용",
      "notice_year": "2027년도 공채 (2026년 11월 접수)",
      "notice_period": "2026-11-09 ~ 2026-11-20",
      "notice_2026_url": "https://www.jobkorea.co.kr/Recruit/GI_Read/50326578",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 마감(2026-11-20) · 잡코리아 채용공고에서 열람 가능(자사 홈페이지 개별 공고 게시는 기간 종료).",
      "official_notice_url": "http://www.jtmarchi.com",
      "career_home_url": "http://www.jtmarchi.com",
      "recruit_season": "11월 중순 (2026-11-09~11-20 확인) — 하반기 공채",
      "stages": [
        "접수 (2026-11-09~11-20)",
        "서류심사 (2026-11-23~11-26, 합격자 발표 2026-11-27)",
        "면접 및 실기전형 (2026-12-02 — 실기는 신입만)",
        "최종 합격자 발표 (2026-12-04)"
      ],
      "portfolio_required": true,
      "max_pages": 10,
      "page_label": "PDF 10매 이내",
      "page_bucket": "6~10p",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "PDF",
      "cover_rule": "미명시",
      "filename_rule": "제출 파일명 '지원분야_성명.pdf' — 입사지원서·제출서류를 하나의 PDF로 취합 / 이메일 제목 '2027 공개채용 지원_지원분야_성명'",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — jtm2012@jtmarchi.com (이메일 제목 '2027 공개채용 지원_지원분야_성명', 입사지원서·제출서류를 하나의 PDF로 취합해 제출)",
      "required_docs": [
        "입사지원서(자사 양식 — 홈페이지 www.jtmarchi.com에서 설계신입 양식 다운로드)",
        "포트폴리오(PDF 10매 이내)",
        "졸업(예정)증명서",
        "성적증명서",
        "공모전 수상 증빙자료(해당자)",
        "건설기술인 경력증명서(경력 지원자)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (CM 경력 지원자는 건축기사 자격증 필수)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "지원자격은 4년제 이상 대학 건축 관련 학과 졸업(예정)자·건축 관련 석·박사 취득(예정)자로 공모전 수상 요건 없음. '공모전 수상 증빙자료(해당자에 한함)'를 제출서류에 포함.",
      "portfolio_competition_rule": "미명시 (포트폴리오 PDF 10매 이내 — 공모전 작품 수록·역할 표기 규정 없음; 공모전 수상 증빙은 해당자에 한해 별도 제출)",
      "checklist": [
        "포트폴리오 PDF 10매 이내 — 입사지원서·제출서류와 합쳐 하나의 PDF로 제출",
        "이메일 제목 '2027 공개채용 지원_지원분야_성명', 파일명 '지원분야_성명.pdf'",
        "이메일 jtm2012@jtmarchi.com 접수(2026-11-09~11-20)",
        "서류심사(11/23~26) → 발표(11/27) → 면접·실기(12/2, 실기는 신입만) → 최종 발표(12/4)",
        "입사지원서는 자사 홈페이지 양식 사용, 정규직(수습 3개월), 근무지 서울 영등포구 당산동"
      ],
      "notes": "모집분야는 건축계획 및 설계(신입·경력)와 건설사업관리(CM, 경력). 신입 지원자는 면접과 함께 실기전형을 실시. 근무지 서울 영등포구 선유동2로 64 당산역2차 SK V1타워 18층. 2025년 사원수 150명·매출 125억원(잡코리아 기업정보).",
      "spec_basis": "2027년 제이티엠 건축 공개채용 공고문(고려대·경남대 등 게시) + 잡코리아 공고(50326578)",
      "source_urls": [
        {
          "label": "잡코리아 2027년 제이티엠건축 신입 경력 공개채용",
          "url": "https://www.jobkorea.co.kr/Recruit/GI_Read/50326578"
        },
        {
          "label": "고려대 건축학과 2027년 제이티엠 건축 공개채용 안내",
          "url": "https://archi.korea.ac.kr/notices/event_view.html?no=1000&page=1"
        },
        {
          "label": "제이티엠 공식 홈페이지",
          "url": "http://www.jtmarchi.com"
        }
      ]
    },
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
      "id": "kangnam",
      "name": "(주)강남종합건축사사무소",
      "short_name": "강남종합건축",
      "aliases": [
        "강남",
        "강남건축",
        "강남종합건축",
        "KANGNAM"
      ],
      "scale": "중견",
      "homepage_url": "https://www.knarch.co.kr",
      "notice_title": "㈜강남종합건축사사무소 2027년도 공개채용 안내",
      "notice_year": "2027년도 공채 (2026년 10월 접수)",
      "notice_period": "2026-10-19 13:00 ~ 2026-10-30 18:00",
      "notice_2026_url": "https://www.knarch.co.kr/bbs/board.php?tbl=bbs34",
      "notice_link_type": "direct_official",
      "notice_status": "직링크 확인 · 마감(2026-10-30 18:00) · 자사 홈페이지 RECRUIT 게시판에서 열람 가능(게시글 9번, 2026-10-19).",
      "official_notice_url": "https://www.knarch.co.kr/bbs/board.php?tbl=bbs34",
      "career_home_url": "https://www.knarch.co.kr/bbs/board.php?tbl=bbs34",
      "recruit_season": "10월 중하순 (2026-10-19~10-30 확인) — 매년 10월 하순 공채",
      "stages": [
        "서류전형",
        "실기 및 면접",
        "최종 합격"
      ],
      "portfolio_required": true,
      "portfolio_required_note": "제출서류에 '포트폴리오' 포함 — 세부 규격은 포스터·공고문에 미명시",
      "max_pages": null,
      "page_label": "미명시 (제출서류: 입사지원서·포트폴리오·각종 증명서)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": null,
      "dpi_min": null,
      "file_format": "미명시",
      "cover_rule": "미명시",
      "filename_rule": "미명시",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "이메일",
      "submit_method": "이메일 접수 — kangnam@knarch.co.kr / 문의 02-511-7424 (공고문 및 입사지원서는 홈페이지 RECRUIT 게시판에서 확인)",
      "required_docs": [
        "입사지원서(자사 양식 — 홈페이지 RECRUIT 게시판)",
        "포트폴리오",
        "각종 증명서"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "2027 공고문·포스터에 공모전 수상 관련 지원자격·우대 문구 없음(지원자격: 건축 관련 전공 졸업예정자 및 졸업자).",
      "portfolio_competition_rule": "미명시 (공고문·포스터에 포트폴리오 세부 규격 및 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "지원자격: 건축 관련 전공 졸업예정자 및 졸업자",
        "제출서류: 입사지원서·포트폴리오·각종 증명서 (세부 규격은 공고문 미명시)",
        "접수: 2026-10-19 13:00 ~ 10-30 18:00, 이메일 kangnam@knarch.co.kr",
        "전형: 서류전형 → 실기 및 면접 → 최종합격 (1차 발표 11/10, 2차 실기평가 안내 11/10, 최종합격 발표 11/20)",
        "공고문·입사지원서 양식은 자사 홈페이지 RECRUIT 게시판에서 다운로드"
      ],
      "notes": "2027 공채는 모집분야 건축설계 / 건설사업관리. 2026-10-19 자사 홈페이지 게시, 서류 접수는 10/19 13:00~10/30 18:00. 1차 합격자 발표 2026-11-10, 2차 실기평가 안내 2026-11-10, 최종 합격자 발표 2026-11-20(게시판 기준). 포스터에는 포트폴리오 규격이 없어 공고문 PDF 확인이 필요하나 2026-12-19 기준 검색 발췌로는 확인 불가. 2025년 매출 122.6억원·사원수 38~58명(인크루트·주택폴리오).",
      "spec_basis": "2027년도 공개채용 안내(자사 게시판) + 2027 공고 포스터(JPG, 이미지 확인)",
      "source_urls": [
        {
          "label": "강남종합건축사사무소 RECRUIT 게시판(2027 공고)",
          "url": "https://www.knarch.co.kr/bbs/board.php?tbl=bbs34"
        },
        {
          "label": "인하대 건축학부 2027년 공개채용 공고 게시",
          "url": "https://arch.inha.ac.kr/bbs/arch/548/193568/artclView.do"
        },
        {
          "label": "2027년도 공개채용 공고문 PDF(홍익대 게시)",
          "url": "https://hiarc.hongik.ac.kr/bbs/board.php?bo_table=notice&wr_id=768"
        }
      ]
    },
    {
      "id": "egaplan",
      "name": "(주)이가플랜건축사사무소",
      "short_name": "이가플랜",
      "aliases": [
        "이가플랜",
        "EGAPLAN",
        "egaplan"
      ],
      "scale": "중견",
      "homepage_url": "http://egaplan.com",
      "notice_title": "2027 이가플랜 신입(인턴)사원 채용공고",
      "notice_year": "2027년도 공채 (2026년 12월 접수)",
      "notice_period": "2026-12-14 ~ 2026-12-30",
      "notice_2026_url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MTM%3D&key=&page=1",
      "notice_link_type": "direct_mirror",
      "notice_status": "직링크 확인 · 접수 중(2026-12-30 마감) · 월간 SPACE 채용공고(채용포털 미러)에서 열람 가능.",
      "official_notice_url": "http://egaplan.com",
      "career_home_url": "http://egaplan.com",
      "recruit_season": "12월 중순~하순 (2026-12-14~12-30 확인) — 연말 신입(인턴) 채용, 2027-02-01 입사",
      "stages": [
        "1차 서류전형 (2026-12-14~12-30)",
        "2차 실무 및 대표자 면접 (2027-01-07)",
        "최종 합격자 공고 (2027-01-12)",
        "입사 (2027-02-01 예정)"
      ],
      "portfolio_required": true,
      "max_pages": null,
      "page_label": "자유양식 (규격·페이지 제한 미명시, 50MB 이하)",
      "page_bucket": "제한 없음/미명시",
      "orientation": "미명시",
      "orientation_note": "공고문 미명시",
      "max_size_mb": 50,
      "dpi_min": null,
      "file_format": "미명시 (자유양식, 디지털 파일 이메일 접수)",
      "cover_rule": "미명시",
      "filename_rule": "모든 제출서류를 '신입사원지원_이름.ZIP'으로 압축, 메일 제목 '[신입사원지원-이름]'",
      "blind_eval": null,
      "team_work_rule": "미명시",
      "has_pt_or_2nd_step": true,
      "submit_channel": "온라인+2차 지참",
      "submit_method": "이메일 접수 — egaplan1999@egaplan.com (메일 제목 '[신입사원지원-이름]', 모든 서류 ZIP 압축). 포트폴리오 원본은 2차 실무 및 대표자 면접일(2027-01-07)에 지참",
      "required_docs": [
        "입사지원서 1부(이력서·자기소개서, 사진 포함 — 자유양식)",
        "포트폴리오(자유양식, 50MB 이하, 2차 면접일 원본 지참)",
        "졸업예정증명서",
        "성적증명서",
        "기타 수상·자격증 등 증빙자료(사본가능)"
      ],
      "language_score": "미명시",
      "language_requirement_level": "미명시",
      "certifications": "미명시 (기타 수상·자격증 증빙자료 사본 제출)",
      "certification_requirement_level": "미명시",
      "competition_eligibility": "미명시",
      "competition_rule_detail": "공고문에 공모전 수상 관련 지원자격·우대 문구 없음.",
      "portfolio_competition_rule": "미명시 (포트폴리오 자유양식·50MB 이하 — 공모전 작품 수록·역할 표기 규정 없음)",
      "checklist": [
        "포트폴리오 자유양식·50MB 이하 — 원본은 2차 면접일(2027-01-07) 지참",
        "모든 서류 '신입사원지원_이름.ZIP' 압축, 메일 제목 '[신입사원지원-이름]'",
        "이메일 egaplan1999@egaplan.com 접수(2026-12-14~12-30)",
        "지원자격: 국내외 4년제 이상 대학 건축 관련학과 졸업자/2027년 2월 졸업예정자",
        "일정: 1차 12/14~30 → 2차 면접 2027-01-07 → 최종 발표 2027-01-12 → 입사 2027-02-01"
      ],
      "notes": "인턴 기간 후 정규직 전환(입사 예정일 2027-02-01). 사무소 설립 1999년, 서울 송파구 문정동 테라타워2 A동 301~304호. 문의 070-4015-2640. 2027년 공고는 월간 SPACE·OPENINGS에 게재됨.",
      "spec_basis": "2027 이가플랜 신입(인턴)사원 채용공고(월간 SPACE 게재) + OPENINGS 동일 공고",
      "source_urls": [
        {
          "label": "월간 SPACE 2027 이가플랜 신입(인턴)사원 채용공고",
          "url": "https://vmspace.com/job/job_view.html?base_seq=MTM5MTM%3D&key=&page=1"
        },
        {
          "label": "OPENINGS 이가플랜 채용공고",
          "url": "https://openings.kr/jobs/680"
        },
        {
          "label": "이가플랜 공식 홈페이지",
          "url": "http://egaplan.com/"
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
    }
  ]
};
