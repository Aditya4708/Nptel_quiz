import fitz
import os

pdfs = {
    "bi": r"C:\Users\Admin\Desktop\nptel\buisness intelligence.pdf",
    "cnip": r"C:\Users\Admin\Desktop\nptel\CNIP_Solution_merged.pdf",
    "patent": r"C:\Users\Admin\Desktop\nptel\patent law for engineers.pdf",
}

for key, pdf_path in pdfs.items():
    output_dir = rf"C:\Users\Admin\Desktop\Nptel_quiz\pdf_pages\{key}"
    os.makedirs(output_dir, exist_ok=True)
    doc = fitz.open(pdf_path)
    print(f"\n=== {key.upper()} — {len(doc)} pages ===")
    for i in range(len(doc)):
        page = doc[i]
        pix = page.get_pixmap(matrix=fitz.Matrix(2, 2))
        out = os.path.join(output_dir, f"page_{i+1:02d}.png")
        pix.save(out)
        print(f"  Saved {out}")
    doc.close()

print("\nAll done!")
