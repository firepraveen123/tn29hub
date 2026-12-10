import re
import os

def clean_html_to_jsx(content: str) -> str:
    # 0. Remove any script tags
    content = re.sub(r'<script.*?</script>', '', content, flags=re.S)

    # 1. HTML comments to JSX comments
    content = re.sub(r'<!--(.*?)-->', r'{/* \1 */}', content, flags=re.S)

    # 2. Self close tags
    content = re.sub(r'<img([^>]*?)(?<!/)>', r'<img\1 />', content)
    content = re.sub(r'<br(?<!/)>', r'<br />', content)
    content = re.sub(r'<hr(?<!/)>', r'<hr />', content)
    content = re.sub(r'<input([^>]*?)(?<!/)>', r'<input\1 />', content)

    # 3. Class to className, for to htmlFor
    content = re.sub(r'\bclass=', 'className=', content)
    content = re.sub(r'\bfor=', 'htmlFor=', content)

    # 4. Expand container widths to fit wide screens (remove narrow 1200px gap)
    content = re.sub(
        r'max-w-\[1200px\] mx-auto px-margin sm:px-margin-tablet lg:px-margin-desktop',
        'w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10',
        content
    )
    content = re.sub(
        r'max-w-\[1000px\] mx-auto px-margin sm:px-margin-tablet lg:px-margin-desktop',
        'w-full max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10',
        content
    )

    # 5. Fix inline styles
    def fix_style(m):
        raw = m.group(2).strip()
        if 'background-image:' in raw:
            url_match = re.search(r'url\([\'"]?(.*?)[\'"]?\)', raw)
            if url_match:
                u = url_match.group(1)
                return 'style={{ backgroundImage: "url(\'' + u + '\')" }}'
        items = []
        for item in raw.split(';'):
            item = item.strip()
            if not item or ':' not in item:
                continue
            k, v = item.split(':', 1)
            k = k.strip()
            v = v.strip().strip('"\'')
            camel_k = re.sub(r'-([a-z])', lambda x: x.group(1).upper(), k)
            items.append(f'{camel_k}: "{v}"')
        return 'style={{ ' + ', '.join(items) + ' }}'

    content = re.sub(r'style=(["\'])(.*?)\1', fix_style, content)

    # 6. Fix img tags missing alt or using data-alt
    def fix_img_tag(m):
        tag = m.group(0)
        da = re.search(r'data-alt=[\"\']([^\"\']*)[\"\']', tag)
        if 'alt=' not in tag:
            if da:
                tag = tag.replace('data-alt=', 'alt=')
            else:
                tag = tag.replace('/>', ' alt="TN29 Display" />')
        return tag

    content = re.sub(r'<img[^>]*/>', fix_img_tag, content)

    # 7. Fix SVG attributes
    svg_attr_map = {
        'stroke-width': 'strokeWidth',
        'stroke-linecap': 'strokeLinecap',
        'stroke-linejoin': 'strokeLinejoin',
        'clip-path': 'clipPath',
        'fill-rule': 'fillRule',
        'clip-rule': 'clipRule',
    }
    for old_attr, new_attr in svg_attr_map.items():
        content = re.sub(rf'\b{old_attr}=', f'{new_attr}=', content)

    return content

def check_tags(name, text):
    lines = text.split('\n')
    stack = []
    for line_no, line in enumerate(lines, 1):
        tags = re.findall(r'<(/?)([a-zA-Z0-9]+)([^>]*)>', line)
        for close, tag, rest in tags:
            if tag in ['img', 'br', 'hr', 'input', 'meta', 'link', 'ImageCompareSlider']:
                continue
            if rest.endswith('/'):
                continue
            if close == '/':
                if stack and stack[-1][0] == tag:
                    stack.pop()
                else:
                    print(f'[{name}] Line {line_no}: Mismatched closing tag </{tag}>. Stack top was: {stack[-1] if stack else None}')
            else:
                stack.append((tag, line_no))
    if stack:
        print(f'[{name}] Unclosed tags at EOF:', stack)
    else:
        print(f'[{name}] All tags balanced!')

def process_home():
    with open('/home/nextbrain/TN29HUB/raw_stitch/home.html', encoding='utf-8') as f:
        html = f.read()
    
    main_match = re.search(r'<main[^>]*>(.*?)</main>', html, re.S)
    main_body = main_match.group(1)

    # Replace links to service pages
    main_body = re.sub(
        r'<a([^>]*?href=[\"\']#[\"\'][^>]*?>.*?Explore Security Tech.*?</a>)',
        lambda m: m.group(0).replace('href="#"', 'href="/camera"'),
        main_body,
        flags=re.S
    )
    main_body = re.sub(
        r'<a([^>]*?href=[\"\']#[\"\'][^>]*?>.*?Explore Tattoo Art.*?</a>)',
        lambda m: m.group(0).replace('href="#"', 'href="/tattoo"'),
        main_body,
        flags=re.S
    )
    main_body = re.sub(
        r'<a([^>]*?href=[\"\']#[\"\'][^>]*?>.*?Explore Frames.*?</a>)',
        lambda m: m.group(0).replace('href="#"', 'href="/photography"'),
        main_body,
        flags=re.S
    )

    # Expand Aurora blobs in Hero so background washes across full width
    old_blobs_pat = r'<!--\s*Moving Aurora Gradient Blobs.*?</section>'
    # Let's replace the blobs inside hero
    hero_aurora_old = r'<div class="pointer-events-none absolute inset-0 z-0 overflow-hidden">.*?</div>\s*</div>'
    hero_aurora_new = '''<div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
<div className="absolute -top-[15%] -left-[10%] h-[550px] w-[550px] rounded-full bg-brand-orange/20 blur-[130px] animate-[pulse_8s_ease-in-out_infinite]"></div>
<div className="absolute top-[5%] -right-[10%] h-[550px] w-[550px] rounded-full bg-brand-yellow/25 blur-[140px] animate-[pulse_10s_ease-in-out_2s_infinite]"></div>
<div className="absolute bottom-0 left-[20%] h-[480px] w-[480px] rounded-full bg-lens-blue/15 blur-[120px] animate-[pulse_9s_ease-in-out_1s_infinite]"></div>
<div className="absolute -bottom-[15%] right-[20%] h-[450px] w-[450px] rounded-full bg-accent-tattoo/15 blur-[110px]"></div>
</div>'''
    main_body = re.sub(hero_aurora_old, hero_aurora_new, main_body, flags=re.S)

    # Expand max-w constraints on hero elements for better proportion
    main_body = main_body.replace('max-w-4xl tracking-tight', 'max-w-5xl tracking-tight')
    main_body = main_body.replace('max-w-2xl mb-space-lg', 'max-w-3xl mb-space-lg')
    main_body = main_body.replace('max-w-3xl', 'max-w-4xl')

    jsx = clean_html_to_jsx(main_body)

    file_content = f'''import type {{ Metadata }} from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {{
  title: "TN29 Computers & Multi-Studio Hub | Technology • Creativity • Memories",
  description: "Premier multi-service hub in Marandahalli, Tamil Nadu: Advanced CCTV & Security Solutions, Impressive Tattoo Studioz, and Happy Frame Fine Art Photography.",
}};

export default function HomePage() {{
  return (
    <>
      <Navbar />
      <main className="w-full pt-20 bg-bg-soft min-h-screen">
        {jsx}
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}}
'''
    with open('/home/nextbrain/TN29HUB/src/app/page.tsx', 'w', encoding='utf-8') as out:
        out.write(file_content)
    print("Created src/app/page.tsx")
    check_tags("home", file_content)

def process_camera():
    with open('/home/nextbrain/TN29HUB/raw_stitch/camera.html', encoding='utf-8') as f:
        html = f.read()

    main_match = re.search(r'<main[^>]*>(.*?)</main>', html, re.S)
    main_body = main_match.group(1)

    jsx = clean_html_to_jsx(main_body)

    os.makedirs('/home/nextbrain/TN29HUB/src/app/camera', exist_ok=True)
    file_content = f'''import type {{ Metadata }} from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {{
  title: "Camera Business & CCTV Solutions | TN29 Computers Marandahalli",
  description: "Enterprise & residential CCTV security surveillance, IP cameras, biometric access control, and maintenance engineering in Marandahalli, Tamil Nadu.",
}};

export default function CameraPage() {{
  return (
    <>
      <Navbar />
      <main className="w-full pt-20 bg-bg-soft min-h-screen">
        {jsx}
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}}
'''
    with open('/home/nextbrain/TN29HUB/src/app/camera/page.tsx', 'w', encoding='utf-8') as out:
        out.write(file_content)
    print("Created src/app/camera/page.tsx")
    check_tags("camera", file_content)

def process_tattoo():
    with open('/home/nextbrain/TN29HUB/raw_stitch/tattoo.html', encoding='utf-8') as f:
        html = f.read()

    main_match = re.search(r'<main[^>]*>(.*?)</main>', html, re.S)
    main_body = main_match.group(1)

    jsx = clean_html_to_jsx(main_body)

    os.makedirs('/home/nextbrain/TN29HUB/src/app/tattoo', exist_ok=True)
    file_content = f'''import type {{ Metadata }} from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {{
  title: "Impressive Tattoo Studioz | Custom Body Art & Piercing in Marandahalli",
  description: "Professional custom tattooing, portrait tattoos, cover-ups, and sterile body art studio led by artist Vijay in Marandahalli, Tamil Nadu.",
}};

export default function TattooPage() {{
  return (
    <>
      <Navbar />
      <main className="w-full pt-20 bg-bg-soft min-h-screen">
        {jsx}
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}}
'''
    with open('/home/nextbrain/TN29HUB/src/app/tattoo/page.tsx', 'w', encoding='utf-8') as out:
        out.write(file_content)
    print("Created src/app/tattoo/page.tsx")
    check_tags("tattoo", file_content)

def extract_container_bounds(text, container_id):
    c_start = text.find(f'id="{container_id}"')
    if c_start == -1:
        return None, None
    div_start = text.rfind('<div', 0, c_start)
    count = 0
    pos = div_start
    while pos < len(text):
        m = re.search(r'</?div', text[pos:])
        if not m:
            break
        pos += m.start()
        if text[pos:pos+5] == '</div':
            count -= 1
            pos += 6
            if count == 0:
                return div_start, pos
        else:
            count += 1
            pos += 4
    return None, None

def process_photography():
    with open('/home/nextbrain/TN29HUB/raw_stitch/photography.html', encoding='utf-8') as f:
        html = f.read()

    main_match = re.search(r'<main[^>]*>(.*?)</main>', html, re.S)
    main_body = main_match.group(1)

    # Replace compare-container-2 first
    s2_start, s2_end = extract_container_bounds(main_body, "compare-container-2")
    if s2_start is not None and s2_end is not None:
        s2_replacement = '''<ImageCompareSlider
      id="compare-2"
      afterImg="https://lh3.googleusercontent.com/aida-public/AB6AXuCve1QiqvG2RK0j_a08PVliNBaIHMrEs0A_vB1UUqAbNGMogNejIyZ20qhw7PpfV8XNF7RmLp3BZb8VcOMuj--x9Dn7y2EV8bCeVjqTS0LuePRcv9Dsn2m_-GShYSEwuABNDawBpvo23HZ5thC4vG16sH53A7akvG2VLQlYiN74JbZZHWxLWN6hbYbVj-K5U5S3hyyl-p1lpDFSWCOIT9oLUstO9JKraUfB0s2cQc4"
      beforeImg="https://lh3.googleusercontent.com/aida-public/AB6AXuB-Sm0Mo-bLtdm3pUXz-jo4CssWqfhH1uzhEQMUjeHBUA44TALYEh6ROv7-eQ-7Tx4n2mncgUVafqQzB6ftiNgdegmqDf9Hm_dchdoZYGIYX93UJD-307zyMC2w9NverEEa0vdxH5BXoxRz0pmLrKownJqq75Cr_dW52r0UpQ3AfRlrrYajtadztq8pGtnuvDrW-JNeLdgKc97H5Qjuvju25AYMJntCmxcsOpkqc3s"
      afterAlt="Monochrome deep black and white fine-art portrait floating in deep shadowbox frame"
      beforeAlt="Flat standard inkjet print on thin photographic paper curling slightly"
      beforeLabel="RAW PRINT"
      afterLabel="GALLERY SHADOWBOX"
      afterBorderClass="border-[#CA8A04]"
    />'''
        main_body = main_body[:s2_start] + s2_replacement + main_body[s2_end:]

    # Replace compare-container-1
    s1_start, s1_end = extract_container_bounds(main_body, "compare-container-1")
    if s1_start is not None and s1_end is not None:
        s1_replacement = '''<ImageCompareSlider
      id="compare-1"
      afterImg="https://lh3.googleusercontent.com/aida-public/AB6AXuCFPYbxf8lMqeKjCZhEn5wwe4NxKyQEOjWP0Z30Cymlqn5CFO8F995G9pcJJwJ3lYrYXU54PUskGGDu1dhDcAuIToptA8jax_DQTGnieEtcREsQ3aPvfDJNqx-Xwaz-rIbLs97B7ojCF9koFr31SU-Bo5Oqdxswkzo_qPvUbWB7w3r_Sp0502duVOjHxKRnoBkUCRjvCFO8q3Y3Kxcuxp6GRJO8_nj4iPSGxONbJNk"
      beforeImg="https://lh3.googleusercontent.com/aida-public/AB6AXuDnP70a8Qsn6uMgNTkFnp8HArC3W3jv-G89u5CBDhdpvaRItNaSxJL5kCkhM4xB21YiDxQL-JQbPkMOJ8bsXBi1akJZt-VLv1rKT4s4w_wAjrgQDWtnZ6flYlNszdEyXx0z8WjpB-EI3XNuwI6r9Nf0qxYwRfHqOJQEpC1k6Rr9glEZAVbZv4SLlL1YLm96Ox_vAf1e1_Ngi8F_I16y5_YdWSmC8mjC9YvaZw7_dx0"
      afterAlt="Exquisitely framed traditional South Indian wedding ceremony portrait with rich golden border detailing"
      beforeAlt="Unframed raw physical printed photograph with slight curled dog-eared edges"
      beforeLabel="RAW SNAPSHOT"
      afterLabel="MUSEUM ARCHIVAL FRAME"
      afterBorderClass="border-[#A16207]"
    />'''
        main_body = main_body[:s1_start] + s1_replacement + main_body[s1_end:]

    jsx = clean_html_to_jsx(main_body)

    os.makedirs('/home/nextbrain/TN29HUB/src/app/photography', exist_ok=True)
    file_content = f'''import type {{ Metadata }} from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ImageCompareSlider from "@/components/ImageCompareSlider";

export const metadata: Metadata = {{
  title: "Happy Frame Photography & Custom Framing | TN29 Marandahalli",
  description: "Museum-grade archival photo framing, traditional wedding portraits, custom canvas mounts, and restoration framing in Marandahalli, Tamil Nadu.",
}};

export default function PhotographyPage() {{
  return (
    <>
      <Navbar />
      <main className="w-full pt-20 bg-bg-soft min-h-screen">
        {jsx}
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}}
'''
    with open('/home/nextbrain/TN29HUB/src/app/photography/page.tsx', 'w', encoding='utf-8') as out:
        out.write(file_content)
    print("Created src/app/photography/page.tsx")
    check_tags("photography", file_content)

if __name__ == '__main__':
    process_home()
    process_camera()
    process_tattoo()
    process_photography()
