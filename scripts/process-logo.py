from PIL import Image
import numpy as np

# Open the logo
img = Image.open("/vercel/share/v0-project/public/images/logo-aimaura.jpg").convert("RGBA")
data = np.array(img)

# The background is dark navy (~20-30 range for RGB)
# Make all dark pixels transparent
r, g, b, a = data[:,:,0], data[:,:,1], data[:,:,2], data[:,:,3]

# Detect dark background pixels (all channels below threshold)
dark_mask = (r < 55) & (g < 55) & (b < 65)

# Make dark pixels transparent
data[dark_mask, 3] = 0

# For semi-dark pixels near edges, make semi-transparent for smooth edges
edge_mask = (r < 80) & (g < 80) & (b < 90) & ~dark_mask
data[edge_mask, 3] = 120

# Save as PNG with transparency
result = Image.fromarray(data)

# Crop to content (remove empty transparent space)
bbox = result.getbbox()
if bbox:
    result = result.crop(bbox)

result.save("/vercel/share/v0-project/public/images/logo-aimaura.png", "PNG")
print(f"Logo processed and saved. Size: {result.size}")
