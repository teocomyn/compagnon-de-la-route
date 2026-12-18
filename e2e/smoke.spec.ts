import { expect, test } from "@playwright/test";

const mergedDossiers = [
  {
    from: "/journal/financer-formation-conducteur-bus",
    to: "/financement-formation-conducteur-voyageurs",
    dossierHeading: "Qui décide du financement ?",
  },
  {
    from: "/journal/metier-avenir-recrute",
    to: "/metier-conducteur-de-car-debouches",
    dossierHeading: "Quel salaire pour un conducteur de bus ou de car ?",
  },
  {
    from: "/journal/choisir-formation-conducteur-voyageurs",
    to: "/certification-formation-conducteur-voyageurs",
    dossierHeading: "3. Vérifier la fiche RNCP au jour de l'inscription",
  },
  {
    from: "/journal/reussir-entretien",
    to: "/reussir-embauche-conducteur-car",
    dossierHeading: "Relire l'offre comme une fiche de contrôle",
  },
];

test.describe("Parcours critiques", () => {
  test("accueil : titre principal et lien formation", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Compagnon de la route, plus qu'un métier, une mission/i,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Voir les parcours/i }).first(),
    ).toBeVisible();
    const heroSlider = page.getByTestId("hero-slider");
    await expect(heroSlider).toBeVisible();
    await expect(heroSlider.getByRole("img", { name: /Route de montagne de nuit/i })).toBeVisible();
    await heroSlider.getByRole("button", { name: /Mettre le diaporama en pause/i }).click();
    await heroSlider.getByRole("button", { name: /Photographie suivante/i }).click();
    await expect(
      heroSlider.getByRole("img", { name: /Autocar stationné au pied de montagnes/i }),
    ).toBeVisible();
    await heroSlider.focus();
    await page.keyboard.press("ArrowRight");
    await expect(
      heroSlider.getByRole("img", { name: /Conducteur de bus souriant au poste/i }),
    ).toBeVisible();

    const partnerMarquee = page.getByTestId("partner-marquee");
    await expect(partnerMarquee).toBeVisible();
    await expect(
      partnerMarquee.getByRole("img", { name: /Fédération Française des Geiq/i }),
    ).toBeVisible();
    await expect(partnerMarquee.getByRole("img", { name: /BPV Objectifs/i })).toBeVisible();
    await expect(partnerMarquee.getByRole("img", { name: /Geiq Mobilité/i })).toBeVisible();

    await expect(
      page.getByRole("heading", { level: 2, name: /Le voyage se joue à bord et en coulisses/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Exploitant-régulateur/i }).first(),
    ).toHaveAttribute("href", "/formations/exploitant-regulateur");

    await expect(page.getByText("L'exigence", { exact: true })).toHaveCount(0);
    await expect(page.locator('[data-cdr-border-beam="true"]')).toHaveCount(2);

    const statement = page.getByRole("heading", {
      level: 2,
      name: /Chaque personne à bord/i,
    });
    await statement.scrollIntoViewIfNeeded();
    await expect(statement).toContainText("compte sur le conducteur");
    await expect(
      page.getByText("Chaque personne à bord", {
        exact: true,
      }),
    ).toHaveCSS("opacity", "1");
    await expect(
      page.getByText("compte sur le conducteur.", { exact: true }),
    ).toHaveCSS("opacity", "1");

    const bentoHeading = page.getByRole("heading", {
      level: 3,
      name: /Un parcours visible dès le premier échange/i,
    });
    await bentoHeading.scrollIntoViewIfNeeded();
    await expect(bentoHeading).toBeVisible();
    await expect(page.getByText(/Les conditions sont écrites avant l'inscription/i)).toBeVisible();

    const pedagogyHeading = page.getByRole("heading", {
      level: 2,
      name: /Faire, observer, recommencer/i,
    });
    await pedagogyHeading.scrollIntoViewIfNeeded();
    await expect(
      page.getByRole("img", { name: /Conductrice installée au poste de conduite/i }),
    ).toBeVisible();
  });

  test("accueil : le Bento reste contenu sur mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page
      .getByRole("heading", { level: 3, name: /Un parcours visible dès le premier échange/i })
      .scrollIntoViewIfNeeded();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);
  });

  test("accueil : le hero mobile présente le message et l'action dès le premier écran", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const heading = page.getByRole("heading", {
      level: 1,
      name: /Compagnon de la route, plus qu'un métier, une mission/i,
    });
    const primaryAction = page.getByRole("link", {
      name: /Voir les parcours/i,
    }).first();
    const heroSlider = page.getByTestId("hero-slider");

    await expect(heading).toBeVisible();
    await expect(primaryAction).toBeVisible();
    await expect(primaryAction).toHaveAttribute("href", "/formations");
    await expect(heroSlider).toBeVisible();

    const [headingBox, actionBox, sliderBox] = await Promise.all([
      heading.boundingBox(),
      primaryAction.boundingBox(),
      heroSlider.boundingBox(),
    ]);

    expect(headingBox).not.toBeNull();
    expect(actionBox).not.toBeNull();
    expect(sliderBox).not.toBeNull();
    expect(headingBox!.height).toBeLessThan(170);
    expect(headingBox!.y).toBeGreaterThanOrEqual(sliderBox!.y);
    expect(actionBox!.y + actionBox!.height).toBeLessThanOrEqual(844);
    expect(sliderBox!.y + sliderBox!.height).toBeGreaterThan(headingBox!.y + headingBox!.height);

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);
  });

  test("partage : favicon et carte sociale de marque sont publiés", async ({ page, request }) => {
    await page.goto("/");

    const socialImageUrl =
      "https://compagnondelaroute.com/images/og/compagnon-route-share-v1.jpg";
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      socialImageUrl,
    );
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute(
      "content",
      "1200",
    );
    await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute(
      "content",
      "630",
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
    await expect(page.locator('link[rel="icon"][href*="icon.png"]')).toHaveCount(1);
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);

    for (const asset of [
      "/images/og/compagnon-route-share-v1.jpg",
      "/icon.png",
      "/apple-icon.png",
      "/favicon.ico",
    ]) {
      const response = await request.get(asset);
      expect(response.ok(), `${asset} doit être accessible`).toBe(true);
      expect(response.headers()["content-type"]).toMatch(/^image\//);
    }
  });

  test("header : navigation active, fonte variable et menu mobile accessible", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/formations/conducteur-voyageurs");

    const desktopNavigation = page.getByRole("navigation", {
      name: "Navigation principale",
    });
    await expect(
      desktopNavigation.getByRole("link", { name: "Formations" }),
    ).toHaveAttribute("aria-current", "page");

    const guidesLink = desktopNavigation.getByRole("link", { name: "Guides" });
    const firstAnimatedLetter = guidesLink.locator('[aria-hidden="true"]').first();
    await guidesLink.hover();
    await expect
      .poll(() =>
        firstAnimatedLetter.evaluate(
          (element) => getComputedStyle(element).fontVariationSettings,
        ),
      )
      .toContain("720");

    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: "Ouvrir le menu" }).click();
    await expect(page.getByRole("dialog", { name: "Menu de navigation" })).toBeVisible();
    await expect(
      page.getByRole("navigation", { name: "Navigation mobile" }).getByRole("link", {
        name: "Formations",
      }),
    ).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog", { name: "Menu de navigation" })).toBeHidden();
    await expect(page.getByRole("button", { name: "Ouvrir le menu" })).toBeVisible();
  });

  test("marque : le label et l’organisme BOAZ sont distingués", async ({ page }) => {
    await page.goto("/le-label");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Un label transport. Un organisme qui le porte/i,
      }),
    ).toBeVisible();
    await expect(
      page.getByText(/Il réunit une même exigence de préparation autour des métiers/i),
    ).toBeVisible();
    await expect(page.getByText(/Elle ne garantit à elle seule ni financement, ni diplôme, ni emploi/i)).toBeVisible();

    const navigation = page.getByRole("navigation", { name: "Navigation principale" });
    await expect(navigation.getByRole("link", { name: "Le label" })).toHaveAttribute(
      "aria-current",
      "page",
    );

    const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(schemas.join(" ")).toContain('"@type":"Brand"');
    expect(schemas.join(" ")).toContain('"name":"BOAZ"');
  });

  test("footer : CTA, navigation réelle et mise en page mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const footer = page.getByRole("contentinfo");
    await footer.scrollIntoViewIfNeeded();
    await expect(footer.getByText(/Un projet de formation à vérifier/i)).toBeVisible();
    await expect(footer.getByText(/Passez du projet aux\s*réponses concrètes/i)).toBeVisible();
    await expect(footer.getByRole("heading")).toHaveCount(0);

    const credit = footer.getByTestId("footer-credit");
    await expect(credit).toContainText("Site réalisé par Teo Comyn – Experaise");
    for (const [name, href] of [
      ["Teo Comyn", "https://teocomyn.com/"],
      ["Experaise", "https://experaise.com/"],
    ]) {
      const link = credit.getByRole("link", { name });
      await expect(link).toHaveAttribute("href", href);
      // Lien dofollow : aucune valeur nofollow, sponsored ou ugc.
      expect(await link.getAttribute("rel")).not.toMatch(/nofollow|sponsored|ugc/);
    }
    await expect(footer.getByText("Préparer le premier service", { exact: true })).toBeVisible();
    await expect(
      footer.getByRole("link", { name: /Parler à l.?équipe/i }),
    ).toHaveAttribute("href", "/contact");
    await expect(
      footer.getByRole("navigation", { name: "Navigation de pied de page" }),
    ).toContainText("Vérifier une certification");

    const headerSurface = page.getByTestId("site-header-surface");
    await expect(headerSurface).toHaveCSS("background-color", "rgb(6, 26, 22)");

    for (const testId of ["footer-signature-primary", "footer-signature-secondary"]) {
      const signatureFits = await page.getByTestId(testId).evaluate(
        (element) => element.scrollWidth <= element.clientWidth,
      );
      expect(signatureFits, `${testId} doit tenir dans la largeur mobile`).toBe(true);
    }

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);
  });

  test("journal : les six dossiers vérifiés sont visibles", async ({ page }) => {
    await page.goto("/journal");

    await expect(page.getByText("6 dossiers vérifiés", { exact: true })).toBeVisible();
    await expect(page.locator('main a:has(h2)')).toHaveCount(6);
    await expect(
      page.getByRole("link", { name: /Comment devenir conducteur de bus ou de car/i }),
    ).toHaveAttribute("href", "/devenir-conducteur-de-voyageurs");
  });

  test("contact : formulaire accessible", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.locator('[data-cdr-border-beam="true"]')).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 1, name: /Parlez-nous de votre projet/i }),
    ).toBeVisible();
    await expect(page.getByLabel(/Nom complet/i)).toBeVisible();
    await expect(page.getByLabel("Vous êtes")).toBeVisible();
    await expect(page.getByLabel("Votre projet", { exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: /Envoyer ma demande/i })).toBeVisible();
  });

  test("contact : validation serveur et livraison désactivée explicite", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: /Envoyer ma demande/i }).click();
    await expect(page.getByText(/Le nom est requis/i)).toBeVisible();
    await expect(page.getByText(/L’e-mail est requis/i)).toBeVisible();
    await expect(page.getByText(/Précisez votre situation/i)).toBeVisible();
    await expect(page.getByText(/Choisissez le sujet/i)).toBeVisible();

    await page.getByLabel("Vous êtes").selectOption("candidat");
    await page.getByLabel("Votre projet", { exact: true }).selectOption("conducteur");
    await page.getByLabel(/Nom complet/i).fill("Camille Test");
    await page.getByLabel(/Adresse e-mail/i).fill("camille@example.com");
    await page.getByLabel(/Quel est votre projet/i).fill("Je souhaite recevoir la fiche programme à jour.");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: /Envoyer ma demande/i }).click();

    await expect(page.getByText(/Le formulaire n’est pas encore relié à la messagerie/i)).toBeVisible();
  });

  test("formation : calendrier transparent sur petit viewport", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/formations/conducteur-voyageurs");
    await expect(
      page.getByRole("heading", { level: 1, name: /Devenir conducteur/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("img", { name: /Conductrice de voyageurs installée au poste/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("img", { name: /poste de conduite d’un bus/i }),
    ).toBeVisible();

    await page
      .getByRole("button", { name: /Anticiper, prévenir et agir/i })
      .click();
    await expect(page.getByText(/gestion des risques/i)).toBeVisible();
    await expect(page.getByText(/Calendrier communiqué avant inscription/i)).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);
  });

  test("exploitant-régulateur : métier documenté sans fausse ouverture", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/formations/exploitant-regulateur");

    await expect(
      page.getByRole("heading", { level: 1, name: /Garder le service en mouvement/i }),
    ).toBeVisible();
    await expect(page.getByText("Programme BOAZ en préparation", { exact: true })).toBeVisible();
    await expect(page.getByText(/aucune inscription n’est ouverte/i)).toBeVisible();
    await expect(page.getByText(/ne signifie pas, à ce stade, que le parcours BOAZ/i)).toBeVisible();
    await expect(page.getByRole("link", { name: /France Compétences/i })).toHaveAttribute(
      "href",
      "https://www.francecompetences.fr/recherche/rncp/39792/",
    );

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);

    await page.goto("/contact?projet=exploitant-regulateur");
    await expect(page.getByLabel("Votre projet", { exact: true })).toHaveValue(
      "exploitant-regulateur",
    );
  });

  test("sécurité : les en-têtes de production sont présents", async ({ request }) => {
    const response = await request.get("/");
    const headers = response.headers();

    expect(headers["x-powered-by"]).toBeUndefined();
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["permissions-policy"]).toContain("camera=()");
  });

  test("dossiers fusionnés : redirection permanente et texte long sur le guide", async ({
    page,
    request,
  }) => {
    for (const merged of mergedDossiers) {
      const response = await request.get(merged.from, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      expect(response.headers()["location"]).toBe(merged.to);

      await page.goto(merged.to);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(page.getByRole("heading", { level: 2, name: merged.dossierHeading })).toBeVisible();
      const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(schemas.join(" ")).toContain('"@type":"FAQPage"');
    }
  });

  test("publication : seuls les guides et articles vérifiés sont ouverts", async ({ request }) => {
    const financing = await request.get("/financement-formation-conducteur-voyageurs");
    const career = await request.get("/metier-conducteur-de-car-debouches");
    const certification = await request.get("/certification-formation-conducteur-voyageurs");
    const license = await request.get("/permis-d-conducteur-professionnel");
    const fimo = await request.get("/fimo-passage-a-la-route");
    const faq = await request.get("/faq-conducteur-de-voyageurs");
    const tourism = await request.get("/formation-conducteur-autocar-tourisme");
    const school = await request.get("/formation-transport-scolaire-conducteur");
    const hiring = await request.get("/reussir-embauche-conducteur-car");
    const pillar = await request.get("/devenir-conducteur-de-voyageurs");
    const permitExam = await request.get("/examen-permis-d-conditions-epreuves");
    const fcoRenewal = await request.get("/fco-voyageurs-renouvellement");
    const franceTravail = await request.get("/aif-france-travail-formation-conducteur");
    const opco = await request.get("/financement-opco-mobilites-formation-transport");
    const careerChange = await request.get("/reconversion-conducteur-voyageurs");
    const guides = await request.get("/guides");
    const suspendedGuide = await request.get(
      "/formation-conducteur-voyageurs-hauts-de-france",
    );
    const journal = await request.get("/journal");
    const careerArticle = await request.get(
      "/journal/devenir-conducteur-bus-guide-complet",
    );
    const fundingArticle = await request.get(
      "/journal/financer-formation-conducteur-bus",
    );
    const jobArticle = await request.get("/journal/metier-avenir-recrute");
    const serviceArticle = await request.get(
      "/journal/preparer-prise-service-conducteur",
    );
    const trainingArticle = await request.get(
      "/journal/choisir-formation-conducteur-voyageurs",
    );
    const interviewArticle = await request.get("/journal/reussir-entretien");
    const suspendedArticle = await request.get("/journal/devenir-conducteur-30-jours");

    expect(financing.ok()).toBe(true);
    expect(career.ok()).toBe(true);
    expect(certification.ok()).toBe(true);
    expect(license.ok()).toBe(true);
    expect(fimo.ok()).toBe(true);
    expect(faq.ok()).toBe(true);
    expect(tourism.ok()).toBe(true);
    expect(school.ok()).toBe(true);
    expect(hiring.ok()).toBe(true);
    expect(pillar.ok()).toBe(true);
    expect(permitExam.ok()).toBe(true);
    expect(fcoRenewal.ok()).toBe(true);
    expect(franceTravail.ok()).toBe(true);
    expect(opco.ok()).toBe(true);
    expect(careerChange.ok()).toBe(true);
    expect(guides.ok()).toBe(true);
    expect(await financing.text()).toContain("France Travail");
    expect(await certification.text()).toContain("RNCP37878");
    expect(await fimo.text()).toContain("140 heures");
    expect(await school.text()).toContain("montée et la descente");
    expect(await hiring.text()).toContain("code ROME N4103");
    expect(suspendedGuide.status()).toBe(404);
    expect(journal.ok()).toBe(true);
    expect(careerArticle.ok()).toBe(true);
    expect(fundingArticle.ok()).toBe(true);
    expect(jobArticle.ok()).toBe(true);
    expect(serviceArticle.ok()).toBe(true);
    expect(trainingArticle.ok()).toBe(true);
    expect(interviewArticle.ok()).toBe(true);
    expect(await serviceArticle.text()).toContain("Sources vérifiées");
    expect(await trainingArticle.text()).toContain("RNCP37878");
    expect(await interviewArticle.text()).toContain("France Travail");
    expect(await careerArticle.text()).toContain("RNCP37878");
    expect(await fundingArticle.text()).toContain("150 euros");
    expect(await jobArticle.text()).toContain("ROME N4103");
    expect(suspendedArticle.status()).toBe(404);
  });

  test("SEO : le sitemap et llms.txt ne republient pas les contenus suspendus", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const llms = await (await request.get("/llms.txt")).text();

    expect(sitemap).toContain("/journal/preparer-prise-service-conducteur");
    expect(sitemap).toContain("/devenir-conducteur-de-voyageurs");
    expect(sitemap).not.toContain("/journal/devenir-conducteur-bus-guide-complet");
    for (const merged of mergedDossiers) {
      expect(sitemap).not.toContain(merged.from);
      expect(llms).not.toContain(merged.from);
    }
    expect(sitemap).toContain("/le-label");
    expect(sitemap).toContain("/salaire-conducteur-de-bus");
    expect(sitemap).toContain("/formations/exploitant-regulateur");
    expect(sitemap).toContain("https://compagnondelaroute.com/");
    expect(sitemap).not.toContain("compagnon-de-la-route.fr");
    expect(sitemap).not.toContain("/journal/devenir-conducteur-30-jours");
    expect(sitemap).not.toContain("/temoignages");
    expect(sitemap).toContain("/financement-formation-conducteur-voyageurs");
    expect(sitemap).toContain("/metier-conducteur-de-car-debouches");
    expect(sitemap).toContain("/certification-formation-conducteur-voyageurs");
    expect(sitemap).toContain("/permis-d-conducteur-professionnel");
    expect(sitemap).toContain("/fimo-passage-a-la-route");
    expect(sitemap).toContain("/faq-conducteur-de-voyageurs");
    expect(sitemap).toContain("/formation-conducteur-autocar-tourisme");
    expect(sitemap).toContain("/formation-transport-scolaire-conducteur");
    expect(sitemap).toContain("/reussir-embauche-conducteur-car");
    expect(sitemap).toContain("/examen-permis-d-conditions-epreuves");
    expect(sitemap).toContain("/fco-voyageurs-renouvellement");
    expect(sitemap).toContain("/aif-france-travail-formation-conducteur");
    expect(sitemap).toContain("/financement-opco-mobilites-formation-transport");
    expect(sitemap).toContain("/reconversion-conducteur-voyageurs");
    expect(sitemap).not.toContain("/formation-conducteur-voyageurs-hauts-de-france");
    expect(sitemap).not.toContain("/mentions-legales");
    expect(sitemap).not.toContain("/cgv");
    expect(sitemap).toContain("<changefreq>weekly</changefreq>");
    expect(sitemap).not.toMatch(/<lastmod>\d{4}-\d{2}-\d{2}T/);
    expect(llms).not.toMatch(/210h|30 jours|85 % de CDIsation/i);
    expect(llms).toContain("BOAZ (LES COMPAGNONS DE LA ROUTE)");
  });

  test("SEO : le cluster expose ses canoniques, schémas et liens internes", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/fco-voyageurs-renouvellement");

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://compagnondelaroute.com/fco-voyageurs-renouvellement",
    );
    const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(schemas.join(" ")).toContain('"@type":"Article"');
    expect(schemas.join(" ")).toContain('"@type":"FAQPage"');
    expect(schemas.join(" ")).toContain('"citation"');
    await expect(page.getByRole("link", { name: /Renouveler sa FCO/i })).toHaveCount(0);
    await expect(page.getByRole("link", { name: /Comprendre FIMO, FCO et passerelle/i })).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);

    await page.goto("/guides");
    await expect(page.getByText("16 ressources vérifiées", { exact: true })).toBeVisible();
    await expect(page.locator('main a[href^="/"]:has(h2)')).toHaveCount(16);
  });

  test("lancement : les pages légales incomplètes restent hors index", async ({ request }) => {
    const mentions = await (await request.get("/mentions-legales")).text();
    const cgv = await (await request.get("/cgv")).text();

    expect(mentions).toContain('name="robots" content="noindex, follow"');
    expect(cgv).toContain('name="robots" content="noindex, follow"');
    expect(mentions).not.toContain("Avant la mise en production, renseigner");
    expect(cgv).not.toContain("Version de travail");
  });

  test("navigation : toutes les routes publiées dans le sitemap répondent", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const locations = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), (match) => match[1]);

    expect(locations.length).toBeGreaterThan(5);
    for (const location of locations) {
      const response = await request.get(new URL(location).pathname);
      expect(response.ok(), `${location} devrait répondre en succès`).toBe(true);
    }
  });
});
