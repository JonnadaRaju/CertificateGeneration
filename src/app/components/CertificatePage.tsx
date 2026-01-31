import React, { useRef, useState, useCallback } from 'react';
import { Student } from '../data/students';
import { Certificate } from './Certificate';
import { toPng } from 'html-to-image';
import { Download, Upload, LogOut, Loader2, Check } from 'lucide-react';
import { toast } from 'sonner';

interface CertificatePageProps {
  student: Student;
  onLogout: () => void;
}

export const CertificatePage: React.FC<CertificatePageProps> = ({ student, onLogout }) => {
  const certificateRef = useRef<HTMLDivElement>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size too large. Max 5MB.");
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        setPhotoUrl(event.target?.result as string);
        toast.success("Photo uploaded successfully!");
      };
      reader.readAsDataURL(file);
    }
  };

  const downloadCertificate = useCallback(async () => {
    if (certificateRef.current === null) {
      return;
    }

    if (!photoUrl) {
      toast.error("Please upload a photo first!");
      return;
    }

    setIsGenerating(true);
    try {
      // Small delay to ensure render
      await new Promise(resolve => setTimeout(resolve, 500));

      const dataUrl = await toPng(certificateRef.current, { cacheBust: true, pixelRatio: 2 });
      const link = document.createElement('a');
      link.download = `Certificate_${student.student_name.replace(/\s+/g, '_')}.png`;
      link.href = dataUrl;
      link.click();
      toast.success("Certificate downloaded successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to generate certificate. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  }, [certificateRef, photoUrl, student.student_name]);

  return (
    <div className="min-h-screen bg-gray-100 pb-12">
      {/* Header */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-xl font-bold text-blue-800">AI Karyashala</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-900">{student.student_name}</p>
                <p className="text-xs text-gray-500">{student.rollno}</p>
              </div>
              <button
                onClick={onLogout}
                className="p-2 rounded-full text-gray-500 hover:text-red-600 hover:bg-gray-100 transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Column: Controls */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">1. Upload Photo</h2>
              <p className="text-sm text-gray-500 mb-4">Upload a professional passport-size photo for your ID card.</p>

              <div className="relative border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-500 transition-colors bg-gray-50 text-center cursor-pointer group">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="space-y-2">
                  {photoUrl ? (
                    <div className="mx-auto w-24 h-24 rounded-full overflow-hidden ring-4 ring-blue-100">
                      <img src={photoUrl} className="w-full h-full object-cover" alt="Preview" />
                    </div>
                  ) : (
                    <div className="mx-auto w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                      <Upload className="w-6 h-6" />
                    </div>
                  )}
                  <div className="text-sm text-gray-600">
                    {photoUrl ? (
                      <span className="text-green-600 font-medium flex items-center justify-center gap-1">
                        <Check className="w-4 h-4" /> Photo Uploaded
                      </span>
                    ) : (
                      <span>Click to upload photo</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400">JPG, PNG up to 5MB</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">2. Download Certificate</h2>
              <p className="text-sm text-gray-500 mb-6">Your certificate is ready. Click below to download the high-quality PNG.</p>

              <button
                onClick={downloadCertificate}
                disabled={!photoUrl || isGenerating}
                className={`w-full flex items-center justify-center px-4 py-3 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white 
                            ${!photoUrl ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'} 
                            transition-all duration-200`}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Download className="-ml-1 mr-2 h-5 w-5" />
                    Download Certificate
                  </>
                )}
              </button>
              {!photoUrl && (
                <p className="text-xs text-red-500 mt-2 text-center">Please upload a photo first.</p>
              )}
            </div>
          </div>

          {/* Right Column: Preview */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6 overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Certificate Preview</h2>
                <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full font-medium">Live Preview</span>
              </div>

              {/* 
                        Container for the certificate. 
                        We use a transformer to scale it down to fit the screen. 
                    */}
              <div className="w-full overflow-x-auto bg-gray-100 rounded-lg p-4 flex justify-center items-center min-h-[400px]">
                <div className="scale-[0.4] sm:scale-[0.5] md:scale-[0.6] lg:scale-[0.7] xl:scale-[0.8] origin-center transition-transform duration-300">
                  <Certificate ref={certificateRef} student={student} photoUrl={photoUrl || ''} />
                </div>
              </div>
              <p className="text-center text-xs text-gray-400 mt-4">
                Preview scaled to fit screen. Downloaded version will be high resolution.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};
