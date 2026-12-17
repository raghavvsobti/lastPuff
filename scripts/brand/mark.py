"""LastPuff brand mark: a round base with a sunrise, and a smoke wisp that fades as it rises.
Renders every app image into assets/images. Usage: python3 mark.py OUTDIR FONT_TTF"""
import sys, math
import cairocffi as cairo
from PIL import Image, ImageDraw, ImageFont

OUT, FONT = sys.argv[1], sys.argv[2]
SLATE = (0x3D/255, 0x5A/255, 0x80/255)
DEEP = (0x22/255, 0x36/255, 0x4F/255)
DEEP2 = (0x2E/255, 0x48/255, 0x6A/255)
CREAM = (0xFF/255, 0xFD/255, 0xF8/255)
APRICOT = (0xF0/255, 0xA3/255, 0x5E/255)
PALE = (0x8F/255, 0xA6/255, 0xC2/255)
INK = (0x17/255, 0x24/255, 0x3A/255)


def silhouette(cr, cx, cy, r, s):
    """Round base (circle) whose top flows into a curling smoke wisp. s = scale."""
    cr.new_path()
    # start at the right side of the circle, go round the bottom to the left side
    cr.arc(cx, cy, r, -math.pi * 0.08, math.pi * 1.08)
    x0, y0 = cr.get_current_point()
    # left edge rises into the wisp
    cr.curve_to(cx - r * 1.02, cy - r * 0.75, cx - r * 0.55, cy - r * 1.05, cx - r * 0.12, cy - r * 1.32)
    cr.curve_to(cx + r * 0.25, cy - r * 1.56, cx + r * 0.10, cy - r * 1.92, cx - r * 0.18, cy - r * 2.12)
    # tip of the wisp, then back down the inner edge
    cr.curve_to(cx + r * 0.30, cy - r * 2.02, cx + r * 0.58, cy - r * 1.62, cx + r * 0.32, cy - r * 1.25)
    cr.curve_to(cx + r * 0.12, cy - r * 0.98, cx + r * 0.98, cy - r * 0.78, cx + r * 0.995, cy - r * 0.08)
    cr.close_path()


def draw_mark(cr, cx, cy, r, base=CREAM, horizon=SLATE, low=PALE, fade=True, mono=False):
    silhouette(cr, cx, cy, r, 1)
    if fade and not mono:
        g = cairo.LinearGradient(0, cy - r * 2.15, 0, cy - r * 0.6)
        g.add_color_stop_rgba(0, *base, 0.25)
        g.add_color_stop_rgba(1, *base, 1)
        cr.set_source(g)
    else:
        cr.set_source_rgb(*base)
    cr.fill()
    if mono:
        cr.set_operator(cairo.OPERATOR_CLEAR)
    # sun
    cr.new_path()
    sy = cy + r * 0.05
    cr.arc(cx, sy, r * 0.47, math.pi, 2 * math.pi)
    cr.close_path()
    if not mono: cr.set_source_rgb(*APRICOT)
    cr.fill()
    # horizon line
    w = r * 0.79
    cr.set_line_cap(cairo.LINE_CAP_ROUND)
    cr.set_line_width(r * 0.155)
    cr.move_to(cx - w, sy + r * 0.06); cr.line_to(cx + w, sy + r * 0.06)
    if not mono: cr.set_source_rgb(*horizon)
    cr.stroke()
    cr.set_line_width(r * 0.125)
    cr.move_to(cx - r * 0.36, sy + r * 0.42); cr.line_to(cx + r * 0.36, sy + r * 0.42)
    if not mono: cr.set_source_rgb(*low)
    cr.stroke()
    cr.set_operator(cairo.OPERATOR_OVER)


def surface(w, h):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, w, h)
    return s, cairo.Context(s)


def bg_gradient(cr, w, h):
    g = cairo.LinearGradient(0, 0, 0, h)
    g.add_color_stop_rgb(0, *DEEP2)
    g.add_color_stop_rgb(1, *DEEP)
    cr.set_source(g); cr.paint()


def save(s, name, rgb=False):
    path = f"{OUT}/{name}.png"
    s.write_to_png(path)
    if rgb:
        Image.open(path).convert('RGB').save(path)


# The mark is tall (circle plus wisp). Centre it: total height = r*3.12, circle centre at top + r*2.12.
def place(size, frac):
    r = size * frac
    cy = size / 2 + r * (2.12 - 1.56)
    return size / 2 - r * 0.04, cy, r

# App icon 1024 (full bleed background)
s, cr = surface(1024, 1024); bg_gradient(cr, 1024, 1024)
draw_mark(cr, *place(1024, 0.165)); save(s, 'icon', rgb=True)
# Adaptive icon: background, foreground in the 66% safe zone, monochrome
s, cr = surface(1024, 1024); bg_gradient(cr, 1024, 1024); save(s, 'android-icon-background', rgb=True)
s, cr = surface(1024, 1024); draw_mark(cr, *place(1024, 0.12)); save(s, 'android-icon-foreground')
s, cr = surface(1024, 1024); draw_mark(cr, *place(1024, 0.12), base=(1, 1, 1), mono=True); save(s, 'android-icon-monochrome')
# Splash icons (light: slate mark on light background; dark: cream mark)
s, cr = surface(512, 512); draw_mark(cr, *place(512, 0.15), base=SLATE, horizon=CREAM, low=(0xC9/255, 0xD5/255, 0xE4/255), fade=True); save(s, 'splash-icon')
s, cr = surface(512, 512); draw_mark(cr, *place(512, 0.15)); save(s, 'splash-icon-dark')
# Notification icon: white silhouette only, transparent cut-outs
s, cr = surface(96, 96); draw_mark(cr, *place(96, 0.135), base=(1, 1, 1), mono=True); save(s, 'notification-icon')
# Favicon
s, cr = surface(48, 48); cr.set_source_rgb(*DEEP); cr.arc(24, 24, 24, 0, 2 * math.pi); cr.fill(); draw_mark(cr, *place(48, 0.13)); save(s, 'favicon')


def logo(name, mark_base, mark_h, mark_l, text_col):
    W, H = 786, 192
    s, cr = surface(W, H)
    draw_mark(cr, 96, 120, 46, base=mark_base, horizon=mark_h, low=mark_l)
    s.write_to_png(f"{OUT}/{name}.png")
    im = Image.open(f"{OUT}/{name}.png").convert('RGBA')
    d = ImageDraw.Draw(im)
    f = ImageFont.truetype(FONT, 118)
    d.text((200, 96), 'LastPuff', font=f, fill=tuple(int(c * 255) for c in text_col) + (255,), anchor='lm')
    im.save(f"{OUT}/{name}.png")

logo('logo', SLATE, CREAM, (0xC9/255, 0xD5/255, 0xE4/255), INK)
logo('logo-dark', CREAM, SLATE, PALE, (0xEE/255, 0xF1/255, 0xF5/255))
print('ok')
