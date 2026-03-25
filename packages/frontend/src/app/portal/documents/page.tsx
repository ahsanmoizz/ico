"use client";

import FileUploadArea from "../../../components/Forms/FileUploadArea";
import { Info } from "lucide-react";

export default function DocumentsPage() {
  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-2">KYC Document Uploads</h1>
        <p className="text-gray-400 text-sm">
          Please upload your compliance and verification artifacts. These are required to clear Stage 2 Registration.
        </p>
      </div>

      <div className="mb-8 bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl flex items-start gap-4">
        <Info className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-semibold text-blue-400 mb-1">Strict Moderation Required</h4>
          <p className="text-xs text-blue-300/80 leading-relaxed">
            All submitted files are analyzed by an automated scanning pipeline before manual human review by the DAILY risk team. Images must be exceptionally clear, with all machine-readable zones fully legible.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FileUploadArea 
          documentType="ID_FRONT"
          title="Government Issued ID (Front)"
          description="A passport or national identification card containing your exact legal name."
        />

        <FileUploadArea 
          documentType="COMPANY_REGISTRATION"
          title="Incorporation Certificate"
          description="Strictly for 'Company' agents. Please upload a PDF of your business registration."
        />

        <div className="md:col-span-2">
          <FileUploadArea 
            documentType="SELFIE"
            title="Biometric Verification Selfie"
            description="Take a live photograph of yourself holding your Government Issued ID alongside a piece of paper physically written with today's date."
          />
        </div>
      </div>
    </div>
  );
}
