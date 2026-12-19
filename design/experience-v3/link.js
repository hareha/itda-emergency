// 비상용 사본: 벽의 액자 실시간 연결(Supabase)은 쓰지 않는다 — 같은 모양의 빈 연결만 두고 '액자로 보내기'는 숨김
export const room = () => new URLSearchParams(location.search).get('room') || 'c4';
export function joinRoom() {
  const hide = () => ['#toFrame', '#frameSt'].forEach((s) => { const e = document.querySelector(s); if (e) e.style.display = 'none'; });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hide); else hide();
  setTimeout(hide, 0);
  return { send: async () => 'offline', sendBig: async () => 'offline', ready: Promise.resolve(null), close() {} };
}
