from PIL import Image, ImageDraw, ImageFont
import os

def create_square_logo_collage():
    # Create a 1000x1000 white canvas
    canvas = Image.new('RGB', (1000, 1000), 'white')
    
    # Logo info with positions
    logos = [
        {'file': 'chatgpt_logo.png', 'pos': (50, 50), 'size': (400, 400)},
        {'file': 'gemini_logo.png', 'pos': (550, 50), 'size': (400, 400)},
        {'file': 'claude_logo.png', 'pos': (50, 550), 'size': (400, 400)},
        {'file': 'llama_logo.png', 'pos': (550, 550), 'size': (400, 400)}
    ]
    
    for logo_info in logos:
        try:
            # Open and resize logo
            logo = Image.open(logo_info['file']).convert('RGBA')
            
            # Resize maintaining aspect ratio
            logo.thumbnail(logo_info['size'], Image.Resampling.LANCZOS)
            
            # Create a white background for the logo
            logo_bg = Image.new('RGB', logo_info['size'], 'white')
            
            # Center the logo on its background
            x_offset = (logo_info['size'][0] - logo.width) // 2
            y_offset = (logo_info['size'][1] - logo.height) // 2
            logo_bg.paste(logo, (x_offset, y_offset), logo if logo.mode == 'RGBA' else None)
            
            # Paste onto main canvas
            canvas.paste(logo_bg, logo_info['pos'])
            
        except Exception as e:
            print(f"Error processing {logo_info['file']}: {e}")
    
    # Add subtle grid lines
    draw = ImageDraw.Draw(canvas)
    draw.line([(500, 0), (500, 1000)], fill='lightgray', width=2)
    draw.line([(0, 500), (1000, 500)], fill='lightgray', width=2)
    
    # Save the collage
    canvas.save('models_logos_square.png', 'PNG', quality=95)
    print("Logo collage created successfully!")

if __name__ == "__main__":
    create_square_logo_collage()
