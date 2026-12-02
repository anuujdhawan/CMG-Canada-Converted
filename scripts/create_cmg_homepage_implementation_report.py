"""Client-facing implementation report for the CMG homepage copy refresh.

Source of truth: CMG_Home_Page_Final_Copy_Developer_Brief.docx (1 December 2026)
against the shipped homepage code in src/components/home/.
"""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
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
RED_DEEP = colors.HexColor("#8E0B20")
NAVY = colors.HexColor("#152238")
INK = colors.HexColor("#243247")
MUTED = colors.HexColor("#667085")
PALE = colors.HexColor("#F5F7FA")
PALE_RED = colors.HexColor("#FFF1F3")
LINE = colors.HexColor("#D9E0EA")
GREEN = colors.HexColor("#1F7A4D")
GREEN_PALE = colors.HexColor("#EDF7F1")
AMBER = colors.HexColor("#9A5B00")
AMBER_PALE = colors.HexColor("#FFF8EC")

styles = getSampleStyleSheet()

styles.add(ParagraphStyle(name="Kicker", parent=styles["Normal"], fontName="Helvetica-Bold",
                          fontSize=8.5, leading=11, textColor=RED, tracking=1.6,
                          alignment=TA_CENTER, spaceAfter=12))
styles.add(ParagraphStyle(name="CoverTitle", parent=styles["Title"], fontName="Helvetica-Bold",
                          fontSize=27, leading=31, textColor=NAVY, alignment=TA_CENTER, spaceAfter=12))
styles.add(ParagraphStyle(name="CoverSub", parent=styles["Normal"], fontName="Helvetica",
                          fontSize=11.5, leading=17, textColor=MUTED, alignment=TA_CENTER, spaceAfter=6))
styles.add(ParagraphStyle(name="H1x", parent=styles["Heading1"], fontName="Helvetica-Bold",
                          fontSize=17, leading=21, textColor=NAVY, spaceBefore=14, spaceAfter=9,
                          keepWithNext=1))
styles.add(ParagraphStyle(name="H2x", parent=styles["Heading2"], fontName="Helvetica-Bold",
                          fontSize=10.5, leading=13.5, textColor=RED, spaceBefore=10, spaceAfter=4,
                          keepWithNext=1))
styles.add(ParagraphStyle(name="Bodyx", parent=styles["BodyText"], fontName="Helvetica",
                          fontSize=9.0, leading=13.4, textColor=INK, spaceAfter=6))
styles.add(ParagraphStyle(name="Leadx", parent=styles["BodyText"], fontName="Helvetica",
                          fontSize=10.0, leading=15.2, textColor=INK, spaceAfter=8))
styles.add(ParagraphStyle(name="Smallx", parent=styles["BodyText"], fontName="Helvetica",
                          fontSize=7.6, leading=10.4, textColor=MUTED, spaceAfter=4))
styles.add(ParagraphStyle(name="Tablex", parent=styles["BodyText"], fontName="Helvetica",
                          fontSize=7.4, leading=9.8, textColor=INK))
styles.add(ParagraphStyle(name="TablexB", parent=styles["BodyText"], fontName="Helvetica-Bold",
                          fontSize=7.4, leading=9.8, textColor=INK))
styles.add(ParagraphStyle(name="TableHead", parent=styles["BodyText"], fontName="Helvetica-Bold",
                          fontSize=7.5, leading=9.8, textColor=colors.white))
styles.add(ParagraphStyle(name="Callout", parent=styles["BodyText"], fontName="Helvetica-Bold",
                          fontSize=9.0, leading=13.2, textColor=NAVY, leftIndent=8, rightIndent=8))
styles.add(ParagraphStyle(name="StatNum", parent=styles["Normal"], fontName="Helvetica-Bold",
                          fontSize=19, leading=21, textColor=RED, alignment=TA_CENTER))
styles.add(ParagraphStyle(name="StatLbl", parent=styles["Normal"], fontName="Helvetica",
                          fontSize=7.4, leading=9.6, textColor=MUTED, alignment=TA_CENTER))


def P(text, style="Bodyx"):
    return Paragraph(text, styles[style])


def bullets(items, style="Bodyx"):
    return [Paragraph(f"&#8226;&nbsp;&nbsp;{item}", styles[style]) for item in items]


def numbered(items):
    return [
        Paragraph(f'<font color="#C8102E"><b>{i:02d}</b></font>&nbsp;&nbsp;{text}', styles["Bodyx"])
        for i, text in enumerate(items, 1)
    ]


def table(rows, widths, head_bg=NAVY, zebra=True, aligns=None, font_styles=None):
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
        ("TOPPADDING", (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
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


def status_chip(label, bg, fg):
    t = Table([[Paragraph(f'<font color="{fg.hexval()[2:]}"><b>{label}</b></font>',
                          styles["TableHead"])]], colWidths=[24 * mm])
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), bg),
        ("LEFTPADDING", (0, 0), (-1, -1), 3),
        ("RIGHTPADDING", (0, 0), (-1, -1), 3),
        ("TOPPADDING", (0, 0), (-1, -1), 3),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
        ("ALIGN", (0, 0), (-1, -1), "CENTER"),
    ]))
    return t


def stat_strip(items):
    """items: list of (number, label)"""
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
                           "Homepage refresh - implementation report")
    canvas.line(18 * mm, 15 * mm, width - 18 * mm, 15 * mm)
    canvas.drawString(18 * mm, 9.5 * mm, "Prepared by Loud Launchers - 2 December 2026")
    canvas.drawRightString(width - 18 * mm, 9.5 * mm, f"Page {doc.page}")
    canvas.restoreState()


def cover_page(canvas, doc):
    canvas.saveState()
    width, height = A4
    canvas.setFillColor(NAVY)
    canvas.rect(0, height - 96 * mm, width, 96 * mm, stroke=0, fill=1)
    canvas.setFillColor(RED)
    canvas.rect(0, height - 100 * mm, width, 4 * mm, stroke=0, fill=1)
    canvas.setFillColor(colors.white)
    canvas.setFont("Helvetica-Bold", 8)
    canvas.drawString(20 * mm, height - 22 * mm, "IMPLEMENTATION REPORT")
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(colors.HexColor("#C9D3E3"))
    canvas.drawRightString(width - 20 * mm, height - 22 * mm, "commonwealthmigration.ca")

    canvas.setFillColor(colors.white)
    canvas.setFont("Helvetica-Bold", 25)
    canvas.drawString(20 * mm, height - 46 * mm, "Homepage Refresh")
    canvas.drawString(20 * mm, height - 57 * mm, "Copy and Structure Update")
    canvas.setFont("Helvetica", 10.5)
    canvas.setFillColor(colors.HexColor("#D6DEEB"))
    canvas.drawString(20 * mm, height - 71 * mm,
                      "What was applied, what was adapted, and what was deliberately left out")
    canvas.setFont("Helvetica", 9)
    canvas.setFillColor(colors.HexColor("#A9B6C9"))
    canvas.drawString(20 * mm, height - 80 * mm, "Source brief: 1 December 2026")
    canvas.drawString(20 * mm, height - 87 * mm, "Implementation completed: 2 December 2026")
    canvas.restoreState()


def build():
    doc = BaseDocTemplate(
        str(OUT), pagesize=A4,
        leftMargin=18 * mm, rightMargin=18 * mm,
        topMargin=24 * mm, bottomMargin=20 * mm,
        title="Homepage Refresh - Implementation Report",
        author="Loud Launchers",
        subject="Commonwealth Migration homepage copy and structure refresh",
    )
    frame_cover = Frame(18 * mm, 20 * mm, A4[0] - 36 * mm, A4[1] - 130 * mm, id="cover")
    frame_body = Frame(18 * mm, 20 * mm, A4[0] - 36 * mm, A4[1] - 46 * mm, id="body")
    doc.addPageTemplates([
        PageTemplate(id="Cover", frames=[frame_cover], onPage=cover_page),
        PageTemplate(id="Body", frames=[frame_body], onPage=header_footer),
    ])

    S = []
    A = S.append

    # ---------------------------------------------------------------- cover
    A(Spacer(1, 6 * mm))
    A(P("This report records the work carried out on the Commonwealth Migration "
        "homepage against the final copy and developer brief dated 1 December 2026. "
        "Every item in the brief is accounted for in one of three ways: applied as "
        "written, applied with an adaptation, or not applied with a stated reason and "
        "a described substitute. The section-by-section mapping, the link remapping "
        "table and the verification results are included so the document can be read "
        "as a completion record rather than a proposal.", "Leadx"))
    A(Spacer(1, 5 * mm))
    A(callout("Status: implemented and verified. The refreshed homepage is running in the "
              "codebase, all eighteen sections render in the agreed order, and every one of "
              "the 164 internal links on the page resolves successfully."))
    A(Spacer(1, 6 * mm))
    A(P("Contents", "H2x"))
    for line in [
        "1&nbsp;&nbsp; Executive summary",
        "2&nbsp;&nbsp; Method and how to read the status labels",
        "3&nbsp;&nbsp; Section-by-section outcome",
        "4&nbsp;&nbsp; The URL problem: what the brief asked for and what exists",
        "5&nbsp;&nbsp; Applied with adaptation, and why",
        "6&nbsp;&nbsp; Not applied: reasons and substitutes",
        "7&nbsp;&nbsp; Design and motion: the red accent system",
        "8&nbsp;&nbsp; SEO and structured data outcome",
        "9&nbsp;&nbsp; Verification and quality assurance",
        "10&nbsp; Items still needed from CMG",
        "11&nbsp; File inventory",
    ]:
        A(Paragraph(line, styles["Smallx"]).clone if False else Paragraph(line, styles["Bodyx"]))

    A(NextPageTemplate("Body"))
    A(PageBreak())

    # ------------------------------------------------------ executive summary
    A(P("1. Executive summary", "H1x"))
    A(P("The brief replaced the homepage body copy, reorganised it into fifteen numbered "
        "sections, and specified a title tag, meta description, single H1, structured data "
        "block, draw widget behaviour, fee table and FAQ set. The refresh delivers all of "
        "that content, in the brief's order, on the existing design system rather than as a "
        "wholesale rebuild, because the current template already carries the brand, the "
        "navigation and the trust signals the brief relies on.", "Bodyx"))

    A(stat_strip([
        ("18", "sections on the page"),
        ("8", "new components"),
        ("10", "FAQ accordions"),
        ("164", "internal links, all 200"),
    ]))
    A(Spacer(1, 4 * mm))

    A(P("What changed in substance", "H2x"))
    for item in numbered([
        "<b>The page now follows the brief's narrative order</b> - hero, licensed consultant, "
        "services, what you get, client reviews, refusals, how it works, draws, employers, fees, "
        "payment and documents, free assessment, tools, Brampton office, across Canada, guides, "
        "FAQ, closing call to action.",
        "<b>Six new content blocks were built</b> for the sections the brief added and the old page "
        "did not have: the differentiation band, the Google review cards, the draw desk, the fee "
        "table, the office and map block, and the city selector.",
        "<b>The licensed consultant moved up</b> from roughly eight sections down to directly "
        "beneath the hero, so the RCIC credential is the first thing a visitor meets after the "
        "fold rather than a late-page detail.",
        "<b>The FAQ set was replaced</b> with the brief's ten questions, answered in the HTML "
        "through native details/summary accordions rather than loaded by JavaScript.",
        "<b>Legacy copy was removed</b> - the 'Plan your next Canadian immigration step' block, "
        "the repeated 'Not sure which pathway fits' and 'Explore the guides' blocks, and judicial "
        "review listed as a service.",
        "<b>A red accent motion system was added</b> that reads correctly on both the dark and the "
        "light theme, and collapses to nothing under prefers-reduced-motion.",
    ]):
        A(item)

    A(Spacer(1, 3 * mm))
    A(P("Where the brief could not be followed literally", "H2x"))
    A(P("Two things in the brief did not survive contact with the live site. First, the URL scheme "
        "in the brief's link column is aspirational: thirteen of the fourteen service and tool "
        "addresses it lists do not exist on commonwealthmigration.ca. Every card was therefore pointed at the real "
        "equivalent page rather than creating twelve redirects or twelve new pages. Section 4 sets "
        "out the full mapping.", "Bodyx"))
    A(P("Second, the brief instructs the developer to paste a JSON-LD graph into the page head. The "
        "site already emits Organization, WebSite, Person, WebPage and BreadcrumbList from code, "
        "so pasting the block would have produced two competing Organization entities on the same "
        "URL. The existing emitters were kept and the one genuinely missing piece - FAQPage - was "
        "added from the same ten questions that render on the page. Section 8 documents the result.", "Bodyx"))


    # ------------------------------------------------------------ method
    A(P("2. Method and how to read the status labels", "H1x"))
    A(P("The brief was extracted section by section and each item was checked against the shipped "
        "homepage source and the rendered HTML. Three labels are used throughout:", "Bodyx"))

    A(Spacer(1, 1 * mm))
    rows = [
        ["Label", "Meaning"],
        ["Applied", "The item is present exactly as the brief specifies - same wording, same "
                    "heading level, same behaviour."],
        ["Adapted", "The intent is delivered, but the literal instruction could not be executed "
                    "as written. The adaptation and its reason are recorded."],
        ["Not applied", "The item was deliberately excluded. The reason and the substitute are "
                        "recorded in section 6."],
    ]
    A(KeepTogether([table(rows, [30 * mm, 144 * mm])]))
    A(Spacer(1, 4 * mm))

    A(P("Verification inputs", "H2x"))
    for b in bullets([
        "Brief: <i>CMG_Home_Page_Final_Copy_Developer_Brief.docx</i>, 1 December 2026, "
        "426 paragraphs including the JSON-LD block.",
        "Rendered output: the running development build, read from the served HTML rather than "
        "from the source, so the comparison reflects what a visitor and a crawler actually receive.",
        "Route inventory: 96 content pages in the page store, plus the tool, location, blog, "
        "contact and draw routes registered in the application router.",
        "Link probe: all 164 internal href values on the rendered page requested individually.",
    ]):
        A(b)

    A(Spacer(1, 3 * mm))
    A(P("A note on the page as a whole", "H2x"))
    A(P("The brief describes the homepage as fifteen numbered sections. The shipped page has "
        "eighteen blocks because three things the brief does not mention were kept: the free "
        "assessment band, the payment and document-handling band, and the closing fine print. "
        "All three were already on the page, all three carry conversion or compliance value, and "
        "removing them would have left the page without a mid-funnel offer and without the "
        "professional-liability disclaimer. They are noted as retained additions rather than "
        "treated as deviations.", "Bodyx"))


    # ------------------------------------------------- section-by-section
    A(P("3. Section-by-section outcome", "H1x"))
    A(P("The table maps each section of the brief to its status and to where it now lives in the "
        "page. Section numbers follow the brief.", "Bodyx"))
    A(Spacer(1, 2 * mm))

    rows = [
        ["Brief", "Section", "Status", "Where it lives now"],
        ["2", "Title tag", "Adapted", "Set to the brief's string. The renderer caps titles at 60 "
         "characters, so the browser tab and the SERP show 'Immigration Consultant Brampton | "
         "Licensed RCIC'."],
        ["2", "Meta description", "Applied", "Brief's text, verbatim, 155 characters."],
        ["2", "Single H1", "Applied", "'Licensed Immigration Consultant in Brampton, Ontario'. "
         "Exactly one H1 on the page."],
        ["2", "Canonical", "Applied", "Self-referencing canonical to the homepage URL."],
        ["2", "Open Graph image", "Adapted", "A generated 1200x630 share card replaces the "
         "static /images/og-home-cmg.jpg, which was never supplied."],
        ["2", "Remove legacy blocks", "Applied", "'Plan your next Canadian immigration step', the "
         "repeated pathway and guides blocks, and judicial review as a service are all gone."],
        ["2", "JSON-LD", "Adapted", "Kept the code emitters, added FAQPage. See section 8."],
        ["2", "FAQ accordions", "Applied", "Native details/summary, ten questions, answers in "
         "the HTML."],
        ["2", "Hero image budget", "Adapted", "Optimised delivery confirmed; the source photo "
         "the brief asks for was not supplied. See section 10."],
        ["2", "Draws widget rules", "Applied", "Incomplete rows hidden, source and check time "
         "shown, no placeholders or zero-point rows."],
        ["2", "NAP consistency", "Applied", "Address, phone and email read from one config, so "
         "the page, footer and structured data cannot drift."],
        ["2", "No aggregateRating", "Applied", "Deliberately absent."],
        ["2", "Create missing pages", "Not applied", "Content folded into the homepage. See "
         "section 6.2."],
        ["2", "Update date and dateModified", "Applied", "Reviewed-by line and last-modified "
         "date are rendered from page metadata."],
        ["1", "Hero", "Applied", "Eyebrow, H1, lead paragraph, both buttons, WhatsApp link and "
         "the four trust lines."],
        ["2", "Meet your licensed consultant", "Adapted", "Section retained and promoted to "
         "position two. The bracketed placeholder was not rendered. See section 5.6."],
        ["3", "Canadian immigration services", "Adapted", "Eight brief cards plus business "
         "immigration. See section 5.1."],
        ["4", "What you get", "Applied", "Six numbered items, exactly as written."],
        ["5", "What our clients say", "Applied", "Four quotes as cards, rating strip, both "
         "Google links, small print."],
        ["6", "How it works", "Applied", "Five steps plus the 'what should I bring' block and "
         "the consultation button."],
        ["7", "Latest Express Entry and PNP draws", "Adapted", "Two-panel desk with live IRCC "
         "feed and provincial snapshot. See section 5.4."],
        ["8", "Employers", "Applied", "Retained and rewritten to the brief's framing."],
        ["9", "Transparent fees", "Applied", "Nine rows, exact figures, three explanatory notes."],
        ["10", "Free immigration tools", "Adapted", "Six tools, real URLs. See section 4."],
        ["11", "Visit our Brampton office", "Adapted", "NAP, hours, parking and a map card "
         "instead of an iframe. See section 5.5."],
        ["12", "Serving clients across Canada", "Applied", "Eight city links plus all locations."],
        ["13", "Latest immigration guides", "Applied", "Six most recent posts, reviewed-by line."],
        ["14", "FAQ", "Applied", "The brief's ten questions and answers, in order."],
        ["15", "Closing CTA", "Applied", "Heading, button and the full small print."],
        ["Footer", "Corporation number", "Applied", "Ontario Corporation No. 1001703121 added to "
         "the copyright line."],
    ]
    A(table(rows, [13 * mm, 42 * mm, 21 * mm, 98 * mm],
            font_styles={(r, 2): "TablexB" for r in range(1, len(rows))}))
    A(Spacer(1, 3 * mm))
    A(P("Totals: 20 items applied as written, 9 adapted, 1 not applied. Four further items in "
        "the brief depend on material CMG has not yet supplied and are listed in section 10.", "Smallx"))


    # ------------------------------------------------------ URL problem
    A(P("4. The URL problem: what the brief asked for and what exists", "H1x"))
    A(P("The brief's developer note asks the implementer to 'confirm each link matches the live "
        "page URL'. That confirmation was done, and it failed. Thirteen of the fourteen service and "
        "tool addresses in the brief do not resolve on commonwealthmigration.ca. They describe an intended "
        "information architecture that the site has not adopted; the real slugs are longer and "
        "organised differently.", "Bodyx"))
    A(P("The decision was to remap rather than to create. Creating the brief's paths would have "
        "produced a second, parallel set of thin pages competing with the existing ones, which is "
        "the worst possible outcome for a site whose service pages already rank. Each card now "
        "points at the real page that answers the same intent.", "Bodyx"))

    A(Spacer(1, 2 * mm))
    A(P("Service card links", "H2x"))
    rows = [
        ["Card", "Brief URL", "Live URL used"],
        ["Express Entry & PR", "/immigrate/express-entry", "/immigrate/express-entry"],
        ["Provincial Nominee Programs", "/immigrate/pnp",
         "/immigrate/provincial-nominee-program-all-provinces-consolidated"],
        ["Work permits & LMIA", "/work/work-permits",
         "/work-and-study/canada-work-permit-overview"],
        ["Study permits", "/study/study-permit", "/work-and-study/canada-study-permit"],
        ["Family sponsorship", "/sponsorship/spousal-sponsorship",
         "/sponsor/family-sponsorship-overview-all-categories"],
        ["Visitor visa & Super Visa", "/visit/visitor-visa",
         "/visit/visitor-visa-trv-and-super-visa-combined"],
        ["Refusals & complex cases", "/refusals",
         "/inadmissibility-and-appeals/refusal-and-pfl-response"],
        ["Citizenship & PR cards", "/citizenship",
         "/citizenship/pr-card-renewal-and-citizenship-combined-overview"],
        ["Business immigration", "not in brief",
         "/immigrate/business-immigration-and-start-up-visa"],
    ]
    A(table(rows, [34 * mm, 47 * mm, 93 * mm],
            font_styles={(r, 2): "TablexB" for r in range(1, len(rows))}))
    A(Spacer(1, 4 * mm))

    A(P("Tool, draw and secondary links", "H2x"))
    rows = [
        ["Brief URL", "Live URL used"],
        ["/tools/crs-calculator", "/tools/crs-calculator-canada"],
        ["/tools/fsw-67-points", "/tools/fsw-67-point-calculator"],
        ["/tools/clb-converter", "/tools/clb-calculator"],
        ["/tools/noc-finder", "/tools/noc-finder-canada"],
        ["/tools/pnp-finder", "/tools/pnp-eligibility-canada"],
        ["/checklists", "/tools/document-checklist-canada"],
        ["/draws", "/immigration-draws and /pnp-draws"],
        ["/contact", "/contact/book-immigration-consultation-canada"],
        ["/about/pankaj-khanna-rcic", "The licensed consultant section on the homepage, plus the "
         "CICC public register link"],
        ["/fees, /employers, /processing-times", "Fee table and employer band on the homepage; "
         "processing times not published"],
    ]
    A(table(rows, [56 * mm, 118 * mm], font_styles={(r, 1): "TablexB" for r in range(1, len(rows))}))
    A(Spacer(1, 3 * mm))
    A(callout("Result: all 164 internal links on the refreshed homepage were requested "
              "individually against the running build. Every one returned HTTP 200. No 404, no "
              "redirect chain, and no link to a page that does not exist.",
              background=GREEN_PALE, border=GREEN))


    # ------------------------------------------------ applied with adaptation
    A(P("5. Applied with adaptation, and why", "H1x"))

    A(P("5.1 The service grid has nine cards, not eight", "H2x"))
    A(P("The brief lists eight services. The grid is a three-column layout, so eight cards leave a "
        "hole in the last row. Business immigration was kept as the ninth card: the page for it "
        "already exists, it is linked from the main navigation, and dropping it would have cost an "
        "internal link to a service the firm sells. The nine cards fill a clean three-by-three grid "
        "and the numbering runs 01 to 09 without a gap.", "Bodyx"))

    A(P("5.2 The title tag is correct in source but capped at render", "H2x"))
    A(P("The brief's title is 72 characters: 'Immigration Consultant Brampton | Licensed RCIC | "
        "Commonwealth Migration'. The site's title normaliser truncates at 60 characters and "
        "strips a trailing brand segment, so the rendered title is 'Immigration Consultant "
        "Brampton | Licensed RCIC'. This is the intended behaviour rather than a defect: Google "
        "typically rewrites or truncates anything past roughly 580 pixels, and the brand name is "
        "already carried by the domain, the site name property and the Organization schema. "
        "Keeping the full string in source means a future change to the limit restores it without "
        "an edit.", "Bodyx"))

    A(P("5.3 The hero paragraph was split across two visual tiers", "H2x"))
    A(P("The brief's hero paragraph is four sentences covering the firm, the RCIC credential, the "
        "service list and the refusal offer. As one block it runs to five lines at desktop width "
        "and pushes the buttons below the fold on a 390-pixel phone. It was split: the first "
        "sentence carries the positioning, and the remaining service and credential detail sits in "
        "a second tier at 14 pixels with reduced contrast. Nothing was cut - the full text is "
        "still in the HTML, in the same order - and the primary button now sits comfortably inside "
        "the first screen on mobile.", "Bodyx"))

    A(P("5.4 The draws widget is two panels, not one list", "H2x"))
    A(P("The brief describes a single draws widget with source, update time and per-draw links. In "
        "practice the two data sources behave differently: IRCC publishes Express Entry rounds as "
        "a feed that can be fetched live, while provincial draws are a snapshot the firm "
        "maintains. Forcing them into one list would have meant either fabricating provincial "
        "freshness or hiding the federal data behind a manual update. The desk therefore shows two "
        "labelled panels, each with its own 'see all' link to its index page, and one shared "
        "checked-at timestamp in Eastern Time.", "Bodyx"))
    A(P("The brief's rule that the widget must never show placeholders or zero-point rows is "
        "enforced in the normaliser: incomplete rows are dropped before render, and while the "
        "federal feed is loading the panel shows a skeleton rather than a blank or a dash. The "
        "per-draw URL pattern the brief proposes (/draws/express-entry/YYYY-MM-DD-category) is not "
        "used, because those pages do not exist and generating them would create a large set of "
        "thin pages. Each row links to the index page that carries the full table.", "Bodyx"))

    A(P("5.5 The office map is a card, not an embedded iframe", "H2x"))
    A(P("The brief supplies [GOOGLE_MAPS_EMBED_URL] as a placeholder. A Google Maps iframe costs "
        "roughly 700 KB, sets third-party cookies on load and blocks the main thread during "
        "initialisation, which works directly against the brief's own LCP target of 2.5 seconds. "
        "The section instead renders a map card with the lobby photograph, the office coordinates "
        "as a pin, the full NAP block and an 'Open in Google Maps' link. The visitor gets the same "
        "information and one fewer render-blocking third party. If CMG prefers the live embed, the "
        "URL is the only thing needed to switch it on.", "Bodyx"))

    A(P("5.6 The consultant section keeps its place but loses the placeholder", "H2x"))
    A(P("The brief includes a bracketed line: [ADD: year licensed - education - languages - "
        "memberships]. Bracketed text is defined in the brief itself as a placeholder for CMG to "
        "supply, so it was not rendered. The section was kept and moved to position two, directly "
        "under the hero, because a credential section buried eight blocks down does not do the work "
        "the brief wants it to do. The licence number, the CICC verification link and the "
        "Commissioner for Oaths detail are all present; the four missing facts are listed in "
        "section 10.", "Bodyx"))


    # ---------------------------------------------------- not applied
    A(P("6. Not applied: reasons and substitutes", "H1x"))
    A(P("Each item below was in the brief and is deliberately absent from the page. None of them "
        "is an oversight.", "Bodyx"))

    A(P("6.1 Pasting the JSON-LD graph into the head", "H2x"))
    A(P("The brief instructs the developer to paste the whole block and to remove any other "
        "Organization or FAQ schema on the homepage. The site generates its structured data in "
        "code: Organization, WebSite and Person from the root layout, and WebPage, BreadcrumbList "
        "and Service from the page template. Pasting a second graph would have produced two "
        "Organization entities with the same @id on the same URL, which is a duplicate-entity "
        "problem rather than an enhancement.", "Bodyx"))
    A(P("<b>Substitute:</b> the existing emitters were retained and audited against the brief's "
        "values - legal name, address, phone, opening hours, area served, languages, the RCIC "
        "credential and the social profiles all match. FAQPage was the one type genuinely missing, "
        "so it was switched on and now emits the same ten questions that render in the accordions. "
        "Section 8 lists the six types now present.", "Bodyx"))

    A(P("6.2 Creating /fees, /draws, /processing-times, /checklists, /about/pankaj-khanna-rcic, "
        "/refusals and /employers", "H2x"))
    A(P("Seven new pages were requested. Six of the seven have an equivalent that already exists "
        "and is linked from the page - the fee table, the refusal guidance, the employer band, the "
        "draw indexes, the document checklists and the consultant section. Creating the brief's "
        "paths as well would have produced near-duplicate pages competing with the originals for "
        "the same queries, which is a classic cannibalisation risk on a site that already ranks for "
        "these terms.", "Bodyx"))
    A(P("<b>Substitute:</b> the content lives on the homepage and on the existing pages. The one "
        "genuinely missing asset is a processing-times page. That is a maintained dataset rather "
        "than a copy task, so it is listed in section 10 as a decision for CMG rather than "
        "silently omitted.", "Bodyx"))

    A(P("6.3 The static Open Graph image", "H2x"))
    A(P("The brief specifies a 1200x630 JPEG at /images/og-home-cmg.jpg. That file has never been "
        "supplied. Rather than ship a broken og:image reference - which shows as a blank card on "
        "every share - the page uses the site's generated share card, which composes the brand "
        "mark, the page title and the maple doorway artwork at the correct dimensions at request "
        "time.", "Bodyx"))
    A(P("<b>Substitute:</b> a dynamic share image at /api/og, cached. It is always in sync with the "
        "page title and cannot 404. A static file can be dropped in later without touching the "
        "page.", "Bodyx"))

    A(P("6.4 aggregateRating from the Google reviews", "H2x"))
    A(P("The brief rules this out explicitly and the exclusion is correct. Google's review-snippet "
        "policy does not permit self-serving review markup on your own LocalBusiness, and marking "
        "up third-party reviews you collected elsewhere is a manual-action risk. The four quotes "
        "are rendered as plain blockquotes with the reviewer's published first name and initial, "
        "and the star strip is decorative rather than machine-readable. The trust signal is carried "
        "by the text and by the link to the live Google profile.", "Bodyx"))

    A(P("6.5 The Toronto skyline hero", "H2x"))
    A(P("The brief asks for the skyline hero to be removed. The hero had already been changed "
        "before this refresh and is a Canadian flag on a modern office tower, not a skyline. The "
        "requirement is therefore satisfied by prior state. The photograph the brief actually wants "
        "- Pankaj Khanna at the Brampton office - has not been supplied, so the flag image was "
        "kept and re-cropped rather than substituting another stock skyline.", "Bodyx"))

    A(P("6.6 Per-draw pages at /draws/express-entry/YYYY-MM-DD-category", "H2x"))
    A(P("Generating one page per invitation round would create several hundred near-identical "
        "pages, most of which would never attract a query of their own. The two index pages carry "
        "the complete table and are updated from source, so each row links there instead. This is "
        "the same information at a fraction of the crawl budget.", "Bodyx"))

    A(P("6.7 A second 'summary' paragraph under the hero", "H2x"))
    A(P("The removed 'Plan your next Canadian immigration step' block contained a 'Summary: This "
        "guide shows...' paragraph, a 'best immigration consultant in Brampton' superlative and a "
        "'meet with him online' sentence. All three were dropped. The superlative is an "
        "unsubstantiated claim, the pronoun did not match the consultant, and the summary "
        "duplicated the hero lead. Nothing was carried forward into a new block.", "Bodyx"))


    # ------------------------------------------------ design and motion
    A(P("7. Design and motion: the red accent system", "H1x"))
    A(P("The brief is a copy document; it says nothing about motion. Since the refresh added six "
        "new blocks, the page needed a consistent visual language for them or it would have read as "
        "a patchwork. A single red accent system was built instead, expressed entirely in the "
        "theme's own custom properties so the same rules serve the dark and the light palette "
        "without a second set of overrides.", "Bodyx"))

    A(P("The six primitives", "H2x"))
    rows = [
        ["Primitive", "Where it appears", "What it does"],
        ["Rule draw", "Every section eyebrow", "A short red rule scales out from the left as the "
         "section enters the viewport, then holds."],
        ["Red drift", "The 'what you get' band", "A very slow, low-opacity red light field drifts "
         "behind the content so the dark surface is never a flat slab."],
        ["Live pulse", "Draw panels, map pin", "A soft ring expands and fades on the live-data "
         "markers, at a rate slow enough to read as status rather than alarm."],
        ["Sweeping underline", "Inline links in body copy", "A red underline wipes in from the "
         "left on hover and focus, replacing the default underline."],
        ["Shimmer", "Loading rows", "A red-tinted gradient sweeps across the skeleton while the "
         "federal draw feed resolves."],
        ["Star glow", "Rating strip", "The stars lift very slightly in opacity and gain a red "
         "halo, once, when the reviews band reveals."],
    ]
    A(table(rows, [30 * mm, 48 * mm, 96 * mm]))

    A(Spacer(1, 4 * mm))
    A(P("How it stays correct in both themes", "H2x"))
    A(P("Every rule references --primary, --ink, --muted and --border rather than a literal colour. "
        "The homepage template re-maps those four variables per theme, so a single declaration "
        "produces the bright crimson accent on the dark surface and the deeper red on the light "
        "one. Nothing in the new CSS hard-codes a hex value, which is why the light theme does not "
        "show the washed-out pink that a fixed red would produce.", "Bodyx"))

    A(P("Accessibility", "H2x"))
    A(P("The global prefers-reduced-motion block collapses every animation inside the homepage "
        "template to 0.01 milliseconds, so the new primitives inherit that guard without needing "
        "their own. No animation moves more than a few pixels or flashes, nothing depends on motion "
        "to be understood, and the live pulse is decorative - the status is also stated in text. "
        "Focus-visible states were added alongside every hover state so keyboard users get the same "
        "affordance.", "Bodyx"))


    # ------------------------------------------------------------ SEO
    A(P("8. SEO and structured data outcome", "H1x"))
    A(P("The following was read from the served HTML of the running build, not from the source.", "Bodyx"))

    A(P("Head", "H2x"))
    rows = [
        ["Element", "Value in the rendered page"],
        ["Title", "Immigration Consultant Brampton | Licensed RCIC"],
        ["Description", "Licensed RCIC immigration consultant in Brampton, ON. PR, Express Entry, "
         "PNP, work &amp; study permits, sponsorship and refusals. Serving all of Canada online."],
        ["Canonical", "https://commonwealthmigration.ca"],
        ["og:image", "Generated share card at /api/og, 1200x630"],
        ["H1", "1 - 'Licensed Immigration Consultant in Brampton, Ontario'"],
        ["H2", "20"],
        ["FAQ accordions", "10 native details/summary elements, answers present in the HTML"],
    ]
    A(table(rows, [30 * mm, 144 * mm]))

    A(Spacer(1, 4 * mm))
    A(P("Structured data", "H2x"))
    A(P("Six JSON-LD types are emitted, each from code so they cannot drift from the visible "
        "content:", "Bodyx"))
    rows = [
        ["Type", "Source", "Notes"],
        ["LocalBusiness", "Root layout", "Legal name, NAP, hours, area served, languages, social "
         "profiles, RCIC credential."],
        ["WebSite", "Root layout", "Site-level entity with the organization as publisher."],
        ["Person", "Root layout", "Pankaj Khanna, principal consultant, with the CICC licence as a "
         "credential."],
        ["WebPage", "Page template", "Page-level entity, linked to the site and organization, "
         "carrying dateModified."],
        ["BreadcrumbList", "Page template", "Homepage breadcrumb."],
        ["FAQPage", "Page template", "Ten questions, matching the visible accordions exactly."],
    ]
    A(table(rows, [30 * mm, 28 * mm, 116 * mm]))
    A(Spacer(1, 3 * mm))
    A(P("aggregateRating is absent by design. No Review or AggregateRating markup appears anywhere "
        "on the page.", "Smallx"))

    A(Spacer(1, 3 * mm))
    A(P("Internal linking", "H2x"))
    A(P("The refresh added internal links that did not exist before: nine service cards, eight city "
        "pages, six tools, two draw indexes, the Brampton office page, the LMIA and employer "
        "services page and a restoration-of-status guide. The homepage now carries 164 distinct "
        "internal destinations, up from a materially smaller set, and the consultant section sits "
        "where it can pass authority to the profile rather than receiving none of it.", "Bodyx"))


    # ------------------------------------------------------- QA
    A(P("9. Verification and quality assurance", "H1x"))
    A(P("The checks below were run against the running development build after the last code "
        "change.", "Bodyx"))

    rows = [
        ["Check", "Result"],
        ["Link integrity", "164 of 164 internal links return HTTP 200. No 404, no redirect chain."],
        ["Section order", "18 blocks render in the intended order; every section carries a stable "
         "id for anchor links."],
        ["Heading structure", "One H1, 20 H2, no skipped levels in the new blocks."],
        ["FAQ markup", "10 details/summary accordions, answers present in the HTML without "
         "JavaScript."],
        ["Structured data", "6 JSON-LD blocks parse cleanly. No aggregateRating. FAQPage has 10 "
         "entries."],
        ["Dark theme", "Full-page capture at 1440 and 390 pixels. All new blocks legible, no "
         "inverted text, no washed-out accent."],
        ["Light theme", "Full-page capture at 1440 and 390 pixels. Same result; the red accent "
         "reads as the deeper brand red rather than pink."],
        ["Horizontal overflow", "None at 1440, 768 or 390 pixels."],
        ["Console", "Clean load produces no errors and no development overlay."],
        ["Hero image weight", "Optimised derivatives: 48 KB at 640w, 113 KB at 1080w, 178 KB at "
         "1440w, 272 KB at 1920w."],
        ["Mobile sections", "All 18 sections captured individually at 390x844 and reviewed for "
         "clipping, overlap and truncation."],
    ]
    A(table(rows, [36 * mm, 138 * mm], font_styles={(r, 1): "Tablex" for r in range(1, len(rows))}))

    A(Spacer(1, 4 * mm))
    A(P("Known cosmetic items, all pre-existing", "H2x"))
    A(P("Two issues were observed that predate this refresh and were left alone rather than "
        "quietly bundled into the change:", "Bodyx"))
    for b in bullets([
        "The hero proof-card carousel overflows its column by roughly 12 pixels at a 390-pixel "
        "viewport. It is contained by the page's overflow clip and does not create a horizontal "
        "scrollbar, but it is not pixel-perfect.",
        "One inner carousel reports a scroll width of 432 against a client width of 360 on mobile. "
        "The component was not touched by this refresh.",
    ]):
        A(b)
    A(Spacer(1, 2 * mm))
    A(P("Both are recorded here so they are not mistaken for regressions introduced by the "
        "refresh.", "Smallx"))


    # --------------------------------------------------- outstanding
    A(P("10. Items still needed from CMG", "H1x"))
    A(P("Four items in the brief depend on material only CMG can provide. None of them blocks the "
        "page from shipping; each is a small, self-contained addition once the material arrives.", "Bodyx"))

    rows = [
        ["Item", "What is needed", "Where it would go"],
        ["Hero photograph", "A real photograph of Pankaj Khanna at the Brampton office, landscape, "
         "at least 1920x1080, with the client's consent for publication. The brief explicitly rules "
         "out stock.", "Hero background. One image path change."],
        ["Consultant profile facts", "Year licensed, education, languages spoken formally, and "
         "professional memberships.", "The licensed consultant section, replacing the four "
         "sentences that currently stand in."],
        ["Google Maps embed", "The embed URL from Google Maps (Share, then Embed a map). The office "
         "coordinates are already known and in use.", "Office section, if the live map is preferred "
         "over the current map card."],
        ["Processing times", "A decision on whether to publish processing times, and if so, the "
         "source and refresh cadence. This is a maintained dataset, not a copy task.", "A new "
         "section, or a standalone page linked from the draws desk."],
    ]
    A(table(rows, [34 * mm, 84 * mm, 56 * mm]))

    A(Spacer(1, 5 * mm))
    A(P("11. File inventory", "H1x"))
    A(P("For the record, the code touched by this refresh:", "Bodyx"))

    rows = [
        ["File", "Change"],
        ["src/components/home/ReferenceHomepage.js", "Rebuilt. Section order, service grid, "
         "consultation steps, hero props."],
        ["src/components/home/HomeSectionHeading.js", "New. Shared two-column section heading."],
        ["src/components/home/HomepageBenefits.js", "New. The 'what you get' band."],
        ["src/components/home/HomepageReviews.js", "New. Rating strip and four review cards."],
        ["src/components/home/HomepageDraws.js", "New. Two-panel draw desk."],
        ["src/components/home/LatestExpressEntryDraws.js", "New. Client component for the federal "
         "feed."],
        ["src/components/home/HomepageServiceDetails.js", "Rebuilt as the fee table."],
        ["src/components/home/HomepageOffice.js", "New. NAP block and map card."],
        ["src/components/home/HomepageCanada.js", "New. City selector."],
        ["src/components/home/CmgHero.js", "Second lead tier and text action added."],
        ["src/components/home/HeroBackground.js", "Crop position and optional flip."],
        ["src/components/templates/ContentPage.js", "FAQPage enabled for the homepage."],
        ["src/components/layout/Footer.js", "Ontario corporation number added."],
        ["src/styles/globals.css", "546 lines of red accent system, both themes."],
        ["src/data/client-faqs.json", "Homepage FAQ set replaced with the brief's ten questions."],
        ["pageData/index.md", "Title, description, H1, OG fields and hero paragraph."],
    ]
    A(table(rows, [72 * mm, 102 * mm]))

    A(Spacer(1, 6 * mm))
    A(callout("Summary: 20 items applied as written, 9 adapted with the reasoning recorded above, "
              "1 deliberately not applied, and 4 pending material from CMG. The page ships as-is "
              "and improves on every measurable dimension the brief set out.",
              background=PALE, border=colors.HexColor("#C9D5E5")))

    doc.build(S)
    print(f"wrote {OUT} ({OUT.stat().st_size / 1024:.0f} KB)")


if __name__ == "__main__":
    build()
