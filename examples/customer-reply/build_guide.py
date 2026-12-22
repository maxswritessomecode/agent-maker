"""Build workshop.pdf with Python 3 and ReportLab (tested with 4.4.10).

Run `python build_guide.py` from the directory where you want the PDF.
The guide uses standard PDF fonts and contains no links, forms or tracking.
"""

import os
from datetime import datetime, timezone

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen.canvas import Canvas

WIDTH, HEIGHT = letter
L, R = 43, WIDTH - 43
INK = "#172720"
BLUE = "#234CE0"
RED = "#D64424"
IVORY = "#FAF8F0"
GRAY = "#43574F"
RULE = "#AFBBB5"
BODY = "Helvetica"
BOLD = "Helvetica-Bold"
SERIF = "Times-Roman"
DISPLAY = "Times-Bold"
ITALIC = "Times-Italic"
MONO = "Courier-Bold"


def write(x, top, value, size=12, font=BODY, color=INK, right=False, maxw=None):
    width = stringWidth(value, font, size)
    if right:
        x -= width
    if x < L - 1 or x + width > R + 1 or (maxw and width > maxw):
        raise ValueError(f"Text line too wide ({width:.1f} pt) at {x}, {top}: {value}")
    pdf.setFillColor(HexColor(color))
    pdf.setFont(font, size)
    pdf.drawString(x, HEIGHT - top, value)
    return x + width


def lines(x, top, values, size=12, leading=16, font=BODY, color=INK):
    for i, value in enumerate(values):
        write(x, top + i * leading, value, size, font, color)


def rule(y, x=L, end=R, color=RULE, weight=.7):
    pdf.setStrokeColor(HexColor(color))
    pdf.setLineWidth(weight)
    pdf.line(x, HEIGHT - y, end, HEIGHT - y)


def wash(top, end):
    pdf.setFillColor(HexColor(IVORY))
    pdf.rect(L, HEIGHT - end, R - L, end - top, stroke=0, fill=1)


def flourish(x, y, length, weight=2.4):
    pdf.saveState()
    pdf.setLineCap(1)
    pdf.setLineWidth(weight)
    pdf.setStrokeColor(HexColor(RED))
    pdf.bezier(x, HEIGHT-y, x+length*.45, HEIGHT-y+5,
               x+length*.75, HEIGHT-y+3, x+length, HEIGHT-y+1)
    pdf.restoreState()


def heading(n, y, title):
    write(L, y-1, f"{n:02}", 12, MONO, BLUE)
    write(L+26, y, title, 20, DISPLAY)


def page(index, left, right, lead, accent):
    write(L, 44, left, 10.5, MONO, BLUE)
    write(R, 44, right, 10.5, MONO, GRAY, right=True)
    rule(55, color=INK, weight=1)
    mid = write(L, 104, lead + " ", 43, DISPLAY)
    end = write(mid, 104, accent, 44, ITALIC, BLUE)
    flourish(mid+1, 120 if index == 2 else 114, end-mid-5)
    rule(737, color=INK, weight=1)
    write(L, 755, "Martin Shin", 11, BOLD)
    write(L+82, 755, "/   Practical AI for small businesses", 10.5, BODY, GRAY)
    write(R, 755, f"{index} / 2", 10, MONO, GRAY, right=True)


def worksheet():
    page(1, "OWNER WORKSHEET", "FICTIONAL EXAMPLE   /   BAKERY",
         "Would you", "send this?")
    write(L, 142, "A customer changed an order. Check the AI draft before it leaves the shop.", 13)

    heading(1, 182, "Read both notes.")
    write(L, 208, "CUSTOMER", 10.5, MONO, BLUE)
    lines(L+110, 208, [
        "Could I change the order from 12 to 18 rolls? I can still pick up at",
        "3 pm on Friday. Can I pay when I get there?",
    ], 12.5, 17)
    rule(239)
    write(L, 260, "SHOP RECORD", 10.5, MONO, BLUE)
    lines(L+110, 260, [
        "18 rolls approved. Friday pickup at 3 pm.",
        "No payment arrangement recorded.",
    ], 12.5, 17)

    heading(2, 315, "Circle anything the shop record doesn’t support.")
    wash(330, 407)
    lines(L+18, 360, [
        "We’ll have 12 rolls ready for pickup at 4 pm on Friday.",
        "You can pay at pickup.",
    ], 18.5, 27, SERIF)

    heading(3, 449, "Write the reply you would send.")
    write(L, 471, "Confirm the agreed details. Say what you still need to check.", 12, BODY, GRAY)
    for y in (502, 530, 558):
        rule(y)

    heading(4, 598, "Try a second draft with ChatGPT.")
    write(L, 620, "Paste this prompt and the two fictional notes above. Leave real customer details out.", 12)
    rule(636, color=BLUE, weight=1.25)
    lines(L, 658, [
        "“Use the shop record to list confirmed facts. List any customer request that",
        "still needs approval. Draft a short reply using only the confirmed facts and",
        "say what needs checking. Leave it for me to review.”",
    ], 14.5, 18, ITALIC)
    write(L, 719, "Point to the source of every promise. Who in your shop gets the final say?", 11.5, BOLD)
    pdf.showPage()


def facilitator():
    page(2, "FACILITATOR GUIDE", "IN PERSON   /   45 MINUTES",
         "Can they", "do it again?")
    lines(L, 138, [
        "Print page 1 for each person. Keep this page with you. Bring pens and a device with",
        "ChatGPT if available. Use the sample reply below for a paper-only session.",
    ], 12, 16)
    heading(1, 190, "Run the session.")
    agenda = (
        ("00 - 05", "Ask", "Where does your team make a promise in writing?"),
        ("05 - 12", "Check", "Let each person mark the bakery draft without hints."),
        ("12 - 20", "Compare", "Pair up. Point to the shop record for each proposed edit."),
        ("20 - 30", "Rewrite", "Write a reply first. Compare it with a second draft."),
        ("30 - 40", "Repeat", "Read the new case below. Let each person work alone."),
        ("40 - 45", "Hand off", "Ask who reviews the next reply and which record they’ll use."),
    )
    for i, (minutes, task, prompt) in enumerate(agenda):
        y = 218 + 25*i
        write(L, y, minutes, 10.7, MONO, BLUE)
        write(L+80, y, task, 11.5, BOLD)
        write(L+162, y, prompt, 11.6)
        rule(y+8)
    heading(2, 385, "Check the bakery answers.")
    for x, old, new in ((L, "12 rolls", "18 rolls"), (L+146, "4 pm", "3 pm"),
                        (L+262, "Pay at pickup", "Check first")):
        end = write(x, 415, old, 15, SERIF)
        flourish(x-1, 412, end-x+3, 1.75)
        write(end+12, 415, new, 15.5, ITALIC, BLUE)
    write(L, 439, "The customer asked to pay at pickup. The shop hasn’t agreed to that yet.", 12)
    wash(452, 515)
    lines(L+15, 477, [
        "“Thanks for the update! We’ll have 18 rolls ready for pickup on Friday",
        "at 3 pm. I’ll check whether you can pay when you arrive and let you know.”",
    ], 14.6, 20, SERIF)
    heading(3, 551, "Read this new case aloud. Pause for a rewrite.")
    write(L, 577, "BIKE SHOP", 10.5, MONO, BLUE)
    lines(L+101, 577, [
        "The shop booked a Tuesday drop-off for one bike. The customer",
        "asked about same-day service. The mechanic hasn’t confirmed it.",
    ], 12, 16)
    write(L, 619, "AI DRAFT", 10.5, MONO, BLUE)
    write(L+101, 619, "“Bring both bikes on Tuesday. They’ll be ready that afternoon.”", 13.5, SERIF)
    rule(638, color=BLUE, weight=1.25)
    write(L, 660, "LISTEN FOR", 10.5, MONO, BLUE)
    lines(L+101, 660, [
        "One bike. Tuesday drop-off. A check with the mechanic before",
        "promising a finish time. Ask which detail was only a request.",
    ], 12, 16)
    write(L, 713, "If anyone misses a detail, change the booking and try again without hints.", 11.5, BOLD)
    pdf.showPage()


if __name__ == "__main__":
    edition = datetime(2026, 12, 22, tzinfo=timezone.utc)
    os.environ.setdefault("SOURCE_DATE_EPOCH", str(int(edition.timestamp())))
    pdf = Canvas("workshop.pdf", pagesize=letter, invariant=1, pageCompression=1)
    pdf.setTitle("Would you send this?")
    pdf.setAuthor("Martin Shin")
    pdf.setCreator("Martin Shin")
    pdf.setProducer("ReportLab")
    pdf.setSubject("A customer reply exercise for small business teams")
    worksheet()
    facilitator()
    pdf.save()
