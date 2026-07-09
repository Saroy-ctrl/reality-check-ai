import { COLORS } from '../utils/constants'

export default function FrameGrid({ frameCount, analyzedCount, isFake, attentionWeights }) {
  // Threshold = mean weight; frames above it are flagged as anomalous
  const meanWeight = attentionWeights ? 1 / frameCount : null

  return (
    <div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(10, 1fr)',
          gap: 3,
        }}
      >
        {Array.from({ length: frameCount }).map((_, i) => {
          const analyzed = i < analyzedCount

          let suspicious, bgOpacity, borderOpacity
          if (attentionWeights && attentionWeights[i] !== undefined) {
            // Real attention weights from the model
            const w = attentionWeights[i]
            suspicious = analyzed && isFake && w > meanWeight
            // Scale intensity by how much the weight exceeds the mean
            const intensity = suspicious ? Math.min((w - meanWeight) / meanWeight, 1) : 0
            bgOpacity = suspicious ? 0.12 + intensity * 0.25 : 0.12
            borderOpacity = suspicious ? 0.35 + intensity * 0.45 : 0.18
          } else {
            // Fallback during analysis (no weights yet)
            suspicious = false
            bgOpacity = 0.12
            borderOpacity = 0.18
          }

          return (
            <div
              key={i}
              title={
                attentionWeights && attentionWeights[i] !== undefined
                  ? `Frame ${i + 1} · attention ${(attentionWeights[i] * 100).toFixed(2)}%`
                  : undefined
              }
              style={{
                aspectRatio: '16/9',
                borderRadius: 3,
                background: suspicious
                  ? `rgba(255,77,106,${bgOpacity})`
                  : analyzed
                    ? `rgba(0,229,160,${bgOpacity})`
                    : 'rgba(255,255,255,0.03)',
                border: `1px solid ${
                  suspicious
                    ? `rgba(255,77,106,${borderOpacity})`
                    : analyzed
                      ? `rgba(0,229,160,${borderOpacity})`
                      : COLORS.borderSubtle
                }`,
                transition: 'all 0.3s',
                cursor: attentionWeights ? 'default' : undefined,
              }}
            />
          )
        })}
      </div>

      {/* Legend */}
      <div
        style={{
          display: 'flex',
          gap: 20,
          marginTop: 12,
          justifyContent: 'center',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 10,
          color: COLORS.textDim,
        }}
      >
        <span style={{ color: 'rgba(0,229,160,0.6)' }}>■ Clean</span>
        {isFake && (
          <span style={{ color: 'rgba(255,77,106,0.6)' }}>■ Anomaly</span>
        )}
        {analyzedCount < frameCount && <span>□ Pending</span>}
      </div>
    </div>
  )
}
