(function () {
  const data = window.DRAMATIC_DESI;
  if (!data) return;

  const { group, next, past } = data;

  const textMap = {
    about: group.about,
    groupTaglineMotto: group.taglineMotto,
    groupTaglineSupport: group.taglineSupport,
    instagramHandle: group.instagramHandle,
    nextCue: next && next.cue,
    nextTitle: next && next.title,
    nextTagline: next && next.tagline,
    nextHeadline: next && next.headline,
    nextBlurb: next && next.blurb,
    nextDate: next && next.dateLabel,
    nextVenue: next && next.venue,
    nextVenueAddress: next && next.venueAddress,
    nextParking: next && next.parking,
    pastPresenter: past && past.presenter,
    pastTitle: past && past.title,
    pastTagline: past && past.tagline,
    pastDate: past && past.dateLabel,
    pastVenue: past && past.venue,
    pastCredit: past && past.credit,
    videoTitle: past && past.videoTitle,
    year: String(new Date().getFullYear()),
  };

  document.querySelectorAll("[data-bind]").forEach((el) => {
    const key = el.getAttribute("data-bind");
    if (key && textMap[key] != null) {
      el.textContent = textMap[key];
    }
  });

  const synopsisEl = document.querySelector('[data-bind-html="synopsis"]');
  if (synopsisEl && past && Array.isArray(past.synopsis)) {
    synopsisEl.innerHTML = past.synopsis
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
  }

  const sponsorsEl = document.querySelector('[data-bind-html="sponsors"]');
  const sponsorsSection = document.querySelector("[data-sponsors-section]");
  if (sponsorsEl && past) {
    const hasSponsors =
      (Array.isArray(past.sponsors) && past.sponsors.length) ||
      (typeof past.sponsors === "string" && past.sponsors);
    if (hasSponsors) {
      if (Array.isArray(past.sponsors)) {
        sponsorsEl.innerHTML = past.sponsors
          .map((p) => `<p>${escapeHtml(p)}</p>`)
          .join("");
      } else {
        sponsorsEl.innerHTML = past.sponsors;
      }
      if (sponsorsSection) sponsorsSection.hidden = false;
    } else if (sponsorsSection) {
      sponsorsSection.hidden = true;
    }
  }

  const photosEl = document.querySelector('[data-bind-html="photos"]');
  if (photosEl && past) {
    const linkRow = (items) =>
      `<p class="archive__photo-row">${items
        .map(
          (item, i) =>
            `${
              i ? '<span class="archive__photo-sep" aria-hidden="true"> · </span>' : ""
            }<a href="${escapeHtml(
              item.url
            )}" target="_blank" rel="noopener noreferrer">${escapeHtml(
              item.label
            )}</a>`
        )
        .join("")}</p>`;
    const blocks = [];
    if (Array.isArray(past.photosNight) && past.photosNight.length) {
      blocks.push('<h3 class="archive__subhead">By act</h3>');
      blocks.push(linkRow(past.photosNight));
    }
    if (Array.isArray(past.photosExtras) && past.photosExtras.length) {
      blocks.push('<h3 class="archive__subhead">Extras</h3>');
      blocks.push(linkRow(past.photosExtras));
    }
    photosEl.innerHTML = blocks.join("");
  }

  const mailLinks = document.querySelectorAll("[data-bind-mailto]");
  mailLinks.forEach((mail) => {
    if (!group.email) return;
    mail.setAttribute("href", `mailto:${group.email}`);
    if (mail.hasAttribute("data-bind-email")) {
      mail.textContent = group.email;
    }
  });

  document.querySelectorAll("[data-bind-facebook]").forEach((el) => {
    if (group.facebook) el.setAttribute("href", group.facebook);
  });
  document.querySelectorAll("[data-bind-instagram]").forEach((el) => {
    if (group.instagram) el.setAttribute("href", group.instagram);
  });

  document.querySelectorAll("[data-bind-archive]").forEach((el) => {
    if (past && past.archiveUrl) el.setAttribute("href", past.archiveUrl);
  });

  document.querySelectorAll("[data-bind-tickets]").forEach((el) => {
    if (next && next.ticketUrl) {
      el.setAttribute("href", next.ticketUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      if (next.ticketLabel) el.textContent = next.ticketLabel;
    } else if (group.email) {
      el.setAttribute(
        "href",
        `mailto:${group.email}?subject=${encodeURIComponent(
          "Khayali Doctor Orange County encore tickets"
        )}`
      );
      el.removeAttribute("target");
      el.removeAttribute("rel");
      el.textContent = "Ask about tickets";
    }
  });

  document.querySelectorAll("[data-bind-encore-poster]").forEach((el) => {
    if (next && next.poster) {
      el.setAttribute("src", next.poster);
    }
  });

  document.querySelectorAll("[data-bind-venue-maps]").forEach((el) => {
    if (next && next.venueMapsUrl) {
      el.setAttribute("href", next.venueMapsUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });

  document.querySelectorAll("[data-bind-video]").forEach((el) => {
    if (past && past.videoUrl) {
      el.setAttribute("href", past.videoUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });

  const videoFrame = document.querySelector("[data-bind-video-embed]");
  if (videoFrame && past && past.videoEmbed) {
    videoFrame.setAttribute("src", past.videoEmbed);
    if (past.videoTitle) {
      videoFrame.setAttribute("title", past.videoTitle);
    }
  }

  const assetHref = (path) => {
    if (!path) return path;
    return /\/shows\//.test(location.pathname) ? `../${path}` : path;
  };

  document.querySelectorAll("[data-bind-program]").forEach((el) => {
    if (past && past.programPdf) {
      el.setAttribute("href", assetHref(past.programPdf));
    }
  });

  document.querySelectorAll("[data-bind-music]").forEach((el) => {
    if (past && past.musicUrl) {
      el.setAttribute("href", past.musicUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });

  document.querySelectorAll("[data-bind-photos]").forEach((el) => {
    if (past && past.photosUrl) {
      el.setAttribute("href", past.photosUrl);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });

  document.querySelectorAll("[data-bind-cast-page]").forEach((el) => {
    if (past && past.castPage) {
      el.setAttribute("src", assetHref(past.castPage));
    }
  });

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && group.tagline) {
    metaDesc.setAttribute("content", group.tagline);
  }

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc && group.tagline) {
    ogDesc.setAttribute("content", group.tagline);
  }

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute("content", group.name);
  }

  document.title = `${group.name} — Theatre & Short Film`;

  /* Header scroll state */
  const header = document.querySelector("[data-header]");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Reveal on scroll */
  const reveals = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
