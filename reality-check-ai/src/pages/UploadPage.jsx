import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { COLORS } from '../utils/constants'
import DropZone from '../components/DropZone'
import InfoCard from '../components/InfoCard'

export default function UploadPage({ onFileSelect }) {
  const [selectedFile, setSelectedFile] = useState(null)
  const navigate = useNavigate()

  const handleFileSelect = (file) => {
    setSelectedFile(file)
    onFileSelect(file)
  }

  const handleStartAnalysis = () => {
    if (!selectedFile) return
    navigate('/analysis')
  }

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '60px 48px',
      }}
    >
      {/* Headline */}
      <h1
        className="animate-fade-in-up"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 46,
          fontWeight: 800,

          color: COLORS.text,
          textAlign: 'center',
          marginBottom: 12,
        }}
      >
        Upload Your Media
      </h1>
      <p
        className="animate-fade-in-up-delay-1"
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: 15,
          color: COLORS.textMuted,
          textAlign: 'center',
          marginBottom: 40,
        }}
      >
        Drop an image or video to check if it's AI-generated or deepfaked
      </p>

      {/* Drop Zone */}
      <div className="animate-fade-in-up-delay-2">
        <DropZone onFileSelect={handleFileSelect} />
        {selectedFile && (
          <div
            style={{
              marginTop: 16,
              padding: '12px 20px',
              borderRadius: 10,
              background: 'rgba(0,229,160,0.08)',
              border: `1px solid ${COLORS.border}`,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: "'Outfit', sans-serif",
              fontSize: 14,
              color: COLORS.accent,
            }}
          >
            <span>✓</span>
            <span style={{ color: COLORS.text, fontWeight: 600 }}>{selectedFile.name}</span>
            <span style={{ color: COLORS.textMuted, marginLeft: 'auto', fontSize: 12 }}>
              {(selectedFile.size / 1024 / 1024).toFixed(1)} MB
            </span>
          </div>
        )}
      </div>

      {/* Info Cards */}
      <div
        className="animate-fade-in-up-delay-3"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 20,
          maxWidth: 680,
          width: '100%',
          marginTop: 32,
        }}
      >
        <InfoCard icon="🔍" title="What We Check" titleColor={COLORS.accent}>
          Face swap detection · GAN artifacts · Metadata anomalies · Compression
          inconsistencies · Lighting/shadow analysis
        </InfoCard>

        <InfoCard icon="🔒" title="Privacy & Security" titleColor="#f0a030">
          Your files are encrypted during upload. All data is permanently
          deleted after analysis. We never store your media.
        </InfoCard>
      </div>

      {/* Start Analysis CTA */}
      <button
        className="animate-fade-in-up-delay-4"
        onClick={handleStartAnalysis}
        disabled={!selectedFile}
        style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: 20,
          fontWeight: 700,
          color: selectedFile ? COLORS.bgDark : COLORS.textMuted,
          background: selectedFile ? COLORS.accent : 'rgba(255,255,255,0.07)',
          border: 'none',
          borderRadius: 12,
          padding: '18px 80px',
          cursor: selectedFile ? 'pointer' : 'not-allowed',
          marginTop: 36,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          boxShadow: selectedFile ? '0 6px 30px rgba(0,229,160,0.3)' : 'none',
          transition: 'transform 0.2s, background 0.2s',
          opacity: selectedFile ? 1 : 0.5,
        }}
        onMouseEnter={(e) => {
          if (selectedFile) e.currentTarget.style.transform = 'translateY(-2px)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)'
        }}
      >
        {selectedFile ? 'Start Analysis →' : 'Select a file to continue'}
      </button>
    </div>
  )
}
