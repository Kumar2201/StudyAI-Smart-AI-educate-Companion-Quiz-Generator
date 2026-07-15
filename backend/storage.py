"""
Storage Service for StudyAI.
Handles file storage operations.
"""

import os
import shutil
from typing import Optional
from config import Config

class StorageService:
    """Service class for file storage operations"""
    
    def __init__(self):
        """Initialize storage service"""
        self.upload_folder = Config.UPLOAD_FOLDER
        os.makedirs(self.upload_folder, exist_ok=True)
    
    def save_file(self, file_data, filename: str) -> str:
        """
        Save an uploaded file to the storage folder
        
        Args:
            file_data: The file data from request
            filename: Name of the file
        
        Returns:
            Path to the saved file
        """
        file_path = os.path.join(self.upload_folder, filename)
        file_data.save(file_path)
        return file_path
    
    def delete_file(self, file_path: str) -> bool:
        """
        Delete a file from storage
        
        Args:
            file_path: Path to the file to delete
        
        Returns:
            True if deleted successfully, False otherwise
        """
        try:
            if os.path.exists(file_path):
                os.remove(file_path)
                return True
            return False
        except Exception:
            return False
    
    def get_file_size(self, file_path: str) -> int:
        """
        Get the size of a file in bytes
        
        Args:
            file_path: Path to the file
        
        Returns:
            File size in bytes
        """
        try:
            return os.path.getsize(file_path)
        except Exception:
            return 0
    
    def cleanup_old_files(self, days: int = 7):
        """
        Clean up files older than specified days
        
        Args:
            days: Number of days to keep files
        """
        import time
        current_time = time.time()
        
        for filename in os.listdir(self.upload_folder):
            file_path = os.path.join(self.upload_folder, filename)
            if os.path.isfile(file_path):
                file_age = (current_time - os.path.getmtime(file_path)) / (24 * 3600)
                if file_age > days:
                    try:
                        os.remove(file_path)
                    except Exception:
                        pass"""
Storage Service for StudyAI.
Handles file storage operations.
"""

import os
import shutil
from typing import Optional
from config import Config

class StorageService:
    """Service class for file storage operations"""
    
    def __init__(self):
        """Initialize storage service"""
        self.upload_folder = Config.UPLOAD_FOLDER
        os.makedirs(self.upload_folder, exist_ok=True)
    
    def save_file(self, file_data, filename: str) -> str:
        """
        Save an uploaded file to the storage folder
        
        Args:
            file_data: The file data from request
            filename: Name of the file
        
        Returns:
            Path to the saved file
        """
        file_path = os.path.join(self.upload_folder, filename)
        file_data.save(file_path)
        return file_path
    
    def delete_file(self, file_path: str) -> bool:
        """
        Delete a file from storage
        
        Args:
            file_path: Path to the file to delete
        
        Returns:
            True if deleted successfully, False otherwise
        """
        try:
            if os.path.exists(file_path):
                os.remove(file_path)
                return True
            return False
        except Exception:
            return False
    
    def get_file_size(self, file_path: str) -> int:
        """
        Get the size of a file in bytes
        
        Args:
            file_path: Path to the file
        
        Returns:
            File size in bytes
        """
        try:
            return os.path.getsize(file_path)
        except Exception:
            return 0
    
    def cleanup_old_files(self, days: int = 7):
        """
        Clean up files older than specified days
        
        Args:
            days: Number of days to keep files
        """
        import time
        current_time = time.time()
        
        for filename in os.listdir(self.upload_folder):
            file_path = os.path.join(self.upload_folder, filename)
            if os.path.isfile(file_path):
                file_age = (current_time - os.path.getmtime(file_path)) / (24 * 3600)
                if file_age > days:
                    try:
                        os.remove(file_path)
                    except Exception:
                        pass