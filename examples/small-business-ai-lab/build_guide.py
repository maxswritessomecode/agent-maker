"""Build site/guide.pdf with Python 3 and ReportLab 4.4.10.

Run python3 build_guide.py from any directory. Uses the standard PDF fonts.
The only outbound link is the earlier public bakery exercise.
"""

import os
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen.canvas import Canvas

DEST = Path(__file__).resolve().parent / "site" / "guide.pdf"
EXERCISE = "https://maxswritessomecode.github.io/agent-maker/"
W, H = letter
L, R = 43, W - 43
INK, BLUE, GRAY = "#162825", "#214BDC", "#425955"
BUTTER, CREAM, RULE = "#FFD55E", "#FCF6E7", "#9EADA8"
SANS, BOLD = "Helvetica", "Helvetica-Bold"
SERIF, DISPLAY, ITALIC = "Times-Roman", "Times-Bold", "Times-Italic"
MONO = "Courier-Bold"


def write(x, y, value, size=12, font=SANS, color=INK, *, right=False, limit=R):
    width = stringWidth(value, font, size)
    if right:
        x -= width
    if x < L - 1 or x + width > limit + 1 or y > H - 29:
        raise ValueError(f"Text outside bounds at {x}, {y}: {value}")
    pdf.setFillColor(HexColor(color))
    pdf.setFont(font, size)
    pdf.drawString(x, H - y, value)
    return x + width


def rule(y, x=L, end=R, tint=RULE, weight=.7):
    pdf.setLineWidth(weight)
    pdf.setStrokeColor(HexColor(tint))
    pdf.line(x, H - y, end, H - y)


def panel(y, bottom, x=L, end=R, tint=CREAM):
    pdf.setFillColor(HexColor(tint))
    pdf.rect(x, H - bottom, end - x, bottom - y, stroke=0, fill=1)


def icon(index):
    """Small hand-drawn loaf, clock and checked ticket for the three roles."""
    pdf.saveState()
    pdf.translate(R - 42, H - 108)
    pdf.rotate(10)
    pdf.setStrokeColor(HexColor(BLUE))
    pdf.setFillColor(HexColor(BUTTER))
    pdf.setLineWidth(2.2)
    pdf.setLineCap(1)
    pdf.setLineJoin(1)
    if index == 1:
        shape = pdf.beginPath()
        shape.moveTo(-34, -2)
        shape.curveTo(-38, 25, 28, 34, 34, 5)
        shape.curveTo(39, -19, -31, -23, -34, -2)
        shape.close()
        pdf.drawPath(shape, stroke=1, fill=1)
        for x, y in ((-22, 13), (-8, 19), (6, 20)):
            pdf.bezier(x, y, x + 5, y - 1, x + 10, y - 6, x + 10, y - 12)
        pdf.bezier(-28, -3, -17, -11, 12, -8, 28, 2)
        for x, y in ((-24, 3), (-18, 1), (-22, 0), (4, 2), (20, 8), (25, 9)):
            pdf.line(x, y, x + .5, y + .5)
    elif index == 2:
        pdf.circle(0, 3, 21, stroke=1, fill=1)
        pdf.line(-8, -2, 0, 3)
        pdf.line(0, 3, 0, 17)
        for sign in (1, -1):
            pdf.line(sign * 13, -14, sign * 17, -21)
            pdf.bezier(sign * 8, 27, sign * 17, 40, sign * 35, 21, sign * 23, 15)
            pdf.line(sign * 8, 27, sign * 23, 15)
    else:
        pdf.roundRect(-19, -19, 37, 48, 3, stroke=1, fill=1)
        pdf.line(-11, 19, 9, 19)
        pdf.line(-11, 12, 4, 12)
        pdf.line(-11, 5, 0, 5)
        pdf.setLineWidth(4)
        pdf.line(4, -4, 13, -13)
        pdf.line(13, -13, 32, 8)
    if index == 2:
        pdf.line(-32, 25, -37, 28)
        pdf.line(-28, 31, -31, 37)
    else:
        pdf.line(-29, 22, -35, 27)
        pdf.line(-24, 27, -25, 34)
    pdf.restoreState()


def page(index, role, topic, first, second, lead):
    pdf.bookmarkPage(role)
    pdf.addOutlineEntry(role, role)
    write(L, 47, "AI with Martin", 19, DISPLAY, BLUE)
    write(R, 46, role.upper() + "    /    " + topic.upper(), 10.6, MONO, GRAY, right=True)
    rule(58, tint=INK, weight=1)
    at = write(L, 107, first + " ", 38, DISPLAY)
    end = write(at, 107, second, 39, ITALIC, BLUE, limit=R - 99)
    pdf.setStrokeColor(HexColor(BUTTER))
    pdf.setLineWidth(3.2)
    pdf.bezier(at, H - 118, at + 20, H - 115, end - 16, H - 114, end, H - 117)
    icon(index)
    write(L, 146, lead, 12.7)
    rule(737, tint=INK, weight=1)
    write(L, 756, "Martin Shin", 10.7, BOLD)
    write(L + 73, 756, "/   New York City     /   Small business workshop", 10.5, SANS, GRAY)
    write(R, 756, f"{index} / 3", 10.7, MONO, GRAY, right=True)


def section(n, y, title):
    write(L, y - 1, f"{n:02}", 12, MONO, BLUE)
    write(L + 27, y, title, 20, DISPLAY)


def response(y, label):
    end = write(L, y, label, 11.8, BOLD, GRAY)
    rule(y + 2, end + 9)


def worksheet():
    page(1, "Owner worksheet", "Fictional bakery", "The morning", "shift",
         "Four slips are on the counter. What should the baker prepare first?")
    panel(166, 193)
    xs = (L + 13, L + 87, L + 188, L + 390)
    for x, label in zip(xs, ("SLIP", "TICKET", "ORDER", "PICKUP")):
        write(x, 183, label, 10.8, MONO, BLUE)
    slips = (
        ("A", "B17", "3 rye loaves", "9 AM"),
        ("B", "B19", "4 croissants", "Time missing"),
        ("C", "B18", "2 buns", "8:30 AM"),
        ("D", "B17", "Three rye loaves", "9 AM"),
    )
    for i, slip in enumerate(slips):
        y = 212 + i * 27
        for x, value in zip(xs, slip):
            write(x, y, value, 12.5, BOLD if x == xs[0] else SANS)
        rule(y + 8)

    section(1, 334, "Write the prep list in pickup order.")
    write(L, 356, "Count a repeat once. Set aside tickets with missing or conflicting details.", 12)
    response(387, "Tickets and times")
    response(419, "Total items with a confirmed time")
    response(451, "Which ticket waits, and why?")

    section(2, 493, "Change just one slip.")
    write(L, 515, "Imagine D says six rye loaves. Which items can the baker still prepare? Explain.", 12)
    rule(547)
    rule(578)

    section(3, 620, "Try it in your own shop.")
    write(L, 641, "Pick one routine job. Decide who takes over when a detail is missing.", 12)
    response(666, "I’ll ask AI to")
    response(694, "I’ll check the result against")
    response(722, "If something is missing, I’ll ask")
    pdf.showPage()


def agenda():
    page(2, "Facilitator guide", "30 minutes", "Run the", "workshop",
         "Print page 1 for each person. Keep pages 2 and 3 with you. Bring pens and a timer.")
    panel(163, 240)
    write(L + 14, 183, "BEFORE YOU START", 10.8, MONO, BLUE)
    write(L + 14, 204, "Pair a counter worker with a checker. Use fictional slips and keep the work private.", 12)
    write(L + 14, 222, "Open the bakery demo and a board in ChatGPT Sites, or run every step on paper.", 12)
    slots = (
        ("00 - 04", "Catch a promise", "WARMUP",
         "Read the shop record and draft on page 3 aloud. Ask everyone to",
         "catch three problems. Which one could get awkward at pickup?"),
        ("04 - 09", "Run the counter", "BAKERY",
         "Find one of the demo’s 20 orders to prepare and one to hold. On paper,",
         "use page 1. Ask each pair to point to the reason for each choice."),
        ("09 - 15", "Sort four slips", "DOTS",
         "Use page 1. One person sorts by hand. The other gives a Dot the",
         "prompt on page 3 or sorts alone. Compare lists. Change D and retry."),
        ("15 - 19", "Plan the 8 AM check", "TASKS",
         "Draft tomorrow’s reminder in chat or read it aloud. Leave scheduling",
         "off. Ask what still works if tomorrow’s slips are completely different."),
        ("19 - 23", "Hand over the counter", "SPACE",
         "Switch roles. Read section 4 on page 3 up to the caller’s request.",
         "Write a handoff. Can the next person spot the question in 15 seconds?"),
        ("23 - 27", "Test the pickup board", "SITES",
         "Rewind to before pickup. Use a private preview or draw three columns.",
         "Try both pickups on page 3. Ask why one should stay on hold."),
        ("27 - 30", "Choose one small job", "TAKEAWAY",
         "Fill out the last part of page 1. Trade sheets and invent a missing",
         "detail. Ask your partner to name the person who decides what to do."),
    )
    for i, (when, title, label, first, second) in enumerate(slots):
        y = 270 + i * 66
        write(L, y, when, 11.2, MONO, BLUE)
        write(L, y + 17, label, 10.2, MONO, GRAY)
        write(L + 98, y, title, 17, DISPLAY)
        write(L + 98, y + 17, first, 12)
        write(L + 98, y + 32, second, 12)
        if i < len(slots) - 1:
            rule(y + 43)
    write(L, 721, "No one needs to connect an app, invite a teammate, send a reply or publish a site.", 11.7, BOLD)
    pdf.showPage()


def answers():
    page(3, "Answer key", "Keep with facilitator", "Check the", "details",
         "Read the examples aloud. Give each pair a chance to explain before you share the key.")
    section(1, 182, "What would you promise?")
    write(L, 205, "RECORD", 11, MONO, BLUE)
    write(L + 75, 205, "18 rolls approved for Friday at 3 PM. The customer asked to pay at pickup.", 12)
    write(L, 226, "DRAFT", 11, MONO, BLUE)
    write(L + 75, 226, "“We’ll have 12 rolls ready at 4 PM on Friday. You can pay at pickup.”", 13.4, SERIF)
    write(L, 249, "Keep Friday. Fix the count and time. The shop still needs to confirm how to pay.", 12, BOLD)
    label = EXERCISE.removeprefix("https://")
    end = write(L, 268, label, 11.5, SANS, BLUE)
    rule(270, L, end, BLUE)
    pdf.linkURL(EXERCISE, (L, H - 273, end, H - 256), relative=0, thickness=0)

    section(2, 304, "How many items have a pickup time?")
    panel(319, 388)
    write(L + 14, 339, "ASK YOUR DOT     /     INCLUDE THE FOUR SLIPS ON PAGE 1", 10.4, MONO, BLUE)
    write(L + 14, 359, "“Sort by pickup time. Cite each slip. Count duplicates once. Hold any ticket with", 13.6, SERIF)
    write(L + 14, 376, "missing or conflicting details. Total only timed items. Send nothing. Change nothing.”", 13.6, SERIF)
    write(L, 411, "5 items", 16, DISPLAY, BLUE)
    write(L + 79, 411, "C is B18, two buns at 8:30 AM. A and D are B17, three rye loaves at 9 AM.", 11.9)
    write(L + 79, 428, "B is B19. Hold the four croissants until the owner confirms a time.", 11.9)
    write(L, 455, "2 items", 16, DISPLAY, BLUE)
    write(L + 79, 455, "When D says six, B17 has conflicting counts. Only B18 stays on the list.", 11.9)

    section(3, 492, "Will the reminder work tomorrow?")
    write(L, 513, "“Gather today’s slips, check for duplicate IDs and bring missing times to the owner.”", 13.5, SERIF)
    write(L, 531, "Reject a reminder that claims the checks are done. A person still has to read the slips.", 11.8)

    section(4, 570, "Who owes a call?")
    write(L, 591, "Back to the original slips. B18 left. B17 is packed. A caller asked for B19 at 9:45 AM.", 12)
    write(L, 611, "The owner needs to call back. The next shift can’t promise 9:45 AM yet.", 12, BOLD)

    section(5, 651, "Can the board stop a bad pickup?")
    write(L, 672, "Start with B18 and B17 packed, B19 on hold and none collected. Collect B18. Try B19.", 12)
    write(L, 692, "B19 must stay on hold. Expect one packed, one held and one collected.", 12, BOLD)
    write(L, 712, "Reset should restore two packed, one held and none collected. Fix any failure and retry.", 12)
    pdf.showPage()


if __name__ == "__main__":
    os.environ.setdefault("SOURCE_DATE_EPOCH", "1797897600")
    pdf = Canvas(str(DEST), pagesize=letter, invariant=1, pageCompression=1)
    pdf.setTitle("The morning shift | AI with Martin")
    pdf.setAuthor("Martin Shin")
    pdf.setCreator("Martin Shin")
    pdf.setProducer("ReportLab")
    pdf.setSubject("A 30-minute small business workshop with fictional bakery orders")
    worksheet()
    agenda()
    answers()
    pdf.save()
