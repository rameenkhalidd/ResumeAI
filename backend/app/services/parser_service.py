import io
import fitz  # PyMuPDF
from docx import Document

class ParserService:
    @staticmethod
    def parse_pdf(file_bytes: bytes) -> str:
        """
        Extract text content from PDF file bytes using PyMuPDF (fitz).
        """
        if not file_bytes:
            raise ValueError("Empty file uploaded")
        
        text_content = []
        try:
            with fitz.open(stream=file_bytes, filetype="pdf") as doc:
                for page in doc:
                    page_text = page.get_text()
                    if page_text:
                        text_content.append(page_text)
            
            extracted_text = "\n".join(text_content).strip()
            if not extracted_text:
                raise ValueError("No extractable text found in PDF. Note: scanned/image PDFs are not supported.")
            return extracted_text
        except Exception as e:
            if isinstance(e, ValueError):
                raise e
            raise RuntimeError(f"Failed to parse PDF file: {str(e)}")

    @staticmethod
    def parse_docx(file_bytes: bytes) -> str:
        """
        Extract text content from DOCX file bytes using python-docx.
        """
        if not file_bytes:
            raise ValueError("Empty file uploaded")
            
        try:
            doc = Document(io.BytesIO(file_bytes))
            
            # Extract paragraph text
            paragraphs = [p.text.strip() for p in doc.paragraphs if p.text.strip()]
            
            # Extract table text
            tables_content = []
            for table in doc.tables:
                for row in table.rows:
                    row_cells = [cell.text.strip() for cell in row.cells if cell.text.strip()]
                    # Deduplicate adjacent cells due to merged columns
                    unique_cells = []
                    for cell in row_cells:
                        if not unique_cells or unique_cells[-1] != cell:
                            unique_cells.append(cell)
                    if unique_cells:
                        tables_content.append(" | ".join(unique_cells))
            
            # Combine content
            parts = []
            if paragraphs:
                parts.append("\n".join(paragraphs))
            if tables_content:
                parts.append("Tables content:\n" + "\n".join(tables_content))
                
            extracted_text = "\n\n".join(parts).strip()
            if not extracted_text:
                raise ValueError("No extractable text found in DOCX file.")
            return extracted_text
        except Exception as e:
            if isinstance(e, ValueError):
                raise e
            raise RuntimeError(f"Failed to parse DOCX file: {str(e)}")

    @classmethod
    def parse_file(cls, filename: str, file_bytes: bytes) -> str:
        """
        Helper method to parse files dynamically based on file extension.
        """
        ext = filename.split(".")[-1].lower()
        if ext == "pdf":
            return cls.parse_pdf(file_bytes)
        elif ext in ["docx", "doc"]:
            return cls.parse_docx(file_bytes)
        else:
            raise ValueError(f"Unsupported file format: .{ext}. Only PDF and DOCX files are supported.")
