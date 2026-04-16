import fitz  # pymupdf
import os

pdf_path = r"C:\Users\Admin\Desktop\nptel\Ai_Management.pdf"
output_dir = r"C:\Users\Admin\Desktop\Nptel_quiz\pdf_pages"
os.makedirs(output_dir, exist_ok=True)

doc = fitz.open(pdf_path)
print(f"Total pages: {len(doc)}")

for page_num in range(len(doc)):
    page = doc[page_num]
    # Render at 2x resolution for better readability
    mat = fitz.Matrix(2, 2)
    pix = page.get_pixmap(matrix=mat)
    img_path = os.path.join(output_dir, f"page_{page_num + 1:02d}.png")
    pix.save(img_path)
    print(f"Saved page {page_num + 1} -> {img_path}")

doc.close()
print("Done!")
