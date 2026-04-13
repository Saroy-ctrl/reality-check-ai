// src/utils/faqData.js
export const FAQ_ITEMS = [
  {
    category: 'How It Works',
    items: [
      {
        question: 'How does the detection work?',
        answer: 'Our deepfake detection system analyzes videos frame-by-frame using advanced deep learning. First, we extract 30 uniform frames from your video. Next, we detect and isolate facial regions using RetinaFace (224×224 resolution). We then extract spatial features using EfficientNetV2-B3, a state-of-the-art neural network. A Bidirectional LSTM layer analyzes temporal patterns across frames to detect inconsistencies. Finally, a Temporal Attention mechanism weights which frames show the strongest signs of manipulation. The model outputs a confidence score from 0 to 1, where values closer to 1 indicate fake media.',
      },
      {
        question: 'What is the model accuracy?',
        answer: 'Our model achieves 99.54% AUC-ROC, 96.91% accuracy, and 97.65% F1 on the Celeb-DF v2 test set. This was achieved using EfficientNetV2-B3 backbone with Bidirectional LSTM and Temporal Attention layers, trained on a diverse dataset of real and AI-manipulated videos.',
      },
      {
        question: 'How long does analysis take?',
        answer: 'Video analysis completes in under 10 seconds on average, depending on video length and your system\'s GPU availability. Most analyses complete in 5-8 seconds.',
      },
    ],
  },
  {
    category: 'Upload & Formats',
    items: [
      {
        question: 'What video formats are supported?',
        answer: 'We support .mp4, .avi, .mov, .webm, and .mkv video files. We also support image formats like .jpg and .png.',
      },
      {
        question: "What's the maximum file size?",
        answer: 'Maximum upload size is 500MB. If your file is larger, please compress it before uploading.',
      },
      {
        question: 'Can I upload images?',
        answer: 'Yes! You can upload images in .jpg, .png, and other common formats. The detection model works on both images and video frames.',
      },
    ],
  },
  {
    category: 'Privacy & Security',
    items: [
      {
        question: 'Is my video stored after analysis?',
        answer: 'No. Your uploaded files are automatically deleted immediately after analysis completes. We do not store your media.',
      },
      {
        question: 'Is my data encrypted?',
        answer: 'Yes. All uploads are protected with 256-bit encryption. Your data is secure in transit and at rest.',
      },
      {
        question: 'Are you GDPR compliant?',
        answer: 'Yes. Reality Check AI is fully GDPR compliant. We do not track personal data, do not share information with third parties, and delete uploads immediately after processing.',
      },
    ],
  },
  {
    category: 'Getting Started',
    items: [
      {
        question: 'Do I need to sign in?',
        answer: 'Yes. To upload and analyze videos, you need to create a free account. Sign-up takes less than one minute.',
      },
      {
        question: 'How do I interpret the results?',
        answer: 'After analysis, you\'ll see: is_fake (true/false), confidence score (0–100%), label (REAL/FAKE), and frame attention weights showing which frames triggered the detection.',
      },
    ],
  },
]
