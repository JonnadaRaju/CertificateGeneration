import React, { forwardRef } from 'react';
import { Student } from '../data/students';
import { QRCodeSVG } from 'qrcode.react';
import bgImage from '../../assets/47c94c128ae7fb816538a5ab4607b62b1304358c.png';


interface CertificateProps {
  student: Student;
  photoUrl: string;
}

export const Certificate = forwardRef<HTMLDivElement, CertificateProps>(({ student, photoUrl }, ref) => {
  const defaultDate = "31-01-2026";

  return (
    <div className="overflow-hidden bg-gray-900 shadow-2xl" style={{ width: 'fit-content' }}>
      <div
        ref={ref}
        className="relative bg-white text-gray-800"
        style={{
          width: '1123px',
          height: '794px',
          fontFamily: "'Times New Roman', serif"
        }}
      >
        {/* Background Layer */}
        <div className="absolute inset-0 z-0">
          <img
            src={bgImage}
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* --- DYNAMIC OVERLAYS --- */}

        {/* 1. Main Student Name on Certificate Body */}
        {/* Positioned in the center-right area where the participant name should appear */}
        <div
          className="absolute flex items-center justify-center"
          style={{
            top: '265px',
            left: '380px',
            width: '600px',
            height: '90px',
            zIndex: 10,
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
          }}
        >
          <h1
            className="text-4xl font-bold uppercase tracking-wider text-center"
            style={{
              fontFamily: "'Cinzel', serif",
              color: '#1e3a8a',
              letterSpacing: '0.15em'
            }}
          >
            {student.student_name}
          </h1>
        </div>

        {/* 2. Date Overlay - positioned at the bottom left date field */}
        <div
          className="absolute flex items-center"
          style={{
            top: '555px',
            left: '448px',
            width: '100px',
            height: '25px',
            zIndex: 11,
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
          }}
        >
          <p
            className="text-base font-medium text-gray-700"
            style={{ fontFamily: 'Arial, sans-serif' }}
          >
            {defaultDate}
          </p>
        </div>

        {/* --- ID CARD OVERLAYS --- */}

        {/* 3. ID Card Photo Overlay */}
        {/* Positioned precisely over the photo area in the ID card */}
        <div
          className="absolute z-20 overflow-hidden"
          style={{
            top: '468px',
            left: '157px',
            width: '102px',
            height: '138px',
            backgroundColor: '#f3f4f6',
          }}
        >
          {photoUrl ? (
            <img
              src={photoUrl}
              className="w-full h-full object-cover"
              alt="Student"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs text-center bg-gray-200">
              No Photo
            </div>
          )}
        </div>

        {/* 4. ID Card Student Name Overlay */}
        {/* Positioned below the photo where "Darshan Kumar D" appears */}
        <div
          className="absolute z-20 flex items-center justify-center text-center"
          style={{
            top: '615px',
            left: '145px',
            width: '140px',
            height: '48px',
            backgroundColor: '#2563eb',
          }}
        >
          <p
            className="text-white font-bold leading-tight px-2"
            style={{
              fontSize: '14px',
              lineHeight: '1.2'
            }}
          >
            {student.student_name}
          </p>
        </div>

        {/* 5. QR Code Overlay */}
        {/* Positioned at bottom right of ID Card */}
        <div
          className="absolute z-20 bg-white p-1"
          style={{
            top: '614px',
            left: '286px',
            width: '50px',
            height: '50px',
          }}
        >
          <QRCodeSVG
            value={`https://kiet.ac.in/verify/${student.student_id}`}
            size={40}
          />
        </div>

      </div>
    </div>
  );
});

Certificate.displayName = "Certificate";
