import fitz  # pymupdf
import os
import json

# PDF paths
pdfs = {
    "bi": r"C:\Users\Admin\Desktop\nptel\buisness intelligence.pdf",
    "cnip": r"C:\Users\Admin\Desktop\nptel\CNIP_Solution_merged.pdf",
    "patent": r"C:\Users\Admin\Desktop\nptel\patent law for engineers.pdf",
}

base_output = r"C:\Users\Admin\Desktop\Nptel_quiz\pdf_output"
os.makedirs(base_output, exist_ok=True)

for key, pdf_path in pdfs.items():
    print(f"\n{'='*60}")
    print(f"Processing: {key} -> {pdf_path}")
    if not os.path.exists(pdf_path):
        print(f"  ERROR: File not found!")
        continue

    doc = fitz.open(pdf_path)
    print(f"  Total pages: {len(doc)}")

    out_dir = os.path.join(base_output, key)
    os.makedirs(out_dir, exist_ok=True)

    # Save full text
    text_out = os.path.join(out_dir, "full_text.txt")
    with open(text_out, "w", encoding="utf-8") as f:
        for i, page in enumerate(doc):
            f.write(f"\n\n===== PAGE {i+1} =====\n")
            f.write(page.get_text())
    print(f"  Text saved -> {text_out}")

    # For CNIP: also extract all pages as images (has photos of questions)
    # For BI and Patent: extract images too for any embedded question images
    img_dir = os.path.join(out_dir, "pages")
    os.makedirs(img_dir, exist_ok=True)
    mat = fitz.Matrix(2, 2)  # 2x resolution
    for i, page in enumerate(doc):
        pix = page.get_pixmap(matrix=mat)
        img_path = os.path.join(img_dir, f"page_{i+1:03d}.png")
        pix.save(img_path)
    print(f"  Pages as images saved -> {img_dir} ({len(doc)} pages)")

    doc.close()

print("\n\nDone! All PDFs processed.")
