// Direction 2 — Warm & Celebratory
// Vibrant logo palette: indigo, sun, vermillion, leaf, cream.
// Big color blocks. Geometric sans. Community-festival feel.

(function () {
  const D = window.NACHRG_DATA;

  function Layout({ page, content }) {
    const navItem = (key, label) =>
      `<a class="nav__link ${page === key || (key === "articles" && page === "article") ? "is-active" : ""}" href="#${key}">${label}</a>`;
    return `
      <a class="skip" href="#main">Skip to content</a>
      <header class="bar">
        <div class="bar__inner container">
          <a class="brand" href="#home">
            <span class="brand__disc"><img src="../assets/logo.jpeg" alt="" /></span>
            <span class="brand__words">
              <span class="brand__name">NACHRG</span>
              <span class="brand__tag">Newham · African Caribbean · Heritage</span>
            </span>
          </a>
          <nav class="nav">
            ${navItem("about","About")}
            ${navItem("future","Events")}
            ${navItem("past","Past")}
            ${navItem("articles","Articles")}
            ${navItem("resources","Resources")}
            ${navItem("membership","Join")}
            ${navItem("contact","Contact")}
          </nav>
          <a class="pill pill--sun" href="#membership">Join us</a>
        </div>
      </header>
      <main id="main">${content}</main>
      <footer class="foot">
        <div class="container foot__grid">
          <div class="foot__brand">
            <div class="foot__bird" aria-hidden="true">
              <img src="../assets/logo.jpeg" alt="" />
            </div>
            <div class="foot__name">${D.org.short}</div>
            <p>${D.org.name}</p>
            <p class="foot__motto">${D.org.motto}.</p>
          </div>
          <div>
            <div class="foot__h">Visit</div>
            <p>${D.org.address.venue}<br/>${D.org.address.street}<br/>${D.org.address.city} ${D.org.address.postcode}</p>
          </div>
          <div>
            <div class="foot__h">Reach us</div>
            <p>
              <a href="mailto:${D.org.email}">${D.org.email}</a><br/>
              FB · ${D.org.facebook}<br/>
              X · ${D.org.twitter}
            </p>
          </div>
          <div>
            <div class="foot__h">Newsletter</div>
            <form data-form="newsletter" class="foot__form">
              <input type="email" required placeholder="Your email" />
              <button type="submit">Sign up</button>
              <p class="form__success" data-form-success hidden>Subscribed. Welcome!</p>
            </form>
          </div>
        </div>
        <div class="foot__strip">
          <span>${D.org.tagline}</span>
          <span>© ${new Date().getFullYear()} NACHRG</span>
        </div>
      </footer>
    `;
  }

  const PageHead = (k,t,l, mod="") => `
    <section class="ph ph--${mod}">
      <div class="container">
        <span class="kicker">${k}</span>
        <h1 class="ph__title">${t}</h1>
        ${l ? `<p class="ph__lede">${l}</p>` : ""}
      </div>
    </section>`;

  function eventCard(ev, i) {
    const swatches = ["indigo","sun","vermillion","leaf"];
    const c = swatches[i % swatches.length];
    return `
      <article class="ev ev--${c}">
        <div class="ev__date">
          <div class="ev__day">${ev.date.day}</div>
          <div class="ev__month">${ev.date.month}</div>
        </div>
        <div class="ev__body">
          <span class="chip chip--${c}">${ev.kind}</span>
          <h3 class="ev__title">${ev.title}</h3>
          <p class="ev__blurb">${ev.blurb}</p>
          <dl class="ev__meta">
            <dt>Led by</dt><dd>${ev.lead}</dd>
            <dt>When</dt><dd>${ev.time}</dd>
            <dt>Where</dt><dd>${ev.venue}</dd>
          </dl>
          <a class="pill pill--ink" href="#membership">Reserve a place</a>
        </div>
      </article>
    `;
  }

  // ---------- Home ----------
  const home = () => `
    <section class="splash">
      <div class="splash__glyphs" aria-hidden="true">
        <span class="g g--1">✺</span>
        <span class="g g--2">◆</span>
        <span class="g g--3">●</span>
        <span class="g g--4">▲</span>
      </div>
      <div class="container splash__inner">
        <span class="kicker kicker--cream">Newham · East London · Est. 2023</span>
        <h1 class="splash__title">
          <span class="splash__line splash__line--1">New stories.</span>
          <span class="splash__line splash__line--2">Shared heritage.</span>
          <span class="splash__line splash__line--3">Lasting legacies.</span>
        </h1>
        <p class="splash__lede">${D.mission}</p>
        <div class="splash__cta">
          <a class="pill pill--sun pill--lg" href="#future">This summer's events</a>
          <a class="pill pill--ghost pill--lg" href="#about">Meet the group →</a>
        </div>
      </div>
      <div class="splash__band" aria-hidden="true">
        <span>NEW STORIES</span><span>·</span>
        <span>SHARED HERITAGE</span><span>·</span>
        <span>LASTING LEGACIES</span><span>·</span>
        <span>NEW STORIES</span><span>·</span>
        <span>SHARED HERITAGE</span><span>·</span>
        <span>LASTING LEGACIES</span>
      </div>
    </section>

    <section class="campaign-block">
      <div class="container campaign-block__grid">
        <div class="campaign-block__art">
          <div class="poster">
            <div class="poster__year">2025</div>
            <div class="poster__title">Bitter<br/><em>sweet</em></div>
            <div class="poster__sub">Legacies of Sugar</div>
            <div class="poster__season">JUN · JUL · SEP</div>
          </div>
        </div>
        <div class="campaign-block__text">
          <span class="kicker">Current programme</span>
          <h2 class="h2">${D.campaign.title}</h2>
          <p class="lede">${D.campaign.strap}</p>
          <ul class="dotlist">
            <li><b>3 guided walks</b> from East India Dock to Silvertown</li>
            <li><b>2 collage workshops</b> with artist Marilyn Fontaine</li>
            <li><b>1 community zine</b> — printed & digital — at the close</li>
          </ul>
          <div class="row-cta">
            <a class="pill pill--ink" href="#future">View programme</a>
            <a class="pill pill--ghost" href="#articles">Read the context</a>
          </div>
        </div>
      </div>
    </section>

    <section class="aims-block">
      <div class="container">
        <div class="aims-block__head">
          <span class="kicker">What we do</span>
          <h2 class="h2">Four threads, woven together</h2>
        </div>
        <div class="aims-block__grid">
          ${D.aims.map((a,i)=>{
            const c = ["indigo","sun","vermillion","leaf"][i];
            return `
              <article class="aim-tile aim-tile--${c}">
                <div class="aim-tile__num">${String(i+1).padStart(2,"0")}</div>
                <h3 class="aim-tile__title">${a.title}</h3>
                <p>${a.body}</p>
              </article>`;
          }).join("")}
        </div>
      </div>
    </section>

    <section class="next-events">
      <div class="container">
        <div class="next-events__head">
          <div>
            <span class="kicker">Coming up</span>
            <h2 class="h2">Our next three gatherings</h2>
          </div>
          <a class="pill pill--ink" href="#future">All events →</a>
        </div>
        <div class="next-events__grid">
          ${D.futureEvents.slice(0,3).map(eventCard).join("")}
        </div>
      </div>
    </section>

    <section class="bigquote">
      <div class="container">
        <p>We are not retelling the story to settle a score. We are telling it so the next generation knows where their grandmothers walked, what their grandfathers built, and what they themselves are inheriting.</p>
        <div class="bigquote__by">Sandra Shakespeare · Chair</div>
      </div>
    </section>

    <section class="join-band">
      <div class="container join-band__inner">
        <div>
          <span class="kicker kicker--cream">Become a member</span>
          <h2 class="h2 h2--cream">Heritage belongs to those who keep it.</h2>
          <p class="lede lede--cream">From £15 a year — members vote on what we make next and gather annually in person.</p>
        </div>
        <a class="pill pill--sun pill--lg" href="#membership">Join NACHRG</a>
      </div>
    </section>
  `;

  // ---------- About ----------
  const about = () => `
    ${PageHead("About us","Who we are","A community-led reference group, working across generations to make sure Newham's African and Caribbean stories are heard, recorded and remembered.","indigo")}
    <section class="about-page">
      <div class="container about__grid">
        <div class="prose">
          <h2 class="h2">Our mission</h2>
          <p>${D.mission}</p>
          <h2 class="h2">How we came together</h2>
          <p>We began with a series of conversations at Newham Town Hall in 2023, when elders, artists and historians realised how much of our local African and Caribbean history was held only in memory.</p>
          <p>Today we run walks, workshops, conversations and a small but growing archive — always with the community, never at it.</p>
          <h2 class="h2">A reference group, not a museum</h2>
          <p>Our job is to ask better questions, point people at the right sources, and convene the rooms where new histories can be made.</p>
        </div>
        <aside class="committee">
          <div class="committee__title">The committee</div>
          ${D.team.map(p=>`
            <div class="committee__row">
              <div class="committee__role">${p.role}</div>
              <div class="committee__name">${p.name}</div>
            </div>`).join("")}
          <div class="committee__addr">
            <div class="committee__h">Find us</div>
            <p>${D.org.address.venue}<br/>${D.org.address.street}<br/>${D.org.address.city} ${D.org.address.postcode}</p>
          </div>
        </aside>
      </div>
    </section>
  `;

  // ---------- Future ----------
  const future = () => `
    ${PageHead("Programme","Bittersweet · summer 2025","Seven gatherings across the season. Free to attend; please reserve a place so we can plan numbers.","sun")}
    <section class="events-page">
      <div class="container events-page__grid">
        ${D.futureEvents.map(eventCard).join("")}
      </div>
    </section>
  `;

  // ---------- Past ----------
  const past = () => `
    ${PageHead("Past events","Three years of gatherings","A record of the walks, workshops and conversations that have shaped the group.","vermillion")}
    <section class="past-page">
      <div class="container">
        ${D.pastEvents.map(ev => `
          <article class="past">
            <div class="past__year">${ev.year}</div>
            <div class="past__body">
              <h3 class="past__title">${ev.title}</h3>
              <div class="past__venue">${ev.venue}</div>
              <p>${ev.blurb}</p>
            </div>
          </article>`).join("")}
      </div>
    </section>
  `;

  // ---------- Articles ----------
  const articles = () => `
    ${PageHead("Articles","Reading from the group","Long-form pieces written by, and with, the community.","leaf")}
    <section class="articles-page">
      <div class="container articles__grid">
        ${D.articles.map((a,i)=>{
          const c = ["indigo","sun","vermillion","leaf"][i % 4];
          return `
            <a class="acard acard--${c}" href="#article/${a.slug}">
              <span class="chip chip--${c}">${a.kicker}</span>
              <h3 class="acard__title">${a.title}</h3>
              <p>${a.excerpt}</p>
              <div class="acard__more">${a.readTime} · Read →</div>
            </a>`;
        }).join("")}
      </div>
    </section>
  `;

  const article = (slug) => {
    const a = D.articles.find(x=>x.slug===slug) || D.articles[0];
    return `
      <section class="article-page">
        <div class="container article__wrap">
          <a class="back" href="#articles">← All articles</a>
          <span class="chip chip--indigo">${a.kicker}</span>
          <h1 class="article__title">${a.title}</h1>
          <p class="article__lede">${a.excerpt}</p>
          <div class="article__body prose">
            ${a.body.map(p=>`<p>${p}</p>`).join("")}
          </div>
          <div class="article__foot">
            <a class="pill pill--ink" href="#articles">More articles</a>
            <a class="pill pill--sun" href="#membership">Become a member</a>
          </div>
        </div>
      </section>
    `;
  };

  // ---------- Resources ----------
  const resources = () => `
    ${PageHead("Resources","Reading, walks, partners","Tools and reading to support your own research, plus the partners who make our work possible.","indigo")}
    <section class="resources-page">
      <div class="container resources__grid">
        ${D.resources.map((r,i)=>{
          const c = ["indigo","sun","vermillion","leaf"][i % 4];
          return `
            <article class="rcard rcard--${c}">
              <span class="chip chip--${c}">${r.kind}</span>
              <h3 class="rcard__title">${r.title}</h3>
              <p>${r.blurb}</p>
              <a class="rcard__link" href="#contact">Request access →</a>
            </article>`;
        }).join("")}
      </div>
    </section>
  `;

  // ---------- Membership ----------
  const membership = () => `
    ${PageHead("Join NACHRG","Three ways to support the work","Membership is what keeps the programme going. Every tier above Friend includes voting rights at the AGM.","sun")}
    <section class="tier-page">
      <div class="container tiers">
        ${D.membershipTiers.map((t,i)=>{
          const cls = ["tier--indigo","tier--sun","tier--vermillion"][i];
          return `
            <article class="tier ${cls}">
              <div class="tier__name">${t.name}</div>
              <div class="tier__price">${t.price}</div>
              <ul>${t.perks.map(p=>`<li>${p}</li>`).join("")}</ul>
              <a class="pill pill--ink pill--block" href="#m-form" onclick="setTimeout(()=>{document.querySelector('[name=tier]').value='${t.name}';},10)">Choose ${t.name}</a>
            </article>`;
        }).join("")}
      </div>
      <div class="container m-form" id="m-form">
        <h2 class="h2">Membership form</h2>
        <form data-form="membership" class="form">
          <div class="form__row form__row--2">
            <label>First name<input name="first" required /></label>
            <label>Last name<input name="last" required /></label>
          </div>
          <div class="form__row form__row--2">
            <label>Email<input type="email" name="email" required /></label>
            <label>Telephone<input name="phone" /></label>
          </div>
          <label>Address<textarea name="address" rows="3"></textarea></label>
          <div class="form__row form__row--2">
            <label>Tier
              <select name="tier">
                ${D.membershipTiers.map(t=>`<option>${t.name}</option>`).join("")}
              </select>
            </label>
            <label>Heritage / interest
              <input name="heritage" placeholder="e.g. Jamaican, Bajan, Ghanaian, East Londoner" />
            </label>
          </div>
          <label>Why do you want to join NACHRG?<textarea name="why" rows="4"></textarea></label>
          <label class="check"><input type="checkbox" required /> Send me the quarterly newsletter and event invites.</label>
          <div class="form__actions">
            <button class="pill pill--ink pill--lg" type="submit">Submit application</button>
          </div>
          <p class="form__success" data-form-success hidden>Thank you. Your application has been received — we'll be in touch within seven days.</p>
        </form>
      </div>
    </section>
  `;

  // ---------- Contact ----------
  const contact = () => `
    ${PageHead("Contact","Write to us","Questions, story tips, archive donations, partnership ideas. We read everything.","vermillion")}
    <section class="contact-page">
      <div class="container contact__grid">
        <form data-form="contact" class="form">
          <div class="form__row form__row--2">
            <label>Your name<input name="name" required /></label>
            <label>Email<input type="email" name="email" required /></label>
          </div>
          <label>Subject
            <select name="subject">
              <option>General enquiry</option>
              <option>Event booking</option>
              <option>Archive / story donation</option>
              <option>Partnership proposal</option>
              <option>Press</option>
            </select>
          </label>
          <label>Message<textarea name="msg" rows="6" required></textarea></label>
          <div class="form__actions">
            <button class="pill pill--ink pill--lg" type="submit">Send message</button>
          </div>
          <p class="form__success" data-form-success hidden>Thank you. We'll reply within a few working days.</p>
        </form>
        <aside class="contact-side">
          <div class="contact-side__h">Reach us</div>
          <p><a href="mailto:${D.org.email}">${D.org.email}</a></p>
          <p>FB · ${D.org.facebook}<br/>X · ${D.org.twitter}</p>
          <div class="contact-side__h">Visit</div>
          <p>${D.org.address.venue}<br/>${D.org.address.street}<br/>${D.org.address.city} ${D.org.address.postcode}</p>
        </aside>
      </div>
    </section>
  `;

  window.NACHRG_WARM = {
    Layout,
    Pages: { home, about, future, past, articles, article, resources, membership, contact },
  };
})();
