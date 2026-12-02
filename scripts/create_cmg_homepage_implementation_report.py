"""Client-facing report: what was left out of the CMG homepage refresh, and why.

Written to be read by a person, not a developer. One numbered item per thing
that is not on the live page, each with a plain-language reason.

Source of truth: CMG_Home_Page_Final_Copy_Developer_Brief.docx (1 December 2026)
against the shipped homepage code in src/components/home/, and the live site.
"""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    KeepTogether,
    PageBreak,
    PageTemplate,
    Paragraph,
    NextPageTemplate,
    Spacer,
    Table,
    TableStyle,
)

OUT = Path("output/pdf/CMG_Homepage_Implementation_Report_2026-12-02.pdf")
OUT.parent.mkdir(parents=True, exist_ok=True)

RED = colors.HexColor("#C8102E")
NAVY = colors.HexColor("#152238")
INK = colors.HexColor("#243247")
MUTED = colors.HexColor("#667085")
PALE = colors.HexColor("#F5F7FA")
PALE_RED = colors.HexColor("#FFF1F3")
LINE = colors.HexColor("#D9E0EA")
GREEN = colors.HexColor("#1F7A4D")
GREEN_PALE = colors.HexColor("#EDF7F1")

styles = getSampleStyleSheet()

styles.add(ParagraphStyle(name="CoverTitle", parent=styles["Title"], fontName="Helvetica-Bold",
                          fontSize=27, leading=31, textColor=NAVY, alignment=TA_CENTER,
                          spaceAfter=12))
styles.add(ParagraphStyle(name="H1x", parent=styles["Heading1"], fontName="Helvetica-Bold",
                          fontSize=17, leading=21, textColor=NAVY, spaceBefore=12, spaceAfter=9,
                          keepWithNext=1))
styles.add(ParagraphStyle(name="H2x", parent=styles["Heading2"], fontName="Helvetica-Bold",
                          fontSize=11.0, leading=14, textColor=NAVY, spaceBefore=12, spaceAfter=4,
                          keepWithNext=1))
styles.add(ParagraphStyle(name="Bodyx", parent=styles["BodyText"], fontName="Helvetica",
                          fontSize=9.2, leading=13.8, textColor=INK, spaceAfter=5))
styles.add(ParagraphStyle(name="Leadx", parent=styles["BodyText"], fontName="Helvetica",
                          fontSize=10.4, leading=16.0, textColor=INK, spaceAfter=8))
styles.add(ParagraphStyle(name="Smallx", parent=styles["BodyText"], fontName="Helvetica",
                          fontSize=7.6, leading=10.4, textColor=MUTED, spaceAfter=4))
styles.add(ParagraphStyle(name="Tablex", parent=styles["BodyText"], fontName="Helvetica",
                          fontSize=7.4, leading=9.9, textColor=INK))
styles.add(ParagraphStyle(name="TablexB", parent=styles["BodyText"], fontName="Helvetica-Bold",
                          fontSize=7.4, leading=9.9, textColor=INK))
styles.add(ParagraphStyle(name="TableHead", parent=styles["BodyText"], fontName="Helvetica-Bold",
                          fontSize=7.5, leading=9.9, textColor=colors.white))
styles.add(ParagraphStyle(name="Callout", parent=styles["BodyText"], fontName="Helvetica",
                          fontSize=9.2, leading=13.6, textColor=NAVY, leftIndent=2, rightIndent=2))
styles.add(ParagraphStyle(name="StatNum", parent=styles["Normal"], fontName="Helvetica-Bold",
                          fontSize=19, leading=21, textColor=RED, alignment=TA_CENTER))
styles.add(ParagraphStyle(name="StatLbl", parent=styles["Normal"], fontName="Helvetica",
                          fontSize=7.4, leading=9.6, textColor=MUTED, alignment=TA_CENTER))


def P(text, style="Bodyx"):
    return Paragraph(text, styles[style])


def why(text):
    """The reason line - visually the most important line in each item."""
    return Paragraph(
        f'<font color="#C8102E"><b>Why it was left out</b></font>&nbsp;&nbsp;{text}',
        styles["Bodyx"],
    )


def lead(label, text):
    return Paragraph(f"<b>{label}</b>&nbsp;&nbsp;{text}", styles["Bodyx"])


def table(rows, widths, head_bg=NAVY, zebra=True, font_styles=None):
    data = []
    for r_index, row in enumerate(rows):
        cells = []
        for c_index, cell in enumerate(row):
            if r_index == 0:
                cells.append(P(cell, "TableHead"))
            else:
                style = "Tablex"
                if font_styles and (r_index, c_index) in font_styles:
                    style = font_styles[(r_index, c_index)]
                cells.append(P(cell, style))
        data.append(cells)

    t = Table(data, colWidths=widths, repeatRows=1, hAlign="LEFT")
    commands = [
        ("BACKGROUND", (0, 0), (-1, 0), head_bg),
        ("GRID", (0, 0), (-1, -1), 0.35, LINE),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 5.5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5.5),
        ("TOPPADDING", (0, 0), (-1, -1), 4.6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4.6),
    ]
    if zebra:
        commands.append(("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, PALE]))
    t.setStyle(TableStyle(commands))
    return t


def callout(text, background=PALE_RED, border=RED):
    t = Table([[P(text, "Callout")]], colWidths=[174 * mm])
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), background),
        ("BOX", (0, 0), (-1, -1), 0.6, border),
        ("LEFTPADDING", (0, 0), (-1, -1), 9),
        ("RIGHTPADDING", (0, 0), (-1, -1), 9),
        ("TOPPADDING", (0, 0), (-1, -1), 8),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
    ]))
    return t


def stat_strip(items):
    cells_num = [P(n, "StatNum") for n, _ in items]
    cells_lbl = [P(l, "StatLbl") for _, l in items]
    t = Table([cells_num, cells_lbl], colWidths=[174 * mm / len(items)] * len(items))
    t.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("TOPPADDING", (0, 0), (-1, 0), 9),
        ("BOTTOMPADDING", (0, 1), (-1, 1), 9),
        ("TOPPADDING", (0, 1), (-1, 1), 0),
        ("LINEBEFORE", (1, 0), (-1, -1), 0.5, LINE),
        ("BOX", (0, 0), (-1, -1), 0.5, LINE),
        ("BACKGROUND", (0, 0), (-1, -1), PALE),
    ]))
    return t


def item(num, title, asked, now, reason, close=None):
    """One numbered left-out item, kept together so it never splits across pages."""
    flow = [
        Paragraph(f'<font color="#C8102E">{num}.</font>&nbsp; {title}', styles["H2x"]),
        lead("What the brief asked for", asked),
    ]
    if now:
        flow.append(lead("What is on the page instead", now))
    flow.append(why(reason))
    if close:
        flow.append(lead("What would close it", close))
    flow.append(Spacer(1, 1.5 * mm))
    return KeepTogether(flow)


# ---------------------------------------------------------------- page furniture
def header_footer(canvas, doc):
    canvas.saveState()
    width, height = A4
    canvas.setStrokeColor(colors.HexColor("#E2E8F0"))
    canvas.setLineWidth(0.5)
    canvas.line(18 * mm, height - 16 * mm, width - 18 * mm, height - 16 * mm)
    canvas.setFont("Helvetica-Bold", 7.8)
    canvas.setFillColor(RED)
    canvas.drawString(18 * mm, height - 12 * mm, "COMMONWEALTH MIGRATION")
    canvas.setFont("Helvetica", 7.4)
    canvas.setFillColor(MUTED)
    canvas.drawRightString(width - 18 * mm, height - 12 * mm,
                           "Homepage refresh - what was left out, and why")
    canvas.line(18 * mm, 15 * mm, width - 18 * mm, 15 * mm)
    canvas.drawString(18 * mm, 9.5 * mm, "Prepared by Loud Launchers - 2 December 2026")
    canvas.drawRightString(width - 18 * mm, 9.5 * mm, f"Page {doc.page}")
    canvas.restoreState()


def cover_page(canvas, doc):
    canvas.saveState()
    width, height = A4
    canvas.setFillColor(NAVY)
    canvas.rect(0, height - 92 * mm, width, 92 * mm, stroke=0, fill=1)
    canvas.setFillColor(RED)
    canvas.rect(0, height - 96 * mm, width, 4 * mm, stroke=0, fill=1)

    canvas.setFillColor(colors.white)
    canvas.setFont("Helvetica-Bold", 8)
    canvas.drawString(20 * mm, height - 22 * mm, "IMPLEMENTATION REPORT")
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(colors.HexColor("#C9D3E3"))
    canvas.drawRightString(width - 20 * mm, height - 22 * mm, "commonwealthmigration.ca")

    canvas.setFillColor(colors.white)
    canvas.setFont("Helvetica-Bold", 27)
    canvas.drawString(20 * mm, height - 48 * mm, "What We Left Out")
    canvas.setFont("Helvetica-Bold", 15)
    canvas.setFillColor(colors.HexColor("#E8EDF5"))
    canvas.drawString(20 * mm, height - 60 * mm, "and why we left it")

    canvas.setFont("Helvetica", 9.6)
    canvas.setFillColor(colors.HexColor("#C9D3E3"))
    canvas.drawString(20 * mm, height - 76 * mm,
                      "Every item from the brief that is not on the live page.")
    canvas.drawString(20 * mm, height - 81.5 * mm,
                      "One numbered point each, with a plain reason.")

    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(MUTED)
    canvas.drawString(20 * mm, 30 * mm, "Homepage refresh")
    canvas.drawString(20 * mm, 24 * mm, "2 December 2026")
    canvas.drawRightString(width - 20 * mm, 24 * mm, "Loud Launchers")
    canvas.restoreState()


# ---------------------------------------------------------------------- document
doc = BaseDocTemplate(
    str(OUT),
    pagesize=A4,
    leftMargin=18 * mm,
    rightMargin=18 * mm,
    topMargin=24 * mm,
    bottomMargin=22 * mm,
    title="CMG homepage refresh - what was left out, and why",
    author="Loud Launchers",
)

frame_cover = Frame(18 * mm, 22 * mm, 174 * mm, 238 * mm, id="cover")
frame_body = Frame(18 * mm, 22 * mm, 174 * mm, 250 * mm, id="body")

doc.addPageTemplates([
    PageTemplate(id="Cover", frames=[frame_cover], onPage=cover_page),
    PageTemplate(id="Body", frames=[frame_body], onPage=header_footer),
])

A = []

# ------------------------------------------------------------------------- cover
A.append(Spacer(1, 78 * mm))
A.append(P("This document lists the eleven things in the December brief that are "
           "not on the live page, and gives the reason for each one.", "Leadx"))
A.append(Spacer(1, 3 * mm))
A.append(P("It is written to be read by a person, not a developer. Every point says what the "
           "brief asked for, what is on the page instead, and why. Where something is still "
           "needed, the last line of that point says what would close it.", "Bodyx"))
A.append(Spacer(1, 2 * mm))
A.append(P("Nothing on this list is an oversight, and nothing on it stops the page from going "
           "live. The page is already live at commonwealthmigration.ca.", "Bodyx"))

A.append(NextPageTemplate("Body"))
A.append(PageBreak())

# ------------------------------------------------------------------- the summary
A.append(P("The list at a glance", "H1x"))
A.append(P("Eleven items. Two need something only CMG can provide. Seven were left out "
           "because building them would have worked against the site. Two are optional, or "
           "need a decision before any work can start.", "Bodyx"))
A.append(Spacer(1, 2 * mm))

rows = [
    ["#", "What was left out", "Why, in one line"],
    ["1", "The hero photograph",
     "No photo of Pankaj at the office was supplied. The existing site image is still in place."],
    ["2", "The profile detail line",
     "The brief gives the instruction to add facts, not the facts. The official register "
     "publishes no licence date."],
    ["3", "The 13 brief URLs, and the 7 pages they describe",
     "Those pages do not exist. Creating them would put two pages in competition for the same "
     "search term."],
    ["4", "The brief's structured-data block, pasted as-is",
     "It would describe the same business twice on the same page, which is a fault rather than "
     "an improvement."],
    ["5", "Rating markup on the reviews",
     "The brief forbids it, and Google's rules do too. It carries a penalty risk."],
    ["6", "The embedded Google map",
     "No embed link was supplied. The office's real coordinates are already on the site, so a "
     "map card was used instead."],
    ["7", "The static share image file",
     "It was never supplied. A generated share card already does the same job."],
    ["8", "The \u201cRead Pankaj's full profile\u201d link",
     "That page returns 404 on the live site."],
    ["9", "One page per draw",
     "No such page exists, and making one per draw would create a page every few days with "
     "almost nothing on it."],
    ["10", "The live Google reviews feed",
     "The brief marks it optional. It needs a Google Places API key and billing."],
    ["11", "A processing-times page",
     "Unlike the other pages, there is no existing equivalent. It is a dataset that changes "
     "every week, not a copy job."],
]
A.append(table(rows, [8 * mm, 58 * mm, 108 * mm],
               font_styles={(r, 1): "TablexB" for r in range(1, len(rows))}))
A.append(Spacer(1, 4 * mm))

A.append(stat_strip([
    ("11", "items left out"),
    ("2", "need CMG material"),
    ("7", "deliberately not built"),
    ("2", "optional or pending a decision"),
]))

A.append(Spacer(1, 5 * mm))
A.append(callout(
    "The page is complete and live. Each of the eleven items below is either waiting on "
    "material, deliberately excluded for a stated reason, or optional. None of them is a "
    "broken part of the page.",
    background=GREEN_PALE, border=GREEN))

A.append(Spacer(1, 5 * mm))
A.append(P("How the eleven are grouped", "H2x"))
A.append(P("<b>Part A - points 1 and 2.</b> Waiting on material that does not exist yet. "
           "Nothing could be invented, so nothing was published.", "Bodyx"))
A.append(P("<b>Part B - points 3 to 9.</b> Deliberately not built. Doing what the brief said "
           "literally would have hurt search ranking, structured data or page speed.", "Bodyx"))
A.append(P("<b>Part C - points 10 and 11.</b> Optional in the brief, or waiting on a decision "
           "from CMG before work can start.", "Bodyx"))

A.append(PageBreak())

# ------------------------------------------------------------------------ part A
A.append(P("Part A &nbsp;&middot;&nbsp; Waiting on material", "H1x"))
A.append(P("These two need something that does not exist yet. Neither could be invented, so "
           "neither is on the page.", "Bodyx"))
A.append(Spacer(1, 2 * mm))

A.append(item(
    1, "The hero photograph",
    "A real photograph of Pankaj Khanna at the Brampton office. Landscape, at least 1920 by "
    "1080. The brief rules out stock photography.",
    "The site's existing office photograph, <i>canadian-flag-modern-office.webp</i>. It is "
    "served at five widths - 48&nbsp;KB at 640&nbsp;px up to 272&nbsp;KB at 1920&nbsp;px - so "
    "phones do not download the large version.",
    "No photograph of Pankaj at the office has been supplied, and CMG asked for the current "
    "image to be left in place. Substituting a stock photo would break the brief's own rule.",
    "Send the photograph. Replacing it is one image file and one line of alt text.",
))

A.append(item(
    2, "The profile detail line",
    "A bracketed instruction inside the consultant section: "
    "<i>[ADD: year licensed &middot; education &middot; languages &middot; memberships]</i>.",
    "Her name, the RCIC designation, licence number R711256, that she is CICC-regulated, and "
    "her three areas of expertise. No bracketed text appears on the page and no fact was "
    "invented.",
    "The brief contains the instruction but not the facts. There is no year, no school, no "
    "list of languages and no list of memberships anywhere in the document. The official CICC "
    "register was checked on 2 December 2026: it confirms the licence is active and in good "
    "standing, but it does not publish when the licence began. Its &ldquo;Licensee "
    "Details&rdquo; tab returns &ldquo;No content found.&rdquo;",
    "Supply the four facts and they can be added in a few minutes. If the section reads well "
    "as it stands, nothing needs to happen.",
))

A.append(Spacer(1, 3 * mm))

# ------------------------------------------------------------------------ part B
A.append(P("Part B &nbsp;&middot;&nbsp; Deliberately not built", "H1x"))
A.append(P("These seven were in the brief and are absent on purpose. In each case, doing what "
           "the brief literally said would have damaged something that already works - search "
           "ranking, structured data, or the speed of the page.", "Bodyx"))
A.append(Spacer(1, 2 * mm))

A.append(item(
    3, "The thirteen brief URLs, and the seven pages behind them",
    "The brief's own note asks the developer to &ldquo;confirm each link matches the live page "
    "URL&rdquo;. It also asks for seven new pages: /fees, /draws, /processing-times, "
    "/checklists, /about/pankaj-khanna-rcic, /refusals and /employers.",
    "Every card on the page points at a real page that already exists and answers the same "
    "question. The full before-and-after list is below.",
    "The check was done and it failed: thirteen of the brief's fourteen addresses do not exist "
    "on the site. Building them would have created a second, near-identical set of pages "
    "competing with the originals for the same search terms. Google then has to choose one, "
    "the ranking signal splits between them, and both tend to do worse than the single page "
    "did. On a site whose service pages already rank, that is a loss.",
    "Nothing, unless CMG wants to move to the brief's shorter addresses. That is a "
    "redirect-and-retire project rather than a homepage change, and it should be planned on "
    "its own.",
))

A.append(Spacer(1, 2 * mm))
A.append(P("What the brief asked for, and what the page links to", "H2x"))

rows = [
    ["Card", "Brief address", "Address actually used"],
    ["Express Entry &amp; PR", "/immigrate/express-entry", "/immigrate/express-entry"],
    ["Provincial Nominee Programs", "/immigrate/pnp",
     "/immigrate/provincial-nominee-program-all-provinces-consolidated"],
    ["Work permits &amp; LMIA", "/work/work-permits",
     "/work-and-study/canada-work-permit-overview"],
    ["Study permits", "/study/study-permit", "/work-and-study/canada-study-permit"],
    ["Family sponsorship", "/sponsorship/spousal-sponsorship",
     "/sponsor/family-sponsorship-overview-all-categories"],
    ["Visitor visa &amp; Super Visa", "/visit/visitor-visa",
     "/visit/visitor-visa-trv-and-super-visa-combined"],
    ["Refusals &amp; complex cases", "/refusals",
     "/inadmissibility-and-appeals/refusal-and-pfl-response"],
    ["Citizenship &amp; PR cards", "/citizenship",
     "/citizenship/pr-card-renewal-and-citizenship-combined-overview"],
    ["Business immigration", "not in the brief",
     "/immigrate/business-immigration-and-start-up-visa"],
]
A.append(table(rows, [36 * mm, 44 * mm, 94 * mm],
               font_styles={(r, 2): "TablexB" for r in range(1, len(rows))}))
A.append(Spacer(1, 3.5 * mm))

rows = [
    ["Brief address", "Address actually used"],
    ["/tools/crs-calculator", "/tools/crs-calculator-canada"],
    ["/tools/fsw-67-points", "/tools/fsw-67-point-calculator"],
    ["/tools/clb-converter", "/tools/clb-calculator"],
    ["/tools/noc-finder", "/tools/noc-finder-canada"],
    ["/tools/pnp-finder", "/tools/pnp-eligibility-canada"],
    ["/checklists", "/tools/document-checklist-canada"],
    ["/draws", "/immigration-draws and /pnp-draws"],
    ["/contact", "/contact/book-immigration-consultation-canada"],
    ["/fees, /employers", "The fee table and the employer section, both on the homepage"],
    ["/processing-times", "Not published - see point 11"],
]
A.append(table(rows, [52 * mm, 122 * mm],
               font_styles={(r, 1): "TablexB" for r in range(1, len(rows))}))
A.append(Spacer(1, 4 * mm))

A.append(callout(
    "All 161 internal links on the live homepage were requested one at a time against "
    "commonwealthmigration.ca. Every one returned 200. There is no broken link and no link to "
    "a page that does not exist.",
    background=GREEN_PALE, border=GREEN))

A.append(Spacer(1, 3 * mm))

A.append(item(
    4, "The brief's structured-data block, pasted in as written",
    "A block of structured data - the machine-readable description of the business - to be "
    "pasted into the page, with any other business description on the homepage removed.",
    "The site builds that description in code. It already declares the business, the website, "
    "the person, the page and the breadcrumb trail. One thing was added: the FAQ block, which "
    "was genuinely missing.",
    "Pasting the brief's block would have described the same business twice on the same page. "
    "Two records with the same identifier is a known fault that search engines have to "
    "resolve, not an upgrade. The existing records were compared against the brief's values "
    "instead - legal name, address, phone, opening hours, area served, languages and the RCIC "
    "credential - and they all match.",
    "Nothing. The page now carries six kinds of structured data, including the FAQ block the "
    "brief asked for.",
))

A.append(item(
    5, "Rating markup on the reviews",
    "Star ratings attached to the review quotes, so search results can show a rating.",
    "The four quotes as plain text cards, with the reviewer's published first name and "
    "initial, plus a link to the live Google profile.",
    "The brief rules this out itself, and it is right to. Google does not allow a business to "
    "attach rating markup to reviews about itself, and marking up reviews collected on another "
    "platform can trigger a manual penalty. The rating would have been a short-term decoration "
    "with a real risk attached.",
    "Nothing. The trust signal is carried by the quotes themselves and by the link to Google.",
))

A.append(item(
    6, "The embedded Google map",
    "An embedded live map in the office section, using a placeholder embed link.",
    "A map card with the full address, the coordinates, opening hours and an &ldquo;Open in "
    "Google Maps&rdquo; link.",
    "No embed link was supplied, but the site already holds the office's real coordinates and "
    "a Google Maps link carrying the actual place ID, so the map is one click away. An "
    "embedded map would also have loaded roughly 700&nbsp;KB of third-party script on every "
    "visit, on a page whose speed target is 2.5 seconds on a phone.",
    "Send the embed link if the live map is preferred. It is a small change, and it should be "
    "weighed against the page-speed cost.",
))

A.append(item(
    7, "The static share image",
    "A 1200 by 630 JPEG at /images/og-home-cmg.jpg, to be the picture shown when the page is "
    "shared.",
    "The site's generated share card, which composes the brand mark, the page title and the "
    "artwork at request time.",
    "The image file was never supplied. Pointing at a file that does not exist means every "
    "share on LinkedIn, WhatsApp or X shows a blank card, which is worse than having no custom "
    "image at all. The generated card cannot break and always matches the page title.",
    "Drop in the JPEG if a specific image is wanted. It replaces one line.",
))

A.append(Spacer(1, 3 * mm))

A.append(item(
    8, "The \u201cRead Pankaj's full profile\u201d link",
    "A link from the consultant section to /about/pankaj-khanna-rcic.",
    "The button now reads &ldquo;Verify on the CICC register&rdquo; and goes to her actual "
    "record on the regulator's public register.",
    "That page returns 404 on the live site. Linking to it would have sent visitors to an "
    "error page. The register record is the stronger link in any case: it is the regulator's "
    "own entry, showing licence number R711256, the licence class, and that she is eligible to "
    "provide service with no disciplinary records.",
    "Nothing, unless a profile page is written later. Then it can be linked as well.",
))

A.append(item(
    9, "One page per draw",
    "Each draw in the draws section linking to its own page, at an address built from the "
    "draw date and category.",
    "Each draw links to the existing draw indexes, which carry the full round history.",
    "No such page exists. Building one per draw means a new page every few days, most of them "
    "a single sentence and a table row. Pages like that are the clearest example of thin "
    "content, and they would dilute the draws pages that already rank.",
    "Nothing. The index pages already answer the question a reader has.",
))

A.append(Spacer(1, 3 * mm))

# ------------------------------------------------------------------------ part C
A.append(P("Part C &nbsp;&middot;&nbsp; Optional, or waiting on a decision", "H1x"))
A.append(P("Neither of these is missing by accident. One is optional in the brief's own words; "
           "the other needs a decision before any work can start.", "Bodyx"))
A.append(Spacer(1, 2 * mm))

A.append(item(
    10, "The live Google reviews feed",
    "An optional swap: replace the four written quotes with a live feed of Google reviews.",
    "The four quotes as cards, with the reviewer's name and initial, and links to the Google "
    "profile.",
    "The brief marks it optional. A live feed needs a Google Places API key, a billing account "
    "against it, and a cache on the server so the page does not call Google on every visit. "
    "That is real setup work, and the four quotes already carry the same message.",
    "An API key from CMG. With that, it is about an hour's work plus the caching.",
))

A.append(item(
    11, "A processing-times page",
    "A page at /processing-times showing current IRCC processing times.",
    "Nothing yet. The draws section does show when its own data was last checked.",
    "This is the one page in the brief with no existing equivalent on the site, so there was "
    "nothing to fold its content into. It is also not a copy job: processing times change every "
    "week, so publishing them means committing to sourcing and refreshing a dataset "
    "indefinitely. Publishing stale times on an immigration site is worse than publishing none.",
    "A decision from CMG on three things: whether to publish them, where the numbers come from, "
    "and who refreshes them, and how often.",
))

A.append(PageBreak())

# ---------------------------------------------------------------------- removals
A.append(P("Also worth knowing: what came off the old page", "H1x"))
A.append(P("These were not left out - they were removed on purpose, because the brief asked "
           "for it or because they were working against the page.", "Bodyx"))
A.append(Spacer(1, 2 * mm))

rows = [
    ["Removed", "Why"],
    ["The \u201cPlan your next Canadian immigration step\u201d block",
     "It repeated the closing call to action a few screens above the real one. Two identical "
     "asks on one page weaken both."],
    ["The repeated \u201cNot sure which pathway fits\u201d and \u201cExplore the guides\u201d "
     "blocks",
     "Each appeared twice. One copy of each was kept."],
    ["Judicial review listed as a service",
     "The firm refers Federal Court work to lawyers. Listing it as a service overstated what is "
     "actually offered, which is a compliance risk for a regulated firm."],
    ["The Toronto skyline hero image",
     "Replaced before this refresh. The brief confirms the current office photograph."],
]
A.append(table(rows, [60 * mm, 114 * mm],
               font_styles={(r, 0): "TablexB" for r in range(1, len(rows))}))

A.append(Spacer(1, 6 * mm))
A.append(P("How to check any of this yourself", "H1x"))

rows = [
    ["What to check", "Where"],
    ["The live page", "commonwealthmigration.ca"],
    ["Her licence and standing", "register.college-ic.ca, search College ID R711256"],
    ["That the profile page really is missing",
     "commonwealthmigration.ca/about/pankaj-khanna-rcic returns 404"],
    ["That the FAQ data is present",
     "Any structured-data validator run against the homepage shows six types, including FAQ"],
    ["That no placeholder text was published",
     "Search the page for a square bracket, or for the words TBD or TBC. None appear."],
]
A.append(table(rows, [60 * mm, 114 * mm],
               font_styles={(r, 0): "TablexB" for r in range(1, len(rows))}))

A.append(Spacer(1, 6 * mm))
A.append(callout(
    "In short: the page is finished and live. Eleven things from the brief are not on it. Two "
    "are waiting on material from CMG, seven were left out for reasons that protect the site, "
    "and two are optional or need a decision. Every one of them is listed above with its "
    "reason."))

doc.build(A)
print(f"wrote {OUT} ({OUT.stat().st_size // 1024} KB)")
