from PIL import Image, ImageDraw, ImageFont
import os

def create_pasta_image():
    img = Image.new('RGB', (600, 400), '#f5deb3')
    draw = ImageDraw.Draw(img)
    draw.rectangle([80, 80, 520, 320], fill='#d4a574', outline='#8b7355', width=3)
    for i in range(100, 300, 30):
        draw.ellipse([100, i, 180, i+15], fill='#f4a460')
    for i in range(220, 400, 30):
        draw.ellipse([250, i-100, 330, i-85], fill='#f4a460')
    for i in range(150, 320, 25):
        draw.line([(50, i), (100, i+5)], fill='#d2b48c', width=2)
    return img

def create_pizza_image():
    img = Image.new('RGB', (600, 400), '#fff8dc')
    draw = ImageDraw.Draw(img)
    draw.polygon([(300, 100), (500, 300), (100, 300)], fill='#d2691e', outline='#a0522d', width=3)
    draw.polygon([(300, 110), (480, 280), (120, 280)], fill='#ff6347', outline='#dc143c', width=2)
    for x, y in [(200, 200), (350, 150), (280, 250), (400, 220)]:
        draw.ellipse([x-15, y-15, x+15, y+15], fill='#ffff00')
    for x, y in [(250, 180), (320, 200), (370, 240)]:
        draw.polygon([(x-10, y-5), (x+10, y-5), (x, y+10)], fill='#228b22')
    return img

def create_salad_image():
    img = Image.new('RGB', (600, 400), '#fff0f5')
    draw = ImageDraw.Draw(img)
    draw.ellipse([100, 80, 500, 340], fill='#90ee90', outline='#228b22', width=3)
    for x, y in [(150, 150), (250, 120), (350, 160), (420, 200), (200, 250), (380, 280), (150, 300)]:
        draw.polygon([(x-15, y), (x-10, y-15), (x+10, y-15), (x+15, y)], fill='#228b22')
    for x, y in [(300, 200), (200, 200), (400, 240)]:
        draw.ellipse([x-12, y-12, x+12, y+12], fill='#ffffff')
    for x, y in [(320, 180), (180, 240), (420, 200)]:
        draw.ellipse([x-10, y-10, x+10, y+10], fill='#ff6347')
    return img

def create_burger_image():
    img = Image.new('RGB', (600, 400), '#faf0e6')
    draw = ImageDraw.Draw(img)
    draw.rectangle([150, 80, 450, 110], fill='#8b4513', outline='#654321', width=2)
    draw.rectangle([140, 110, 460, 140], fill='#ffff00', outline='#ffd700', width=2)
    draw.rectangle([130, 140, 470, 165], fill='#90ee90', outline='#228b22', width=2)
    draw.rectangle([120, 165, 480, 190], fill='#ff6347', outline='#dc143c', width=2)
    draw.rectangle([110, 190, 490, 220], fill='#a0522d', outline='#8b4513', width=2)
    draw.rectangle([100, 220, 500, 330], fill='#daa520', outline='#b8860b', width=3)
    return img

def create_fries_image():
    img = Image.new('RGB', (600, 400), '#fff8dc')
    draw = ImageDraw.Draw(img)
    draw.rectangle([80, 80, 520, 280], fill='#dc143c', outline='#8b0000', width=3)
    colors_fries = ['#ffd700', '#ffed4e', '#ffa500']
    for i in range(20):
        x = 120 + (i % 6) * 60
        y = 120 + (i // 6) * 50
        color = colors_fries[i % 3]
        draw.rectangle([x, y, x+40, y+60], fill=color, outline='#ff8c00', width=2)
    draw.ellipse([200, 300, 400, 360], fill='#ff69b4', outline='#ff1493', width=2)
    return img

def create_wrap_image():
    img = Image.new('RGB', (600, 400), '#fff8dc')
    draw = ImageDraw.Draw(img)
    draw.ellipse([80, 100, 520, 300], fill='#daa520', outline='#b8860b', width=3)
    draw.ellipse([100, 120, 500, 280], fill='#d2a679', outline='#a0826d', width=2)
    for i in range(5):
        y = 140 + i * 30
        draw.line([(100, y), (500, y)], fill='#a0826d', width=2)
    draw.rectangle([150, 320, 450, 360], fill='#ff6347', outline='#dc143c', width=2)
    draw.rectangle([160, 330, 440, 350], fill='#90ee90', outline='#228b22', width=1)
    return img

def create_ramen_image():
    img = Image.new('RGB', (600, 400), '#f0f8ff')
    draw = ImageDraw.Draw(img)
    draw.ellipse([80, 100, 520, 320], fill='#a0522d', outline='#8b4513', width=3)
    for i in range(30):
        x = 100 + (i * 13) % 400
        y = 130 + ((i * 17) % 150)
        draw.line([(x, y), (x+20, y+5)], fill='#fff8dc', width=2)
    draw.ellipse([200, 240, 400, 300], fill='#ffff00', outline='#ffd700', width=2)
    draw.polygon([(150, 350), (450, 350), (430, 370), (170, 370)], fill='#228b22')
    return img

def create_sushi_image():
    img = Image.new('RGB', (600, 400), '#f5f5f5')
    draw = ImageDraw.Draw(img)
    for i in range(4):
        x = 100 + i * 110
        y = 150
        draw.rectangle([x, y, x+90, y+80], fill='#fffacd', outline='#ff69b4', width=2)
        draw.rectangle([x+20, y+20, x+70, y+60], fill='#ff69b4', outline='#ff1493', width=1)
        draw.line([(x+45, y+20), (x+45, y+60)], fill='#ffd700', width=2)
    draw.polygon([(150, 280), (450, 280), (420, 330), (180, 330)], fill='#228b22', outline='#006400', width=2)
    return img

def create_tempura_image():
    img = Image.new('RGB', (600, 400), '#faf0e6')
    draw = ImageDraw.Draw(img)
    draw.rectangle([80, 80, 520, 280], fill='#daa520', outline='#b8860b', width=3)
    for i in range(15):
        x = 120 + (i % 5) * 80
        y = 120 + (i // 5) * 50
        draw.rectangle([x, y, x+50, y+50], fill='#ffa500', outline='#ff8c00', width=2)
        draw.ellipse([x+10, y+10, x+40, y+40], fill='#90ee90', outline='#228b22', width=1)
    draw.ellipse([200, 300, 400, 360], fill='#8b0000', outline='#660000', width=2)
    return img

def create_restaurant_image(name, colors):
    img = Image.new('RGB', (600, 400), colors['bg'])
    draw = ImageDraw.Draw(img)
    draw.rectangle([50, 50, 550, 350], fill=colors['main'], outline=colors['accent'], width=5)
    draw.rectangle([80, 80, 520, 320], fill=colors['light'], outline=colors['main'], width=2)
    title = name.split('/')[-1].replace('.jpg', '').replace('_', ' ').title()
    font_path = None
    for candidate in ['C:/Windows/Fonts/arial.ttf', 'C:/Windows/Fonts/Calibri.ttf']:
        if os.path.exists(candidate):
            font_path = candidate
            break
    if font_path:
        try:
            font = ImageFont.truetype(font_path, 48)
            bbox = draw.textbbox((0, 0), title, font=font)
            w = bbox[2] - bbox[0]
            draw.text(((600 - w) / 2, 180), title, font=font, fill=colors['text'])
        except:
            pass
    return img

assets = os.path.join(os.getcwd(), 'assets')
os.makedirs(assets, exist_ok=True)

food_images = {
    'truffle_pasta.jpg': create_pasta_image,
    'margherita_pizza.jpg': create_pizza_image,
    'caprese_salad.jpg': create_salad_image,
    'spicy_burger.jpg': create_burger_image,
    'loaded_fries.jpg': create_fries_image,
    'bbq_wrap.jpg': create_wrap_image,
    'miso_ramen.jpg': create_ramen_image,
    'salmon_roll.jpg': create_sushi_image,
    'tempura_bowl.jpg': create_tempura_image,
}

for name, func in food_images.items():
    img = func()
    img.save(os.path.join(assets, name), quality=95)
    print(f'Created {name}')

restaurant_colors = {
    'bistro24.jpg': {'bg': '#8b4513', 'main': '#d2691e', 'light': '#daa520', 'accent': '#654321', 'text': '#ffffff'},
    'urban_grill.jpg': {'bg': '#8b0000', 'main': '#dc143c', 'light': '#ff6347', 'accent': '#8b0000', 'text': '#ffffff'},
    'sushi_sphere.jpg': {'bg': '#191970', 'main': '#4169e1', 'light': '#87ceeb', 'accent': '#1e90ff', 'text': '#ffffff'},
}

for name, colors in restaurant_colors.items():
    img = create_restaurant_image(name, colors)
    img.save(os.path.join(assets, name), quality=95)
    print(f'Created {name}')

placeholder = Image.new('RGB', (600, 400), '#cccccc')
draw = ImageDraw.Draw(placeholder)
font_path = None
for candidate in ['C:/Windows/Fonts/arial.ttf', 'C:/Windows/Fonts/Calibri.ttf']:
    if os.path.exists(candidate):
        font_path = candidate
        break
if font_path:
    try:
        font = ImageFont.truetype(font_path, 40)
        draw.text((150, 170), 'Image Unavailable', font=font, fill='#666666')
    except:
        pass
placeholder.save(os.path.join(assets, 'food_placeholder.jpg'), quality=95)
print('Created food_placeholder.jpg')

print(f'\nGenerated 13 food images successfully!')