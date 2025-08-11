import React from 'react';
import PropTypes from 'prop-types';

interface FileUploadProps {
  onUpload: (files: FileList | null) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload, className }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpload(e.target.files);
  };

  return (
    <input
      type="file"
      onChange={handleFileChange}
      className={`p-2 ${className}`}
      aria-label="Upload file"
    />
  );
};

FileUpload.propTypes = {
  onUpload: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default FileUpload;
