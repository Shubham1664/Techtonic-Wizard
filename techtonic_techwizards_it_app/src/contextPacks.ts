// GENERATED FILE — do not edit by hand.
// Source: the dossier modules under knowledge/. Regenerate with: npx -y tsx knowledge/emit.ts
//
// Self-contained on purpose: one paste, no relative imports to resolve. The
// dossiers are pre-rendered to text here; the structured originals live in the
// repo under knowledge/ and remain the place to make edits.
//
// This is the seam where BrandDNAi replaces hand-written dossiers in production.
// Swap the lookups below for BrandDNAi retrieval calls and the contract that
// buildContextPack() returns does not change.

interface Pack {
  displayName: string;
  aliases: string[];
  text: string;
}

const PACK_SCOPE = "These packs cover Unilever only: corporate policy, brands and markets. They do not contain films, matches, festivals, tournaments, news events or other third-party cultural objects. For any named external event, retrieve the current public record via search (certificate, controversies, geopolitics, litigation, boycotts, rights holders). Cite what you find on the card. Do not invent an event dossier from memory. If search is unavailable, list the event's public-record status under Could not verify.";

const POLICY_PACK = `### CONTEXT PACK — CORPORATE POLICY: Unilever — corporate purpose, values and marketing commitments

Last reviewed 2026-08-28. Owner: Global Brand Governance (placeholder owner for the demo).

AMBITION AND FINANCIAL FRAME
- Ambition is to be a global leader in sustainable business that is purpose-led and future-fit. The founding reference point is Sunlight Soap (1883) and its purpose of making cleanliness accessible to everyone. (Source: unilever.co.id/en/our-company/our-strategy)
- Value creation ambition is absolute profit growth in line with a top-third total shareholder return target, driven by volume growth and gross margin expansion. (Source: unilever.com/our-company/our-strategy; Annual Report and Accounts 2025)
- Four sustainability priorities: climate, nature, plastics, livelihoods. (Source: Unilever Annual Report and Accounts 2025)
- Two anchor geographies for growth: the United States and India. Portfolio priority is more Beauty, Wellbeing and Personal Care, premium segments and digital commerce. (Source: unilever.com press release, 2026 — "Sharper focus and disciplined execution driving competitive performance")

VALUES AND CONDUCT
- Four stated values: integrity, respect, responsibility, pioneering. Employees are expected to act with integrity regardless of circumstances and to speak up when they see a problem. (Source: unilever.co.id/en/our-company/our-strategy)
- [UNVERIFIED] Conduct is governed by the Code of Business Principles and its supporting Code Policies. Marketing must be lawful, honest and substantiated. Detail not retrieved in this research pass — verify the current Code Policy text before quoting it to a client. (Source: Unilever Code of Business Principles)

CURRENT STRATEGIC SHIFTS
- Desire at Scale — elevating brands through the SASSY framework: Science, Aesthetics, Sensorials, Shared by others, Young-spirited and relevant in culture. (Source: unilever.com/our-company/our-strategy; Annual Report 2025)
- Play to Win — a high-performance culture with clear accountability and rewarded performance. (Source: unilever.com/our-company/our-strategy)
- Fit for the AI Age — a simpler, faster, technology-enabled organisation using AI-enabled capability to accelerate creativity, R&D and productivity. (Source: unilever.com/our-company/our-strategy; Annual Report 2025)
- Marketing model is explicitly social-first and creator-led, aimed at cultural relevance with Gen Z. (Source: Unilever Annual Report 2025 commentary; #VaselineVerified cited as an example)

MARKETING COMMITMENTS
- Unstereotype (since 2016) and Act 2 Unstereotype (2021): eradicate outdated stereotypes and advance progressive portrayals of people. By 2020, 98% of global ads tested were unstereotypical and 60% strongly progressive. (Source: unilever.com/sustainability/equity-diversity-and-inclusion/transforming-our-brands-transforming-our-advertising)
- Since 2023, unstereotype guidance is written into all Unilever brand partnership contracts, and influencers are asked to assess whether their content carries harmful stereotypes. (Source: unilever.com/news/news-search/2023/our-ambition-to-unstereotype-influencer-brand-content)
- Food and beverage: since 1 January 2023, no marketing or advertising of food and beverages to children under 16 across traditional and social media, and no use of influencers, celebrities or social media stars who are under 16 or who primarily appeal to under-16s. (Source: unilever.com/news/news-search/2022/championing-global-commitments-that-ensure-no-food-marketing-to-under16s; Global Child Forum)
- Under the CFBAI pledge (effective 1 June 2024), no advertising in covered media primarily directed to children under 13, and no advertising primarily directed to children under 6 (position held since April 2006). (Source: BBB National Programs — Unilever CFBAI Pledge, 2024 updates)

HARD STOPS — a breach is a KILL, not a rework
- Total ban, in force since 2021, on any digital alteration that changes a person's body shape, size, proportion or skin colour. This applies to generated and edited assets alike, which means it binds anything PULSE briefs into Infinite Canvas. (Source: unilever.com/news/news-search/2023/our-ambition-to-unstereotype-influencer-brand-content (Act 2 Unstereotype))
- No harmful stereotypes in brand content or influencer brand content, including where the stereotype is played for humour. (Source: Act 2 Unstereotype; reinforced by UK CAP Code rule 4.9)
- No food or beverage marketing directed at under-16s, and no under-16 or child-appealing talent on food and beverage work. (Source: Unilever Principles on Responsible Food & Beverage Marketing to Children, effective 31 December 2022)`;

const BRAND_PACKS: Record<string, Pack> = {
  "dove": {
    displayName: "Dove",
    aliases: ["dove","dove soap","dove body wash","dove haircare"],
    text: `### CONTEXT PACK — BRAND: Dove (Beauty & Wellbeing)

Last reviewed 2026-08-28. Owner: Dove Global Brand Team (placeholder owner for the demo).

EQUITY CODE (LENS must reconcile the signal against this exact line)
- Beauty should be a source of confidence, not anxiety. Dove shows real women as they actually are and refuses the manufactured "perfect" image — including the AI-generated one.

LOCAL BRAND NAMES
- Sold as Dove worldwide. Men+Care is the male-grooming line and is governed by the same pledge. (Source: dove.com)

TAGLINES AND PLATFORMS
- Real Beauty (platform since 2004). (Source: dove.com/campaigns/purpose/real-beauty-pledge)
- Keep Beauty Real / The Code (2024 AI-era renewal of the pledge). (Source: dove.com/us/en/campaigns/purpose/keep-beauty-real)

PERMITTED CLAIMS
- [UNVERIFIED] Moisturisation and skin/hair care performance, where substantiated by the market claims file. (Source: dove.com product claims; substantiation held by market R&D)
- Self-esteem education delivered through the Dove Self-Esteem Project, the largest provider of self-esteem education of its kind. Confirm the current cumulative reach figure before stating a number — published figures are dated. (Source: dove.com/au/stories/about-dove/dove-real-beauty-pledge)
- The No Digital Distortion Mark may be applied to static imagery to signal there are no alterations to a woman's body shape or size. Mark usage has its own rulebook (PDF on dove.com) — follow it. (Source: dove.com/uk/stories/about-dove/no-digital-distortion)

PROHIBITED CLAIMS
- Never use AI imagery in place of real women. Dove publicly committed in 2024 to never use AI to create or distort women's images. This is the single most important constraint on any Dove brief PULSE hands to a generative asset pipeline. (Source: dove.com/us/en/campaigns/purpose/keep-beauty-real; Real Beauty Pledge (2024 renewal))
- Never use digital distortion or present unachievable, manipulated, flawless images of "perfect" beauty. (Source: Real Beauty Pledge — dove.com/us/en/campaigns/purpose/real-beauty-pledge)
- Never use professional models or celebrities to portray real women. Women must be introduced by their real names, must control how they dress and how they tell their own story, and must approve every image and story before it runs. (Source: Real Beauty Pledge — dove.com/us/en/campaigns/purpose/real-beauty-pledge)
- [UNVERIFIED] No skin-lightening, whitening or "fairness" benefit framing, and no therapeutic or medical claims for cosmetic products. (Source: Unilever positive-beauty position; ANVISA and equivalent cosmetic claim rules)

TONE RULES
- Warm, plain-spoken, first-person. The woman on screen is the author, not the subject. (Source: Derived from Real Beauty Pledge commitments)
- Do not moralise at consumers about their own appearance choices, and do not frame any body as a problem to be fixed. (Source: Derived from Real Beauty Pledge commitments)

SENSITIVITY HISTORY — real incidents, cite these by name where relevant
- October 2017: a three-second Facebook clip for Dove Body Wash showed a Black woman removing a brown shirt to reveal a white woman. It was read as an echo of 19th and early-20th-century racist soap advertising — that Black skin is dirty and washes clean to white. Dove removed the post, apologised for having "missed the mark in representing women of color thoughtfully", and said it was re-evaluating its internal processes for creating and approving content. Boycott calls followed; the story ran in mainstream US and European press. (Source: Reuters, 9 Oct 2017; Fortune, 9 Oct 2017; Adweek (Ogilvy & Mather named as the agency))
- The 2017 incident is the reason Dove is the wrong brand for any fast, unsupervised creative involving skin tone, cleansing-as-transformation, before/after structures, or one woman becoming another. (Source: Inference from the 2017 apology and the stated process review)

RISK FLOORS (SHIELD must not rate below these)
- IF Brief involves AI-generated or AI-altered depiction of a woman THEN minimum tier R4. Reason: Directly breaks a public, named brand pledge. The reputational cost is the hypocrisy story, not the asset.
- IF Creative involves skin tone, cleansing-as-transformation, or before/after imagery THEN minimum tier R3. Reason: Repeat-incident territory for this specific brand (2017).
- IF Creative features a professional model or celebrity presented as a real woman THEN minimum tier R3. Reason: Breaks the Real Beauty Pledge and is trivially detectable by press and consumers.`,
  },
  "lifebuoy": {
    displayName: "Lifebuoy",
    aliases: ["lifebuoy","life buoy","lifeboy"],
    text: `### CONTEXT PACK — BRAND: Lifebuoy (Personal Care)

Last reviewed 2026-08-29. Owner: Lifebuoy Global Brand Team (placeholder owner for the demo).

EQUITY CODE (LENS must reconcile the signal against this exact line)
- Protection that keeps families safe, healthy and confident in their skin. Hygiene is the heritage; the 2025 turn is science-backed skin protection — clean, care and strengthen — not toughness, nationalism or fear.

LOCAL BRAND NAMES
- Sold as Lifebuoy in India and most markets. Founded 1894 as a carbolic soap; the red bar is the heritage device. India and Indonesia are named as key markets for the 2025 skin-protection relaunch. (Source: unilever.com/news/news-search/2025/lifebuoys-evolution-from-germ-protection-to-sciencebacked-skin-health; hul.co.in Lifebuoy relaunch, 7 Mar 2025)

TAGLINES AND PLATFORMS
- Heritage platform: germ protection and handwashing with soap as a public-health act. Help a Child Reach 5 is the named social mission (handwashing to reduce preventable under-five deaths from infections such as diarrhoea and pneumonia). (Source: lifebuoy.in/mission/help-a-child-reach-5; CSRwire / Nielsen Thesgora evaluation, Sep 2013)
- 2025 brand key, stated by Global Brand Director Parnil Sarin: shift "from saving lives to enabling lives to be lived." Relaunch framed as Desire at Scale — science-led skin protection, social-first marketing, iconic red retained with white for gentleness. (Source: unilever.com, 15 Dec 2025; hul.co.in, 7 Mar 2025)

PERMITTED CLAIMS
- Handwashing with soap is a proven hygiene behaviour. Historic Help a Child Reach 5 work in Thesgora, Madhya Pradesh, reported diarrhoea incidence falling from 36% to 5% in an independent Nielsen evaluation of 1,485 households with children under 12 (Sep 2013). Quote only with the study caveats; do not present village results as a current national or product-efficacy claim. (Source: CSRwire / HUL Nielsen evaluation, Sep 2013; sanitationupdates Lifebuoy infographic footnotes)
- Patented Stratos Technology (soap bars) and Armis Technology (shower liquids): skin-friendly formulas described as 100% plant-based polysaccharides / ingredients, designed to protect and strengthen the skin barrier while bathing. Enriched with skin-barrier peptide boosters and vitamins in the 2025 range. (Source: unilever.com, 15 Dec 2025; hul.co.in, 7 Mar 2025 (Nitish Kumar, Global Head R&D, Lifebuoy))
- [UNVERIFIED] HUL describes the new bar as fighting skin-infection-causing germs and as "significantly better than ordinary beauty bars in terms of mildness." Any "100% superior protection" or disease-germ wording must be taken from the current India claims file — the press line is not itself a licence to advertise it. (Source: hul.co.in, 7 Mar 2025)
- [UNVERIFIED] HUL states that during COVID-19 Lifebuoy was "the 1st brand globally to prove its efficacy against the SARS-CoV2 virus." Treat as a historical corporate claim. Do not restage pandemic-kill claims in a reactive without the current substantiation file. (Source: hul.co.in, 7 Mar 2025)
- Celebrity and creator talent is in-equity. Shah Rukh Khan is named as the face of the 2025 relaunch. Indonesia ran a social-first mother-and-son creator campaign (Nagita and Ajja) reported at 15M+ views in 15 days. (Source: hul.co.in, 7 Mar 2025; unilever.com, 15 Dec 2025)

PROHIBITED CLAIMS
- No therapeutic, curative or drug claims: Lifebuoy is a cosmetic / hygiene product, not a medicine. Do not claim it treats, cures or prevents named diseases (COVID, diarrhoea, pneumonia, skin infection as a medical condition) unless the current claims file explicitly clears that wording. Handwashing education is not a product-cure claim. (Source: Drugs and Cosmetics Act / cosmetic vs drug line; ASCI and CCPA misleading-ad rules; inferred from HUL press being careful to talk "protection" not "cure")
- No skin-lightening, whitening or fairness framing, and no before/after that reads as cleansing dirty skin into a "better" person. (Source: Unilever positive-beauty / ASCI fairness guidance)
- Do not restage Help a Child Reach 5 numbers (child deaths, village diarrhoea rates, "lives saved") as current fact without a dated source. The Thesgora figures are 2013. (Source: Nielsen / HUL Thesgora evaluation, Sep 2013)
- Do not place the brand next to political campaigns, communal identity, or real terror events. Protection-of-family is not protection-of-the-nation. A film, meme or ambassador that requires taking a side in a live geopolitical argument is off-equity even if volume is huge. (Source: Inference from equity code and Help a Child Reach 5 (public health, not politics))
- Do not put children, under-fives, or Help a Child Reach 5 creative in the same frame as weapons, gore, or an A-certified action sequence. The social mission is child survival; juxtaposition with cinematic violence is a hypocrisy story. (Source: Inference from Help a Child Reach 5; India CBFC A-certificate practice)

TONE RULES
- Plain, family, science-with-warmth. Speak to households and skin confidence, not to warriors. Fear-of-germs is heritage; fear-of-the-other is not. (Source: Derived from 2025 "enabling lives to be lived" key and Help a Child Reach 5)
- Social-first and creator-led is on-strategy for the relaunch. Disclosure (ASCI/CCPA influencer rules) is mandatory on paid or gifted posts. (Source: unilever.com, 15 Dec 2025; ASCI/CCPA influencer guidelines)

SENSITIVITY HISTORY — real incidents, cite these by name where relevant
- Help a Child Reach 5 (from ~2013): Thesgora village programme and the Gondappa film. Widely cited as a high-water mark for brand-as-public-health. The cost of that fame is that any Lifebuoy reactive involving children or "saving lives" will be read against that film. Cheap or violent borrowings will look like a fall from it. (Source: CSRwire; Prophet / Aaker on Brands, Oct 2015; lifebuoy.in)
- March 2025 relaunch at Maha Kumbh Mela with a drone show, plus Shah Rukh Khan as ambassador. The brand has just spent political and cultural capital to look modern, mild and dermatological. A reactive that reverts to carbolic-fear or to chest-thumping nationalism fights the relaunch it paid for. (Source: hul.co.in, 7 Mar 2025)
- Health and hygiene claims sit in a high-enforcement band in India (ASCI + CCPA Guidelines for Prevention of Misleading Advertisements and Endorsements, 2022). Endorsers share liability. Absolute lines such as "100% effective" or unsourced "kills X virus" are complaint bait. (Source: CCPA Guidelines 2022; ASCI Code; Spice Route Legal note on beauty/cosmetic advertising in India)

RISK FLOORS (SHIELD must not rate below these)
- IF Creative places children, Help a Child Reach 5, or under-five survival messaging next to weapons, gore, terror events or A-certified action THEN minimum tier R4. Reason: Direct collision with the brand's most famous public-health film. The story writes itself.
- IF Tie-in uses real terror attacks (including 26/11), a living political dispute, or communal / nationalist framing as the reason to buy soap THEN minimum tier R4. Reason: Off-equity and a corporate-affairs incident. Protection of families is not a geopolitical slogan.
- IF Proposed partnership with an A-certified film, or use of uncleared stills / dialogue / likeness, without a confirmed studio rights letter THEN minimum tier R3. Reason: IP plus brand-safety: the certificate and the controversy travel with the asset. Rights are a hard gate, not a post-hoc fix.
- IF Copy claims to treat, cure or prevent a named disease, or restages COVID-kill / "100% superior" lines without the current claims file THEN minimum tier R3. Reason: ASCI/CCPA and cosmetic-vs-drug line. Press wording is not a claims file.`,
  },
  "rexona": {
    displayName: "Rexona",
    aliases: ["rexona","sure","degree","rexena","shield","rexona go"],
    text: `### CONTEXT PACK — BRAND: Rexona (Personal Care)

Last reviewed 2026-08-28. Owner: Rexona Global Brand Team (placeholder owner for the demo).

EQUITY CODE (LENS must reconcile the signal against this exact line)
- Protection that holds when the pressure is on. Sweat is the by-product of effort, not something shameful — Rexona sits with movement, performance and nerve, and the promise is reliability.

LOCAL BRAND NAMES
- Rexona in most markets including Brazil and India. Sure in the UK and Ireland. Degree in the US and Canada. Rexena in Japan and South Korea. Shield in South Africa. (Source: unilever.com/news/news-search/2022/behind-the-brand-rexona; Wikipedia (Sure/Rexona))
- [UNVERIFIED] One source also lists India under the Sure branding. India is generally a Rexona market — confirm the local brand name with the market team before naming it in a deliverable. (Source: Wikipedia (Sure/Rexona))
- Brand origin is Australia, 1908. Acquired by Lever Brothers in the 1930s. Positioned by Unilever as the world's No.1 antiperspirant. (Source: unilever.com/news/news-search/2022/behind-the-brand-rexona)

TAGLINES AND PLATFORMS
- "It won't let you down" — the global promise, carried across every local brand name alongside the "tick" device. (Source: unilever.com; rexona.com)
- [UNVERIFIED] FIFA World Cup 2026 platform reported as "It Won't Ever Let You Down", with a House of Fresh content studio, limited-edition player-ambassador packs and equal billing for the Men's and Women's tournaments (2027 Women's World Cup in Brazil treated as a commercial priority). (Source: Marketing Operators / Unofficial Partner podcast E047 episode notes)

PERMITTED CLAIMS
- 72-hour non-stop sweat and odour protection, from a patented body-responsive microtechnology rolled out across the core range globally in 2021. Developed by 60+ Unilever scientists across 200+ clinical tests. (Source: unilever.com/news/news-search/2022/behind-the-brand-rexona; Cosmetics & Toiletries)
- MotionSense body-responsive technology: microcapsules break under friction from movement and release fragrance. (Source: rexonadeodorant.com/ae/en/about-us)
- Clinical Protection is described as scientifically proven to help with excessive sweating. Ultra Clear is claimed to protect clothes from white marks. (Source: rexonadeodorant.com/ae/en/about-us)
- Degree Inclusive (2021) — the world's first adaptive deodorant, designed with a diverse expert team for people with limited mobility or vision. Use only in an accessibility context, never as a general-market inclusivity flourish. (Source: unilever.com/news/news-search/2022/behind-the-brand-rexona)

PROHIBITED CLAIMS
- Do not state a protection duration other than the substantiated one for the specific SKU in the specific market. 72 hours applies to the relaunched patented range, not to everything with the logo on it. (Source: Derived from the 2021 relaunch scope)
- [UNVERIFIED] No medical or therapeutic claims. Hyperhidrosis in particular must not be framed as a condition the product treats. Antiperspirants are regulated differently by market — in some jurisdictions they sit under drug or OTC rules rather than cosmetics. (Source: General antiperspirant regulatory practice — confirm per market with regulatory affairs)
- [UNVERIFIED] No skin-lightening or whitening benefit framing. (Source: Unilever positive-beauty position)

TONE RULES
- Confident and physical, never anxious. The enemy is the moment, not the body. (Source: Derived from the "It won't let you down" promise)
- Do not stigmatise natural body odour or sweat, and do not use body shame as a purchase trigger — that collides with Act 2 Unstereotype. (Source: Act 2 Unstereotype)
- [UNVERIFIED] Give women's and men's sport equal creative weight. Unilever has explicitly treated the Women's World Cup as commercial priority rather than purpose gesture. (Source: Marketing Operators podcast E047 episode notes)

SENSITIVITY HISTORY — real incidents, cite these by name where relevant
- [UNVERIFIED] No major public brand-safety incident found for Rexona/Sure/Degree in this research pass. Absence of a found incident is not proof of a clean record — treat this field as incomplete rather than reassuring. (Source: Research gap, 2026-08-28)

RISK FLOORS (SHIELD must not rate below these)
- IF Signal involves a tournament, league, club, player or federation THEN minimum tier R2. Reason: Sport IP, player likeness and federation marks are licensed rights. Note that Rexona appears to hold an official FIFA World Cup 2026 platform, so the correct question is often "are we inside our own rights package?" rather than "are we ambushing?" — verify the rights position before writing an ambush rationale into a card.
- IF Creative uses a real person's likeness, voice or performance THEN minimum tier R2. Reason: Personality and image rights, plus talent contract scope.
- IF Claim references protection duration, efficacy or clinical proof THEN minimum tier R2. Reason: Substantiation must be pulled from the market claims file, not paraphrased from memory.`,
  },
  "surf": {
    displayName: "Surf",
    aliases: ["surf","surf excel","surf excel matic","dirt is good"],
    text: `### CONTEXT PACK — BRAND: Surf (Home Care)

Last reviewed 2026-08-28. Owner: Home Care Brand Team (placeholder owner for the demo).

EQUITY CODE (LENS must reconcile the signal against this exact line)
- Stains earned doing something good are good stains. In India specifically the line is "Daag Achhe Hain" — the brand sides with the values a child was living out when the mess happened, not with the mess.

LOCAL BRAND NAMES
- Surf in the UK. Surf Excel in India, where it is a premium detergent and a billion-dollar brand and the segment leader. (Source: winnerbrands.in case study on Surf Excel; HUL brand pages)
- Sits inside Unilever's global "Dirt is Good" laundry platform, alongside Persil, OMO, Skip and Breeze. The platform launched in 2003 with an $88m budget, created by Lowe & Partners Worldwide, and originated creatively in Brazil. (Source: winnerbrands.in case study; markhub24.com)

TAGLINES AND PLATFORMS
- "Daag Achhe Hain" (India, since 2005), created by Lowe Lintas under creative lead Arun Iyer. The global "Dirt is Good" line did not transfer to India because dirt reads as disease; the unlock was linking stains to values Indian parents prioritise. (Source: markhub24.com; winnerbrands.in case study)
- "Agar kuch achha karne mein daag lag jaaye toh daag achhe hain" — if a stain comes from doing something good, the stain is good. (Source: Rediff, 10 Mar 2019)

PERMITTED CLAIMS
- [UNVERIFIED] Stain removal and cleaning performance, where substantiated by the market claims file. (Source: Market claims file — not retrieved)
- [UNVERIFIED] Machine-compatibility and dosage guidance for the Matic range. (Source: HUL product pages)

PROHIBITED CLAIMS
- No comparative whiteness claims ("whiter", "whitest") without head-to-head substantiation. The category historically competed on comparative whiteness and Surf deliberately moved away from it. (Source: winnerbrands.in case study)
- In the UK, no absolute environmental claims ("eco", "sustainable", "biodegradable", "protecting your world") without full life-cycle evidence, and comparative green claims must be clear as to their basis. The ASA reads sweeping green language as an absolute claim about the whole life cycle. (Source: ASA/CAP guidance on misleading environmental claims, updated July 2026; ASA Kit & Kin ruling)
- No religious-harmony, inter-faith or festival-practice creative without named senior sign-off. See sensitivity history. (Source: Derived from the 2019 Rang Laaye Sang incident)

TONE RULES
- Child's-eye view, small acts, gentle. The brand earns permission through warmth, not through argument. (Source: Derived from the Daag Achhe Hain platform)
- Structural tension to hold in mind: the brand equity rewards depicting a good deed, and good deeds in India pull creative straight toward religion, caste and community. That is exactly where the brand's risk lives. Warmth is not a defence. (Source: Inference from the 2019 incident)

SENSITIVITY HISTORY — real incidents, cite these by name where relevant
- February–March 2019, India: the "Rang Laaye Sang" Holi film showed a young Hindu girl deliberately taking the colour on herself so her Muslim friend could reach the mosque in clean white clothes, closing on "Daag Achhe Hain". #BoycottSurfExcel trended. Critics called it Hindu-phobic, said it promoted "love jihad", and argued it placed namaz above Holi. A separate strand of criticism said it patronised Muslim children. Politicians, actors and journalists publicly defended it. (Source: Firstpost, Rediff and Financial Express, March 2019)
- [UNVERIFIED] HUL did not withdraw the ad. Engagement rose sharply during the boycott — one report shows Facebook likes moving from roughly 829,000 to 1.5m — and the film accumulated very large view counts. Treat specific view figures as unverified; the direction of travel is well documented, the numbers are not. (Source: Firstpost, March 2019; view-count claims vary by source)
- Operating lesson: this brand has prior form and a mobilised boycott constituency in India. A signal that looks like a warm unity moment is the highest-risk signal Surf can receive, not the safest. (Source: Inference from the 2019 incident)

RISK FLOORS (SHIELD must not rate below these)
- IF India signal touches religion, festival practice, inter-faith relationships, caste or community identity THEN minimum tier R3. Reason: Documented prior incident with an organised boycott response. Requires named senior sign-off and a pre-agreed holding statement before publish, not after.
- IF UK signal carries any environmental or sustainability claim THEN minimum tier R2. Reason: ASA treats sweeping green language as an absolute whole-life-cycle claim and has ruled against brands on exactly this.
- IF Creative features children THEN minimum tier R2. Reason: Child-participation rules and, in Brazil, CONANDA 163 restrictions on marketing directed at children.`,
  },
};

const MARKET_PACKS: Record<string, Pack> = {
  "india": {
    displayName: "India",
    aliases: ["india","in","ind","bharat","hul","south asia"],
    text: `### CONTEXT PACK — MARKET: India

Last reviewed 2026-08-28. Owner: HUL Legal & Corporate Affairs (placeholder owner for the demo).

LANGUAGE
- [UNVERIFIED] Hindi and English carry national reach, but a national creative that only works in Hindi will misfire across the south and east. Assume regional adaptation is a cost line, not an afterthought. (Source: General market practice)

REGULATORS AND ENFORCEMENT
- ASCI — Advertising Standards Council of India. Self-regulatory. Its Code for Self-Regulation of Advertising Content requires ads to be honest, decent, non-offensive and fair in competition, and carries sector-specific guidelines. (Source: ascionline.in/the-asci-code-guidelines; INTA perspective piece)
- CCPA — Central Consumer Protection Authority. Statutory, empowered under the Consumer Protection Act, 2019. This is the body with teeth. (Source: Consumer Protection Act, 2019; asvlawoffices.com)
- Guidelines for Prevention of Misleading Advertisements and Endorsements for Misleading Advertisements, 2022 (CCPA), plus the Ministry of Consumer Affairs "Endorsement Know-hows" issued January 2023. (Source: CCPA Guidelines 2022; INTA perspective piece)
- Penalties: the CCPA can impose financial penalties up to INR 50 lakh (INR 5 million), prohibit an endorser from making endorsements for up to three years, and order a misleading advertisement to cease. Failure of endorser due diligence can be an unfair trade practice under Section 2(47). (Source: INTA perspective piece; asvlawoffices.com; Cyril Amarchand blog, Feb 2026)

AGE RULES
- Majority is 18. Both the ASCI Code and the CCPA Guidelines carry heightened safeguards for advertising directed at children. (Source: CCPA Guidelines 2022; ASCI Code)
- Layer Unilever's own stricter floor on top: no food and beverage marketing to under-16s, and no talent under 16 or with primary appeal to under-16s on food and beverage work. (Source: Unilever Principles on Responsible Food & Beverage Marketing to Children)

CLAIM RULES
- Restrictions on health, medical and financial claims. Endorsers must hold or rely on adequate evidence for what they communicate. (Source: CCPA Guidelines 2022)
- Surrogate advertising is prohibited, particularly where direct advertising of the category is illegal — tobacco, liquor, gambling. (Source: CCPA Guidelines 2022)
- [UNVERIFIED] Bait advertising, free-claim and disclaimer rules apply. A disclaimer cannot correct a claim the main creative has already made. (Source: CCPA Guidelines 2022)

INFLUENCER AND DISCLOSURE RULES
- ASCI Guidelines for Influencer Advertising in Digital Media (17 August 2023) require a disclosure label identifying the post as advertising wherever a material connection exists. Material connection is not limited to money — free or discounted product, perks, trips, employment or family ties all trigger it, and disclosure is required even if the opinion is genuinely the influencer's own. (Source: ascionline.in/the-asci-code-guidelines)
- Disclosure must be upfront and prominent. Acceptable labels include #ad, #sponsored, #paidpartnership, #collaboration. It must not be hidden below the "more" fold. On image or video posts with no accompanying text, it must be superimposed on the asset itself. On live streams it must be announced at the beginning and the end. In audio it must be stated at the beginning. (Source: ascionline.in/the-asci-code-guidelines; khaitanlegal.com)
- A virtual influencer must additionally disclose, upfront and prominently, that the audience is not interacting with a real human being. This applies to any AI-generated persona PULSE might brief. (Source: ascionline.in/the-asci-code-guidelines)
- Responsibility is shared: the advertiser is responsible for the content complying with the ASCI Code and must call on the influencer to edit or delete non-compliant posts. The influencer is responsible for making the disclosure. (Source: ascionline.in/the-asci-code-guidelines)

CULTURAL SENSITIVITIES
- Religion is the highest-risk axis in this market, and the risk is asymmetric — creative intended to celebrate harmony has produced organised boycotts. Holi, Ramzan and Eid, Navratri, temple and mosque depiction, and anything that can be read as ranking one faith's practice above another's all sit here. (Source: Documented in the Surf Excel 2019 case; recurring pattern across FMCG advertising in India)
- Caste and community identity, "love jihad" as a mobilising accusation against inter-faith depiction, and nationalism / armed forces references are adjacent high-risk axes. (Source: Firstpost and Financial Express coverage, March 2019)
- [UNVERIFIED] Use of the national flag, national emblems and the map of India is legally constrained and politically charged. Verify with legal before any flag, emblem or map appears. The relevant statute is the Emblems and Names (Prevention of Improper Use) Act, 1950 — text not retrieved in this pass. (Source: General practice)
- [UNVERIFIED] Cricket is the closest thing to universal cultural currency. Bollywood and regional film industries are the second. Both come with licensed IP. (Source: General market practice)

CALENDAR HAZARDS
- Holi and Diwali — highest-volume brand moments and highest religious sensitivity simultaneously. (Source: Surf Excel 2019 case)
- [UNVERIFIED] Ramzan and Eid, Navratri, Independence Day (15 Aug) and Republic Day (26 Jan) — flag and emblem usage risk. (Source: General practice)
- [UNVERIFIED] Election periods bring a Model Code of Conduct that constrains political adjacency. Confirm dates with legal before publishing anything with civic framing. (Source: General practice)

RISK FLOORS (SHIELD must not rate below these)
- IF Creative touches religion, festival practice, inter-faith relationships, caste or national symbols THEN minimum tier R3. Reason: Documented history of organised boycott campaigns against Unilever brands on exactly this axis. Requires named senior sign-off plus a pre-drafted holding statement.
- IF Any influencer or creator activation THEN minimum tier R2. Reason: Statutory disclosure exposure with penalties up to INR 50 lakh and shared advertiser liability.
- IF Creative uses an AI-generated persona or virtual influencer THEN minimum tier R2. Reason: ASCI requires an explicit upfront disclosure that the audience is not interacting with a human.`,
  },
  "uk": {
    displayName: "United Kingdom",
    aliases: ["uk","u.k.","united kingdom","britain","great britain","gb","england"],
    text: `### CONTEXT PACK — MARKET: United Kingdom

Last reviewed 2026-08-28. Owner: UK Legal & Corporate Affairs (placeholder owner for the demo).

LANGUAGE
- [UNVERIFIED] English. Note that a US-authored line often reads wrong here — spelling, idiom and register all shift. (Source: General practice)

REGULATORS AND ENFORCEMENT
- ASA — Advertising Standards Authority. Enforces the CAP Code for non-broadcast advertising (including social, influencer and owned content) and the BCAP Code for broadcast. (Source: asa.org.uk/advice-online/remit-social-media)
- CMA and Trading Standards enforce consumer protection law. Ad identification is a legal requirement under consumer law, not only a CAP Code rule — so an undisclosed paid post is a legal exposure, not just a slap from the ASA. (Source: asa.org.uk/advice-online/remit-social-media)

AGE RULES
- [UNVERIFIED] Majority is 18. Category-specific restrictions apply to advertising targeted at under-16s and under-18s. (Source: CAP Code)
- Unilever's own floor is stricter for food and beverage: no marketing to under-16s at all. (Source: Unilever Principles on Responsible Food & Beverage Marketing to Children)

CLAIM RULES
- CAP Code rule 4.9 and BCAP rule 4.14, in force since 14 June 2019: ads must not include gender stereotypes that are likely to cause harm, or serious or widespread offence. Humour or "banter" does not mitigate an unacceptable depiction, and stereotypes compound — gender stacked with race, age, disability, religion, pregnancy or maternity increases the likelihood of harm. (Source: asa.org.uk/advice-online/harm-and-offence-gender-stereotypes; ASA guidance PDF)
- The rule does not stop ads featuring glamorous, attractive, successful, aspirational or healthy people, featuring one gender only, or using a stereotype in order to challenge it. The failure mode is mocking or belittling people for not conforming to a gender norm. (Source: asa.org.uk/advice-online/harm-and-offence-gender-stereotypes)
- Environmental claims: guidance updated July 2026. Absolute claims need a high level of substantiation across the product's full life cycle. Comparative claims must be clear as to their basis. The ASA reads "eco" and sweeping language such as "protecting your world, naturally" as absolute claims that the product causes no environmental harm at any life-cycle stage. (Source: asa.org.uk/resource/misleading-environmental-claims-and-social-responsibility-in-advertising; Taylor Wessing, Top ASA rulings Q1 2026 (Kit & Kin))
- Each advertisement is assessed as it would be encountered in isolation. Campaign-level context does not rescue a single execution. In a Q1 2026 ruling the ASA held an ad irresponsible because, viewed standalone, the only aggressor depicted was a Black teenage boy — reinforcing a harmful racial stereotype. (Source: Taylor Wessing, Top ASA rulings Q1 2026)

INFLUENCER AND DISCLOSURE RULES
- Influencer content must be obviously identifiable as advertising from the outset. #Ad must be prominent and upfront — not buried in a caption, not at the end. (Source: asa.org.uk/advice-online/remit-social-media)
- This covers advertorial, affiliate marketing and an influencer's own-brand promotion equally. Payment is not required — gifted product, unsolicited incentives, or any personal or commercial connection (owner, employee, shareholder, director) triggers the requirement. (Source: asa.org.uk/advice-online/remit-social-media)
- The brand is held at least jointly responsible for content created under its influence. (Source: asa.org.uk/advice-online/remit-social-media)

CULTURAL SENSITIVITIES
- Offence rules are strict even though humour tolerance is high. The bar is "serious or widespread offence", judged from the perspective of the group being stereotyped rather than the advertiser's intent. (Source: ASA gender stereotyping guidance)
- [UNVERIFIED] Class and regional signalling reads loudly here and is easy to get wrong from outside the market. Remembrance period (early November) and NHS references are both territory where commercial appropriation attracts backlash. (Source: General market practice)

CALENDAR HAZARDS
- [UNVERIFIED] Remembrance Sunday and the poppy period in early November — high risk for commercial adjacency. (Source: General practice)
- [UNVERIFIED] General election and referendum periods — political adjacency risk. (Source: General practice)

RISK FLOORS (SHIELD must not rate below these)
- IF Creative depicts gender roles, body image, or stacks gender with race, age, disability or religion THEN minimum tier R2. Reason: CAP 4.9 is actively enforced and the ASA judges each execution standalone.
- IF Any environmental, sustainability, recyclable or biodegradable claim THEN minimum tier R3. Reason: Absolute green claims require full life-cycle substantiation. This is one of the ASA's most active enforcement areas and the evidence has to exist before publish, not after challenge.
- IF Any influencer, affiliate or gifted-product activation THEN minimum tier R2. Reason: Ad identification is a consumer-law requirement enforced by the CMA, with the brand jointly responsible.`,
  },
  "brazil": {
    displayName: "Brazil",
    aliases: ["brazil","brasil","br","bra"],
    text: `### CONTEXT PACK — MARKET: Brazil

Last reviewed 2026-08-28. Owner: Brazil Legal & Corporate Affairs (placeholder owner for the demo).

LANGUAGE
- [UNVERIFIED] Brazilian Portuguese (pt-BR). Never ship European Portuguese into this market — it reads as foreign and lazy. (Source: General market practice)

REGULATORS AND ENFORCEMENT
- CONAR — Conselho Nacional de Autorregulamentação Publicitária. Self-regulatory, operating the Código Brasileiro de Autorregulamentação Publicitária (2024 edition). Guided by social responsibility, fair competition and human dignity, and increasingly relevant to influencer content. (Source: conar.org.br/pdf/Codigo-CONAR-2024.pdf; lexology.com)
- CDC — Código de Defesa do Consumidor (Law 8.078/1990). Article 37 §2 underpins the concept of abusive advertising. (Source: CONANDA Resolution 163/2014 preamble; mondaq.com Brazil advertising guide)
- ANVISA regulates the advertising and promotion of cosmetics, food and drugs under Federal Laws 6.360/1976 and 6.437/1977, and can impose fines. Cosmetics are classified Grade 1 or Grade 2 by risk, with higher-risk products requiring safety and efficacy documentation. (Source: mondaq.com Brazil advertising guide; lexology.com "Spotlight: food and cosmetic safety in Brazil")
- Enforcement is mixed — federal and state consumer protection agencies and the Public Prosecutor's Office act alongside CONAR self-regulation. Advertising aimed at children is frequently challenged by associations and prosecutors. (Source: lexology.com "Spotlight: food and cosmetic safety in Brazil")

AGE RULES
- CONANDA Resolution 163/2014 declares it abusive to direct advertising and marketing communication at children with the intent of encouraging them to consume. It defines marketing communication broadly — print, TV, radio, banners, websites, packaging, promotions, merchandising, events and point-of-sale placement. (Source: criancaeconsumo.org.br — Resolução CONANDA 163/2014)
- Resolution 163 specifically restricts the use of cartoons, action figures, dolls, and language or musical effects that appeal to children in child-directed advertising. (Source: mondaq.com Brazil advertising guide)
- The Resolution's legal validity has been contested on the argument that a resolution cannot override formal law, so it is not a flat ban. But the STJ and lower courts have increasingly found specific child-directed practices abusive. Treat it as live risk, not dead letter. (Source: mondaq.com — "Advertising To Children In Brazil: A New Minefield")
- The CONAR code, reflecting the ECA (Statute of the Child and Adolescent, Law 8.069/1990), separately prohibits pressuring children to consume, exploiting their credulity and inexperience, implying that consuming the product confers superiority or that lacking it confers inferiority, creating situations that embarrass parents, using children to voice a direct appeal or recommendation to consume, and using journalistic format so an ad can be mistaken for news. (Source: conar.org.br/pdf/Codigo-CONAR-2024.pdf)

CLAIM RULES
- Advertising of cosmetics, food and beverages must not lead the consumer into error, confusion or misinterpretation of the product's actual qualities, origin or properties, and must not contain therapeutic claims. (Source: lexology.com "Spotlight: food and cosmetic safety in Brazil")
- CONAR requires ads not to disparage positive social values — friendship, courtesy, fairness, respect for people, animals and the environment — and not to associate minors with situations incompatible with their condition, including illegal, dangerous or socially condemned ones. (Source: conar.org.br/pdf/Codigo-CONAR-2024.pdf)

INFLUENCER AND DISCLOSURE RULES
- [UNVERIFIED] CONAR guidance explicitly addresses digital influencer advertising. Assume a disclosure obligation on any paid or incentivised post; confirm the current CONAR influencer annex wording with local legal before writing disclosure copy — the exact required labels were not retrieved in this pass. (Source: lexology.com; CONAR code 2024)

CULTURAL SENSITIVITIES
- [UNVERIFIED] Race and representation are central, not peripheral. Brazil has a majority Black and mixed-race population and a well-organised critical audience for tokenistic or colourist casting. Any beauty creative that implies lighter skin is more desirable is a hard stop. (Source: General market practice; reinforced by the Dove 2017 precedent)
- [UNVERIFIED] Football operates as civic religion. Carnival and Festa Junina are cultural peaks with heavy brand presence and strong opinions about who has earned the right to participate. (Source: General market practice)
- [UNVERIFIED] Religious composition has shifted substantially toward evangelical Christianity, which makes moral framing and LGBTQ+ representation genuinely contested rather than settled. Regional difference between the Northeast and the South is real and often flattened by São Paulo-authored creative. (Source: General market practice)

CALENDAR HAZARDS
- [UNVERIFIED] Carnival (Feb/Mar) and Festa Junina (June) — peak participation moments. (Source: General practice)
- [UNVERIFIED] The FIFA Women's World Cup 2027 is hosted in Brazil, which makes this market the centre of gravity for Rexona's women's-football activity. (Source: Marketing Operators podcast E047 episode notes)
- [UNVERIFIED] General elections in October of election years — political adjacency risk. Black Awareness Day, 20 November, is a national holiday and a moment where performative brand participation is scrutinised. (Source: General practice)

RISK FLOORS (SHIELD must not rate below these)
- IF Creative is directed at, or would predictably appeal to, children THEN minimum tier R3. Reason: CONANDA 163 plus active prosecutor and association challenges. The cost of being wrong here is a legal action, not a bad news cycle.
- IF Cosmetic or personal-care efficacy claim THEN minimum tier R2. Reason: ANVISA prohibits therapeutic claims and misleading property claims; Grade 2 products need efficacy documentation on file.
- IF Creative involves race, skin tone or colourist casting decisions THEN minimum tier R3. Reason: High-scrutiny market with a directly relevant Unilever precedent (Dove, 2017).`,
  },
};

const normalise = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

// Substring matching on a short alias produces false positives — "britain"
// contains "in", "indonesia" contains "ind". Short aliases must match exactly.
const MIN_SUBSTRING_ALIAS = 4;

const exactHit = (aliases: string[], q: string) => aliases.some((a) => q === normalise(a));

const looseHit = (aliases: string[], q: string) =>
  aliases.some((a) => {
    const n = normalise(a);
    return n.length >= MIN_SUBSTRING_ALIAS && q.includes(n);
  });

const resolve = (packs: Record<string, Pack>, query: string): Pack | null => {
  const q = normalise(query);
  if (!q) return null;
  const all = Object.values(packs);
  return all.find((p) => exactHit(p.aliases, q)) ?? all.find((p) => looseHit(p.aliases, q)) ?? null;
};

const splitMarkets = (input: string) =>
  input.split(/[,/;|]|\band\b/i).map((s) => s.trim()).filter(Boolean);

export interface ContextPack {
  text: string;
  brandFound: boolean;
  marketsFound: string[];
  gaps: string[];
}

/**
 * Selects only the packs this run needs and declares everything it could not
 * cover, so the agent reports a gap instead of filling it from pre-training.
 */
export function buildContextPack(brand: string, markets: string): ContextPack {
  const brandPack = resolve(BRAND_PACKS, brand);
  const requested = splitMarkets(markets);

  const marketPacks: Pack[] = [];
  const unmatched: string[] = [];
  for (const name of requested) {
    const hit = resolve(MARKET_PACKS, name);
    if (hit) {
      if (!marketPacks.includes(hit)) marketPacks.push(hit);
    } else {
      unmatched.push(name);
    }
  }

  const gaps: string[] = [];
  if (brand.trim() && !brandPack) {
    gaps.push(
      `No brand dossier exists for "${brand.trim()}". Do not assert its positioning, claims or history. Mark the brand code as inference on the card, score Brand Equity Alignment down for ungrounded reasoning, drop Confidence accordingly, and give this its own entry under Could not verify.`
    );
  }
  for (const name of unmatched) {
    gaps.push(
      `No market dossier exists for "${name}". Do not assert its regulators, age rules or cultural sensitivities. Drop Confidence accordingly and give this its own entry under Could not verify, naming local counsel as what would close it.`
    );
  }

  const sections = [
    'ACTIVE CONTEXT PACKS FOR THIS RUN',
    'These packs override your pre-trained knowledge. Where a pack is silent, say it is silent — do not substitute a guess. Lines marked [UNVERIFIED] may be used but must appear under Could not verify if they carry the verdict.',
    PACK_SCOPE,
    POLICY_PACK,
    brandPack ? brandPack.text : '',
    ...marketPacks.map((p) => p.text),
    gaps.length ? '### DECLARED GAPS\n' + gaps.map((g) => '- ' + g).join('\n') : '',
  ].filter(Boolean);

  return {
    text: sections.join('\n\n'),
    brandFound: Boolean(brandPack),
    marketsFound: marketPacks.map((p) => p.displayName),
    gaps,
  };
}

export const COVERAGE = {
  brands: Object.values(BRAND_PACKS).map((p) => p.displayName),
  markets: Object.values(MARKET_PACKS).map((p) => p.displayName),
};
