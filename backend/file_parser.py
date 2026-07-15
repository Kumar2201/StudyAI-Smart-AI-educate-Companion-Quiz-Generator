"""
File Parser Service for StudyAI.
Extracts text from PDF, DOCX, and TXT files.
"""

import os
import PyPDF2
import docx
from typing import Optional

class FileParser:
    """Service class for extracting text from various file formats"""
    
    def extract_text(self, file_path: str, file_type: str) -> str:
        """
        Extract text from a file based on its type
        
        Args:
            file_path: Path to the file
            file_type: File extension (pdf, docx, txt)
        
        Returns:
            Extracted text as string
        """
        try:
            if file_type.lower() == 'pdf':
                return self._extract_from_pdf(file_path)
            elif file_type.lower() == 'docx':
                return self._extract_from_docx(file_path)
            elif file_type.lower() == 'txt':
                return self._extract_from_txt(file_path)
            else:
                raise ValueError(f"Unsupported file type: {file_type}")
        except Exception as e:
            raise Exception(f"Error extracting text from {file_path}: {str(e)}")
    
    def _extract_from_pdf(self, file_path: str) -> str:
        """
        Extract text from a PDF file using PyPDF2
        
        Args:
            file_path: Path to the PDF file
        
        Returns:
            Extracted text
        """
        try:
            text = ""
            with open(file_path, 'rb') as file:
                pdf_reader = PyPDF2.PdfReader(file)
                num_pages = len(pdf_reader.pages)
                
                for page_num in range(num_pages):
                    page = pdf_reader.pages[page_num]
                    page_text = page.extract_text()
                    if page_text:
                        text += page_text + "\n"
                    
            return text.strip()
        except Exception as e:
            raise Exception(f"Failed to extract text from PDF: {str(e)}")
    
    def _extract_from_docx(self, file_path: str) -> str:
        """
        Extract text from a DOCX file using python-docx
        
        Args:
            file_path: Path to the DOCX file
        
        Returns:
            Extracted text
        """
        try:
            doc = docx.Document(file_path)
            text = ""
            
            # Extract text from paragraphs
            for paragraph in doc.paragraphs:
                if paragraph.text:
                    text += paragraph.text + "\n"
            
            # Extract text from tables
            for table in doc.tables:
                for row in table.rows:
                    for cell in row.cells:
                        if cell.text:
                            text += cell.text + "\t"
                    text += "\n"
            
            return text.strip()
        except Exception as e:
            raise Exception(f"Failed to extract text from DOCX: {str(e)}")
    
    def _extract_from_txt(self, file_path: str) -> str:
        """
        Extract text from a TXT file
        
        Args:
            file_path: Path to the TXT file
        
        Returns:
            Extracted text
        """
        try:
            with open(file_path, 'r', encoding='utf-8') as file:
                text = file.read()
            return text.strip()
        except UnicodeDecodeError:
            # Try a different encoding if UTF-8 fails
            with open(file_path, 'r', encoding='latin-1') as file:
                text = file.read()
            return text.strip()
        except Exception as e:
            raise Exception(f"Failed to extract text from TXT: {str(e)}")