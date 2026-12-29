/**
 * ★ 한양 UBF 홈페이지 내용 설정 파일 (site-data.js)
 * HTML을 직접 건드리지 않고, 아래 따옴표("") 안의 내용만 채우시면 사이트에 자동 반영됩니다.
 * 아직 정해지지 않은 칸은 비워 두시거나 placeholder 문구 그대로 두셔도 화면이 깨지지 않습니다.
 */

window.SITE_DATA = {
  // 1. 기본 정보
  churchName: "한양 UBF",
  churchSubtitle: "대학생성경읽기선교회 (University Bible Fellowship)",
  badgeText: "한양대역 2번 출구 · 한양 UBF에 오신 것을 환영합니다",
  heroTitleLine1: "일상에 쉼과 의미를",
  heroTitleLine2: "더하는 캠퍼스 공동체",
  heroDesc: "한양대학교 캠퍼스 곁에서 매주 주일 함께 예배드리고,\n대학생과 직장인, 가정이 삶을 나누는 열린 공동체입니다.",

  // 2. 외부 링크 (비워두면 안내 창으로 열립니다)
  links: {
    dailyBreadUrl: "",     // 예: "https://bs.ubf.kr/dailybread/dailybread.php"
    kakaoMapUrl: "",       // 예: "https://map.kakao.com/..."
    openChatUrl: "",       // 예: "https://open.kakao.com/..."
    formEndpoint: ""       // 무료 폼 연동 시 Formspree URL (예: "https://formspree.io/f/xxxxxx")
  },

  // 2-1. 무료 Q&A 게시판 DB 연결 (Supabase - 무료 플랜)
  // 아래 두 값을 채우면 실제 DB 저장 + 관리자 로그인·답변 기능이 켜집니다.
  supabase: {
    url: "https://czgoyizbpzmnizvpuiae.supabase.co",
    anonKey: "sb_publishable_2wlXAovkh_a5TdO0O9eJNA_L9Q81Ufu"
  },

  // 3. 예배 및 모임 안내 (최대 4칸 추천, 추가/삭제 가능)
  worshipSchedules: [
    { name: "안디옥 예배", time: "주일 오전 10:45", place: "지하예배홀" },
    { name: "셋집 예배", time: "주일 오전 10:45", place: "2층홀" },
    { name: "청년학생회 소감모임", time: "금요일 오후 6:30", place: "지하예배홀" },
    { name: "새벽기도", time: "월–금·주일 오전 5:30", place: "지하예배홀" }
  ],


  // 6. 이번 주 교회 소식 (목록 클릭 시 상세 창 표시)
  newsItems: [
    {
      id: "n1",
      date: "MM.DD",
      tag: "예배",
      title: "공지 제목을 입력해 주세요 (1)",
      body: "상세 안내 내용을 이곳에 입력해 주세요.",
      meta: "대상: 입력"
    },
    {
      id: "n2",
      date: "MM.DD",
      tag: "나눔",
      title: "공지 제목을 입력해 주세요 (2)",
      body: "상세 안내 내용을 이곳에 입력해 주세요.",
      meta: "장소: 입력"
    },
    {
      id: "n3",
      date: "MM.DD",
      tag: "캠퍼스",
      title: "공지 제목을 입력해 주세요 (3)",
      body: "상세 안내 내용을 이곳에 입력해 주세요.",
      meta: "문의: 입력"
    },
    {
      id: "n4",
      date: "MM.DD",
      tag: "봉사",
      title: "공지 제목을 입력해 주세요 (4)",
      body: "상세 안내 내용을 이곳에 입력해 주세요.",
      meta: "주관: 입력"
    }
  ],

  // 7. 이번 주 주보 (bulletins 폴더에 PDF를 넣고 pdfPath에 파일명을 적으면 다운로드 버튼 활성화)
  bulletin: {
    dateTitle: "날짜 입력 주일 주보",
    subtitle: "예배 순서, 광고 사항, 이번 주 기도 제목",
    pdfPath: "", // 예: "bulletins/weekly.pdf"
    order: [
      { item: "경배와 찬양", who: "담당 입력" },
      { item: "대표 기도", who: "담당 입력" },
      { item: "말씀 선포", who: "본문 입력" },
      { item: "공동체 소식", who: "담당 입력" }
    ],
    notice: "이번 주 광고 및 안내 사항을 입력해 주세요."
  },

  // 8. 나눔과 사역 (3단 카드)
  communities: [
    {
      id: "group",
      image: "assets/group.jpg",
      badge: "소그룹 · 성경공부",
      title: "일대일 및 소그룹 나눔",
      shortDesc: "부담 없는 차 한 잔과 함께 삶의 고민을 나누고, 성경 말씀을 차근차근 읽어가는 모임입니다.",
      fullDesc: "모임 소개, 진행 방식, 참여 대상 등을 입력해 주세요.",
      meta: "모임 시간: 입력"
    },
    {
      id: "nextgen",
      image: "assets/nextgen.jpg",
      badge: "다음세대 · JBF",
      title: "어린이·청소년 공동체",
      shortDesc: "아이들과 청소년이 따뜻한 사랑 안에서 바른 가치관과 건강한 우정을 키워가도록 돕습니다.",
      fullDesc: "부서 소개, 연령대, 예배 시간 등을 입력해 주세요.",
      meta: "모임 시간: 입력"
    },
    {
      id: "outreach",
      image: "assets/outreach.jpg",
      badge: "캠퍼스 · 이웃 섬김",
      title: "지역 나눔과 세계선교",
      shortDesc: "한양대 캠퍼스와 성동구 지역 이웃을 섬기며, 세계 곳곳의 선교 동역자들과 소식을 나눕니다.",
      fullDesc: "캠퍼스 사역, 지역 봉사, 세계선교 소식을 입력해 주세요.",
      meta: "참여 문의: 입력"
    }
  ],

  // 9. 오시는 길 및 연락처
  location: {
    headline: "서울 성동구 살곶이8길 16(행당동)",
    subline: "한양 UBF 센터",
    fullAddress: "04764 서울특별시 성동구 살곶이8길 16(행당동)",
    parking: "주차 가능 여부 및 인근 공영주차장 안내 입력",
    contact: "john@hyubf.org",

    subways: [
      { line: "2호선", color: "#00A84D", textColor: "#FFFFFF", station: "한양대역", note: "출구·도보 시간 입력" },
      { line: "왕십리", color: "#FABE00", textColor: "#1C1F2E", station: "왕십리역", note: "2·5·수인분당·경의중앙선" }
    ]
  },

  // 10. 푸터
  footerNote: "서울특별시 성동구 한양대학교 인근 · 실제 운영 정보는 site-data.js 파일에서 언제든 수정할 수 있습니다.",
  copyright: "© 2026 한양 UBF. All rights reserved."
};
