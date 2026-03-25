"use client";

import { useState, useRef } from "react";
import { UploadCloud, File, CheckCircle, AlertTriangle, Loader2 } from "lucide-react";
import { apiClient } from "../../lib/api/client";

interface Props {
  documentType: "ID_FRONT" | "COMPANY_REGISTRATION" | "SELFIE";
  title: string;
  description: string;
}

export default function FileUploadArea({ documentType, title, description }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "success" | "error">("idle");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setUploadStatus("idle");
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsUploading(true);
    setUploadStatus("idle");

    try {
      const formData = new FormData();
      formData.append("documentType", documentType);
      formData.append("file", file);

      // Sending multi-part buffer safely over the Phase 2 document ingress API
      await apiClient.post("/agents/me/documents", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      setUploadStatus("success");
    } catch (err) {
      console.error("Upload failed", err);
      setUploadStatus("error");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="bg-zinc-950/50 border border-white/5 rounded-2xl p-6">
      <div className="mb-4">
        <h3 className="text-white font-semibold">{title}</h3>
        <p className="text-sm text-gray-500">{description}</p>
      </div>

      {!file && uploadStatus !== "success" && (
        <div 
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-white/10 hover:border-indigo-500/50 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-colors text-center group"
        >
          <div className="w-12 h-12 bg-indigo-500/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <UploadCloud className="w-6 h-6 text-indigo-400" />
          </div>
          <span className="text-sm font-medium text-gray-300">Click to browse or drag PDF/JPEG here</span>
          <span className="text-xs text-gray-500 mt-1">Maximum 5MB file size limit</span>
          
          <input 
            type="file"
            className="hidden"
            ref={fileInputRef}
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                setFile(e.target.files[0]);
                setUploadStatus("idle");
              }
            }}
            accept="image/jpeg,application/pdf"
          />
        </div>
      )}

      {file && uploadStatus !== "success" && (
        <div className="bg-zinc-900 border border-indigo-500/30 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <File className="w-8 h-8 text-indigo-400" />
            <div>
              <p className="text-sm font-medium text-white truncate max-w-[200px] sm:max-w-xs">{file.name}</p>
              <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={() => setFile(null)}
              disabled={isUploading}
              className="px-3 py-1.5 text-xs font-medium text-gray-400 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={handleUpload}
              disabled={isUploading}
              className="px-4 py-1.5 text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors flex items-center gap-2"
            >
              {isUploading && <Loader2 className="w-3 h-3 animate-spin"/>}
              {isUploading ? "Uploading..." : "Upload File"}
            </button>
          </div>
        </div>
      )}

      {uploadStatus === "error" && (
         <div className="mt-4 flex items-center gap-2 text-red-400 text-xs">
           <AlertTriangle className="w-4 h-4" />
           Failed to securely encode and transmit the document. Please try again.
         </div>
      )}

      {uploadStatus === "success" && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-6 flex flex-col items-center justify-center text-center">
          <CheckCircle className="w-10 h-10 text-emerald-400 mb-3" />
          <h4 className="text-emerald-400 font-semibold mb-1">Upload Successful</h4>
          <p className="text-xs text-emerald-500/70 max-w-sm">
            Document securely encrypted and injected to the backend moderation queue. You will be notified once reviewed.
          </p>
          <button 
            onClick={() => { setFile(null); setUploadStatus("idle"); }}
            className="mt-4 px-4 py-1.5 text-xs bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg transition-colors border border-white/5"
          >
            Upload Replacement
          </button>
        </div>
      )}

    </div>
  );
}
