// 포트폴리오 데모용 firebase.js
// 실제 사이트(팀 저장소)의 firebase.js 대신 쓰는 가짜 모듈입니다.
// 로그인 없이 설문을 체험할 수 있게 하고, 추천에는 예시 사용자 데이터를 보여줍니다.

export async function requireLogin() { return { uid: "demo-user" }; }
export async function saveSurvey() { return true; }          // 데모에서는 저장하지 않음
export async function loadMySurvey() { return null; }

// 예시 사용자 (실제 사람 아님). 25문항 답(1~6)과 생활 정보
const fill = (pattern) => Object.fromEntries(Array.from({ length: 25 }, (_, i) => [i, pattern[i % pattern.length]]));
const SAMPLE = [
  { uid: "sample-1", name: "예시 사용자 A", answers: fill([5, 5, 4, 2, 2]), info: { smoke: "비흡연", snore: "없음", temp: "보통", food: "환기하면 괜찮음" } },
  { uid: "sample-2", name: "예시 사용자 B", answers: fill([2, 3, 5, 5, 4]), info: { smoke: "비흡연", snore: "조금 있음", temp: "시원하게", food: "괜찮음" } },
  { uid: "sample-3", name: "예시 사용자 C", answers: fill([4, 2, 2, 5, 3]), info: { smoke: "비흡연", snore: "없음", temp: "따뜻하게", food: "싫음" } },
  { uid: "sample-4", name: "예시 사용자 D", answers: fill([3, 4, 3, 3, 5]), info: { smoke: "흡연", snore: "있음", temp: "보통", food: "괜찮음" } },
];
// 내가 고른 생활관에 예시 사용자들이 있는 것처럼 보여줌
export async function listSurveys(dorm) { return SAMPLE.map(p => ({ ...p, info: { dorm, ...p.info } })); }
