window.PORTFOLIO_PROJECTS = {
  "agentic-soc": {
    "title": "Agentic SOC",
    "category": "Agentic AI & LLMs · Cybersecurity AI · Knowledge Systems · AI Infrastructure",
    "cats": [
      "agent",
      "cyber",
      "knowledge",
      "infra",
      "featured"
    ],
    "task": "Multi-agent security investigation",
    "description": "Agentic SOC is a Soorin Security team product for defensive alert triage and investigation. It helps analysts turn security alerts and historical evidence into a traceable investigation report, without treating the model’s judgment as a final verdict.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/agentic-soc/product-landing.png"
    ],
    "tags": [
      "Multi-agent systems",
      "Splunk",
      "GraphRAG",
      "DLP"
    ],
    "organization": "Soorin Security",
    "links": [
      {
        "label": "Agentic_SOC",
        "url": "https://github.com/alirzx/Agentic_SOC"
      }
    ],
    "url": "https://github.com/alirzx/Agentic_SOC",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "Illustration: an alert becomes an evidence-backed report for analyst review"
    ],
    "caseStudy": {
      "heading": "Agentic SOC case study",
      "sections": [
        {
          "title": "Problem and goal",
          "text": "Analysts need to establish what happened, what supports that interpretation, and what to check next. Relevant evidence may be spread across alerts, earlier cases, and related entities. The goal is to bring that context into one investigation that an analyst can inspect and review."
        },
        {
          "title": "Data and approach",
          "text": "The documented workflow starts with events from SIEM systems such as Splunk. Connectors normalize source events; the ingestion and correlation pipeline prepares alert context. An investigation can start from an alert or case. Recon gathers workspace-scoped historical context from the Temporal Knowledge Graph; Forensic evaluates evidence, Responder drafts recommended next steps, and Report Writer assembles the report. The Investigation Ledger records the rationale and supporting evidence for review."
        },
        {
          "title": "My contributions",
          "text": "I worked on the investigation runtime and structured investigation state, integrated historical evidence retrieval from the Temporal Knowledge Graph, and contributed to workspace-scoped data delivery and privacy-aware model requests. These were my contributions within the team product; I do not claim sole ownership of the platform."
        },
        {
          "title": "Evaluation and limits",
          "text": "The repository includes regression tests for structured investigations, workspace isolation, and historical context retrieval, plus a synthetic investigation demo. These are engineering checks, not evidence of analyst time savings or detection accuracy on real incidents. Report quality depends on the evidence available, and analysts still need to verify conclusions and decide what action to take."
        }
      ],
      "flow": {
        "title": "From alert to analyst review",
        "caption": "Simplified from the repository’s architecture overview. This shows the defensive investigation path, not deployment topology.",
        "steps": [
          {
            "label": "Ingest and correlate",
            "text": "Normalize SIEM events and correlate them into alerts."
          },
          {
            "label": "Retrieve context",
            "text": "Gather scoped historical evidence from the Temporal Knowledge Graph."
          },
          {
            "label": "Assess and report",
            "text": "Evaluate evidence, draft recommendations, and record the rationale."
          },
          {
            "label": "Review",
            "text": "An analyst checks the report and decides what to do next."
          }
        ]
      },
      "references": [
        {
          "label": "Source: architecture and investigation flow",
          "url": "https://github.com/alirzx/Agentic_SOC/blob/4d0c47274e07c3fde88193ea698eb90ff3c6606e/README.md"
        },
        {
          "label": "Source: structured investigation tests",
          "url": "https://github.com/alirzx/Agentic_SOC/blob/4d0c47274e07c3fde88193ea698eb90ff3c6606e/services/agents/tests/test_structured_investigation.py"
        },
        {
          "label": "Source: workspace-scoped retrieval tests",
          "url": "https://github.com/alirzx/Agentic_SOC/blob/4d0c47274e07c3fde88193ea698eb90ff3c6606e/services/agents/tests/test_tkg_workspace_recon.py"
        },
        {
          "label": "Related project: Temporal Knowledge Graph",
          "url": "portfolio-details.html?project=temporal-graph"
        },
        {
          "label": "Related module: Data Privacy Gateway",
          "url": "portfolio-details.html?project=privacy-gateway"
        },
        {
          "label": "Related team product: Asset Intelligence",
          "url": "portfolio-details.html?project=system2"
        }
      ],
      "coverCaption": "Agentic SOC product landing screen."
    }
  },
  "temporal-graph": {
    "title": "Temporal Knowledge Graph",
    "category": "Knowledge Systems · Agentic AI & LLMs · Cybersecurity AI · AI Infrastructure",
    "cats": [
      "knowledge",
      "agent",
      "cyber",
      "infra",
      "featured"
    ],
    "task": "Temporal and bitemporal knowledge engineering",
    "description": "Soorin TKG is a standalone knowledge service that supports Agentic SOC. Built on the upstream Utopia graph foundation, it helps analysts and investigation agents recover relevant history without confusing similar records with the same real-world entity.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/temporal-graph/graph-workspace.png"
    ],
    "imageAlt": [
      "Illustration of the observed and recorded timestamps used to retrieve evidence"
    ],
    "tags": [
      "Rust",
      "PostgreSQL",
      "pgvector",
      "MCP",
      "GraphRAG"
    ],
    "organization": "Soorin Security",
    "links": [
      {
        "label": "Soorin_Bidirectional_Temporal_Knowledge_Graph",
        "url": "https://github.com/alirzx/Soorin_Bidirectional_Temporal_Knowledge_Graph"
      }
    ],
    "url": "https://github.com/alirzx/Soorin_Bidirectional_Temporal_Knowledge_Graph",
    "urlLabel": "GitHub repository",
    "caseStudy": {
      "heading": "Temporal Knowledge Graph case study",
      "sections": [
        {
          "title": "Problem and goal",
          "text": "Security evidence arrives over time and from multiple sources. Names change, IP addresses can recur in different networks, and later records can correct earlier observations. A useful graph must answer what was observed, when it was known, and which source supports the answer."
        },
        {
          "title": "Data and approach",
          "text": "The service normalizes source records such as SIEM alerts into typed facts and relationships. It retains source references and records two time axes: when the fact applied and when the system learned it. PostgreSQL stores graph history. Exact identity lookup is separate from hybrid retrieval: Tantivy supplies lexical matches, pgvector supplies semantic candidates, and optional reranking refines relevance."
        },
        {
          "title": "Illustrative example",
          "text": "Suppose a device was observed at 09:00 and the record reached the graph at 09:10. Its observation time is 09:00; its knowledge time is 09:10. An investigation can ask what happened at 09:00 separately from what was known at 09:05."
        },
        {
          "title": "My contributions",
          "text": "I worked on the security ontology and relation modeling, durable entity identities and alias history, provenance-aware retrieval, and the integration that gives Agentic SOC access to workspace-scoped context. I also worked on retrieving related IP observations without merging identities across unknown network scopes."
        },
        {
          "title": "Evaluation and limits",
          "text": "The repository includes regression tests for retrieval and graph behavior. One concrete verification target is whether an alert with an unscoped address can surface other observations with that address without asserting that they belong to the same entity. Search relevance does not establish identity, and incomplete or contested evidence yields partial context. No production retrieval or accuracy figures are claimed here."
        }
      ],
      "flow": {
        "title": "From observations to evidence-backed context",
        "caption": "Adapted from the public TKG architecture diagram. Relation and identity checks remain separate from retrieval ranking.",
        "steps": [
          {
            "label": "Normalize",
            "text": "Convert source observations into typed facts with provenance."
          },
          {
            "label": "Resolve identities",
            "text": "Use scoped identifiers and alias history; keep uncertain identities separate."
          },
          {
            "label": "Store both timelines",
            "text": "Record when a fact applied and when it became known."
          },
          {
            "label": "Retrieve context",
            "text": "Combine exact lookup, lexical and semantic search, and optional reranking."
          }
        ]
      },
      "references": [
        {
          "label": "Source: TKG architecture and upstream attribution",
          "url": "https://github.com/alirzx/Soorin_Bidirectional_Temporal_Knowledge_Graph/blob/e66f84677385525c49cb73161ff2ae2615961a97/README.md"
        },
        {
          "label": "Source: retrieval and reranking design",
          "url": "https://github.com/alirzx/Soorin_Bidirectional_Temporal_Knowledge_Graph/blob/e66f84677385525c49cb73161ff2ae2615961a97/docs/soorin/RETRIEVAL_AND_RERANKING.md"
        },
        {
          "label": "Source: retrieval regression tests",
          "url": "https://github.com/alirzx/Soorin_Bidirectional_Temporal_Knowledge_Graph/blob/e66f84677385525c49cb73161ff2ae2615961a97/crates/utopia-server/src/retrieval_tests.rs"
        },
        {
          "label": "Related product: Agentic SOC",
          "url": "portfolio-details.html?project=agentic-soc"
        }
      ],
      "coverCaption": "Soorin TKG Graph Explorer workspace screenshot."
    }
  },
  "document-intelligence": {
    "title": "Organizational Wiki Platform",
    "category": "Knowledge Systems · NLP & Document AI · Agentic AI & LLMs",
    "cats": [
      "knowledge",
      "nlp",
      "agent",
      "featured"
    ],
    "task": "From source documents to an editable, searchable organizational wiki",
    "description": "The Organizational Wiki Platform turns source documents into structured, editable wiki pages. Reviewers can compare the generated sections with the original document, make corrections, and publish an approved version for search.\n\n1. Document Scanner: Extracts text with OCR and identifies layout regions such as tables, figures, stamps, and signatures. It preserves page order and produces a unified layout for the next stage.\n\n2. Wiki Sectioner (Template Maker): Reconstructs the extracted text and page elements as ordered wiki sections, ready for editorial review. It can also export the structured result as Markdown or DOCX.\n\n3. Document Linker: Chunks and indexes published wiki versions, then uses BGE-M3 embeddings, Qdrant hybrid search, and reranking to find relevant sections. Draft edits stay out of the published search index.\n\nThe engineering focus is an end-to-end knowledge lifecycle, from document acquisition and extraction to human review, versioned publication and searchable knowledge.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/document-intelligence/dashboard.png",
      "assets/img/portfolio/document-intelligence/editor-preview.png"
    ],
    "tags": [
      "Document Scanner",
      "Wiki Sectioner",
      "Document Linker",
      "Hybrid Search"
    ],
    "organization": "Enterprise AI",
    "links": [
      {
        "label": "organizational-wiki-intelligence-doc-scanner",
        "url": "https://github.com/alirzx/organizational-wiki-intelligence-doc-scanner"
      },
      {
        "label": "organizational-wiki-intelligence-template-maker",
        "url": "https://github.com/alirzx/organizational-wiki-intelligence-template-maker"
      },
      {
        "label": "organizational-wiki-intelligence-doc-linker",
        "url": "https://github.com/alirzx/organizational-wiki-intelligence-doc-linker"
      },
      {
        "label": "organizational-wiki-intelligence-crawler",
        "url": "https://github.com/alirzx/organizational-wiki-intelligence-crawler"
      }
    ],
    "url": "https://github.com/alirzx/organizational-wiki-intelligence-doc-scanner",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "Organizational Wiki Platform dashboard",
      "Wiki editor with a source PDF preview and structured sections side by side"
    ]
  },
  "persian-stt": {
    "title": "Soorin Persian Speech Recognition",
    "category": "Speech & Audio · NLP & Document AI · AI Infrastructure",
    "cats": [
      "speech",
      "nlp",
      "infra",
      "featured"
    ],
    "task": "Model-agnostic streaming and offline ASR",
    "description": "A model-agnostic Persian speech recognition service with a consistent inference interface for streaming and offline transcription. Engineering work focuses on audio processing, interchangeable model backends, CPU-oriented inference and deployable APIs. The transcription studio illustrates the application-facing workflow.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/persian-stt/transcription-studio.png"
    ],
    "tags": [
      "ASR",
      "Persian",
      "Streaming",
      "Inference"
    ],
    "organization": "Soorin Security",
    "links": [
      {
        "label": "soorin_persian_STT",
        "url": "https://github.com/alirzx/soorin_persian_STT"
      }
    ],
    "url": "https://github.com/alirzx/soorin_persian_STT",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "Persian speech recognition transcription studio"
    ]
  },
  "cv1": {
    "title": "Multi-Class Classification on Sport100 Dataset",
    "category": "Computer Vision",
    "task": "Multi-Class Classification",
    "date": "01 March, 2022",
    "url": "https://github.com/alirzx/Sport-Genre-100-Class-Classification",
    "description": "Designed and implemented a deep learning model for multi-class classification on the Sport100 dataset, accurately distinguishing between 100 different sports categories. Leveraged transfer learning with pretrained models such as ResNet18, ResNet50, and YOLOv8m, achieving over 97% accuracy with YOLO. Employed fine-tuning, data augmentation, and optimization techniques to enhance model performance. This project showcases the power of AI in large-scale image classification tasks, demonstrating the effectiveness of deep learning in recognizing complex visual patterns.",
    "images": [
      "assets/img/portfolio/sport100cover.png"
    ],
    "cats": [
      "cv"
    ],
    "tags": [
      "Multi-Class Classification"
    ],
    "organization": "Independent / selected research",
    "links": [],
    "imageAlt": [
      "Sport100 dataset montage with 16 labeled sports activities"
    ],
    "imageMaxWidths": [
      395
    ]
  },
  "cv2": {
    "title": "Real-Time Self-Coaching System",
    "category": "Computer Vision",
    "task": "Human Pose Estimation(HPE)",
    "date": "15 June, 2023",
    "url": "https://github.com/alirzx/Selfcotching_project",
    "description": "An advanced AI-powered fitness assistant that utilizes MediaPipe and YOLO-based pose estimation to analyze body movements in real time. The system detects and evaluates Squats and Lateral Double Raises, providing instant feedback on posture correctness while counting both correct and incorrect repetitions. By leveraging computer vision and deep learning, this self-coaching solution enhances workout efficiency, ensuring users maintain proper form without needing a personal trainer. 🚀💪",
    "images": [
      "assets/img/portfolio/mediapose.png"
    ],
    "cats": [
      "cv"
    ],
    "tags": [
      "Human Pose Estimation(HPE)"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "cv3": {
    "title": "Virtual Emotion Classification",
    "category": "Computer Vision",
    "task": "Multi-Class Classification",
    "date": "15 June, 2023",
    "url": "https://github.com/alirzx/Emotion-Detection-using-YOLO-Large-Scale-Dataset-with-98-accuracy-",
    "description": "Developed a high-accuracy emotion classification model to distinguish between stress and non-stress states using large-scale, high-quality data. Leveraged ResNet-18, ResNet-50, and YOLO for feature extraction and classification, achieving over 98% accuracy with YOLO. This project demonstrates the effectiveness of deep learning in mental health analysis, providing a robust solution for real-time emotion detection.",
    "images": [
      "assets/img/portfolio/stress.png"
    ],
    "cats": [
      "cv"
    ],
    "tags": [
      "Multi-Class Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "cv4": {
    "title": "CIFAR100 Classification",
    "category": "Computer Vision",
    "task": "Multi-Class Classification",
    "date": "15 June, 2023",
    "url": "https://github.com/alirzx/Cifar100-Multi-Class-Classification-Using-Pretrained-Models",
    "description": "Developed a deep learning model for multi-class image classification on the CIFAR-100 dataset, utilizing transfer learning with various pretrained models, including YOLOv8 and other state-of-the-art architectures. Implemented fine-tuning, data augmentation, and optimization strategies to enhance model generalization and accuracy. This project highlights the application of deep learning in complex image recognition tasks, demonstrating the effectiveness of pretrained models in handling diverse object categories.",
    "images": [
      "assets/img/portfolio/cifar100.png"
    ],
    "cats": [
      "cv"
    ],
    "tags": [
      "Multi-Class Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "cv5": {
    "title": "Real-Time Instance Segmentation Using YOLOv8",
    "category": "Computer Vision",
    "task": "Instance Segmentation",
    "date": "15 June, 2023",
    "url": "https://github.com/alirzx/Real-time-Instance-Segmentation-Using-YOLOv8",
    "description": "Implemented a real-time instance segmentation system using YOLOv8, enabling precise object detection and segmentation in dynamic environments through a user-friendly web app built with Streamlit. This solution empowers users to perform accurate, on-the-fly analysis for a wide range of applications.",
    "images": [
      "assets/img/portfolio/instance segmentation.png"
    ],
    "cats": [
      "cv"
    ],
    "tags": [
      "Instance Segmentation"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "cv6": {
    "title": "MNIST Dataset Image Generation Using GAN",
    "category": "Computer Vision · Generative AI",
    "task": "Image Generation",
    "date": "15 June, 2022",
    "url": "https://github.com/alirzx/MNIST-Generation-Using-GAN",
    "description": "Developed a Generative Adversarial Network (GAN) to generate high-quality, synthetic images from the MNIST dataset. This project showcases my expertise in generative AI, leveraging advanced machine learning techniques to create realistic handwritten digit images. The model demonstrates the power of GANs in learning complex data distributions and generating new samples that closely resemble real-world data.",
    "images": [
      "assets/img/portfolio/MNist1.png"
    ],
    "cats": [
      "cv",
      "gen"
    ],
    "tags": [
      "GAN",
      "MNIST"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "cv7": {
    "title": "CIFAR-10 Image Classification",
    "category": "Computer Vision",
    "task": "Multi-Class Classification",
    "date": "15 June, 2023",
    "url": "https://github.com/alirzx/Cifar10-Classification-using-Custom-CNN-and-pretrained-Models",
    "description": "A ten-class image classification study comparing custom convolutional networks and pretrained models. The workflow covers dataset preparation, supervised training, transfer learning and evaluation of classification performance.",
    "images": [
      "assets/img/portfolio/cifar10.png"
    ],
    "cats": [
      "cv"
    ],
    "tags": [
      "Multi-Class Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "cv8": {
    "title": "Real-time Object Detection Using YOLOv8 model",
    "category": "Computer Vision",
    "task": "Object Detection",
    "date": "15 June, 2022",
    "url": "https://github.com/alirzx/Real-Time-Object-Detection-Using-Pretrained-Yolov8-Model-On-Webcam",
    "description": "Developed a real-time object detection system using YOLOv8 models, enabling users to detect objects from images or live webcam feeds. The application was deployed using Streamlit, allowing users to select different YOLO models and save detection results. This project demonstrates the power of deep learning in real-time vision tasks, providing a user-friendly interface for object recognition.",
    "images": [
      "assets/img/portfolio/object1.jpeg"
    ],
    "cats": [
      "cv"
    ],
    "tags": [
      "Object Detection"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "cv9": {
    "title": "Real-Time Face Mesh Using MediaPipe",
    "category": "Computer Vision",
    "task": "Face mesh estimation and tracking",
    "date": "15 June, 2023",
    "url": "https://github.com/alirzx/Realtime-Facemesh-Using-mediapipe",
    "description": "Implemented a real-time facial landmark detection system using MediaPipe's Face Mesh solution. This project enables efficient and accurate tracking of facial key points with minimal computational overhead, making it suitable for applications such as augmented reality (AR), virtual avatars, and facial expression analysis.",
    "images": [
      "assets/img/portfolio/facemesh.png"
    ],
    "cats": [
      "cv"
    ],
    "tags": [
      "Face mesh estimation and tracking"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "cv10": {
    "title": "Virtual Mouse with MediaPipe Hand Tracking Model",
    "category": "Computer Vision",
    "task": "Pose estimation & Tracking",
    "date": "15 June, 2023",
    "url": "https://github.com/alirzx/Virtual-Mouse-with-MediaPipe-Handtracking-Model",
    "description": "Developed a real-time virtual mouse system using MediaPipe's hand tracking model, enabling touch-free computer interaction through intuitive hand gestures. This system allows users to move the cursor, click, and perform actions using hand movements, demonstrating the potential of AI-powered human-computer interaction.",
    "images": [
      "assets/img/portfolio/virtial mouse.jpg"
    ],
    "cats": [
      "cv"
    ],
    "tags": [
      "Pose estimation & Tracking"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "cv11": {
    "title": "Eyeglasses Recommendation and Face Shape Classification",
    "category": "Computer Vision",
    "task": "Multi-Class Classification",
    "date": "15 June, 2023",
    "url": "https://github.com/alirzx/Human-Face-Shapes-Classification",
    "description": "This project focuses on classifying human face shapes into five distinct categories using a custom Convolutional Neural Network (CNN). Accurately determining face shapes has practical applications in areas such as personalized recommendations for hairstyles, eyewear, and cosmetics.",
    "images": [
      "assets/img/portfolio/eye.png"
    ],
    "cats": [
      "cv"
    ],
    "tags": [
      "Multi-Class Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "cv12": {
    "title": "Multimodal Vision Inference with Florence-2 and Rex-Omni",
    "category": "Computer Vision · AI Infrastructure",
    "task": "Object detection, visual grounding, and structured image annotations",
    "date": "Selected work",
    "url": "https://github.com/alirzx/Auto-Labeling-Service-Based-on-RexOmni-Arcitecture-",
    "description": "A modular FastAPI auto-annotation service integrating Florence-2 and Rex-Omni through a model registry. The system supports multimodal inference including object detection, visual grounding, OCR, keypoints, region proposals, segmentation and captioning. Structured JSON and annotated outputs support dataset engineering, batch labeling and research workflows.",
    "images": [
      "assets/img/portfolio/rexomni_pic.png",
      "assets/img/portfolio/auto_labeling_out.png"
    ],
    "cats": [
      "cv",
      "infra",
      "featured"
    ],
    "tags": [
      "Rex-Omni",
      "Florence-2",
      "Visual grounding"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "medical1": {
    "title": "Alzheimer's Detection and Multi-Class Classification Using CNN and Pretrained Model",
    "category": "Medical AI · Computer Vision",
    "task": "Multi-Class Classification",
    "date": "20 August, 2022",
    "url": "https://github.com/alirzx/Alzheimer-s-Detection-and-Multi-Class-Classification-using-Cnn-and-pretrained-model",
    "description": "Developed a deep learning model for early detection and classification of Alzheimer's disease stages using Convolutional Neural Networks (CNNs) and pretrained models. This solution enhances the accuracy of medical diagnoses, facilitating early intervention and improved healthcare outcomes.",
    "images": [
      "assets/img/portfolio/alzheimer.png"
    ],
    "cats": [
      "medical",
      "cv"
    ],
    "tags": [
      "Multi-Class Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "medical2": {
    "title": "Medical MNIST Classification Resnext50(6Class Dataset)",
    "category": "Medical AI · Computer Vision",
    "task": "Multi-Class Classification",
    "date": "20 August, 2022",
    "url": "https://github.com/alirzx/Medical-MNIST-Classification-with-100-test-accuracy",
    "description": "Fine-tuned the ResNeXt-50 model to classify medical conditions using the Medical MNIST dataset, achieving 100% accuracy on the test set. By leveraging the power of a pre-trained ResNeXt-50 model, the system was adapted for medical image classification with advanced techniques such as transfer learning, data augmentation, and mixed precision training. The model's performance was further enhanced through optimization of loss functions and evaluation with metrics like classification reports and confusion matrix. This project highlights the effectiveness of deep learning in medical diagnostics, demonstrating how fine-tuning pre-trained models can lead to exceptional results in healthcare applications.",
    "images": [
      "assets/img/portfolio/MedMNIST.png"
    ],
    "cats": [
      "medical",
      "cv"
    ],
    "tags": [
      "Multi-Class Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "medical3": {
    "title": "Pneumonia Classification Using Deep CNN",
    "category": "Medical AI · Computer Vision",
    "task": "Multi-Class Classification",
    "date": "20 August, 2022",
    "url": "https://github.com/alirzx/Pneumonia-Classification-Using-Deep-CNN",
    "description": "Designed and implemented a deep learning-based pneumonia detection system using Convolutional Neural Networks (CNNs) on chest X-ray images. Leveraged transfer learning with pretrained models to enhance classification accuracy, contributing to automated medical diagnostics and early disease detection.",
    "images": [
      "assets/img/portfolio/pnumonia.jpeg",
      "assets/img/portfolio/pnumonia.jpg"
    ],
    "cats": [
      "medical",
      "cv"
    ],
    "tags": [
      "Multi-Class Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "medical4": {
    "title": "Skin Cancer Detection Using Transfer Learning and Pretrained Models",
    "category": "Medical AI · Computer Vision",
    "task": "Binary Classification",
    "date": "20 August, 2022",
    "url": "https://github.com/alirzx/Skin-Cancer-Classification",
    "description": "Designed and implemented a deep learning-based skin cancer classification system to distinguish between benign and malignant lesions. Leveraged both custom CNN architectures and state-of-the-art pre-trained models, including ResNet, DenseNet, VGG, and Inception v3, to enhance feature extraction and improve classification accuracy. The model was trained using extensive data preprocessing, augmentation techniques, and optimization strategies to achieve high performance. This project showcases the potential of AI in dermatology, aiding in early detection and diagnosis of skin cancer through automated image analysis.",
    "images": [
      "assets/img/portfolio/skin.png"
    ],
    "cats": [
      "medical",
      "cv"
    ],
    "tags": [
      "Binary Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "medical5": {
    "title": "Binary Breast Cancer Detection on Mammogram Images Using Deep Neural Network Models",
    "category": "Medical AI · Computer Vision",
    "task": "Multi-Class Classification",
    "date": "20 August, 2022",
    "url": "https://github.com/alirzx/Breast-Cancer-Binary-Mamogram-Image-Classification-Using-Custom-CNN-and-Pretrained-Models",
    "description": "Developed a deep learning-based system for binary classification of breast cancer using mammogram images, distinguishing between malignant and benign cases. Implemented state-of-the-art models, including YOLO for advanced feature detection and EfficientNet and ResNet18 for robust classification. Leveraged transfer learning and optimized training techniques to enhance accuracy and generalization. This project highlights the application of AI in medical imaging, contributing to early breast cancer detection and improving diagnostic efficiency in healthcare.",
    "images": [
      "assets/img/portfolio/breast_mammogram.png"
    ],
    "cats": [
      "medical",
      "cv"
    ],
    "tags": [
      "Multi-Class Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "medical6": {
    "title": "COVID-19 Detection Using Pretrained Models",
    "category": "Medical AI · Computer Vision",
    "task": "Multi-Class Classification",
    "date": "20 August, 2022",
    "url": "https://github.com/alirzx/Covid-19-Binary-Classification",
    "description": "Developed a deep learning model for binary classification of COVID-19 using chest X-ray images, distinguishing between COVID-positive and healthy cases. Utilized pretrained models such as ResNet18, VGG, DenseNet, and EfficientNet alongside a custom CNN to enhance feature extraction and classification accuracy. Applied transfer learning and optimization techniques to improve model generalization. This project demonstrates the role of AI in accelerating COVID-19 detection, aiding in automated diagnostics and medical decision-making.",
    "images": [
      "assets/img/portfolio/covid.jpg",
      "assets/img/portfolio/covid.png"
    ],
    "cats": [
      "medical",
      "cv"
    ],
    "tags": [
      "Multi-Class Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "medical7": {
    "title": "Multi Class Brain Tumour Classification",
    "category": "Medical AI · Computer Vision",
    "task": "Multi-Class Classification",
    "date": "20 August, 2022",
    "url": "https://github.com/alirzx/Brain-Tumor-Multi-Class-Classification",
    "description": "Developed and fine-tuned convolutional neural networks (CNNs) for multi-class classification of brain tumor images. Leveraged a combination of custom architectures and state-of-the-art pretrained models to achieve an impressive 97% accuracy, demonstrating proficiency in advanced image classification tasks.",
    "images": [
      "assets/img/portfolio/brain tumor.png"
    ],
    "cats": [
      "medical",
      "cv"
    ],
    "tags": [
      "Multi-Class Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "medical8": {
    "title": "Diabetic Retinopathy Detection",
    "category": "Medical AI · Computer Vision",
    "task": "Multi-Class Classification",
    "date": "20 August, 2022",
    "url": "https://github.com/alirzx/diabetic-retinopathy-Classification",
    "description": "Developed a deep learning model for multi-class image classification on the APTOS 2019 (JPG) dataset, utilizing transfer learning with various pretrained models, including ResNeXt-50 and other state-of-the-art architectures like Xception model. Implemented fine-tuning, data augmentation, and optimization strategies to enhance model generalization and accuracy. This project highlights the application of deep learning in complex image recognition tasks, demonstrating the effectiveness of pretrained models in handling diverse object categories.",
    "images": [
      "assets/img/portfolio/aptos.png"
    ],
    "cats": [
      "medical",
      "cv"
    ],
    "tags": [
      "Multi-Class Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "medical9": {
    "title": "Knee Osteoarthritis Classification",
    "category": "Medical AI · Computer Vision",
    "task": "Multi-Class Classification",
    "date": "20 August, 2022",
    "url": "https://github.com/alirzx/Knee-Osteoarthritis-Detection-Using-YOLO",
    "description": "This project focuses on classifying knee osteoarthritis severity using medical images. The dataset includes labeled classes such as Normal,Osteopenia, and Osteoporosis. I implemented ResNeXt50, a powerful convolutional neural network, to accurately classify the images into their respective categories.",
    "images": [
      "assets/img/portfolio/KNEE.jpg"
    ],
    "cats": [
      "medical",
      "cv"
    ],
    "tags": [
      "Multi-Class Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "medical10": {
    "title": "Binary Breast Cancer Classification Using MRI Images",
    "category": "Medical AI · Computer Vision",
    "task": "Binary Classification",
    "date": "20 August, 2022",
    "url": "https://github.com/alirzx/Breast-Cancer-Classification-using-Deep-Learning",
    "description": "Developed a deep learning model for breast cancer detection and classification using convolutional neural networks and pretrained models. This solution focuses on improving diagnostic support through automated medical image analysis.",
    "images": [
      "assets/img/portfolio/breast_mri.jpg"
    ],
    "cats": [
      "medical",
      "cv"
    ],
    "tags": [
      "Binary Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "medical11": {
    "title": "Electron Particle Segmentation Using YOLO Models",
    "category": "Medical AI · Computer Vision",
    "task": "Segmentation",
    "date": "20 August, 2022",
    "url": "",
    "description": "Developed a deep learning model for electron particle detection and segmentation using YOLO-family architectures and convolutional neural networks.",
    "images": [
      "assets/img/portfolio/electron.png"
    ],
    "cats": [
      "medical",
      "cv"
    ],
    "tags": [
      "Segmentation"
    ],
    "organization": "Independent / selected research",
    "links": [],
    "urlLabel": "Repository not verified"
  },
  "medical12": {
    "title": "Binary Breast Cancer Classification with Histopathological Images",
    "category": "Medical AI · Computer Vision",
    "task": "Classification",
    "date": "3 April, 2024",
    "url": "",
    "urlLabel": "Private research repository - available on request",
    "description": "This study introduces a deep learning model using ResNeXt50 for binary classification of breast tumors from BreaKHis dataset images. Fine-tuned with data augmentation, a hybrid loss function, and adaptive learning, it achieves 99.37% accuracy and 0.9976 AUC-ROC, offering a scalable solution for breast cancer diagnostics in digital pathology.",
    "images": [
      "assets/img/portfolio/breast_histo.png"
    ],
    "cats": [
      "medical",
      "cv"
    ],
    "tags": [
      "Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "medical13": {
    "title": "BraCs Histopathology Classification with Contrastive Learning",
    "category": "Medical AI · Computer Vision",
    "task": "Classification",
    "date": "3 April, 2024",
    "url": "https://github.com/alirzx/BraCs-Dataset-Multi-Class-Classification-using-Contrastive-learning-based-methodes",
    "description": "A research project on multi-class breast histopathology classification using the BraCs dataset. The work explores contrastive representation learning, pretrained CNN architectures, fine-tuning, augmentation and classification evaluation. Results from the separate binary BreaKHis study are not attributed to this dataset.",
    "images": [
      "assets/img/portfolio/bracs.png"
    ],
    "cats": [
      "medical",
      "cv",
      "featured"
    ],
    "tags": [
      "Contrastive learning",
      "Histopathology"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "medical14": {
    "title": "Multi-class Breast Cancer Classification with Thermography Images",
    "category": "Medical AI · Computer Vision",
    "task": "Multi-Class Classification",
    "date": "3 April, 2024",
    "url": "https://github.com/alirzx/BreastCancer-Classification-Using-ThermoGraphy-Images",
    "description": "This project develops a deep learning-based approach for the multi-class classification of breast cancer using thermography images from the Breast Cancer Dataset (BCD). The system employs state-of-the-art convolutional neural network (CNN) architectures, including ResNet18, ResNet50, ResNeXt50, ResNeXt101, DenseNet201, and EfficientNet-B0, to classify thermal images into three distinct categories: normal, Sick, and Unknown_class. By harnessing the power of deep learning, this framework aims to provide a non-invasive, efficient, and accurate tool for early breast cancer detection.",
    "images": [
      "assets/img/portfolio/breast_thermo.png"
    ],
    "cats": [
      "medical",
      "cv"
    ],
    "tags": [
      "Multi-Class Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "medical15": {
    "title": "Multi-class Sperm Morphology Classification",
    "category": "Medical AI · Computer Vision",
    "task": "Multi-Class Classification",
    "date": "3 April, 2024",
    "url": "https://github.com/alirzx/Sperm-Morphology-Images-Multi-Class-Classification",
    "description": "This project develops a deep learning-based approach for the multi-class classification of sperm morphology using high-resolution microscopic images from a Sperm Morphology Dataset. The system leverages advanced convolutional neural network (CNN) architectures, such as ResNet18, ResNet50, ResNeXt50, DenseNet201, and EfficientNet-B0, to classify sperm images into distinct categories based on morphological characteristics: normal, abnormal, and unknown. By utilizing deep learning, this framework aims to provide an accurate, automated, and efficient tool for assessing sperm quality, supporting fertility diagnostics and reproductive health.",
    "images": [
      "assets/img/portfolio/SMIDS Sperm.png"
    ],
    "cats": [
      "medical",
      "cv"
    ],
    "tags": [
      "Multi-Class Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "medical16": {
    "title": "Mice Brain Cells Slice Semantic Segmentation",
    "category": "Medical AI · Computer Vision",
    "task": "Semantic Segmentation",
    "date": "3 April, 2024",
    "url": "https://github.com/alirzx/Mice-Brain-Cells-Slice-Semantic-Segmentation-From-Fluorescence-Microscope-Images",
    "description": "This project employs a U-Net, a convolutional neural network, for semantic segmentation of fluorescent neuronal cells in a dataset of 283 microscopy images (512x512 pixels, 144 train, 69 validation, 70 test). Developed with PyTorch, the model uses a combined BCE+Dice loss, AdamW optimization with weight decay, dropout regularization, and a ReduceLROnPlateau scheduler to enhance performance. The dataset includes 31 manually and 252 semi-automatically segmented images, addressing class imbalance through loss weighting. Early stopping and gradient clipping ensure stability, while visualization tools plot metrics (loss, IoU, Dice) and sample predictions, achieving improved segmentation accuracy for neuronal cell analysis.",
    "images": [
      "assets/img/portfolio/BrainCell_Segment.png"
    ],
    "cats": [
      "medical",
      "cv"
    ],
    "tags": [
      "Semantic Segmentation"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "medical17": {
    "title": "Sperm Colorized Images 3Class Dataset Classification",
    "category": "Medical AI · Computer Vision",
    "task": "Multi-Class Classification",
    "date": "30 April, 2024",
    "url": "https://github.com/alirzx/Sperm-Morphology-Colorized-Images-Dataset-3Class-Classification",
    "description": "This project classifies sperm cells into Normal Sperm, Non-Sperm, and Abnormal Sperm using a dataset of colorized microscopy images. Built with PyTorch, the model employs a convolutional neural network (CNN) for accurate sperm morphology analysis. The dataset, split into training, validation, and test sets, is preprocessed to a uniform 224x224 resolution using Albumentations for augmentation (flips, rotations, color jitter) and normalization. A custom SpermMorphologyDataset class ensures robust data loading, addressing issues like inconsistent image sizes and class label mismatches through validated preprocessing pipelines. The model optimizes performance with a tailored loss function and training strategy, achieving reliable classification for fertility assessment, with visualizations of sample predictions and performance metrics.",
    "images": [
      "assets/img/portfolio/sperm_colorized.png"
    ],
    "cats": [
      "medical",
      "cv"
    ],
    "tags": [
      "Multi-Class Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "biomed1": {
    "title": "Emotion Recognition with 1D CNN using EEG Processing",
    "category": "Biomedical Signals · Machine Learning",
    "task": "Signal Analysis & Classification",
    "date": "10 January, 2023",
    "url": "https://github.com/alirzx/feeling-emotions-Classification-Using-Brainwave-EEG-Modeling",
    "description": "This project utilizes a 1D Convolutional Neural Network (CNN) to classify emotions from an unspecified EEG dataset, achieving an outstanding 99% test accuracy. The model, developed with PyTorch, leverages advanced techniques including AdamW optimization, dropout for regularization, and early stopping to ensure reliable and robust performance. Preprocessing involves feature normalization and stratified splitting to preserve data integrity. This highly accurate solution showcases the effectiveness of 1D CNNs for real-time emotion detection in brain-computer interface applications.",
    "images": [
      "assets/img/portfolio/eegproject.png"
    ],
    "cats": [
      "bio",
      "ml"
    ],
    "tags": [
      "Signal Analysis & Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "biomed2": {
    "title": "EEG Hand Movement Classification",
    "category": "Biomedical Signals · Machine Learning",
    "task": "Signal Analysis & Classification",
    "date": "10 January, 2023",
    "url": "https://github.com/alirzx/Hand-Movement-Classification-Using-EEG-data-and-Hybrid-Models",
    "description": "The objective of this project is to develop and evaluate machine learning models for classifying EEG signals captured during hand movements. The dataset comprises preprocessed EEG recordings from 14 channels, transformed into frequency domain features. Various deep learning architectures are implemented and compared to determine the most effective approach for EEG signal classification.",
    "images": [
      "assets/img/portfolio/HandMovement.png"
    ],
    "cats": [
      "bio",
      "ml"
    ],
    "tags": [
      "Signal Analysis & Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "biomed3": {
    "title": "Motor Imagery Decoding with Hybrid Spiking–Attention Networks",
    "category": "Biomedical Signals · Machine Learning",
    "task": "EEG Analysis & Motor Imagery Classification",
    "date": "January 2024",
    "url": "https://github.com/alirzx/MotorImagary-Classification-using-Hybrid-SNN-and-Advance-method",
    "description": "SpiTranNet-LIF combines a convolutional encoder, transformer-style attention and adaptive leaky integrate-and-fire neurons for EEG motor imagery decoding. The published ICAART 2026 study evaluates left- versus right-hand imagery on BCI Competition IV-2a using a session-held-out protocol for individual participants. It reports 86.3% overall accuracy and mean ROC AUC of 0.912; these results do not establish unseen-participant generalization or live BCI performance.",
    "images": [
      "assets/img/portfolio/bciiv2a.png",
      "assets/img/portfolio/MI_LR.jpg"
    ],
    "cats": [
      "bio",
      "ml",
      "featured"
    ],
    "tags": [
      "EEG",
      "SNN",
      "Attention"
    ],
    "organization": "Independent / selected research",
    "links": [],
    "publication": "pub2_details_page.html"
  },
  "system1": {
    "title": "PixCell: Emergency Brain CT Triage",
    "category": "Medical AI · Computer Vision · AI Infrastructure",
    "task": "Brain CT triage, hemorrhage quantification, fracture probability, and midline-shift estimation",
    "date": "2026",
    "url": "",
    "urlLabel": "Private repository - available on request",
    "description": "PixCell is a private emergency neuroradiology project built around the IAAA 2026 Brain CT Triage Challenge. Instead of directly predicting a triage class, the system estimates clinically meaningful intermediate outputs including five intracranial hemorrhage subtype volumes, skull fracture probability, and midline shift. These interpretable outputs are converted into non-urgent, urgent, or critical triage labels through a fixed clinical rule, making the pipeline easier to audit and align with clinical decision-making. The research separates intermediate target estimation from decision rules; this is a challenge-oriented research system, not a clinically validated diagnostic product.",
    "images": [
      "assets/img/portfolio/brain tumor.png"
    ],
    "cats": [
      "medical",
      "cv",
      "infra",
      "featured"
    ],
    "tags": [
      "Brain CT",
      "Interpretable modeling",
      "Triage"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "system2": {
    "title": "Asset Intelligence Platform",
    "category": "Cybersecurity AI · Machine Learning · AI Infrastructure",
    "task": "Asset discovery, hierarchical classification and behavioral intelligence",
    "date": "2026",
    "url": "",
    "urlLabel": "Private product case study",
    "description": "Soorin Asset Intelligence is a Soorin Security team product for discovering, classifying, and understanding network-connected assets. My contributions span Soorin Copilot and separate machine learning, deep learning, clustering, and user and entity behavior analytics (UEBA) work related to the product.",
    "images": [
      "assets/img/portfolio/soorin_asset_intelligence.png"
    ],
    "cats": [
      "cyber",
      "ml",
      "infra",
      "featured"
    ],
    "tags": [
      "Asset taxonomy",
      "Telemetry",
      "Hierarchical ML"
    ],
    "organization": "Soorin Security",
    "links": [],
    "imageAlt": [
      "Soorin Asset Intelligence product landing screen"
    ],
    "caseStudy": {
      "heading": "Asset Intelligence case study",
      "sections": [
        {
          "title": "Problem and goal",
          "text": "An inventory can tell a security team a device exists without explaining what kind of asset it is or how it normally behaves. Asset Intelligence aims to turn scattered network observations into usable context for inventory review and security investigations."
        },
        {
          "title": "Data and approach",
          "text": "The component repositories describe two complementary approaches. Discovery groups assets by patterns in behavioral features derived from network telemetry, using clustering to surface similar devices. Classification uses network observations or structured features to assign more specific labels in a hierarchy, from a broad domain to a device type. These are different tasks: behavioral similarity is a clue, not proof of device identity or type."
        },
        {
          "title": "My contributions",
          "text": "I contributed Soorin Copilot in the Asset Intelligence context, alongside related machine learning and deep learning work on asset typing, behavioral clustering, and user and entity behavior analytics (UEBA). The discovery and classification repositories cover individual components, not the full team product. Copilot remains a separate project with its own repository."
        },
        {
          "title": "Evaluation and limits",
          "text": "The discovery repository documents component-level model comparisons and validation on a small labeled set. That is not a benchmark of the full product. Incomplete telemetry, differences between networks, and rare device types can all affect classification. Forecasting and UEBA are related areas of investigation, not production capabilities established by this case study."
        }
      ],
      "flow": {
        "title": "From observations to asset context",
        "caption": "Conceptual view of the discovery and classification work. It does not imply a single deployed pipeline.",
        "steps": [
          {
            "label": "Observe",
            "text": "Collect network observations or structured asset features."
          },
          {
            "label": "Discover",
            "text": "Group assets that show similar behavior."
          },
          {
            "label": "Classify",
            "text": "Estimate candidate device labels using a hierarchical taxonomy."
          },
          {
            "label": "Review",
            "text": "Use the resulting context to support inventory and investigation decisions."
          }
        ]
      },
      "references": [
        {
          "label": "Separate project: Soorin Copilot",
          "url": "portfolio-details.html?project=soorin-copilot"
        },
        {
          "label": "Related team product: Agentic SOC",
          "url": "portfolio-details.html?project=agentic-soc"
        }
      ],
      "coverCaption": "Soorin Asset Intelligence product landing screen. It shows the product positioning, not measured performance."
    }
  },
  "system3": {
    "title": "Bina Platform",
    "category": "Computer Vision · Video Analytics",
    "task": "Real-time panoramic video capture and modular computer vision analytics",
    "date": "2026",
    "url": "",
    "urlLabel": "Baseline source link withheld pending a privacy review",
    "description": "Bina is a team video-monitoring product developed at Hami System Sharif. The later system combined real-time panoramic capture from a six-fisheye-lens camera with modular computer vision. The earlier prototype, originally called Jail Reporter, shows how detection, tracking, counting and recognition were brought together in a single video workflow.",
    "images": [
      "assets/img/portfolio/bina/dashboard-redacted.webp"
    ],
    "imageAlt": [
      "Early Bina Streamlit dashboard with processing controls, counters and redacted video previews"
    ],
    "imageCaptions": [
      "Early Streamlit prototype based on the repository screenshot. Video frames and the source filename were replaced for privacy; this is not the final Bina interface."
    ],
    "cats": [
      "cv",
      "infra"
    ],
    "tags": [
      "Video analytics",
      "Panoramic imaging",
      "Object detection",
      "Tracking"
    ],
    "organization": "Hami System Sharif · Team product",
    "links": [],
    "caseStudy": {
      "heading": "From a video analytics prototype to Bina",
      "coverCaption": "Early Streamlit prototype based on the repository screenshot. Video frames and the source filename were replaced for privacy; this is not the final Bina interface.",
      "sections": [
        {
          "title": "The monitoring problem",
          "text": "Bina was designed to make wide-angle video easier to review. The camera and stitching layer produced a panoramic view, while the vision modules turned frames into overlays, counts and candidate events. Bina is the team product; the earlier repository documents a narrower software prototype."
        },
        {
          "title": "Panoramic capture in later Bina",
          "text": "The field setup used a camera with six fisheye lenses for real-time capture. A stitching stage combined the lens views into a panorama. This hardware and stitching stage belong to the later team system, not to the public baseline code. The baseline works with uploaded video and a local webcam. The related Insta360 Pro camera work is separate from the public analytics baseline."
        },
        {
          "title": "People and object analytics",
          "text": "The baseline uses YOLOv8 for person detection and SORT to maintain track IDs across frames. The original pipeline counts line crossings in both directions; the newer Streamlit workflow tracks entry and exit for a configurable region. OpenCV reads the input and writes annotated video."
        },
        {
          "title": "Face and action modules",
          "text": "The baseline includes face detection and alignment, ArcFace embeddings for optional identity matching, and an experimental facial-expression classifier. An action module classifies individual frames cropped around tracked people. These labels describe model outputs, not a person’s intent or emotional state."
        },
        {
          "title": "Rules, event logging and review",
          "text": "An experimental rules layer checks recent labels for a track and can flag a candidate incident. The uploaded-video path has SQLite incident logging, but track-level persistence is incomplete. The webcam path does not save incident records. The prototype dashboard supports selectable pipelines, annotated previews and video export."
        },
        {
          "title": "Vision modules added later",
          "text": "Later Bina work included dedicated vehicle plate detection and recognition, additional object-detection modules, segmentation and further recognition workflows. Those are part of the team product context; the baseline does not provide their implementations. The baseline already includes face detection and recognition, so those should not be described as later-only additions."
        },
        {
          "title": "Evidence and limits",
          "text": "The workflow cover illustrates the earlier pipeline, and the dashboard image shows its interface. Neither demonstrates the six-lens setup or production performance. End-to-end latency, accuracy and field operating metrics are not reported here."
        }
      ],
      "references": [
        {
          "label": "Insta360 Pro camera integration",
          "url": "https://github.com/alirzx/insta360pro"
        }
      ]
    }
  },
  "system4": {
    "title": "XAUUSD Volatility Forecasting Platform",
    "category": "Machine Learning · AI Infrastructure",
    "task": "Four-hour volatility forecasts, model serving, and monitoring",
    "date": "2026",
    "url": "https://github.com/alirzx/XAU_volatility_Analysis_Engine",
    "urlLabel": "GitHub repository",
    "description": "A forecasting platform for how much XAU/USD is likely to move, not whether gold prices will rise or fall. It uses 5-minute, 15-minute, and hourly OHLCV windows to forecast the change in realized volatility over the next four hours. The platform covers training, model selection, serving, and monitoring after the actual outcome becomes available.",
    "images": [
      "assets/img/portfolio/xau-volatility/rmse-by-model.png",
      "assets/img/portfolio/xau-volatility/target-distribution.png",
      "assets/img/portfolio/xau-volatility/feature-correlation-matrix.png",
      "assets/img/portfolio/xau-volatility/validation-loss-by-model.png",
      "assets/img/portfolio/xau-volatility/correlation-by-model.png",
      "assets/img/portfolio/xau-volatility/volatility-direction-accuracy.png"
    ],
    "imageAlt": [
      "Validation RMSE across four forecasting models",
      "Distribution of the four-hour log-relative volatility target",
      "Five-minute feature correlation heatmap",
      "Validation loss curves by model and training epoch",
      "Validation correlation between model predictions and volatility targets",
      "Validation accuracy for the direction of volatility change"
    ],
    "imageCaptions": [
      "Validation RMSE compares errors on the log-relative volatility target. Lower is better.",
      "Target distribution from the five-minute feature pipeline. The target measures volatility change, not price change.",
      "Correlation heatmap for price, return, and volatility features. Correlation is descriptive, not causal.",
      "Validation loss over training epochs for the four compared models.",
      "Validation correlation between forecasts and observed volatility targets.",
      "Validation accuracy for predicting whether volatility rises or falls. This is not price-direction accuracy."
    ],
    "cats": [
      "ml",
      "infra",
      "featured"
    ],
    "tags": [
      "Time Series",
      "BiLSTM",
      "FastAPI",
      "MLOps"
    ],
    "organization": "Independent / selected research",
    "links": [
      {
        "label": "XAU Volatility Analysis Engine",
        "url": "https://github.com/alirzx/XAU_volatility_Analysis_Engine"
      }
    ],
    "caseStudy": {
      "heading": "From market data to a monitored forecast",
      "sections": [
        {
          "title": "Forecast target",
          "text": "The target compares realized volatility over the next 48 five-minute bars with the realized volatility known at forecast time. The model learns the log of that ratio. Positive and negative values mean volatility expansion and contraction, not rising and falling prices."
        },
        {
          "title": "Data and approach",
          "text": "The pipeline cleans open, high, low, close, and volume data, builds features from information available at forecast time, and splits the dataset chronologically. It compares a Transformer, a temporal convolutional network, and two multi-branch LSTMs. The repository names the bidirectional multi-branch LSTM as its default model."
        },
        {
          "title": "Serving and monitoring",
          "text": "A model bundle preserves the feature order, scaler, and input-window contract. FastAPI serves forecasts and a Streamlit dashboard supports operations. The inference path can use CSV replay or MT5, rejects stale or incomplete candle windows, and stores forecasts in SQLite. A delayed job fills in realized outcomes once the four-hour horizon ends."
        },
        {
          "title": "What the plots establish",
          "text": "The gallery reproduces repository plots for target and feature diagnostics, training loss, and model comparison. The bidirectional multi-branch LSTM has the lowest RMSE among the four models shown in the validation comparison. These plots do not establish live trading returns or performance on an unseen broker feed."
        }
      ],
      "coverCaption": "Six original plots from the public repository. Select a plot to open the full-size image, or use the gallery controls to browse.",
      "references": [
        {
          "label": "Project README: architecture and methodology",
          "url": "https://github.com/alirzx/XAU_volatility_Analysis_Engine/blob/021cf71993c1da7a651b6ff9e8f097db4f852d7d/README.md"
        },
        {
          "label": "FastAPI service documentation",
          "url": "https://github.com/alirzx/XAU_volatility_Analysis_Engine/blob/021cf71993c1da7a651b6ff9e8f097db4f852d7d/src/api/README.md"
        },
        {
          "label": "Streamlit operations documentation",
          "url": "https://github.com/alirzx/XAU_volatility_Analysis_Engine/blob/021cf71993c1da7a651b6ff9e8f097db4f852d7d/src/webapp/README.md"
        },
        {
          "label": "Original pipeline visualizations",
          "url": "https://github.com/alirzx/XAU_volatility_Analysis_Engine/tree/021cf71993c1da7a651b6ff9e8f097db4f852d7d/reports/pipeline_visualizations"
        }
      ]
    }
  },
  "ml1": {
    "title": "Bitcoin Volatility Forecasting",
    "category": "Machine Learning",
    "task": "Predictive Modeling for Bitcoin Volatility",
    "date": "05 April, 2023",
    "url": "https://github.com/alirzx/Bitcoin-Volatility-Forcasting-Using-RNNs-and-Statistical-Methods",
    "description": "Developed an advanced forecasting model combining Recurrent Neural Networks (RNNs) with statistical techniques such as ARIMA, GARCH, and TARCH to predict Bitcoin price volatility. This hybrid model leverages both deep learning and time-series analysis to deliver accurate volatility predictions, providing valuable insights for investors and financial analysts aiming to make informed decisions in cryptocurrency markets.",
    "images": [
      "assets/img/portfolio/bitcoin.png"
    ],
    "cats": [
      "ml"
    ],
    "tags": [
      "RNN",
      "ARIMA",
      "GARCH",
      "TARCH"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "ml2": {
    "title": "Heart Failure Prediction",
    "category": "Machine Learning · Medical AI",
    "task": "Multi-Class Classification",
    "date": "04 April, 2022",
    "url": "https://github.com/alirzx/Heart-Failure-Prediction-Using-ML-Algorithms",
    "description": "Developed machine learning and deep learning classification models for heart failure prediction using structured clinical features.",
    "images": [
      "assets/img/portfolio/heart.jpg"
    ],
    "cats": [
      "ml",
      "medical"
    ],
    "tags": [
      "Clinical tabular ML",
      "Classification"
    ],
    "organization": "Independent / selected research",
    "links": []
  },
  "soorin-copilot": {
    "title": "Soorin Copilot",
    "category": "Agentic AI & LLMs · Knowledge Systems · Cybersecurity AI",
    "cats": [
      "agent",
      "knowledge",
      "cyber",
      "featured"
    ],
    "task": "Knowledge-aware cybersecurity assistant",
    "description": "A domain-specific LLM assistant for cybersecurity and asset intelligence. The engineering work integrates RAG, GraphRAG, hybrid retrieval, contextual memory and tool-assisted workflows, combining structured operational data with relevant historical evidence. The objective is traceable, context-aware assistance for analysts.",
    "date": "Selected work",
    "images": [],
    "tags": [
      "LLM",
      "RAG",
      "GraphRAG",
      "Agents"
    ],
    "organization": "Soorin Security",
    "links": [
      {
        "label": "Soorin_Copilot",
        "url": "https://github.com/alirzx/Soorin_Copilot"
      }
    ],
    "url": "https://github.com/alirzx/Soorin_Copilot",
    "urlLabel": "GitHub repository"
  },
  "privacy-gateway": {
    "title": "Agent Data Privacy Gateway",
    "category": "Cybersecurity AI · AI Infrastructure · Agentic AI & LLMs",
    "cats": [
      "cyber",
      "infra",
      "agent",
      "featured"
    ],
    "task": "Privacy-preserving model access",
    "description": "A privacy-preserving AI infrastructure component supporting LLM and agent workflows. Engineering focuses on sensitive-data handling, reversible tokenization, data protection and controlled model integration. The separation of privacy handling from inference provides a reusable boundary for domain-specific AI applications.",
    "date": "Selected work",
    "images": [],
    "tags": [
      "DLP",
      "Tokenization",
      "Secure inference"
    ],
    "organization": "Soorin Security",
    "links": [
      {
        "label": "Agent_Data_privacy_gateway",
        "url": "https://github.com/alirzx/Agent_Data_privacy_gateway"
      }
    ],
    "url": "https://github.com/alirzx/Agent_Data_privacy_gateway",
    "urlLabel": "GitHub repository"
  },
  "business-assistant": {
    "title": "Fideko: Business Agentic Assistant",
    "category": "Agentic AI & LLMs · Knowledge Systems · AI Infrastructure",
    "cats": [
      "agent",
      "knowledge",
      "infra",
      "featured"
    ],
    "task": "Personal, accounting, and commercial workflows in Hermes Desktop",
    "description": "Fideko extends the native Hermes Desktop runtime with three independent, owner-controlled profiles: a Personal Assistant for inbox and follow-up, a Head Accountant for scoped accounting data, and a Commercial Expert for quotations and supplier follow-up.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/fideko/profile-overview.svg"
    ],
    "tags": [
      "Hermes Desktop",
      "MCP",
      "Agent profiles",
      "Workflow automation"
    ],
    "organization": "Enterprise AI",
    "links": [
      {
        "label": "Fideko on GitHub",
        "url": "https://github.com/alirzx/business_agentic_assistant"
      }
    ],
    "url": "https://github.com/alirzx/business_agentic_assistant",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "Fideko architecture diagram: three independent profiles in Hermes Desktop"
    ],
    "caseStudy": {
      "heading": "How Fideko works",
      "sections": [
        {
          "title": "Profile responsibilities",
          "text": "The Personal Assistant organizes inbox work, calendar briefs, and follow-up. The Head Accountant works with separately scoped accounting data. The Commercial Expert compares quotations and supports supplier follow-up."
        },
        {
          "title": "Data and approach",
          "text": "Hermes supplies the desktop shell, sessions, memory, scheduling, and gateway. Fideko adds profile instructions, scoped tool access, an authenticated operations API, audited task storage, and portable installers."
        },
        {
          "title": "Testing and limits",
          "text": "The project defaults to a synthetic mode. Live connectors require owner configuration and approval; payment, contract, procurement, and ledger writes are outside the supported workflows."
        }
      ],
      "references": [
        {
          "label": "Project README",
          "url": "https://github.com/alirzx/business_agentic_assistant/blob/master/README.md"
        },
        {
          "label": "GitHub Releases",
          "url": "https://github.com/alirzx/business_agentic_assistant/releases"
        }
      ],
      "coverCaption": "Architecture diagram, not a product screenshot. It shows the three Fideko profiles hosted in Hermes Desktop."
    }
  },
  "voxcell": {
    "title": "Voxcell: Multimodal AI for Neuroimaging",
    "category": "Medical AI · Computer Vision · Multimodal AI",
    "cats": [
      "medical",
      "cv"
    ],
    "task": "Brain MRI analysis, 3D visualization, and a study-aware AI assistant",
    "description": "Voxcell is my research and engineering platform for brain MRI. It combines 2D classification, saved 3D studies, interactive image review, and a vision-language assistant designed to answer questions about a selected image in a study. It is not a clinically validated diagnostic tool.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/voxcell/human-connectome.webp",
      "assets/img/portfolio/voxcell/voxcell-banner.svg",
      "assets/img/portfolio/voxcell/voxcell-mark.svg",
      "assets/img/portfolio/voxcell/nih-whole-brain.webp",
      "assets/img/portfolio/voxcell/nih-brain-lateral.webp"
    ],
    "tags": [
      "Medical Imaging",
      "Computer Vision",
      "Multimodal AI",
      "Brain MRI"
    ],
    "organization": "Independent research and engineering",
    "links": [],
    "url": "",
    "urlLabel": "Private source code",
    "imageAlt": [
      "Color-coded white matter pathways reconstructed from human imaging data",
      "Original Voxcell banner with a conceptual brain imaging workflow",
      "Original Voxcell logo with a volumetric imaging motif",
      "Lateral 3D rendering of a human brain surface in multiple colors",
      "Side-view anatomical illustration of a human brain"
    ],
    "imageCaptions": [
      "The Human Connectome by Andreashorn, CC BY-SA 4.0. Resized and converted to WebP. Illustrative cover, not Voxcell output.",
      "Original Voxcell banner. Conceptual artwork, not a workstation screenshot.",
      "Original Voxcell product mark.",
      "NIH/NIMH whole-brain surface visualization made with SUMA. Public domain; not Voxcell output.",
      "Brain Lateral by Ryan Kissinger, courtesy of NIAID. Public domain; not Voxcell output."
    ],
    "imageMaxWidths": [
      null,
      null,
      260,
      null,
      null
    ],
    "caseStudy": {
      "heading": "From MRI images to a study-based workstation",
      "sections": [
        {
          "title": "What I built",
          "text": "I built Voxcell to bring image review and model-assisted research into the same workstation. It grew from a 2D brain MRI classification project into a platform that keeps the original study, reference annotations, and model-generated artifacts separate."
        },
        {
          "title": "2D MRI classification",
          "text": "The model pipeline compares 12 backbone configurations using fixed data splits and a held-out evaluation. A selected ResNeXt50 checkpoint was exported with its preprocessing and model metadata, then exercised locally on CPU. The runtime returns class probabilities and can produce a Grad-CAM visualization."
        },
        {
          "title": "3D imaging and segmentation workflows",
          "text": "The workstation validates NIfTI volumes, saves studies, and supports axial, coronal, and sagittal views, mask overlays, volumetric measurements, and interactive 3D surfaces. Background jobs track inference progress and failures. Expert reference masks and model predictions remain separate; validated segmentation weights are not bundled."
        },
        {
          "title": "Study-aware imaging assistant",
          "text": "The vision-language workflow lets a user choose a saved study and preview the slice, region, or 3D render supplied to the assistant. Responses can stream in the workstation. The mock provider was tested; real MedGemma inference is not yet verified."
        },
        {
          "title": "Research status and next steps",
          "text": "Voxcell is a research prototype, not a tool for diagnosis or treatment. The next steps are real-model evaluation, independent imaging validation, and agentic workflows that can coordinate study review and analysis."
        }
      ],
      "references": [
        {
          "label": "The Human Connectome, Andreashorn (cover source)",
          "url": "https://commons.wikimedia.org/wiki/File:The_Human_Connectome.png"
        },
        {
          "label": "Cover adaptation license: CC BY-SA 4.0",
          "url": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        {
          "label": "NIH/NIMH SUMA whole-brain render (public domain)",
          "url": "https://commons.wikimedia.org/wiki/File:SumaLateral_Whole_Brain_Image_(23682213069).jpg"
        },
        {
          "label": "NIH BioArt: Brain Lateral (public domain)",
          "url": "https://bioart.niaid.nih.gov/bioart/60"
        }
      ]
    }
  },
  "sentiment": {
    "title": "Persian Sentiment Analysis",
    "category": "NLP & Document AI · Machine Learning",
    "cats": [
      "nlp",
      "ml"
    ],
    "task": "Persian sentiment and topic classification with ALBERT",
    "description": "Two independent Persian ALBERT classifiers for sentiment and eight news topics, exposed through a CPU-only FastAPI service and Persian RTL React interface. Supports individual, combined and bounded batch analysis with cached ONNX models.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/superapp/sentiment/cover.png"
    ],
    "tags": [
      "Persian ALBERT",
      "ONNX Runtime",
      "FastAPI",
      "React"
    ],
    "organization": "AI SuperApp",
    "links": [
      {
        "label": "superApp_persian_sentiment_analysis_module",
        "url": "https://github.com/alirzx/superApp_persian_sentiment_analysis_module"
      }
    ],
    "url": "https://github.com/alirzx/superApp_persian_sentiment_analysis_module",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "Persian text analysis interface"
    ],
    "caseStudy": {
      "heading": "Persian Sentiment Analysis workflow",
      "sections": [
        {
          "title": "Model and workflow",
          "text": "The service separates sentiment (negative, neutral, positive) from news-topic classification; combined analysis returns both outputs. Raw softmax scores are not calibrated probabilities."
        },
        {
          "title": "Architecture and deployment",
          "text": "Model preparation exports and verifies ONNX artifacts before runtime; API and UI run as separate containers."
        }
      ],
      "coverCaption": "Actual module frontend captured locally. Interface preview only; not evidence of completed inference or benchmark performance.",
      "references": [
        {
          "label": "Module repository and technical documentation",
          "url": "https://github.com/alirzx/superApp_persian_sentiment_analysis_module"
        }
      ]
    }
  },
  "diarization": {
    "title": "Speaker Diarization",
    "category": "Speech & Audio · AI Infrastructure",
    "cats": [
      "speech",
      "infra"
    ],
    "task": "CPU speaker-turn segmentation and timeline analysis",
    "description": "A standalone Persian and English audio diarization module using NVIDIA Nemotron 3 Diarization in quantized GGUF format with native NeMo-Speech.cpp inference. The Persian RTL frontend provides audio playback, speaker timelines and downloadable results.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/superapp/diarization/cover.png"
    ],
    "tags": [
      "Nemotron 3",
      "GGUF",
      "FFmpeg",
      "React"
    ],
    "organization": "AI SuperApp",
    "links": [
      {
        "label": "superApp_speaker_diarization_module",
        "url": "https://github.com/alirzx/superApp_speaker_diarization_module"
      }
    ],
    "url": "https://github.com/alirzx/superApp_speaker_diarization_module",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "Speaker diarization interface"
    ],
    "caseStudy": {
      "heading": "Speaker Diarization workflow",
      "sections": [
        {
          "title": "Model and workflow",
          "text": "Audio is converted to 16 kHz mono PCM and segmented into anonymous speaker turns, with overlap-preserving JSON and RTTM output. It does not identify individuals."
        },
        {
          "title": "Architecture and deployment",
          "text": "A one-shot model setup verifies cached weights before the FastAPI service starts. Real-audio CPU performance is not yet benchmarked."
        }
      ],
      "coverCaption": "Actual module frontend captured locally. Interface preview only; not evidence of completed inference or benchmark performance.",
      "references": [
        {
          "label": "Module repository and technical documentation",
          "url": "https://github.com/alirzx/superApp_speaker_diarization_module"
        }
      ]
    }
  },
  "image-search": {
    "title": "Semantic Image Search",
    "category": "Computer Vision · Knowledge Systems",
    "cats": [
      "cv",
      "knowledge"
    ],
    "task": "Multilingual text-to-image and image-to-image retrieval",
    "description": "A CPU-first semantic image retrieval module using SigLIP 2 embeddings, FAISS similarity search and SQLite-backed collections and indexing jobs. The Persian RTL frontend supports image queries and English or Persian text queries against the same indexed collection.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/superapp/image-search/cover.png"
    ],
    "tags": [
      "SigLIP 2",
      "FAISS",
      "SQLite",
      "React"
    ],
    "organization": "AI SuperApp",
    "links": [
      {
        "label": "superApp_image_search_engine_module",
        "url": "https://github.com/alirzx/superApp_image_search_engine_module"
      }
    ],
    "url": "https://github.com/alirzx/superApp_image_search_engine_module",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "Semantic image retrieval interface"
    ],
    "caseStudy": {
      "heading": "Semantic Image Search workflow",
      "sections": [
        {
          "title": "Model and workflow",
          "text": "The dual encoder maps text and images into a shared normalized embedding space. FAISS exact inner-product search ranks stored vectors; scores are similarities, not probabilities."
        },
        {
          "title": "Architecture and deployment",
          "text": "SQLite is the source of truth for embeddings and indexing metadata. FAISS is rebuilt from stored vectors at startup. Persian retrieval quality has not yet been benchmarked."
        }
      ],
      "coverCaption": "Actual module frontend captured locally. Interface preview only; not evidence of completed inference or benchmark performance.",
      "references": [
        {
          "label": "Module repository and technical documentation",
          "url": "https://github.com/alirzx/superApp_image_search_engine_module"
        }
      ]
    }
  },
  "background-removal": {
    "title": "Image Background Removal",
    "category": "Computer Vision · AI Infrastructure",
    "cats": [
      "cv",
      "infra"
    ],
    "task": "BiRefNet Lite segmentation, transparent PNGs, and grayscale masks",
    "description": "An AI SuperApp module that separates foreground subjects using BiRefNet Lite. The Persian right-to-left React interface supports drag-and-drop upload, before-and-after previews, adjustable edge softness, and download as a transparent PNG or grayscale mask. A containerized FastAPI service runs the model on CPU with ONNX Runtime.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/s2backgroundremoval.png"
    ],
    "tags": [
      "BiRefNet Lite",
      "ONNX Runtime",
      "React"
    ],
    "organization": "AI SuperApp",
    "links": [
      {
        "label": "superApp_background_removal_module",
        "url": "https://github.com/alirzx/superApp_background_removal_module"
      }
    ],
    "url": "https://github.com/alirzx/superApp_background_removal_module",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "Persian SuperApp background-removal interface with image preview and output settings"
    ],
    "caseStudy": {
      "heading": "Background removal workflow",
      "sections": [
        {
          "title": "From upload to cutout",
          "text": "The interface sends the uploaded image to the FastAPI service. BiRefNet Lite estimates the foreground opacity, which the service resizes to the original image dimensions and returns as a grayscale mask or applies as the alpha channel of a PNG."
        },
        {
          "title": "Deployment",
          "text": "The React frontend and FastAPI backend run in separate containers. The model weights are pinned and checksum-verified before use. The screenshot documents the interface, not inference performance."
        }
      ],
      "coverCaption": "Actual Persian-language frontend showing an uploaded sample and the output controls before processing.",
      "references": [
        {
          "label": "Module repository and architecture",
          "url": "https://github.com/alirzx/superApp_background_removal_module#architecture"
        }
      ]
    }
  },
  "forecasting": {
    "title": "Time-Series Forecasting Module",
    "category": "Machine Learning · AI Infrastructure",
    "cats": [
      "ml",
      "infra"
    ],
    "task": "Zero-shot CPU forecasting with Granite TinyTimeMixer",
    "description": "A standalone CPU forecasting module based on IBM Granite TinyTimeMixer R3, with a Persian RTL dashboard for CSV/JSON input, time-series charts and results export. Supports zero-shot forecasts, bounded batch processing and historical backtesting.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/superapp/forecasting/cover.png"
    ],
    "tags": [
      "Granite TTM-R3",
      "Time series",
      "FastAPI",
      "React"
    ],
    "organization": "AI SuperApp",
    "links": [
      {
        "label": "superApp_timeseries_forecasting_module",
        "url": "https://github.com/alirzx/superApp_timeseries_forecasting_module"
      }
    ],
    "url": "https://github.com/alirzx/superApp_timeseries_forecasting_module",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "Time-series forecasting interface"
    ],
    "caseStudy": {
      "heading": "Time-Series Forecasting Module workflow",
      "sections": [
        {
          "title": "Model and workflow",
          "text": "The baseline uses 512 observed points to forecast up to 30 future points, with timestamp validation, bounded interpolation and native quantiles when available. A seasonal-naive reference is explicitly available."
        },
        {
          "title": "Architecture and deployment",
          "text": "The CPU FastAPI backend uses verified cached model artifacts; a separate React/Vite dashboard visualizes forecasts and supports JSON export."
        }
      ],
      "coverCaption": "Actual module frontend captured locally. Interface preview only; not evidence of completed inference or benchmark performance.",
      "references": [
        {
          "label": "Module repository and technical documentation",
          "url": "https://github.com/alirzx/superApp_timeseries_forecasting_module"
        }
      ]
    }
  },
  "signature-stamp": {
    "title": "Signature & Stamp Detection",
    "category": "Computer Vision · NLP & Document AI",
    "cats": [
      "cv",
      "nlp"
    ],
    "task": "RF-DETR document stamp and signature detection",
    "description": "A CPU-only document object detection module using a pinned RF-DETR checkpoint to locate stamps and handwritten signatures in document images. The Persian RTL React interface supports document input and detection review through a FastAPI backend.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/superapp/signature-stamp/cover.png"
    ],
    "tags": [
      "RF-DETR",
      "PyTorch",
      "Document AI",
      "React"
    ],
    "organization": "AI SuperApp",
    "links": [
      {
        "label": "superApp_signature_stamp_detection",
        "url": "https://github.com/alirzx/superApp_signature_stamp_detection"
      }
    ],
    "url": "https://github.com/alirzx/superApp_signature_stamp_detection",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "Signature and stamp detection interface"
    ],
    "caseStudy": {
      "heading": "Signature & Stamp Detection workflow",
      "sections": [
        {
          "title": "Model and workflow",
          "text": "The service returns stamp and signature detections from JPG, PNG and WebP inputs. Checkbox classes from the original checkpoint are excluded; OCR and signature authentication are outside scope."
        },
        {
          "title": "Architecture and deployment",
          "text": "The model setup verifies the pinned checkpoint checksum before CPU inference. Memory and latency targets remain provisional."
        }
      ],
      "coverCaption": "Actual module frontend captured locally. Interface preview only; not evidence of completed inference or benchmark performance.",
      "references": [
        {
          "label": "Module repository and technical documentation",
          "url": "https://github.com/alirzx/superApp_signature_stamp_detection"
        }
      ]
    }
  },
  "audio-classification": {
    "title": "Audio Classification",
    "category": "Speech & Audio · Machine Learning",
    "cats": [
      "speech",
      "ml"
    ],
    "task": "Multi-label acoustic event classification with EfficientAT",
    "description": "A CPU-first audio intelligence module using EfficientAT MN10 with a configurable MN04 alternative. It classifies 527 AudioSet acoustic event classes and exposes thresholded and top-K results through a Persian RTL React interface and FastAPI service.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/superapp/audio-classification/cover.png"
    ],
    "tags": [
      "EfficientAT",
      "AudioSet",
      "FFmpeg",
      "React"
    ],
    "organization": "AI SuperApp",
    "links": [
      {
        "label": "superApp_audio_classification_module",
        "url": "https://github.com/alirzx/superApp_audio_classification_module"
      }
    ],
    "url": "https://github.com/alirzx/superApp_audio_classification_module",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "Acoustic event classification interface"
    ],
    "caseStudy": {
      "heading": "Audio Classification workflow",
      "sections": [
        {
          "title": "Model and workflow",
          "text": "FFmpeg converts supported audio formats to 32 kHz mono; the model applies log-mel preprocessing to 10-second windows and produces multi-label sigmoid scores and segment-level results."
        },
        {
          "title": "Architecture and deployment",
          "text": "One model is loaded per service with integrity verification at startup. Transcription and speaker identification are outside scope."
        }
      ],
      "coverCaption": "Actual module frontend captured locally. Interface preview only; not evidence of completed inference or benchmark performance.",
      "references": [
        {
          "label": "Module repository and technical documentation",
          "url": "https://github.com/alirzx/superApp_audio_classification_module"
        }
      ]
    }
  },
  "cifar-gan": {
    "title": "CIFAR-10 Image Generation",
    "category": "Generative AI · Computer Vision",
    "cats": [
      "gen",
      "cv"
    ],
    "task": "Generative adversarial learning",
    "description": "An image generation experiment using GANs on CIFAR-10, investigating adversarial training and learned image distributions.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/cifar-gan/generated-samples-epoch-99.png"
    ],
    "tags": [
      "GAN",
      "CIFAR-10"
    ],
    "organization": "",
    "links": [
      {
        "label": "Cifar10-Image-Generation-Using-GANs",
        "url": "https://github.com/alirzx/Cifar10-Image-Generation-Using-GANs"
      }
    ],
    "url": "https://github.com/alirzx/Cifar10-Image-Generation-Using-GANs",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "CIFAR-10 GAN generated samples after epoch 99"
    ]
  },
  "brain-yolo": {
    "title": "Brain Tumor Detection with YOLO11",
    "category": "Medical AI · Computer Vision",
    "cats": [
      "medical",
      "cv"
    ],
    "task": "Object detection research",
    "description": "A medical imaging research project fine-tuning YOLO11n for brain tumor localization. The work is a model-development experiment rather than a clinical diagnostic system.",
    "date": "Selected work",
    "images": [],
    "tags": [
      "YOLO11",
      "Fine-tuning"
    ],
    "organization": "",
    "links": [
      {
        "label": "Brain-Tumor-Detection-Using-YOLO11n-finetuning",
        "url": "https://github.com/alirzx/Brain-Tumor-Detection-Using-YOLO11n-finetuning"
      }
    ],
    "url": "https://github.com/alirzx/Brain-Tumor-Detection-Using-YOLO11n-finetuning",
    "urlLabel": "GitHub repository"
  },
  "image-yolo": {
    "title": "Object Detection on Images",
    "category": "Computer Vision",
    "cats": [
      "cv"
    ],
    "task": "Pretrained object detection",
    "description": "A computer vision experiment applying pretrained YOLOv8 models to still images, focusing on object localization and inference.",
    "date": "Selected work",
    "images": [],
    "tags": [
      "YOLOv8",
      "Detection"
    ],
    "organization": "",
    "links": [
      {
        "label": "Object-Detection-on-image-using-pretrained-YOLOv8-Model",
        "url": "https://github.com/alirzx/Object-Detection-on-image-using-pretrained-YOLOv8-Model"
      }
    ],
    "url": "https://github.com/alirzx/Object-Detection-on-image-using-pretrained-YOLOv8-Model",
    "urlLabel": "GitHub repository"
  },
  "cancer-regression": {
    "title": "Cancer Regression Modeling",
    "category": "Machine Learning · Medical AI",
    "cats": [
      "ml",
      "medical"
    ],
    "task": "Regression research",
    "description": "A statistical learning project exploring regression on cancer-related data, emphasizing predictive modeling and evaluation.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/cancer-regression/catboost-fit.png"
    ],
    "tags": [
      "Regression",
      "ML"
    ],
    "organization": "",
    "links": [
      {
        "label": "Cancer-Regression-project",
        "url": "https://github.com/alirzx/Cancer-Regression-project"
      }
    ],
    "url": "https://github.com/alirzx/Cancer-Regression-project",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "CatBoost fitted versus observed values on the data used to fit the model"
    ]
  },
  "medical-cost": {
    "title": "Individual Medical Cost Prediction",
    "category": "Machine Learning",
    "cats": [
      "ml"
    ],
    "task": "Tabular regression",
    "description": "A predictive modeling study estimating individual medical costs from structured features and evaluating regression approaches.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/medical-cost/regressor-comparison.png"
    ],
    "tags": [
      "Regression",
      "Tabular ML"
    ],
    "organization": "",
    "links": [
      {
        "label": "Individual-Medical-Costs-Prediction",
        "url": "https://github.com/alirzx/Individual-Medical-Costs-Prediction"
      }
    ],
    "url": "https://github.com/alirzx/Individual-Medical-Costs-Prediction",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "Table comparing medical cost regression models by MAE, MSE, RMSE and R-squared"
    ]
  },
  "laptop-price": {
    "title": "Laptop Price Prediction",
    "category": "Machine Learning",
    "cats": [
      "ml"
    ],
    "task": "Random forest regression",
    "description": "A machine learning experiment using random forest regression to model laptop prices from structured product features.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/laptop-price/test-predictions.png"
    ],
    "tags": [
      "Random forest",
      "Regression"
    ],
    "organization": "",
    "links": [
      {
        "label": "laptop-price-prediction-using-randomforest-regressor",
        "url": "https://github.com/alirzx/laptop-price-prediction-using-randomforest-regressor"
      }
    ],
    "url": "https://github.com/alirzx/laptop-price-prediction-using-randomforest-regressor",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "Actual versus predicted laptop prices on the test set"
    ]
  },
  "wine-quality": {
    "title": "Wine Quality Regression Dataset Study",
    "category": "Machine Learning",
    "cats": [
      "ml"
    ],
    "task": "Regression benchmark",
    "description": "A statistical machine learning study using a public wine-quality dataset as a regression benchmark, focusing solely on feature modeling and evaluation.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/wine-quality/quality-distribution.png"
    ],
    "tags": [
      "Regression",
      "Tabular ML"
    ],
    "organization": "",
    "links": [
      {
        "label": "Wine-Quality-Regression",
        "url": "https://github.com/alirzx/Wine-Quality-Regression"
      }
    ],
    "url": "https://github.com/alirzx/Wine-Quality-Regression",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "Distribution of wine quality ratings in the dataset"
    ]
  },
  "netflix": {
    "title": "Netflix Movies & TV Classification",
    "category": "Machine Learning",
    "cats": [
      "ml"
    ],
    "task": "Content classification",
    "description": "A structured-data classification project exploring patterns in film and television catalog records.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/netflix/movies-vs-tv-shows.png"
    ],
    "tags": [
      "Classification",
      "Tabular ML"
    ],
    "organization": "",
    "links": [
      {
        "label": "Netflix-Movies-Tvshow-Classification",
        "url": "https://github.com/alirzx/Netflix-Movies-Tvshow-Classification"
      }
    ],
    "url": "https://github.com/alirzx/Netflix-Movies-Tvshow-Classification",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "Counts of movies and TV shows in the Netflix dataset"
    ]
  },
  "healthcare": {
    "title": "Healthcare Prediction",
    "category": "Machine Learning · Medical AI",
    "cats": [
      "ml",
      "medical"
    ],
    "task": "Predictive modeling research",
    "description": "A machine learning study on structured healthcare data, comparing predictive models and evaluating classification performance.",
    "date": "Selected work",
    "images": [
      "assets/img/portfolio/healthcare/gradient-boosting-confusion-matrix.png"
    ],
    "tags": [
      "Clinical data",
      "ML"
    ],
    "organization": "",
    "links": [
      {
        "label": "Healthcare-Prediction-using-ML-Algorithms",
        "url": "https://github.com/alirzx/Healthcare-Prediction-using-ML-Algorithms"
      }
    ],
    "url": "https://github.com/alirzx/Healthcare-Prediction-using-ML-Algorithms",
    "urlLabel": "GitHub repository",
    "imageAlt": [
      "Confusion matrix for the Gradient Boosting model in the healthcare prediction experiment"
    ]
  },
  "robust-histopathology": {
    "title": "Robust Breast Cancer Classification Across Magnifications",
    "category": "Medical AI · Computer Vision",
    "cats": [
      "medical",
      "cv",
      "featured"
    ],
    "task": "Hybrid loss and fine-tuning research",
    "description": "A submitted research manuscript on binary BreaKHis histopathology classification across four magnifications. The approach combines fine-tuned ResNeXt50 with augmentation and a hybrid weighted BCE and hard triplet loss. The manuscript reports 99.37% test accuracy and AUC-ROC 0.9976 on its experimental protocol; these are research results, not clinical validation.",
    "date": "Selected work",
    "images": [],
    "tags": [
      "Hybrid loss",
      "Transfer learning"
    ],
    "organization": "",
    "links": [],
    "url": "",
    "urlLabel": "Case study · source not publicly available",
    "publication": "pub1_details_page.html"
  },
  "brain-ct-hybrid": {
    "title": "Brain CT Multiclass Classification",
    "category": "Medical AI · Computer Vision",
    "cats": [
      "medical",
      "cv"
    ],
    "task": "Hybrid deep learning research",
    "description": "A brain CT image classification research project exploring hybrid deep learning methods for multiclass prediction. The source is not publicly available.",
    "date": "Selected work",
    "images": [],
    "tags": [
      "Brain CT",
      "Deep learning"
    ],
    "organization": "",
    "links": [],
    "url": "",
    "urlLabel": "Case study · source not publicly available"
  }
};
