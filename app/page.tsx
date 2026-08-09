"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [toast, setToast] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.14 }
    );
    nodes.forEach((node) => observer.observe(node));

    const onScroll = () => document.documentElement.style.setProperty("--scroll-y", `${window.scrollY}px`);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, []);

  const addToCart = () => {
    setToast(true);
    window.setTimeout(() => setToast(false), 2400);
  };

  return (
    <main id="top">
      <header className="film-nav">
        <a className="film-logo" href="#top">ALOE SOOM</a>
        <nav className={menu ? "film-links open" : "film-links"} aria-label="주요 메뉴">
          <a href="#moments" onClick={() => setMenu(false)}>OUR MOMENTS</a>
          <a href="#inside" onClick={() => setMenu(false)}>INSIDE ALOE</a>
          <a href="#voices" onClick={() => setMenu(false)}>VOICES</a>
        </nav>
        <button className="film-buy" onClick={addToCart}>SHOP NOW</button>
        <button className="film-menu" onClick={() => setMenu(!menu)} aria-label="메뉴 열기" aria-expanded={menu}>{menu ? "닫기" : "메뉴"}</button>
      </header>

      <section className="film-hero">
        <img className="hero-film-image" src="./images/aloe-lifestyle-mist.png" alt="햇살 아래에서 알로에 미스트를 뿌리는 여성" />
        <div className="hero-shade" />
        <div className="hero-film-copy" data-reveal>
          <span>ALOE SOOM DAILY COOLING MIST</span>
          <h1>피부가 숨 쉬는<br />가장 시원한 순간</h1>
          <p>열 오른 피부에 안개처럼 가볍게 내려앉는 제주 알로에 수분 진정</p>
          <button onClick={addToCart}>알로에 미스트 만나보기 <b>→</b></button>
        </div>
        <div className="hero-caption"><span>01</span><p>MORNING RESET<br />SEOUL, 08:24 AM</p></div>
        <a className="film-scroll" href="#moments"><span>천천히 내려보세요</span><i>↓</i></a>
      </section>

      <div className="motion-ribbon" aria-hidden="true"><div>FINE MIST · FRESH ALOE · COOL DOWN · BREATHE AGAIN · FINE MIST · FRESH ALOE · COOL DOWN · BREATHE AGAIN ·</div></div>

      <section className="film-intro" id="moments">
        <div className="intro-number">01</div>
        <div className="intro-film-copy" data-reveal><span>YOUR EVERYDAY RESET</span><h2>하루 사이사이,<br />피부에게 건네는 짧은 쉼.</h2><p>뜨거운 햇빛 아래에서도, 건조한 방 안에서도.<br />피부가 먼저 찾는 순간 가볍게 뿌려 주세요.</p></div>
        <div className="floating-word">BREATHE</div>
      </section>

      <section className="photo-mosaic">
        <figure className="mosaic-a" data-reveal><div className="image-shell"><img src="./images/aloe-sun-calm.png" alt="야외에서 피부를 진정시키는 여성" /></div><figcaption><span>AFTER SUN</span><p>햇빛에 달아오른 오후</p></figcaption></figure>
        <figure className="mosaic-b" data-reveal><div className="image-shell"><img src="./images/aloe-macro.png" alt="맑은 물과 생알로에 젤의 매크로 이미지" /></div><figcaption><span>FRESH ALOE</span><p>수분을 머금은 알로에</p></figcaption></figure>
        <figure className="mosaic-c" data-reveal><div className="image-shell"><img src="./images/aloe-vanity.png" alt="아침 욕실 선반 위 알로에 미스트" /></div><figcaption><span>FIRST STEP</span><p>세안 직후 첫 수분</p></figcaption></figure>
      </section>

      <section className="sticky-story">
        <div className="sticky-message">
          <span>02 / MADE TO MIST</span>
          <h2>손대지 않고,<br />안개처럼<br />가볍게.</h2>
          <p>초미세 분사로 메이크업 위에도 고르게.<br />향과 끈적임은 덜고 산뜻한 수분만 남겼습니다.</p>
          <div className="story-stats"><div><b>72%</b><span>제주 알로에잎수</span></div><div><b>0.08mm</b><span>평균 분사 입자*</span></div></div>
        </div>
        <div className="story-frames">
          <figure data-reveal><img src="./images/aloe-mist-hero.png" alt="물 위에 놓인 알로에 수딩 미스트 제품" /><figcaption>COOLING OBJECT · 100 ml</figcaption></figure>
          <figure data-reveal><img src="./images/aloe-lifestyle-mist.png" alt="미세한 안개 분사를 사용하는 모습" /><figcaption>ONE SPRAY, A CLEAR PAUSE</figcaption></figure>
          <figure data-reveal><img src="./images/aloe-vanity.png" alt="일상 속 알로에 미스트 제품" /><figcaption>KEEP IT CLOSE, EVERY DAY</figcaption></figure>
        </div>
      </section>

      <section className="macro-break" id="inside">
        <img src="./images/aloe-macro.png" alt="알로에 젤과 미세한 수분 안개" />
        <div className="macro-overlay" />
        <div className="mist-particles" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="macro-copy" data-reveal><span>INSIDE EVERY DROP</span><h2>알로에의 맑은 수분을<br />피부 가까이.</h2><p>알로에잎수 72% · 판테놀 · 엑토인</p></div>
      </section>

      <section className="day-scenes">
        <div className="day-title" data-reveal><span>03 / FROM AM TO PM</span><h2>피부가 원하는 순간은<br />하루에도 여러 번 찾아옵니다.</h2></div>
        <article className="scene scene-left" data-reveal><img src="./images/aloe-vanity.png" alt="아침 세안 후 사용하는 알로에 미스트" /><div><span>08:10 AM</span><h3>세안 직후,<br />수분이 달아나기 전에</h3></div></article>
        <article className="scene scene-right" data-reveal><img src="./images/aloe-sun-calm.png" alt="햇빛을 받은 피부에 진정이 필요한 순간" /><div><span>03:40 PM</span><h3>뜨거운 오후,<br />피부 온도가 신경 쓰일 때</h3></div></article>
        <article className="scene scene-wide" data-reveal><img src="./images/aloe-lifestyle-mist.png" alt="하루 중 미스트로 피부를 리프레시하는 모습" /><div><span>ANYTIME</span><h3>눈을 감고 세 번,<br />다시 맑아지는 기분</h3></div></article>
      </section>

      <section className="voice-film" id="voices">
        <div className="voice-title"><span>04 / REAL VOICES</span><h2>사용한 순간보다<br />다시 찾는 순간이 더 솔직하니까.</h2><div><b>4.9</b><p>★★★★★<br /><small>1,284 REVIEWS</small></p></div></div>
        <div className="voice-track">
          <div className="voice-card"><span>“</span><p>입자가 정말 고와서 메이크업 위에도 부담 없어요. 오후마다 책상에서 꺼내 쓰고 있어요.</p><small>민감성 · 김소*</small></div>
          <div className="voice-card"><span>“</span><p>외출 후 얼굴이 달아오를 때 뿌리면 공기가 바뀐 것처럼 산뜻해져요.</p><small>복합성 · 박지*</small></div>
          <div className="voice-card"><span>“</span><p>향이 거의 없고 끈적이지 않아 세안 직후 첫 단계로 매일 사용합니다.</p><small>건성 · 이하*</small></div>
          <div className="voice-card"><span>“</span><p>가방에 넣기 좋은 크기라 운동 후에도 꼭 챙겨요. 피부가 편안해지는 느낌이에요.</p><small>중성 · 최윤*</small></div>
        </div>
      </section>

      <section className="campaign-end">
        <img src="./images/aloe-mist-hero.png" alt="알로에 수딩 페이셜 미스트 캠페인 제품 이미지" />
        <div className="end-shade" />
        <div className="end-copy" data-reveal><span>ALOE SOOM · 100 ml</span><h2>피부가 쉬고 싶은<br />모든 순간에.</h2><div className="end-price"><s>24,000원</s><b>19,800원</b><i>18%</i></div><button onClick={addToCart}>지금 구매하기 <b>→</b></button><small>회원 가입 시 무료배송 · 첫 구매 10% 추가 할인</small></div>
      </section>

      <footer className="film-footer"><a href="#top">ALOE SOOM</a><p>COOL YOUR SKIN.<br />KEEP YOUR RHYTHM.</p><div><a href="#top">Instagram</a><a href="#voices">Reviews</a><a href="#inside">Ingredients</a></div><small>© 2026 ALOE SOOM · * 수치와 후기는 브랜드 콘셉트 시연을 위한 예시입니다.</small></footer>

      <div className={toast ? "film-toast show" : "film-toast"} role="status"><span>✓</span><div><b>장바구니에 담았어요</b><small>알로에 수딩 페이셜 미스트 · 1개</small></div></div>
      <button className="film-mobile-buy" onClick={addToCart}><span><small>FIRST ORDER</small><b>19,800원</b></span><strong>구매하기 →</strong></button>
    </main>
  );
}
